import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, ResultExam } from '@prisma/client';
import { createHash } from 'crypto';
import { AuditLogData, AuditLogService } from '../audit-log/audit-log.service';
import { RequestAdmin } from '../homepage/types';
import { PrismaService } from '../prisma/prisma.service';
import {
  CheckResultDto,
  LookupResultDto,
  PublishResultDto,
  StudentsQuery,
  UploadResultDto,
  WithdrawResultDto,
} from './dto/exam-results.dto';
import { ParsedFile, parseResultFile, resultTemplate } from './result-excel';
import { Programme, SubjectResult, titleNames } from './result-rules';

const AUDIT_MODULE = 'exam_results';
const STUDENTS_A_PAGE = 25;

export interface UploadedResultFile {
  originalname: string;
  buffer: Buffer;
}

/**
 * Semester results on the college's own website.
 *
 * - One role does everything, and publishing asks for nothing else: the college decided both
 *   on 11 December 2026. The checks of the file are all that stands before it.
 * - A published result is never edited. It is withdrawn, the corrected file is
 *   uploaded, and published again.
 * - No student's marks ever go into the audit log.
 * - A hall ticket number alone shows a result, so anyone who knows the number can see
 *   it. Decided on 7 December 2026; until then the date of birth was asked too.
 */
@Injectable()
export class ExamResultsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLog: AuditLogService,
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
    const exam = await this.prisma.resultExam.findFirst({
      where: { id: examId, status: 'PUBLISHED' },
    });
    if (!exam) throw new NotFoundException('This result is not available.');

    const student = await this.prisma.resultStudent.findUnique({
      where: { examId_htNo: { examId, htNo: dto.htNo } },
    });
    if (!student) {
      throw new NotFoundException('No result found for this hall ticket number. Check it, or contact the exam cell.');
    }
    return this.toResult(exam, student);
  }

  // ---- exam cell -----------------------------------------------------------

  template(programme: Programme) {
    return resultTemplate(programme);
  }

  listAdmin() {
    return this.prisma.resultExam.findMany({ orderBy: { createdAt: 'desc' } });
  }

  /** Checks a file and saves nothing. */
  async check(file: UploadedResultFile | undefined, dto: CheckResultDto) {
    return this.report(await this.parse(file, dto));
  }

  async upload(
    dto: UploadResultDto,
    file: UploadedResultFile | undefined,
    admin: RequestAdmin,
    requestId?: string,
    replace?: { id: number; version: number },
  ) {
    if (!titleNames(dto.title, dto.programme)) {
      throw new BadRequestException(`Nothing was saved. Write ${dto.programme} in the title and no other programme: students choose their result by the title.`);
    }
    const parsed = await this.parse(file, dto);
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
        await this.refuseSameTitle(tx, dto.title, replace?.id);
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
              name: s.name,
              branch: s.branch,
              withheld: s.withheld,
              subjects: s.subjects as unknown as Prisma.InputJsonValue,
              sgpa: s.sgpa,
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

  /**
   * What was saved from the file, in the order of the file, with the SGPA worked out here: the
   * exam cell lays it next to its Excel sheet. Withheld results too, marked as such.
   */
  async students(id: number, { page, branch, search }: StudentsQuery, admin: RequestAdmin, requestId?: string) {
    const exam = await this.find(id);
    const where = { examId: id, ...(branch && { branch }), ...(search && { htNo: { contains: search } }) };
    const [total, rows, branches] = await Promise.all([
      this.prisma.resultStudent.count({ where }),
      this.prisma.resultStudent.findMany({ where, orderBy: { id: 'asc' }, skip: (page - 1) * STUDENTS_A_PAGE, take: STUDENTS_A_PAGE }),
      this.prisma.resultStudent.findMany({ where: { examId: id, branch: { not: null } }, distinct: ['branch'], select: { branch: true }, orderBy: { branch: 'asc' } }),
    ]);
    await this.audit(admin, 'VIEW', exam, requestId, { page, ...(branch && { branch }), ...(search && { search }) });
    return {
      total,
      pageSize: STUDENTS_A_PAGE,
      branches: branches.map((b) => b.branch),
      students: rows.map((s) => ({
        htNo: s.htNo, name: s.name, branch: s.branch, withheld: s.withheld, backlogs: s.backlogs,
        sgpa: s.sgpa === null ? null : Number(s.sgpa).toFixed(2),
        subjects: s.subjects as unknown as SubjectResult[],
      })),
    };
  }

  async publish(id: number, dto: PublishResultDto, admin: RequestAdmin, requestId?: string) {
    const exam = await this.find(id);
    const actual = await this.prisma.resultStudent.count({ where: { examId: id } });
    if (actual !== exam.studentCount) {
      throw new ConflictException(`The file had ${exam.studentCount} students but ${actual} are saved. Upload the file again.`);
    }
    const changed = await this.prisma.resultExam.updateMany({
      where: { id, version: dto.version, status: 'DRAFT' },
      data: {
        status: 'PUBLISHED', publishedById: admin.id, publishedByName: admin.name,
        publishedAt: new Date(), version: { increment: 1 },
      },
    });
    if (changed.count !== 1) throw this.stale();
    const after = await this.find(id);
    await this.audit(admin, 'PUBLISH', after, requestId, { uploadedBy: after.uploadedByName });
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

  private async parse(file: UploadedResultFile | undefined, dto: CheckResultDto): Promise<ParsedFile> {
    if (!file?.buffer?.length) throw new BadRequestException('Choose the filled results template.');
    return parseResultFile(file.buffer, dto.sgpaRounding, dto.programme);
  }

  /** What the uploader looks at. */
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
    };
  }

  private toResult(
    exam: ResultExam,
    s: Prisma.ResultStudentGetPayload<object>,
  ) {
    const subjects = s.subjects as unknown as SubjectResult[];
    return {
      exam: {
        id: exam.id, title: exam.title, programme: exam.programme, semester: exam.semester,
        regulation: exam.regulation, examMonth: exam.examMonth, showMarks: exam.showMarks,
        note: exam.note, publishedAt: exam.publishedAt,
      },
      student: { htNo: s.htNo, name: s.name, branch: s.branch },
      withheld: s.withheld,
      ...(s.withheld
        ? { subjects: [], sgpa: null, backlogs: null, malpractice: false }
        : {
            // Said separately: it must reach the page also when the marks are hidden.
            malpractice: subjects.some((x) => x.external === 'MP'),
            subjects: subjects.map((x) =>
              exam.showMarks ? x : { ...x, internal: null, external: null, total: null },
            ),
            sgpa: s.sgpa === null ? null : Number(s.sgpa).toFixed(2),
            backlogs: s.backlogs,
          }),
    };
  }

  /**
   * One title, one result: students could not tell two with the same title apart, and the same
   * file uploaded twice would be published twice. Small letters and extra spaces do not count.
   */
  private async refuseSameTitle(tx: Prisma.TransactionClient, title: string, except = 0) {
    // One upload at a time, so a double click cannot pass this check twice.
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(727201)`;
    const same = await tx.$queryRaw<{ status: string }[]>`
      SELECT "status"::text AS "status" FROM "ResultExam"
      WHERE lower(regexp_replace("title", '[[:space:]]+', ' ', 'g')) = lower(regexp_replace(${title}::text, '[[:space:]]+', ' ', 'g'))
        AND "id" <> ${except}
      ORDER BY "status" = 'PUBLISHED' DESC LIMIT 1`;
    if (same.length === 0) return;
    const state = { DRAFT: 'saved as a draft', PUBLISHED: 'published', WITHDRAWN: 'in the list, withdrawn' }[same[0].status];
    const next = same[0].status === 'PUBLISHED' ? 'To correct it, withdraw it first and then use "Upload corrected file".' : 'To correct it, use "Upload corrected file" next to it.';
    throw new ConflictException(`Nothing was saved. A result with this title is already ${state}. ${next} For another examination, change the title.`);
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
