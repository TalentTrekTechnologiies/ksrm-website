import * as ExcelJS from 'exceljs';
import {
  computeSgpa,
  gradeForMarks,
  GradeRow,
  HT_NO,
  mbaPassProblem,
  Programme,
  programmeOf,
  SgpaRule,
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
  'Max marks',
];
/** MBA: the college's own template, without its Date of birth. */
export const MBA_STUDENT_COLUMNS = ['HT No', 'Name', 'Branch', 'SGPA', 'Withheld'];
/** The college's own sheets have no Max marks. It is read when typed, for a subject that is not out of 100. */
const COLLEGE_MARK_COLUMNS = MARK_COLUMNS.slice(0, -1);
export const GRADE_COLUMNS = ['Grade', 'Grade points', 'Pass', 'From marks'];

/** Typed as the grade of a MOOC whose certificate has not come yet. */
const AWAITED = 'AWAITED';

type TemplateGrade = [string, number, string, number | null];

/** R23 UG. Edited in the file itself for another regulation. */
const R23_GRADES: TemplateGrade[] = [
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

/** R25 MBA: no grade E, everything below 50 is a fail. */
const MBA_GRADES: TemplateGrade[] = [
  ['S', 10, 'Yes', 90],
  ['A', 9, 'Yes', 80],
  ['B', 8, 'Yes', 70],
  ['C', 7, 'Yes', 60],
  ['D', 6, 'Yes', 50],
  ['F', 0, 'No', null],
  ['Ab', 0, 'No', null],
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

/** The letters the college prints in a marks column; a hyphen is the same as blank. */
const MARK_WORDS: Record<string, 'AB' | 'MP' | null> = { AB: 'AB', ABSENT: 'AB', MP: 'MP', '-': null, '\u2013': null, '\u2014': null };

/** A mark: a number, AB, MP or a hyphen. Any other letters are a typing mistake and are refused. */
function mark(c: Cell, name: string, max: number, fail: (m: string) => void): number | 'AB' | 'MP' | null | undefined {
  const word = text(c)?.toUpperCase();
  if (word !== undefined && Object.hasOwn(MARK_WORDS, word)) return MARK_WORDS[word];
  return num(c, name, 0, max, (m) => fail(m.endsWith('must be a number.') ? `${m} AB (absent), MP and a hyphen (-) can also be typed.` : m));
}

function yesNo(c: Cell): boolean | null {
  const t = text(c)?.toUpperCase();
  if (t === 'YES' || t === 'Y') return true;
  if (t === 'NO' || t === 'N') return false;
  return null;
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
  const found = columns.map((_, i) => text(read(sheet.getRow(1), i + 1))?.toLowerCase());
  if (columns.includes('SGPA')) {
    if (found.includes('date of birth')) {
      problems.add(name, 1, 'The Date of birth column is not used. Delete that whole column and upload the file again.');
      return null;
    }
  } else if (name === 'Students' && found[3] === 'sgpa') {
    problems.add(name, 1, 'This is the MBA template, or an older one. Choose MBA as the programme, or download the template of the programme chosen and copy the rows into it.');
    return null;
  } else if (found.some((f) => f === 'sgpa' || f === 'date of birth')) {
    problems.add(name, 1, 'This is an older template. SGPA is now worked out here, and the Date of birth, SGPA and CGPA columns are gone. Download the new template and copy the rows into it.');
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

/** MBA files made with the template before SGPA was added to it are still read. */
function studentColumns(wb: ExcelJS.Workbook, programme: Programme): string[] {
  if (programme !== 'MBA') return STUDENT_COLUMNS;
  const row = wb.getWorksheet('Students')?.getRow(1);
  const before = row && STUDENT_COLUMNS.every((want, i) => text(read(row, i + 1))?.toLowerCase() === want.toLowerCase());
  return before ? STUDENT_COLUMNS : MBA_STUDENT_COLUMNS;
}

/**
 * The SGPA typed in the file, as the sheet shows it: Excel may hold 8.785714 and show 8.79.
 * Null when blank, undefined when wrong.
 */
function typedSgpa(c: Cell, rule: SgpaRule, fail: (m: string) => void): number | null | undefined {
  if (c === null) return null;
  const n = typeof c === 'number' ? c : typeof c === 'string' && /^\d+(\.\d+)?$/.test(c) ? Number(c) : NaN;
  if (!Number.isFinite(n) || n < 0 || n > 10) {
    fail('SGPA must be a number from 0 to 10, or blank.');
    return undefined;
  }
  return (rule === 'TRUNCATE' ? Math.floor(n * 100 + 1e-6) : Math.round(n * 100 + 1e-6)) / 100;
}

export async function parseResultFile(
  file: Buffer,
  sgpaRule: SgpaRule,
  programme: Programme,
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
  const studentHeads = studentColumns(wb, programme);
  const studentSheet = sheetWith(wb, 'Students', studentHeads, problems);
  const marksHead = wb.getWorksheet('Marks')?.getRow(1);
  const maxMarksHead = marksHead && text(read(marksHead, MARK_COLUMNS.length));
  const markSheet = sheetWith(wb, 'Marks', maxMarksHead ? MARK_COLUMNS : COLLEGE_MARK_COLUMNS, problems);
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
  if (grades.size === 0) problems.add('Grades', 2, 'The grade table is empty. Type the one of the regulation book.');
  const gradeList = [...grades.values()];
  // Another programme's table would quietly turn fails into passes.
  const lowest = Math.min(...gradeList.filter((g) => g.pass && g.from !== null).map((g) => g.from!));
  if (programme === 'MBA' && gradeList.length > 0) {
    if (lowest < 50) problems.add('Grades', 1, `This is not an MBA grade table: it passes from ${lowest}, and MBA passes from 50. Use the MBA template.`);
    if (gradeList.some((g) => g.pass && g.points > 0 && g.from === null)) problems.add('Grades', 1, 'For MBA, every pass grade needs its From marks.');
  }
  if (programme === 'B.Tech' && lowest !== Infinity && lowest >= 50) {
    problems.add('Grades', 1, `This is not a B.Tech grade table: it passes from ${lowest}, and B.Tech passes from 40. Use the B.Tech template.`);
  }
  const checkMarks = gradeList.some((g) => g.pass && g.from !== null);

  // ---- Students ----------------------------------------------------------
  const students = new Map<string, StudentResult>();
  const typed = new Map<string, number>();
  const sgpaAt = studentHeads.indexOf('SGPA');
  const withheldAt = studentHeads.indexOf('Withheld');
  for (let r = 2; r <= studentSheet.rowCount; r++) {
    const row = studentSheet.getRow(r);
    if (blankRow(row, studentHeads.length)) continue;
    const fail = (m: string) => problems.add('Students', r, m);
    const cells = studentHeads.map((_, i) => read(row, i + 1));
    cells.forEach((c, i) => {
      if (c === FORMULA) fail(`${studentHeads[i]} has a formula; paste values only.`);
    });
    const htNo = (text(cells[0]) ?? '').toUpperCase();
    const name = text(cells[1]);
    if (!HT_NO.test(htNo)) fail(`"${htNo}" is not a hall ticket number.`);
    if (!name || name.length > 150) fail('Name is needed (up to 150 characters).');
    const withheld = cells[withheldAt] === null ? false : yesNo(cells[withheldAt]);
    if (withheld === null && cells[withheldAt] !== FORMULA) fail('Withheld must be Yes, No or blank.');
    const sgpa = sgpaAt < 0 || cells[sgpaAt] === FORMULA ? null : typedSgpa(cells[sgpaAt], sgpaRule, fail);
    if (students.has(htNo)) {
      fail(`${htNo} is also in row ${students.get(htNo)!.row}.`);
      continue;
    }
    if (!HT_NO.test(htNo)) continue;
    const really = programmeOf(htNo);
    if (really && really !== programme) fail(`${htNo} is ${really === 'MBA' ? 'an' : 'a'} ${really} number, but the programme chosen is ${programme}.`);
    if (typeof sgpa === 'number') typed.set(htNo, sgpa);
    students.set(htNo, {
      row: r,
      htNo,
      name: name ?? '',
      branch: text(cells[2]),
      sgpa: null,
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
  const subjectFacts = new Map<string, { title: string; credits: number; max: number; row: number }>();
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

    const internal = mark(cells[3], 'Internal', 200, fail);
    const external = mark(cells[4], 'External', 200, fail);
    const typedTotal = mark(cells[5], 'Total', 400, fail);
    // AB or MP as the total only repeats the external; the sheet prints it there again.
    if (typeof typedTotal === 'string' && external !== undefined && external !== typedTotal) {
      fail(`Total says ${typedTotal}, but External says ${external ?? 'nothing'}.`);
    }
    const total = typeof typedTotal === 'string' ? null : typedTotal;
    const points = num(cells[7], 'Grade points', 0, 10, fail);
    const credits = num(cells[8], 'Credits', 0, 30, fail);
    const gradeText = text(cells[6]);
    const mooc = cells[9] === null ? false : yesNo(cells[9]);
    if (mooc === null) fail('MOOC must be Yes, No or blank.');
    const givenMax = num(cells[10], 'Max marks', 1, 400, fail);
    const max = givenMax ?? 100;
    if (givenMax !== undefined && typeof total === 'number' && total > max) {
      fail(`Total ${total} is more than the maximum of ${max}.${givenMax === null ? ' Fill Max marks when the subject is not out of 100.' : ''}`);
    }
    if (mooc && ((internal !== null && internal !== undefined) || external !== null)) {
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
      givenMax === undefined || !grade || !title || !code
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
      const expected = gradeForMarks(total, gradeList, max);
      if (expected?.grade !== grade.grade) {
        fail(`Total ${total}${max === 100 ? '' : ` of ${max}`} gives ${expected ? `grade ${expected.grade}` : 'a fail'}, but this row says ${grade.grade}.`);
      }
    }
    if (programme === 'MBA' && grade.pass) {
      const notPassed = mbaPassProblem({ internal, external, total }, max);
      if (notPassed) fail(notPassed);
    }
    const facts = subjectFacts.get(code);
    if (!facts) {
      subjectFacts.set(code, { title, credits, max, row: r });
    } else {
      if (facts.title.toLowerCase() !== title.toLowerCase()) {
        fail(`${code} is "${facts.title}" in row ${facts.row}, but "${title}" here.`);
      }
      if (!sameTwoDecimals(facts.credits, credits)) {
        fail(`${code} has ${facts.credits} credits in row ${facts.row}, but ${credits} here.`);
      }
      // A MOOC certificate is out of 100 whatever the college's own exam is.
      if (!mooc && !sameTwoDecimals(facts.max, max)) {
        fail(`${code} is out of ${facts.max} in row ${facts.row}, but ${max} here.`);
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
  let withAwaited = 0;
  const creditsOf = new Map<string, Set<number>>();
  for (const s of students.values()) {
    s.backlogs = s.subjects.filter((x) => !x.pass && !x.awaited).length;
    const awaited = s.subjects.some((x) => x.awaited);
    if (awaited) withAwaited++;
    if (broken.has(s.htNo)) continue; // its rows are already listed
    if (s.subjects.length === 0) {
      problems.add('Students', s.row, `${s.htNo} has no rows in the Marks sheet.`);
      continue;
    }
    const credits = s.subjects.reduce((sum, x) => sum + Math.round(x.credits * 100), 0) / 100;
    const branch = s.branch ?? 'No branch';
    creditsOf.set(branch, (creditsOf.get(branch) ?? new Set()).add(credits));
    // The regulation re-issues the marks sheet when the MOOC result comes.
    s.sgpa = awaited || sgpaRule === 'NONE' ? null : computeSgpa(s.subjects, sgpaRule);
    // What students see is always worked out here; a different SGPA in the file means one of the two is wrong.
    const given = typed.get(s.htNo);
    if (given === undefined || sgpaRule === 'NONE') continue;
    if (awaited) {
      problems.add('Students', s.row, `${s.htNo} has a MOOC result awaited, so it has no SGPA yet. Leave SGPA blank.`);
    } else if (s.sgpa === null || !sameTwoDecimals(given, s.sgpa)) {
      problems.add('Students', s.row, `SGPA of ${s.htNo} is ${given.toFixed(2)} here, but the Marks sheet gives ${s.sgpa === null ? 'none' : s.sgpa.toFixed(2)}. Check its marks, grade points and credits.`);
    }
  }

  const warnings: string[] = [];
  if (sgpaRule === 'NONE') {
    warnings.push('No SGPA is shown, as chosen for a supplementary examination.');
  } else if (!problems.any) {
    // A wrong credit changes every SGPA of a branch and nothing else would show it.
    const list = [...creditsOf].sort(([a], [b]) => a.localeCompare(b))
      .map(([b, c]) => `${b} ${[...c].sort((x, y) => x - y).join(' or ')}`);
    warnings.push(`SGPA is worked out from the credits in the file. Compare the semester's total credits with the syllabus: ${list.join(', ')}.`);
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

export async function resultTemplate(programme: Programme): Promise<Buffer> {
  const mba = programme === 'MBA';
  const [table, filled] = mba
    ? [MBA_GRADES, 'the R25 MBA table is filled in']
    : programme === 'B.Tech'
      ? [R23_GRADES, 'R23 is filled in']
      : [[], 'type it from the regulation book'];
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
    widths.slice(0, columns.length).forEach((w, i) => (ws.getColumn(i + 1).width = w));
    return ws;
  };
  const help = wb.addWorksheet('How to fill');
  help.getColumn(1).width = 120;
  [
    `K.S.R.M. College of Engineering - semester results, ${programme}`,
    '',
    `Fill three sheets: Students (one row per student), Marks (one row per student per subject) and Grades (the regulation's grade table; ${filled}).`,
    'Do not change row 1 of any sheet. Paste values only: cells with formulas are refused.',
    mba
      ? 'Students > SGPA: type it, or leave it blank. It is also worked out from the credits and grade points of every subject (a failed subject counts with 0 points, a subject with 0 credits does not count), and a file with a different SGPA is refused.'
      : 'SGPA is not typed. It is worked out from the credits and grade points of every subject; a failed subject counts with 0 points, a subject with 0 credits does not count.',
    'Students > Withheld: Yes to show "withheld" instead of the marks.',
    'Marks > Internal, External and Total: a number, AB for absent, MP for malpractice, or a hyphen (-) or blank when there are no marks.',
    'Marks > Total: must be Internal + External, or AB / MP when External says the same. Grade points must match the Grades sheet. Credits: 0 for a non-credit subject.',
    'Marks > MOOC: Yes for a SWAYAM/NPTEL subject. Leave Internal and External blank; Total is the certificate marks out of 100. Certificate not received yet: type Awaited as the grade and leave Total blank; no SGPA is shown for that student until then.',
    mba
      ? 'Every subject is out of 100. Only for the project work: type the heading Max marks in column K of the Marks sheet, and 200 in the project work rows.'
      : 'Marks > Max marks: leave blank for 100. Type 50 for a summer or industry internship, 200 for the project work.',
    'Grades > From marks: the lowest percentage for each pass grade. Each grade is checked against its marks: 45 of 50 is 90.',
    ...(mba
      ? [
          'MBA pass: at least 50 in all and at least 24 of 60 in the end exam; in the project work 100 of 200, with at least 50 of 100 in the viva. A subject below that must have a fail grade, or the file is refused.',
          'Example, Students:  25XX1E0001 | Sample Student | MBA | 8.79 | No',
          'Example, Marks:  25XX1E0001 | 251E00101 | Management and Organisational Behaviour | 30 | 54 | 84 | A | 9 | 4 | No',
        ]
      : [
          'Example, Students:  23XX1A0501 | Sample Student | CSE | No',
          'Example, Marks:  23XX1A0501 | 23A05401 | Operating Systems | 26 | 58 | 84 | A | 9 | 3 | No | (blank)',
        ]),
  ].forEach((line, i) => {
    const row = help.addRow([line]);
    if (i === 0) row.font = { bold: true, size: 14 };
  });
  const students = mba
    ? sheet('Students', MBA_STUDENT_COLUMNS, [14, 34, 12, 9, 11])
    : sheet('Students', STUDENT_COLUMNS, [14, 34, 12, 11]);
  if (mba) students.getColumn(4).numFmt = '0.00';
  students.getColumn(1).numFmt = '@';
  const marks = sheet('Marks', mba ? COLLEGE_MARK_COLUMNS : MARK_COLUMNS, [14, 15, 44, 10, 10, 10, 15, 13, 10, 9, 11]);
  marks.getColumn(1).numFmt = '@';
  marks.getColumn(2).numFmt = '@';
  const grades = sheet('Grades', GRADE_COLUMNS, [16, 14, 10, 13]);
  table.forEach((g) => grades.addRow(g));
  // Yes/No lists. MOOC is per student and subject: one student may do a subject
  // through MOOCs while another writes the exam.
  const yesNoList: ExcelJS.DataValidation = {
    type: 'list', allowBlank: true, formulae: ['"Yes,No"'], showErrorMessage: true,
    errorTitle: 'Yes or No', error: 'Choose Yes or No.',
  };
  addList(students, mba ? 'E2:E10001' : 'D2:D10001', yesNoList);
  addList(marks, 'J2:J150001', yesNoList);
  return Buffer.from(await wb.xlsx.writeBuffer());
}
