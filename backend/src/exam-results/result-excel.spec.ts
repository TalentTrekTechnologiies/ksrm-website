import * as ExcelJS from 'exceljs';
import { parseResultFile, resultTemplate } from './result-excel';
import {
  computeSgpa,
  gradeForMarks,
  hashDob,
  parseDob,
  Rounding,
  sameHash,
} from './result-rules';

/** All made up. Hall ticket numbers use the college code ZZ, which no college has. */
jest.setTimeout(60_000);

type Row = (string | number | Date | null | { formula: string; result: number })[];

const GOOD_STUDENTS: Row[] = [
  ['23ZZ1A0501', 'Sample One', 'CSE', '19-07-2005', 8.4, 8.12, 'No'],
  ['23ZZ1A0502', 'Sample Two', 'CSE', new Date(Date.UTC(2005, 0, 2)), 3.2, null, null],
];
const GOOD_MARKS: Row[] = [
  ['23ZZ1A0501', '23A05401', 'Operating Systems', 26, 58, 84, 'A', 9, 3, 'No'],
  ['23ZZ1A0501', '23A05402', 'Databases', 22, 53, 75, 'B', 8, 3, null],
  ['23ZZ1A0501', '23A05451', 'OS Lab', 28, 55, 83, 'A', 9, 1.5, null],
  ['23ZZ1A0501', '23A05499', 'Environmental Science', 25, null, 25, 'Satisfactory', 0, 0, null],
  ['23ZZ1A0502', '23A05401', 'Operating Systems', 20, 'AB', 20, 'Ab', 0, 3, null],
  ['23ZZ1A0502', '23A05402', 'Databases', 20, 41, 61, 'C', 7, 3, null],
  ['23ZZ1A0502', '23A05451', 'OS Lab', 20, 40, 60, 'C', 7, 1.5, null],
];

async function file(students: Row[], marks: Row[], change?: (wb: ExcelJS.Workbook) => void) {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load((await resultTemplate()) as unknown as ArrayBuffer, {
    ignoreNodes: ['dataValidations'],
  } as never);
  const put = (name: string, rows: Row[]) =>
    rows.forEach((row, r) =>
      row.forEach((v, c) => (wb.getWorksheet(name)!.getCell(r + 2, c + 1).value = v as ExcelJS.CellValue)),
    );
  put('Students', students);
  put('Marks', marks);
  change?.(wb);
  return Buffer.from(await wb.xlsx.writeBuffer());
}

const withSgpa = (a: number | null, b: number | null): Row[] => [
  [...GOOD_STUDENTS[0].slice(0, 4), a, ...GOOD_STUDENTS[0].slice(5)],
  [...GOOD_STUDENTS[1].slice(0, 4), b, ...GOOD_STUDENTS[1].slice(5)],
];
// (3x9 + 3x8 + 1.5x9) / 7.5 = 8.60;  (0 + 3x7 + 1.5x7) / 7.5 = 4.20
const STUDENTS = withSgpa(8.6, 4.2);

async function problemsOf(students: Row[], marks: Row[], rounding: Rounding = 'HALF_UP', change?: (wb: ExcelJS.Workbook) => void) {
  const p = await parseResultFile(await file(students, marks, change), rounding);
  return p.problems.map((x) => `${x.sheet} ${x.row}: ${x.message}`);
}

const changed = (rows: Row[], r: number, c: number, v: Row[number]): Row[] =>
  rows.map((row, i) => (i === r ? row.map((x, j) => (j === c ? v : x)) : row));

describe('result rules', () => {
  it('works out SGPA as the R23 book says: failed subjects count with 0, two decimals', () => {
    const s = (credits: number, points: number) => ({ credits, points });
    expect(computeSgpa([s(3, 9), s(3, 8), s(1.5, 9)], 'HALF_UP')).toBe(8.6);
    expect(computeSgpa([s(3, 0), s(3, 7), s(1.5, 7)], 'HALF_UP')).toBe(4.2);
    // 25/3 = 8.333, 26/3 = 8.667, exactly half: 8.125 -> 8.13
    expect(computeSgpa([s(1, 8), s(1, 8), s(1, 9)], 'HALF_UP')).toBe(8.33);
    expect(computeSgpa([s(1, 8), s(1, 9), s(1, 9)], 'HALF_UP')).toBe(8.67);
    expect(computeSgpa([s(1, 8), s(1, 9), s(1, 9)], 'TRUNCATE')).toBe(8.66);
    expect(computeSgpa([s(7, 8), s(1, 9)], 'HALF_UP')).toBe(8.13);
    expect(computeSgpa([s(0, 0)], 'HALF_UP')).toBeNull();
  });

  it('looks a grade up after rounding the marks up', () => {
    const g = [
      { grade: 'S', points: 10, pass: true, from: 90 },
      { grade: 'A', points: 9, pass: true, from: 80 },
      { grade: 'E', points: 5, pass: true, from: 40 },
      { grade: 'F', points: 0, pass: false, from: null },
    ];
    expect(gradeForMarks(90, g)?.grade).toBe('S');
    expect(gradeForMarks(89, g)?.grade).toBe('A');
    expect(gradeForMarks(79.1, g)?.grade).toBe('A');
    expect(gradeForMarks(39, g)).toBeNull();
  });

  it('reads a date of birth day first and refuses dates that do not exist', () => {
    expect(parseDob('02-01-2005')).toBe('2005-01-02');
    expect(parseDob('2/1/2005')).toBe('2005-01-02');
    expect(parseDob('31-02-2005')).toBeNull();
    expect(parseDob('2005-01-02')).toBeNull();
  });

  it('keeps only a keyed hash of the date of birth', () => {
    const h = hashDob('k'.repeat(32), '23ZZ1A0501', '2005-07-19');
    expect(h).not.toContain('2005');
    expect(sameHash(h, hashDob('k'.repeat(32), '23ZZ1A0501', '2005-07-19'))).toBe(true);
    expect(sameHash(h, hashDob('k'.repeat(32), '23ZZ1A0502', '2005-07-19'))).toBe(false);
    expect(sameHash(h, hashDob('x'.repeat(32), '23ZZ1A0501', '2005-07-19'))).toBe(false);
    expect(sameHash('', '')).toBe(false);
  });
});

describe('results file', () => {
  it('reads a correct file exactly', async () => {
    const p = await parseResultFile(await file(STUDENTS, GOOD_MARKS), 'HALF_UP');
    expect(p.problems).toEqual([]);
    expect(p.students).toHaveLength(2);
    expect(p.marksCount).toBe(7);
    const [one, two] = p.students;
    expect(one).toMatchObject({ htNo: '23ZZ1A0501', dob: '2005-07-19', sgpa: 8.6, cgpa: 8.12, backlogs: 0 });
    expect(one.subjects[0]).toMatchObject({ internal: 26, external: 58, total: 84, grade: 'A', points: 9, credits: 3, pass: true, mooc: false });
    expect(two).toMatchObject({ dob: '2005-01-02', backlogs: 1, cgpa: null });
    expect(two.subjects[0]).toMatchObject({ external: 'AB', grade: 'Ab', pass: false });
  });

  it('refuses a wrong SGPA and says what the marks give', async () => {
    expect(await problemsOf(withSgpa(8.4, 4.2), GOOD_MARKS)).toEqual([
      'Students 2: 23ZZ1A0501: SGPA says 8.40, but the marks give 8.60.',
    ]);
  });

  it('says so when every difference is only the rounding', async () => {
    // Equal credits: 26 / 3 = 8.666...
    const marks: Row[] = [
      ['23ZZ1A0501', 'A1', 'One', null, null, 84, 'A', 9, 1, null],
      ['23ZZ1A0501', 'A2', 'Two', null, null, 84, 'A', 9, 1, null],
      ['23ZZ1A0501', 'A3', 'Three', null, null, 75, 'B', 8, 1, null],
    ];
    const one = [[...STUDENTS[0].slice(0, 4), 8.66, null, null]] as Row[];
    expect((await problemsOf(one, marks)).join('\n')).toContain('disappears with the other rounding');
    expect(await problemsOf(one, marks, 'TRUNCATE')).toEqual([]);
  });

  it.each([
    ['marks that do not add up', 0, 5, 85, 'Internal 26 + External 58 is 84, but Total says 85'],
    ['a grade that the marks do not give', 1, 6, 'A', 'Total 75 gives grade B, but this row says A'],
    ['points that are not the grade\'s', 0, 7, 8, 'Grade A is 9 points in the Grades sheet, but this row says 8'],
    ['an unknown grade', 0, 6, 'Z', 'Grade Z is not in the Grades sheet'],
    ['a formula', 0, 5, { formula: 'D2+E2', result: 84 }, 'Total has a formula; paste values only'],
    ['a student who is not listed', 0, 0, '23ZZ1A0599', '23ZZ1A0599 is not in the Students sheet'],
    ['an absent student with a pass', 0, 4, 'AB', 'External is AB, but grade A is a pass'],
    ['different credits for one subject', 4, 8, 4, '23A05401 has 3 credits in row 2, but 4 here'],
    ['a different title for one subject', 4, 2, 'Operating System', '23A05401 is "Operating Systems" in row 2'],
    ['the same subject twice', 1, 1, '23A05401', '23ZZ1A0501 already has 23A05401 in row 2'],
    ['a mark of three decimals', 0, 3, 26.555, 'more than two decimals'],
    ['text for a mark', 0, 3, 'abc', 'Internal must be a number'],
  ] as [string, number, number, Row[number], string][])('refuses %s', async (_n, r, c, v, message) => {
    expect((await problemsOf(STUDENTS, changed(GOOD_MARKS, r, c, v))).join('\n')).toContain(message);
  });

  it.each([
    ['a date that does not exist', 3, '31-02-2005', 'Date of birth must be a date'],
    ['a birth year that cannot be right', 3, '19-07-2025', 'cannot be right'],
    ['a wrong hall ticket number', 0, '23ZZ1A05', 'is not a hall ticket number'],
    ['the same student twice', 0, '23ZZ1A0502', '23ZZ1A0502 is also in row 2'],
    ['an SGPA above 10', 4, 10.5, 'SGPA 10.5 is not between 0 and 10'],
  ] as [string, number, Row[number], string][])('refuses %s', async (_n, c, v, message) => {
    expect((await problemsOf(changed(STUDENTS, 0, c, v), GOOD_MARKS)).join('\n')).toContain(message);
  });

  it('allows a fail with 40 or more: the end exam has its own minimum', async () => {
    const marks = changed(changed(changed(changed(GOOD_MARKS, 5, 3, 30), 5, 4, 20), 5, 5, 50), 5, 6, 'F');
    const students = withSgpa(8.6, 1.4); // only the lab counts: 10.5 / 7.5
    expect(await problemsOf(students, changed(marks, 5, 7, 0))).toEqual([]);
  });

  it('takes malpractice (MP) with a fail grade and refuses it with a pass', async () => {
    expect(await problemsOf(STUDENTS, changed(GOOD_MARKS, 4, 4, 'mp'))).toEqual([]);
    const p = await parseResultFile(await file(STUDENTS, changed(GOOD_MARKS, 4, 4, 'MP')), 'HALF_UP');
    expect(p.students[1].subjects[0]).toMatchObject({ external: 'MP', pass: false });
    expect((await problemsOf(STUDENTS, changed(GOOD_MARKS, 0, 4, 'MP'))).join()).toContain('External is MP, but grade A is a pass');
  });

  it('takes a MOOC without college marks, per student', async () => {
    const mooc = GOOD_MARKS.map((r, i) =>
      i === 1 ? ['23ZZ1A0501', '23A05402', 'Databases', null, null, 75, 'B', 8, 3, 'Yes'] : r,
    ) as Row[];
    const p = await parseResultFile(await file(STUDENTS, mooc), 'HALF_UP');
    expect(p.problems).toEqual([]);
    expect(p.students[0].subjects[1]).toMatchObject({ mooc: true, internal: null, external: null, total: 75 });
    // The other student wrote the same subject.
    expect(p.students[1].subjects[1].mooc).toBe(false);
    expect((await problemsOf(STUDENTS, changed(GOOD_MARKS, 1, 9, 'Yes'))).join()).toContain('A MOOC has no internal or external marks');
  });

  it('shows an awaited MOOC as neither passed nor failed, with no SGPA', async () => {
    const awaited = GOOD_MARKS.map((r, i) =>
      i === 1 ? ['23ZZ1A0501', '23A05402', 'Databases', null, null, null, 'Awaited', null, 3, 'Yes'] : r,
    ) as Row[];
    expect((await problemsOf(STUDENTS, awaited)).join()).toContain('has a MOOC awaited, so SGPA must be blank');
    const p = await parseResultFile(await file(withSgpa(null, 4.2), awaited), 'HALF_UP');
    expect(p.problems).toEqual([]);
    expect(p.students[0].backlogs).toBe(0);
    expect(p.warnings.join()).toContain('MOOC result awaited');
    const notMooc = changed(awaited, 1, 9, 'No');
    expect((await problemsOf(withSgpa(null, 4.2), notMooc)).join()).toContain('Only a MOOC can be "Awaited"');
  });

  it('refuses a student without marks, changed headings, and files that are not the template', async () => {
    expect((await problemsOf(STUDENTS, GOOD_MARKS.slice(0, 4))).join()).toContain('23ZZ1A0502 has no rows in the Marks sheet');
    expect((await problemsOf(STUDENTS, GOOD_MARKS, 'HALF_UP', (wb) => (wb.getWorksheet('Marks')!.getCell('D1').value = 'Int'))).join())
      .toContain('Column 4 must be "Internal"');
    const csv = await parseResultFile(Buffer.from('HT No,Name\n1,2'), 'HALF_UP');
    expect(csv.problems[0].message).toContain('.xlsx');
    const fake = await parseResultFile(Buffer.from('PK not really a zip'), 'HALF_UP');
    expect(fake.problems[0].message).toContain('could not be read');
  });
});
