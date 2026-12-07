import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Prisma, ResultExam } from '@prisma/client';
import { createHash } from 'crypto';
import { AuditLogData, AuditLogService } from '../audit-log/audit-log.service';
import { RequestAdmin } from '../homepage/types';
import { PrismaService } from '../prisma/prisma.service';
import {
  LookupResultDto,
  PublishResultDto,
  UploadResultDto,
  WithdrawResultDto,
} from './dto/exam-results.dto';
import { ParsedFile, parseResultFile, resultTemplate } from './result-excel';
import { hashDob, HT_NO, Rounding, sameHash, SubjectResult } from './result-rules';

const AUDIT_MODULE = 'exam_results';
const MAX_WRONG = 10;
const LOCK_MS = 60 * 60 * 1000;
/** The same words whether the number or the date is wrong: neither can be guessed from the answer. */
const NOT_FOUND =
  'No result found for this hall ticket number and date of birth. Check both, or contact the exam cell.';

export interface UploadedResultFile {
  originalname: string;
  buffer: Buffer;
}

/**
 * Semester results on the college's own website.
 *
 * - One person uploads, a different person publishes (the database refuses it too).
 * - A published result is never edited. It is withdrawn, the corrected file is
 *   uploaded, and someone else publishes it again.
 * - No student's marks or date of birth ever go into the audit log.
 */
@Injectable()
export class ExamResultsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLog: AuditLogService,
    private readonly config: ConfigService,
  ) {}

  // ---- public ------------------------------------------------------------

  listPublished() {
    return this.prisma.resultExam.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { publishedAt: 'desc' },
      select: {
        id: true, title: true, programme: true, semester: true,
        regulation: true, examMonth: true, publishedAt: true,
      },
    });
  }

  async lookup(examId: number, dto: LookupResultDto) {
    const key = this.dobKey();
    const exam = await this.prisma.resultExam.findFirst({
      where: { id: examId, status: 'PUBLISHED' },
    });
    if (!exam) throw new NotFoundException('This result is not available.');

    // Counted before the answer is known, in one statement, so many requests at
    // the same moment cannot slip past the limit together.
    const wrongSoFar = await this.countAttempt(dto.htNo);
    if (wrongSoFar > MAX_WRONG) {
      throw new HttpException(
        'Too many wrong attempts for this hall ticket number. Try again after one hour, or contact the exam cell.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    const student = await this.prisma.resultStudent.findUnique({
      where: { examId_htNo: { examId, htNo: dto.htNo } },
    });
    const given = hashDob(key, dto.htNo, dto.dob);
    if (!student || !sameHash(given, student.dobHash)) {
      throw new NotFoundException(NOT_FOUND);
    }
    // The right date: this one was not a wrong attempt.
    await this.prisma.resultLookupAttempt.deleteMany({ where: { htNo: dto.htNo } });
    return this.toResult(exam, student);
  }

  private async countAttempt(htNo: string): Promise<number> {
    const start = new Date(Date.now() - LOCK_MS);
    const rows = await this.prisma.$queryRaw<{ wrong: number }[]>`
      INSERT INTO "ResultLookupAttempt" ("htNo", "wrong", "since") VALUES (${htNo}, 1, ${new Date()})
      ON CONFLICT ("htNo") DO UPDATE SET
        "wrong" = CASE WHEN "ResultLookupAttempt"."since" < ${start} THEN 1 ELSE "ResultLookupAttempt"."wrong" + 1 END,
        "since" = CASE WHEN "ResultLookupAttempt"."since" < ${start} THEN ${new Date()} ELSE "ResultLookupAttempt"."since" END
      RETURNING "wrong"`;
    return rows[0].wrong;
  }

  // ---- exam cell -----------------------------------------------------------

  template() {
    return resultTemplate();
  }

  listAdmin() {
    return this.prisma.resultExam.findMany({ orderBy: { createdAt: 'desc' } });
  }

  /** Checks a file and saves nothing. */
  async check(file: UploadedResultFile | undefined, rounding: Rounding) {
    return this.report(await this.parse(file, rounding));
  }

  async upload(
    dto: UploadResultDto,
    file: UploadedResultFile | undefined,
    admin: RequestAdmin,
    requestId?: string,
    replace?: { id: number; version: number },
  ) {
    const key = this.dobKey();
    const parsed = await this.parse(file, dto.sgpaRounding);
    if (parsed.problems.length > 0) {
      return { saved: false, report: this.report(parsed), exam: null };
    }
    const sha = createHash('sha256').update(file!.buffer).digest('hex');
    const data = {
      title: dto.title,
      programme: dto.programme,
      semester: dto.semester,
      regulation: dto.regulation,
      examMonth: dto.examMonth,
      showMarks: dto.showMarks === 'true',
      sgpaRounding: dto.sgpaRounding,
      note: dto.note || null,
      fileName: file!.originalname.slice(0, 200),
      fileSha256: sha,
      studentCount: parsed.students.length,
      marksCount: parsed.marksCount,
      warnings: parsed.warnings,
      uploadedById: admin.id,
      uploadedByName: admin.name,
      uploadedAt: new Date(),
    };
    const exam = await this.prisma.$transaction(
      async (tx) => {
        let id: number;
        if (replace) {
          // Never the published one: withdraw it first, so the page and the file always agree.
          const changed = await tx.resultExam.updateMany({
            where: { id: replace.id, version: replace.version, status: { in: ['DRAFT', 'WITHDRAWN'] } },
            data: {
              ...data, status: 'DRAFT', publishedById: null, publishedByName: null,
              publishedAt: null, version: { increment: 1 },
            },
          });
          if (changed.count !== 1) throw this.stale();
          id = replace.id;
          await tx.resultStudent.deleteMany({ where: { examId: id } });
        } else {
          id = (await tx.resultExam.create({ data })).id;
        }
        for (let i = 0; i < parsed.students.length; i += 500) {
          await tx.resultStudent.createMany({
            data: parsed.students.slice(i, i + 500).map((s) => ({
              examId: id,
              htNo: s.htNo,
              dobHash: hashDob(key, s.htNo, s.dob),
              name: s.name,
              branch: s.branch,
              withheld: s.withheld,
              subjects: s.subjects as unknown as Prisma.InputJsonValue,
              sgpa: s.sgpa,
              cgpa: s.cgpa,
              backlogs: s.backlogs,
            })),
          });
        }
        return tx.resultExam.findUniqueOrThrow({ where: { id } });
      },
      { timeout: 120_000, maxWait: 10_000 },
    );
    await this.audit(admin, replace ? 'REPLACE' : 'CREATE', exam, requestId);
    return { saved: true, report: this.report(parsed), exam };
  }

  /** Students for the publisher to compare with the signed register: the extremes and some at random. */
  async sample(id: number) {
    await this.find(id);
    const picks = await this.prisma.$queryRaw<{ htNo: string }[]>`
      (SELECT "htNo" FROM "ResultStudent" WHERE "examId" = ${id} AND "sgpa" IS NOT NULL ORDER BY "sgpa" DESC, "htNo" LIMIT 1)
      UNION (SELECT "htNo" FROM "ResultStudent" WHERE "examId" = ${id} ORDER BY "backlogs" DESC, "htNo" LIMIT 1)
      UNION (SELECT "htNo" FROM (SELECT "htNo" FROM "ResultStudent" WHERE "examId" = ${id} ORDER BY random() LIMIT 4) r)`;
    return picks.map((p) => p.htNo);
  }

  async student(id: number, htNo: string, admin: RequestAdmin, requestId?: string) {
    const exam = await this.find(id);
    const ht = htNo.trim().toUpperCase();
    const s = HT_NO.test(ht)
      ? await this.prisma.resultStudent.findUnique({ where: { examId_htNo: { examId: id, htNo: ht } } })
      : null;
    if (!s) throw new NotFoundException(`${ht} is not in this result.`);
    await this.audit(admin, 'VIEW', exam, requestId, { htNo: ht });
    // The exam cell checks everything, also what the student will not see.
    return this.toResult({ ...exam, showMarks: true }, { ...s, withheld: false }, s.withheld);
  }

  async publish(id: number, dto: PublishResultDto, admin: RequestAdmin, requestId?: string) {
    const exam = await this.find(id);
    if (exam.uploadedById === admin.id) {
      throw new ForbiddenException('You uploaded this result, so another person must check and publish it.');
    }
    const checked = [...new Set(dto.checkedHtNos)];
    const found = await this.prisma.resultStudent.count({ where: { examId: id, htNo: { in: checked } } });
    if (checked.length < 3 || found !== checked.length) {
      throw new BadRequestException('Compare at least 3 students of this result with the signed register first.');
    }
    const actual = await this.prisma.resultStudent.count({ where: { examId: id } });
    if (actual !== exam.studentCount) {
      throw new ConflictException(`The file had ${exam.studentCount} students but ${actual} are saved. Upload the file again.`);
    }
    const changed = await this.prisma.resultExam.updateMany({
      where: { id, version: dto.version, status: 'DRAFT', uploadedById: { not: admin.id } },
      data: {
        status: 'PUBLISHED', publishedById: admin.id, publishedByName: admin.name,
        publishedAt: new Date(), version: { increment: 1 },
      },
    });
    if (changed.count !== 1) throw this.stale();
    const after = await this.find(id);
    await this.audit(admin, 'PUBLISH', after, requestId, { checkedHtNos: checked });
    return after;
  }

  async withdraw(id: number, dto: WithdrawResultDto, admin: RequestAdmin, requestId?: string) {
    await this.find(id);
    const changed = await this.prisma.resultExam.updateMany({
      where: { id, version: dto.version, status: 'PUBLISHED' },
      data: {
        status: 'WITHDRAWN', withdrawnByName: admin.name, withdrawnAt: new Date(),
        withdrawnReason: dto.reason, version: { increment: 1 },
      },
    });
    if (changed.count !== 1) throw this.stale();
    const after = await this.find(id);
    await this.audit(admin, 'UNPUBLISH', after, requestId, { reason: dto.reason });
    return after;
  }

  /** Only a draft that was never shown to anyone. */
  async removeDraft(id: number, version: number, admin: RequestAdmin, requestId?: string) {
    const exam = await this.find(id);
    const gone = await this.prisma.resultExam.deleteMany({
      where: { id, version, status: 'DRAFT', withdrawnAt: null },
    });
    if (gone.count !== 1) throw this.stale();
    await this.audit(admin, 'DELETE', exam, requestId);
    return { deleted: true };
  }

  // ---- helpers ---------------------------------------------------------------

  private dobKey(): string {
    const key = this.config.get<string>('RESULTS_DOB_KEY') ?? '';
    if (key.length < 32) {
      throw new ServiceUnavailableException(
        'Results are not set up on this server yet (RESULTS_DOB_KEY is missing).',
      );
    }
    return key;
  }

  private async parse(file: UploadedResultFile | undefined, rounding: Rounding): Promise<ParsedFile> {
    if (!file?.buffer?.length) throw new BadRequestException('Choose the filled results template.');
    return parseResultFile(file.buffer, rounding);
  }

  /** What the uploader looks at. The dates of birth are shown in words, so a swapped day and month is seen. */
  private report(p: ParsedFile) {
    const passed = p.students.filter((s) => s.backlogs === 0 && !s.subjects.some((x) => x.awaited)).length;
    return {
      ok: p.problems.length === 0,
      students: p.students.length,
      marks: p.marksCount,
      subjects: new Set(p.students.flatMap((s) => s.subjects.map((x) => x.code))).size,
      passedAll: passed,
      problems: p.problems,
      moreProblems: p.moreProblems,
      warnings: p.warnings,
      sample: p.students.slice(0, 5).map((s) => ({
        htNo: s.htNo,
        name: s.name,
        dob: s.dob
          ? new Date(`${s.dob}T00:00:00Z`).toLocaleDateString('en-GB', {
              day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
            })
          : '',
        sgpa: s.sgpa,
        subjects: s.subjects.length,
      })),
    };
  }

  private toResult(
    exam: ResultExam,
    s: Prisma.ResultStudentGetPayload<object>,
    heldForStudent?: boolean,
  ) {
    const subjects = s.subjects as unknown as SubjectResult[];
    return {
      exam: {
        id: exam.id, title: exam.title, programme: exam.programme, semester: exam.semester,
        regulation: exam.regulation, examMonth: exam.examMonth, showMarks: exam.showMarks,
        note: exam.note, publishedAt: exam.publishedAt,
      },
      student: { htNo: s.htNo, name: s.name, branch: s.branch },
      withheld: heldForStudent ?? s.withheld,
      ...(s.withheld
        ? { subjects: [], sgpa: null, cgpa: null, backlogs: null, malpractice: false }
        : {
            // Said separately: it must reach the page also when the marks are hidden.
            malpractice: subjects.some((x) => x.external === 'MP'),
            subjects: subjects.map((x) =>
              exam.showMarks ? x : { ...x, internal: null, external: null, total: null },
            ),
            sgpa: s.sgpa === null ? null : Number(s.sgpa).toFixed(2),
            cgpa: s.cgpa === null ? null : Number(s.cgpa).toFixed(2),
            backlogs: s.backlogs,
          }),
    };
  }

  private async find(id: number): Promise<ResultExam> {
    const exam = await this.prisma.resultExam.findUnique({ where: { id } });
    if (!exam) throw new NotFoundException(`Result ${id} not found`);
    return exam;
  }

  private stale() {
    return new ConflictException('This result was changed by someone else, or is not at this step any more. Reload the page.');
  }

  private audit(admin: RequestAdmin, action: AuditLogData['action'], exam: ResultExam, requestId?: string, extra: object = {}) {
    return this.auditLog.log({
      adminId: admin.id,
      adminName: admin.name,
      adminEmail: admin.email,
      action,
      module: AUDIT_MODULE,
      targetId: exam.id,
      details: {
        title: exam.title, status: exam.status, fileName: exam.fileName, fileSha256: exam.fileSha256,
        students: exam.studentCount, marks: exam.marksCount, ...extra,
      },
      requestId,
    });
  }
}
