import * as ExcelJS from 'exceljs';
import {
  computeSgpa,
  gradeForMarks,
  GradeRow,
  HT_NO,
  isoDate,
  parseDob,
  Rounding,
  sameTwoDecimals,
  StudentResult,
  SubjectResult,
  totalProblem,
} from './result-rules';

/**
 * The college's own results template, and the reader for it.
 *
 * Every problem in the file is listed with its sheet and row; one problem means
 * nothing is saved. Formulas are refused: what is checked must be exactly what
 * is shown to the student.
 */

export const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_STUDENTS = 10_000;
const MAX_MARKS = 150_000;
const MAX_PROBLEMS = 300;

export const STUDENT_COLUMNS = [
  'HT No',
  'Name',
  'Branch',
  'Date of birth',
  'SGPA',
  'CGPA',
  'Withheld',
];
export const MARK_COLUMNS = [
  'HT No',
  'Subject code',
  'Subject title',
  'Internal',
  'External',
  'Total',
  'Grade',
  'Grade points',
  'Credits',
  'MOOC',
];
export const GRADE_COLUMNS = ['Grade', 'Grade points', 'Pass', 'From marks'];

/** Typed as the grade of a MOOC whose certificate has not come yet. */
const AWAITED = 'AWAITED';

/** R23 UG. Edited in the file itself for another regulation. */
const R23_GRADES: [string, number, string, number | null][] = [
  ['S', 10, 'Yes', 90],
  ['A', 9, 'Yes', 80],
  ['B', 8, 'Yes', 70],
  ['C', 7, 'Yes', 60],
  ['D', 6, 'Yes', 50],
  ['E', 5, 'Yes', 40],
  ['F', 0, 'No', null],
  ['Ab', 0, 'No', null],
  ['Satisfactory', 0, 'Yes', null],
  ['Unsatisfactory', 0, 'No', null],
];

export interface Problem {
  sheet: string;
  row: number;
  message: string;
}

export interface ParsedFile {
  students: StudentResult[];
  grades: GradeRow[];
  marksCount: number;
  problems: Problem[];
  moreProblems: number;
  warnings: string[];
}

class Problems {
  readonly list: Problem[] = [];
  more = 0;
  add(sheet: string, row: number, message: string) {
    if (this.list.length < MAX_PROBLEMS) this.list.push({ sheet, row, message });
    else this.more++;
  }
  get any() {
    return this.list.length > 0;
  }
}

const FORMULA = Symbol('formula');
type Cell = string | number | Date | null | typeof FORMULA;

function read(row: ExcelJS.Row, column: number): Cell {
  const v = row.getCell(column).value as unknown;
  if (v === null || v === undefined) return null;
  if (typeof v === 'number' || v instanceof Date) return v;
  if (typeof v === 'string') return v.trim() === '' ? null : v.trim();
  if (typeof v === 'boolean') return v ? 'Yes' : 'No';
  if (typeof v === 'object') {
    const o = v as {
      formula?: unknown;
      sharedFormula?: unknown;
      richText?: { text: string }[];
      text?: unknown;
      error?: unknown;
    };
    if (o.formula !== undefined || o.sharedFormula !== undefined) return FORMULA;
    if (o.richText) return o.richText.map((t) => t.text).join('').trim() || null;
    if (typeof o.text === 'string') return o.text.trim() || null;
    if (o.error !== undefined) return String(o.error);
  }
  return FORMULA; // anything unknown is refused, never guessed
}

function text(c: Cell): string | null {
  if (c === null || c === FORMULA || c instanceof Date) return null;
  return String(c).replace(/\s+/g, ' ').trim();
}

function blankRow(row: ExcelJS.Row, columns: number): boolean {
  for (let c = 1; c <= columns; c++) if (read(row, c) !== null) return false;
  return true;
}

/** A number in range with at most two decimals, null when blank, undefined when wrong. */
function num(
  c: Cell,
  name: string,
  min: number,
  max: number,
  fail: (m: string) => void,
): number | null | undefined {
  if (c === null) return null;
  const n =
    typeof c === 'number'
      ? c
      : typeof c === 'string' && /^\d+(\.\d+)?$/.test(c)
        ? Number(c)
        : NaN;
  if (!Number.isFinite(n)) {
    fail(`${name} must be a number.`);
    return undefined;
  }
  // Excel stores 7.85 as 7.8499999999999996; that is still two decimals.
  if (Math.abs(n * 100 - Math.round(n * 100)) > 1e-6) {
    fail(`${name} ${n} has more than two decimals.`);
    return undefined;
  }
  const v = Math.round(n * 100) / 100;
  if (v < min || v > max) {
    fail(`${name} ${v} is not between ${min} and ${max}.`);
    return undefined;
  }
  return v;
}

function yesNo(c: Cell): boolean | null {
  const t = text(c)?.toUpperCase();
  if (t === 'YES' || t === 'Y') return true;
  if (t === 'NO' || t === 'N') return false;
  return null;
}

function dob(c: Cell): string | null {
  if (c instanceof Date) {
    return isoDate(c.getUTCFullYear(), c.getUTCMonth() + 1, c.getUTCDate());
  }
  return typeof c === 'string' ? parseDob(c) : null;
}

function sheetWith(
  wb: ExcelJS.Workbook,
  name: string,
  columns: string[],
  problems: Problems,
): ExcelJS.Worksheet | null {
  const sheet = wb.getWorksheet(name);
  if (!sheet) {
    problems.add(name, 1, `The sheet "${name}" is missing. Use the template.`);
    return null;
  }
  let ok = true;
  columns.forEach((want, i) => {
    const found = text(read(sheet.getRow(1), i + 1)) ?? '';
    if (found.toLowerCase() !== want.toLowerCase()) {
      ok = false;
      problems.add(name, 1, `Column ${i + 1} must be "${want}" (found "${found}"). Do not change row 1.`);
    }
  });
  return ok ? sheet : null;
}

export async function parseResultFile(
  file: Buffer,
  rounding: Rounding,
): Promise<ParsedFile> {
  const problems = new Problems();
  const done = (
    students: StudentResult[] = [],
    grades: GradeRow[] = [],
    marksCount = 0,
    warnings: string[] = [],
  ): ParsedFile => ({
    students,
    grades,
    marksCount,
    problems: problems.list,
    moreProblems: problems.more,
    warnings,
  });

  // An .xlsx file is a zip: it starts with "PK". Judged by content, not by name.
  if (file.length < 4 || file[0] !== 0x50 || file[1] !== 0x4b) {
    problems.add('File', 0, 'Upload the results template as .xlsx (not .xls, .csv or PDF).');
    return done();
  }
  const wb = new ExcelJS.Workbook();
  try {
    // Drop-downs and colours are not data. exceljs expands a drop-down on a whole
    // column into a million cells, which would stop the website while it reads.
    await wb.xlsx.load(file as unknown as ArrayBuffer, {
      ignoreNodes: ['dataValidations', 'conditionalFormatting', 'extLst'],
    } as Partial<ExcelJS.XlsxReadOptions>);
  } catch {
    problems.add('File', 0, 'The file could not be read as an Excel workbook. Use the template.');
    return done();
  }

  const gradeSheet = sheetWith(wb, 'Grades', GRADE_COLUMNS, problems);
  const studentSheet = sheetWith(wb, 'Students', STUDENT_COLUMNS, problems);
  const markSheet = sheetWith(wb, 'Marks', MARK_COLUMNS, problems);
  if (!gradeSheet || !studentSheet || !markSheet) return done();
  if (studentSheet.rowCount > MAX_STUDENTS + 1 || markSheet.rowCount > MAX_MARKS + 1) {
    problems.add('File', 0, `At most ${MAX_STUDENTS} students and ${MAX_MARKS} marks rows in one file.`);
    return done();
  }

  // ---- Grades ------------------------------------------------------------
  const grades = new Map<string, GradeRow>();
  for (let r = 2; r <= gradeSheet.rowCount; r++) {
    const row = gradeSheet.getRow(r);
    if (blankRow(row, GRADE_COLUMNS.length)) continue;
    const fail = (m: string) => problems.add('Grades', r, m);
    const grade = text(read(row, 1));
    const points = num(read(row, 2), 'Grade points', 0, 10, fail);
    const pass = yesNo(read(row, 3));
    const from = num(read(row, 4), 'From marks', 0, 100, fail);
    if (!grade || grade.length > 20) fail('Grade is needed (up to 20 characters).');
    if (grade?.toUpperCase() === AWAITED) fail('"Awaited" is not a grade; it is only typed for a MOOC in the Marks sheet.');
    if (points === null) fail('Grade points are needed.');
    if (pass === null) fail('Pass must be Yes or No.');
    if (!grade || points === null || points === undefined || pass === null) continue;
    if (grades.has(grade.toUpperCase())) fail(`Grade ${grade} is entered twice.`);
    grades.set(grade.toUpperCase(), { grade, points, pass, from: from ?? null });
  }
  if (grades.size === 0) problems.add('Grades', 2, 'The grade table is empty.');
  const gradeList = [...grades.values()];
  const checkMarks = gradeList.some((g) => g.pass && g.from !== null);

  // ---- Students ----------------------------------------------------------
  const students = new Map<string, StudentResult>();
  for (let r = 2; r <= studentSheet.rowCount; r++) {
    const row = studentSheet.getRow(r);
    if (blankRow(row, STUDENT_COLUMNS.length)) continue;
    const fail = (m: string) => problems.add('Students', r, m);
    const cells = STUDENT_COLUMNS.map((_, i) => read(row, i + 1));
    cells.forEach((c, i) => {
      if (c === FORMULA) fail(`${STUDENT_COLUMNS[i]} has a formula; paste values only.`);
    });
    const htNo = (text(cells[0]) ?? '').toUpperCase();
    const name = text(cells[1]);
    const born = dob(cells[3]);
    if (!HT_NO.test(htNo)) fail(`"${htNo}" is not a hall ticket number.`);
    if (!name || name.length > 150) fail('Name is needed (up to 150 characters).');
    if (!born) {
      fail('Date of birth must be a date, like 19-07-2005 (day first).');
    } else {
      const year = Number(born.slice(0, 4));
      if (year < 1950 || year > new Date().getUTCFullYear() - 14) {
        fail(`Date of birth year ${year} cannot be right.`);
      }
    }
    const sgpa = cells[4] === FORMULA ? undefined : num(cells[4], 'SGPA', 0, 10, fail);
    const cgpa = cells[5] === FORMULA ? undefined : num(cells[5], 'CGPA', 0, 10, fail);
    const withheld = cells[6] === null ? false : yesNo(cells[6]);
    if (withheld === null && cells[6] !== FORMULA) fail('Withheld must be Yes, No or blank.');
    if (students.has(htNo)) {
      fail(`${htNo} is also in row ${students.get(htNo)!.row}.`);
      continue;
    }
    if (!HT_NO.test(htNo)) continue;
    students.set(htNo, {
      row: r,
      htNo,
      name: name ?? '',
      branch: text(cells[2]),
      dob: born ?? '',
      sgpa: sgpa ?? null,
      cgpa: cgpa ?? null,
      withheld: withheld ?? false,
      subjects: [],
      backlogs: 0,
    });
  }
  if (students.size === 0) problems.add('Students', 2, 'There are no students in the file.');

  // ---- Marks -------------------------------------------------------------
  let marksCount = 0;
  const seen = new Map<string, number>();
  // One subject code must mean the same subject for everyone.
  const subjectFacts = new Map<string, { title: string; credits: number; row: number }>();
  const broken = new Set<string>();
  for (let r = 2; r <= markSheet.rowCount; r++) {
    const row = markSheet.getRow(r);
    if (blankRow(row, MARK_COLUMNS.length)) continue;
    marksCount++;
    const cells = MARK_COLUMNS.map((_, i) => read(row, i + 1));
    const htNo = (text(cells[0]) ?? '').toUpperCase();
    const fail = (m: string) => {
      problems.add('Marks', r, m);
      broken.add(htNo);
    };
    cells.forEach((c, i) => {
      if (c === FORMULA) fail(`${MARK_COLUMNS[i]} has a formula; paste values only.`);
    });
    if (cells.includes(FORMULA)) continue;
    const student = students.get(htNo);
    if (!student) {
      fail(`${htNo || 'Blank HT No'} is not in the Students sheet.`);
      continue;
    }
    const code = (text(cells[1]) ?? '').toUpperCase();
    const title = text(cells[2]);
    if (!/^[A-Z0-9][A-Z0-9-]{0,19}$/.test(code)) fail(`"${code}" is not a subject code.`);
    if (!title || title.length > 200) fail('Subject title is needed (up to 200 characters).');
    const first = seen.get(`${htNo}|${code}`);
    if (first) fail(`${htNo} already has ${code} in row ${first}.`);
    seen.set(`${htNo}|${code}`, r);

    const internal = num(cells[3], 'Internal', 0, 200, fail);
    const special = text(cells[4])?.toUpperCase();
    const external =
      special === 'AB' || special === 'MP'
        ? special
        : num(cells[4], 'External', 0, 200, (m) => fail(`${m} Use a number, AB (absent) or MP.`));
    const total = num(cells[5], 'Total', 0, 400, fail);
    const points = num(cells[7], 'Grade points', 0, 10, fail);
    const credits = num(cells[8], 'Credits', 0, 30, fail);
    const gradeText = text(cells[6]);
    const mooc = cells[9] === null ? false : yesNo(cells[9]);
    if (mooc === null) fail('MOOC must be Yes, No or blank.');
    if (mooc && (typeof internal === 'number' || external !== null)) {
      fail('A MOOC has no internal or external marks of the college. Leave both blank; put the certificate marks in Total.');
    }
    if (gradeText?.toUpperCase() === AWAITED) {
      if (!mooc) fail('Only a MOOC can be "Awaited".');
      if (credits === null) fail('Credits are needed.');
      if (total !== null || (points !== null && points !== 0)) fail('An awaited MOOC has no marks or grade points yet.');
      if (!title || !code || typeof credits !== 'number' || !mooc) continue;
      student.subjects.push({
        code, title, internal: null, external: null, total: null,
        grade: 'Awaited', points: 0, credits, pass: false, mooc: true, awaited: true,
      });
      continue;
    }
    const grade = gradeText ? grades.get(gradeText.toUpperCase()) : undefined;
    if (!gradeText) fail('Grade is needed.');
    else if (!grade) fail(`Grade ${gradeText} is not in the Grades sheet.`);
    if (points === null) fail('Grade points are needed.');
    if (credits === null) fail('Credits are needed (0 for a non-credit subject).');
    if (
      internal === undefined || external === undefined || total === undefined ||
      points === null || points === undefined || credits === null || credits === undefined ||
      !grade || !title || !code
    ) {
      broken.add(htNo);
      continue;
    }
    if (!sameTwoDecimals(points, grade.points)) {
      fail(`Grade ${grade.grade} is ${grade.points} points in the Grades sheet, but this row says ${points}.`);
    }
    if ((external === 'AB' || external === 'MP') && grade.pass) {
      fail(`External is ${external}, but grade ${grade.grade} is a pass.`);
    }
    const wrongTotal = totalProblem({ internal, external, total });
    if (wrongTotal) fail(wrongTotal);
    // Marks and grade must agree. A fail with 40 or more is possible (the end
    // exam has its own minimum), so only pass grades are looked up.
    if (grade.pass && grade.from !== null && total !== null) {
      const expected = gradeForMarks(total, gradeList);
      if (expected?.grade !== grade.grade) {
        fail(`Total ${total} gives ${expected ? `grade ${expected.grade}` : 'a fail'}, but this row says ${grade.grade}.`);
      }
    }
    const facts = subjectFacts.get(code);
    if (!facts) {
      subjectFacts.set(code, { title, credits, row: r });
    } else {
      if (facts.title.toLowerCase() !== title.toLowerCase()) {
        fail(`${code} is "${facts.title}" in row ${facts.row}, but "${title}" here.`);
      }
      if (!sameTwoDecimals(facts.credits, credits)) {
        fail(`${code} has ${facts.credits} credits in row ${facts.row}, but ${credits} here.`);
      }
    }
    const subject: SubjectResult = {
      code, title, internal, external, total,
      grade: grade.grade, points, credits, pass: grade.pass,
      mooc: mooc ?? false, awaited: false,
    };
    student.subjects.push(subject);
  }

  // ---- Each student as a whole -------------------------------------------
  let blankSgpa = 0;
  let blankSgpaAllPassed = 0;
  let withCgpa = 0;
  let withAwaited = 0;
  let mismatches = 0;
  let mismatchesOtherWay = 0;
  const other: Rounding = rounding === 'HALF_UP' ? 'TRUNCATE' : 'HALF_UP';
  for (const s of students.values()) {
    s.backlogs = s.subjects.filter((x) => !x.pass && !x.awaited).length;
    const awaited = s.subjects.some((x) => x.awaited);
    if (awaited) withAwaited++;
    if (s.cgpa !== null) withCgpa++;
    if (broken.has(s.htNo)) continue; // its rows are already listed
    if (s.subjects.length === 0) {
      problems.add('Students', s.row, `${s.htNo} has no rows in the Marks sheet.`);
      continue;
    }
    if (awaited) {
      // The regulation re-issues the marks sheet when the MOOC result comes.
      if (s.sgpa !== null) problems.add('Students', s.row, `${s.htNo} has a MOOC awaited, so SGPA must be blank.`);
      continue;
    }
    if (s.sgpa === null) {
      blankSgpa++;
      if (s.backlogs === 0) blankSgpaAllPassed++;
      continue;
    }
    const ours = computeSgpa(s.subjects, rounding);
    if (ours === null || !sameTwoDecimals(ours, s.sgpa)) {
      mismatches++;
      const otherWay = computeSgpa(s.subjects, other);
      if (otherWay !== null && sameTwoDecimals(otherWay, s.sgpa)) mismatchesOtherWay++;
      problems.add(
        'Students', s.row,
        `${s.htNo}: SGPA says ${s.sgpa.toFixed(2)}, but the marks give ${ours === null ? 'none' : ours.toFixed(2)}.`,
      );
    }
  }
  if (mismatches > 0 && mismatches === mismatchesOtherWay) {
    problems.add(
      'Students', 0,
      `Every SGPA difference disappears with the other rounding (${other === 'TRUNCATE' ? 'cut to two decimals' : 'nearest'}). Check the regulation and choose that rounding if it is right.`,
    );
  }

  const warnings: string[] = [];
  if (blankSgpaAllPassed > 0) {
    warnings.push(`${blankSgpaAllPassed} student(s) passed every subject but have no SGPA in the file. The page will show no SGPA for them.`);
  }
  if (blankSgpa - blankSgpaAllPassed > 0) {
    warnings.push(`${blankSgpa - blankSgpaAllPassed} student(s) with backlogs have no SGPA in the file. The page will show no SGPA for them.`);
  }
  if (withCgpa > 0) {
    warnings.push(`CGPA of ${withCgpa} student(s) is shown as given. It needs the earlier semesters, so it cannot be checked here.`);
  }
  if (withAwaited > 0) {
    warnings.push(`${withAwaited} student(s) have a MOOC result awaited: no SGPA is shown for them until a new file is published.`);
  }
  if (!checkMarks) {
    warnings.push('The Grades sheet has no "From marks", so grades were not checked against the marks.');
  }
  const held = [...students.values()].filter((s) => s.withheld).length;
  if (held > 0) warnings.push(`${held} result(s) are withheld: those students see only "withheld", no marks.`);

  return done([...students.values()], [...grades.values()], marksCount, warnings);
}

/** One rule for the whole range; exceljs has this but leaves it out of its types. */
function addList(ws: ExcelJS.Worksheet, range: string, rule: ExcelJS.DataValidation) {
  (
    ws as unknown as {
      dataValidations: { add(range: string, rule: ExcelJS.DataValidation): void };
    }
  ).dataValidations.add(range, rule);
}

export async function resultTemplate(): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  const bold = { bold: true, color: { argb: 'FFFFFFFF' } };
  const head: ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2B3490' } };
  const sheet = (name: string, columns: string[], widths: number[]) => {
    const ws = wb.addWorksheet(name, { views: [{ state: 'frozen', ySplit: 1 }] });
    ws.addRow(columns);
    ws.getRow(1).eachCell((c) => {
      c.font = bold;
      c.fill = head;
    });
    widths.forEach((w, i) => (ws.getColumn(i + 1).width = w));
    return ws;
  };
  const help = wb.addWorksheet('How to fill');
  help.getColumn(1).width = 120;
  [
    'K.S.R.M. College of Engineering - semester results',
    '',
    'Fill three sheets: Students (one row per student), Marks (one row per student per subject) and Grades (the regulation\'s grade table; R23 is filled in).',
    'Do not change row 1 of any sheet. Paste values only: cells with formulas are refused.',
    'Students > Date of birth: day first, like 19-07-2005. The student types it to see the result. It is not shown on the page.',
    'Students > SGPA: as calculated by the exam cell. The website works it out again from the marks; one difference and nothing is saved. Leave it blank if the college gives no SGPA (for example with backlogs).',
    'Students > CGPA: optional, shown as given.',
    'Students > Withheld: Yes to show "withheld" instead of the marks.',
    'Marks > External: a number, AB for absent, MP for malpractice, or blank when there is no external exam.',
    'Marks > Total: must be Internal + External. Grade points must match the Grades sheet. Credits: 0 for a non-credit subject.',
    'Marks > MOOC: Yes for a SWAYAM/NPTEL subject. Leave Internal and External blank; Total is the certificate marks out of 100. Certificate not received yet: type Awaited as the grade, and leave Total and the student\'s SGPA blank.',
    'Grades > From marks: the lowest marks (of 100) for each pass grade. Each grade is checked against its marks.',
    'Example, Students:  23XX1A0501 | Sample Student | CSE | 19-07-2005 | 8.40 | 8.12 | No',
    'Example, Marks:  23XX1A0501 | 23A05401 | Operating Systems | 26 | 58 | 84 | A | 9 | 3 | No',
  ].forEach((line, i) => {
    const row = help.addRow([line]);
    if (i === 0) row.font = { bold: true, size: 14 };
  });
  const students = sheet('Students', STUDENT_COLUMNS, [14, 34, 12, 16, 9, 9, 11]);
  students.getColumn(1).numFmt = '@';
  students.getColumn(4).numFmt = 'dd-mm-yyyy';
  const marks = sheet('Marks', MARK_COLUMNS, [14, 15, 44, 10, 10, 10, 15, 13, 10, 9]);
  marks.getColumn(1).numFmt = '@';
  marks.getColumn(2).numFmt = '@';
  const grades = sheet('Grades', GRADE_COLUMNS, [16, 14, 10, 13]);
  R23_GRADES.forEach((g) => grades.addRow(g));
  // Yes/No lists. MOOC is per student and subject: one student may do a subject
  // through MOOCs while another writes the exam.
  const yesNoList: ExcelJS.DataValidation = {
    type: 'list', allowBlank: true, formulae: ['"Yes,No"'], showErrorMessage: true,
    errorTitle: 'Yes or No', error: 'Choose Yes or No.',
  };
  addList(students, 'G2:G10001', yesNoList);
  addList(marks, 'J2:J150001', yesNoList);
  return Buffer.from(await wb.xlsx.writeBuffer());
}
