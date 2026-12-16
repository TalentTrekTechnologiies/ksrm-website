import * as ExcelJS from 'exceljs';
import { parseResultFile, resultTemplate } from './result-excel';
import {
  computeSgpa,
  gradeForMarks,
  Programme,
  Rounding,
  titleNames,
} from './result-rules';

/** All made up. Hall ticket numbers use the college code ZZ, which no college has. */
jest.setTimeout(60_000);

type Row = (string | number | Date | null | { formula: string; result: number })[];

const STUDENTS: Row[] = [
  ['23ZZ1A0501', 'Sample One', 'CSE', 'No'],
  ['23ZZ1A0502', 'Sample Two', 'CSE', null],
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

async function file(students: Row[], marks: Row[], change?: (wb: ExcelJS.Workbook) => void, template: Programme = 'B.Tech') {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load((await resultTemplate(template)) as unknown as ArrayBuffer, {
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

// (3x9 + 3x8 + 1.5x9) / 7.5 = 8.60;  (0 + 3x7 + 1.5x7) / 7.5 = 4.20

async function problemsOf(students: Row[], marks: Row[], rounding: Rounding = 'HALF_UP', change?: (wb: ExcelJS.Workbook) => void) {
  const p = await parseResultFile(await file(students, marks, change), rounding, 'B.Tech');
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
});

describe('results file', () => {
  it('reads a correct file exactly', async () => {
    const p = await parseResultFile(await file(STUDENTS, GOOD_MARKS), 'HALF_UP', 'B.Tech');
    expect(p.problems).toEqual([]);
    expect(p.students).toHaveLength(2);
    expect(p.marksCount).toBe(7);
    const [one, two] = p.students;
    expect(one).toMatchObject({ htNo: '23ZZ1A0501', sgpa: 8.6, backlogs: 0 });
    expect(one.subjects[0]).toMatchObject({ internal: 26, external: 58, total: 84, grade: 'A', points: 9, credits: 3, pass: true, mooc: false });
    expect(two).toMatchObject({ htNo: '23ZZ1A0502', sgpa: 4.2, backlogs: 1 });
    expect(two.subjects[0]).toMatchObject({ external: 'AB', grade: 'Ab', pass: false });
    expect(p.warnings).toEqual([expect.stringContaining('total credits with the syllabus: CSE 7.5.')]);
  });

  it('works SGPA out with the rounding of the regulation', async () => {
    // Equal credits: 26 / 3 = 8.666...
    const marks: Row[] = [
      ['23ZZ1A0501', 'A1', 'One', null, null, 84, 'A', 9, 1, null],
      ['23ZZ1A0501', 'A2', 'Two', null, null, 84, 'A', 9, 1, null],
      ['23ZZ1A0501', 'A3', 'Three', null, null, 75, 'B', 8, 1, null],
    ];
    const sgpa = async (r: Rounding) => (await parseResultFile(await file([STUDENTS[0]], marks), r, 'B.Tech')).students[0].sgpa;
    expect(await sgpa('HALF_UP')).toBe(8.67);
    expect(await sgpa('TRUNCATE')).toBe(8.66);
  });

  it('gives no SGPA for a supplementary examination, where only some subjects are in the file', async () => {
    const p = await parseResultFile(await file([STUDENTS[0]], GOOD_MARKS.slice(0, 1)), 'NONE', 'B.Tech');
    expect(p.problems).toEqual([]);
    expect(p.students[0].sgpa).toBeNull();
    expect(p.warnings).toEqual(['No SGPA is shown, as chosen for a supplementary examination.']);
  });

  it('refuses the older template with SGPA or a date of birth, and says why', async () => {
    for (const [old, why] of [['SGPA', 'This is the MBA template, or an older one'], ['Date of birth', 'This is an older template']]) {
      const p = await problemsOf(STUDENTS, GOOD_MARKS, 'HALF_UP', (wb) => (wb.getWorksheet('Students')!.getCell('D1').value = old));
      expect(p).toEqual([expect.stringContaining(why)]);
    }
  });

  it('takes letters in the marks columns as the college prints them: AB, MP and a hyphen', async () => {
    const row = (...marks: Row): Row => ['23ZZ1A0502', '23A05401', 'Operating Systems', ...marks, 3, null];
    const read = async (r: Row) => {
      const p = await parseResultFile(await file(STUDENTS, GOOD_MARKS.map((x, i) => (i === 4 ? r : x))), 'HALF_UP', 'B.Tech');
      return p.problems.length ? p.problems.map((x) => x.message).join() : p.students[1].subjects[0];
    };
    expect(await read(row('-', 'AB', 'AB', 'Ab', 0))).toMatchObject({ internal: null, external: 'AB', total: null, pass: false });
    expect(await read(row('ab', 'Absent', 0, 'F', 0))).toMatchObject({ internal: 'AB', external: 'AB', total: 0 });
    expect(await read(row(20, 'mp', 'MP', 'F', 0))).toMatchObject({ internal: 20, external: 'MP', total: null });
    expect(await read(row('-', '\u2013', 88, 'A', 9))).toMatchObject({ internal: null, external: null, total: 88, pass: true });
    expect(await read(row(20, 41, 'AB', 'C', 7))).toContain('Total says AB, but External says 41');
    expect(await read(row(20, 'AB', 'AB', 'C', 7))).toContain('External is AB, but grade C is a pass');
    expect(await read(row('2O', 41, 61, 'C', 7))).toContain('Internal must be a number. AB (absent), MP and a hyphen');
  });

  it("reads the college's B.Tech sheet without the Max marks column", async () => {
    const noMax = (wb: ExcelJS.Workbook) => (wb.getWorksheet('Marks')!.getCell('K1').value = null);
    expect(await problemsOf(STUDENTS, GOOD_MARKS, 'HALF_UP', noMax)).toEqual([]);
  });

  it('grades an internship out of 50 and a project out of 200 by percentage', async () => {
    const extra = (total: number, grade: string, points: number, max: number | null): Row[] => [
      ...GOOD_MARKS, ['23ZZ1A0501', '2305751', 'Industry Internship', null, total, total, grade, points, 2, null, max],
    ];
    const p = await parseResultFile(await file(STUDENTS, extra(45, 'S', 10, 50)), 'HALF_UP', 'B.Tech');
    expect(p.problems).toEqual([]);
    expect(p.students[0].sgpa).toBe(8.89); // (64.5 + 20) / 9.5
    expect(await problemsOf(STUDENTS, extra(150, 'B', 8, 200))).toEqual([]);
    expect((await problemsOf(STUDENTS, extra(45, 'E', 5, 50))).join()).toContain('Total 45 of 50 gives grade S, but this row says E');
    expect((await problemsOf(STUDENTS, extra(51, 'S', 10, 50))).join()).toContain('Total 51 is more than the maximum of 50');
    expect((await problemsOf(STUDENTS, extra(150, 'B', 8, null))).join()).toContain('Fill Max marks');
    const twoMaxima: Row[] = [...extra(45, 'S', 10, 50), ['23ZZ1A0502', '2305751', 'Industry Internship', null, 45, 45, 'E', 5, 2, null, null]];
    expect((await problemsOf(STUDENTS, twoMaxima)).join()).toContain('2305751 is out of 50 in row 9, but 100 here');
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
    ['a wrong hall ticket number', 0, '23ZZ1A05', 'is not a hall ticket number'],
    ['the same student twice', 0, '23ZZ1A0502', '23ZZ1A0502 is also in row 2'],
    ['an unknown word for withheld', 3, 'Maybe', 'Withheld must be Yes, No or blank'],
  ] as [string, number, Row[number], string][])('refuses %s', async (_n, c, v, message) => {
    expect((await problemsOf(changed(STUDENTS, 0, c, v), GOOD_MARKS)).join('\n')).toContain(message);
  });

  it('allows a fail with 40 or more: the end exam has its own minimum', async () => {
    const marks = changed(changed(changed(changed(GOOD_MARKS, 5, 3, 30), 5, 4, 20), 5, 5, 50), 5, 6, 'F');
    const p = await parseResultFile(await file(STUDENTS, changed(marks, 5, 7, 0)), 'HALF_UP', 'B.Tech');
    expect(p.problems).toEqual([]);
    expect(p.students[1].sgpa).toBe(1.4); // only the lab counts: 10.5 / 7.5
  });

  it('takes malpractice (MP) with a fail grade and refuses it with a pass', async () => {
    expect(await problemsOf(STUDENTS, changed(GOOD_MARKS, 4, 4, 'mp'))).toEqual([]);
    const p = await parseResultFile(await file(STUDENTS, changed(GOOD_MARKS, 4, 4, 'MP')), 'HALF_UP', 'B.Tech');
    expect(p.students[1].subjects[0]).toMatchObject({ external: 'MP', pass: false });
    expect((await problemsOf(STUDENTS, changed(GOOD_MARKS, 0, 4, 'MP'))).join()).toContain('External is MP, but grade A is a pass');
  });

  it('takes a MOOC without college marks, per student', async () => {
    const mooc = GOOD_MARKS.map((r, i) =>
      i === 1 ? ['23ZZ1A0501', '23A05402', 'Databases', null, null, 75, 'B', 8, 3, 'Yes'] : r,
    ) as Row[];
    const p = await parseResultFile(await file(STUDENTS, mooc), 'HALF_UP', 'B.Tech');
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
    const p = await parseResultFile(await file(STUDENTS, awaited), 'HALF_UP', 'B.Tech');
    expect(p.problems).toEqual([]);
    expect(p.students.map((s) => s.sgpa)).toEqual([null, 4.2]);
    expect(p.students[0].backlogs).toBe(0);
    expect(p.warnings.join()).toContain('MOOC result awaited');
    const notMooc = changed(awaited, 1, 9, 'No');
    expect((await problemsOf(STUDENTS, notMooc)).join()).toContain('Only a MOOC can be "Awaited"');
  });

  it('refuses a student without marks, changed headings, and files that are not the template', async () => {
    expect((await problemsOf(STUDENTS, GOOD_MARKS.slice(0, 4))).join()).toContain('23ZZ1A0502 has no rows in the Marks sheet');
    expect((await problemsOf(STUDENTS, GOOD_MARKS, 'HALF_UP', (wb) => (wb.getWorksheet('Marks')!.getCell('D1').value = 'Int'))).join())
      .toContain('Column 4 must be "Internal"');
    const csv = await parseResultFile(Buffer.from('HT No,Name\n1,2'), 'HALF_UP', 'B.Tech');
    expect(csv.problems[0].message).toContain('.xlsx');
    const fake = await parseResultFile(Buffer.from('PK not really a zip'), 'HALF_UP', 'B.Tech');
    expect(fake.problems[0].message).toContain('could not be read');
  });
});

describe('MBA and B.Tech are kept apart', () => {
  const MBA_STUDENTS: Row[] = [['25ZZ1E0001', 'Sample Manager', 'MBA', 7.3, null]];
  // Two theory subjects of 4 credits, a college-marks-only one of 2, the project work of 10.
  const MBA_MARKS: Row[] = [
    ['25ZZ1E0001', '251E00101', 'Management', 30, 54, 84, 'A', 9, 4, null],
    ['25ZZ1E0001', '251E00102', 'Business Law', 26, 24, 50, 'D', 6, 4, null],
    ['25ZZ1E0001', '251E00109', 'Experiential Learning', 70, null, 70, 'B', 8, 2, null],
    ['25ZZ1E0001', '251E00401', 'Project Work', 80, 50, 130, 'C', 7, 10, null, 200],
  ];
  const mba = async (marks: Row[], students = MBA_STUDENTS, template: Programme = 'MBA', change?: (wb: ExcelJS.Workbook) => void) =>
    parseResultFile(await file(students, marks, change, template), 'HALF_UP', 'MBA');
  const said = async (...a: Parameters<typeof mba>) => (await mba(...a)).problems.map((x) => x.message).join('\n');
  const row = (i: number, internal: number, external: number | string | null, total: number | null, grade: string, points: number) =>
    MBA_MARKS.map((r, n) => (n === i ? [...r.slice(0, 3), internal, external, total, grade, points, ...r.slice(8)] : r)) as Row[];

  it('reads a correct MBA file; the lowest pass marks are a pass', async () => {
    const p = await mba(MBA_MARKS);
    expect(p.problems).toEqual([]);
    expect(p.students[0].sgpa).toBe(7.3); // (36 + 24 + 16 + 70) / 20
  });

  it('the MBA sheets are the college\'s own, without the date of birth', async () => {
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load((await resultTemplate('MBA')) as unknown as ArrayBuffer, { ignoreNodes: ['dataValidations'] } as never);
    const heads = (name: string) => (wb.getWorksheet(name)!.getRow(1).values as string[]).slice(1);
    expect(heads('Students')).toEqual(['HT No', 'Name', 'Branch', 'SGPA', 'Withheld']);
    expect(heads('Marks')).toEqual(['HT No', 'Subject code', 'Subject title', 'Internal', 'External', 'Total', 'Grade', 'Grade points', 'Credits', 'MOOC']);
  });

  const withSgpa = (v: Row[number], withheld: Row[number] = null): Row[] => [['25ZZ1E0001', 'Sample Manager', 'MBA', v, withheld]];

  it('refuses an SGPA the marks do not give; blank and unrounded ones are taken', async () => {
    expect(await said(MBA_MARKS, withSgpa(7.31))).toContain('SGPA of 25ZZ1E0001 is 7.31 here, but the Marks sheet gives 7.30');
    expect(await said(MBA_MARKS, withSgpa('abc'))).toContain('SGPA must be a number from 0 to 10');
    expect(await said(MBA_MARKS, withSgpa({ formula: '7+0.3', result: 7.3 }))).toContain('SGPA has a formula');
    const blank = await mba(MBA_MARKS, withSgpa(null, 'Yes'));
    expect(blank.problems).toEqual([]);
    expect(blank.students[0]).toMatchObject({ sgpa: 7.3, withheld: true });
    // 4x9 + 4x6 + 1x8 = 68 of 9 = 7.5555..., which Excel shows as 7.56.
    const marks = MBA_MARKS.slice(0, 3).map((r, i) => (i === 2 ? changed([r], 0, 8, 1)[0] : r));
    const long = await mba(marks, withSgpa(68 / 9));
    expect(long.problems).toEqual([]);
    expect(long.students[0].sgpa).toBe(7.56);
    const cut = await parseResultFile(await file(withSgpa(68 / 9), marks, undefined, 'MBA'), 'TRUNCATE', 'MBA');
    expect([cut.problems, cut.students[0].sgpa]).toEqual([[], 7.55]);
    const none = await parseResultFile(await file(withSgpa(9), marks, undefined, 'MBA'), 'NONE', 'MBA');
    expect([none.problems, none.students[0].sgpa]).toEqual([[], null]);
    const awaited = MBA_MARKS.map((r, i) => (i === 1 ? ['25ZZ1E0001', '251E00102', 'Business Law', null, null, null, 'Awaited', null, 4, 'Yes'] : r)) as Row[];
    expect(await said(awaited, withSgpa(7.3))).toContain('Leave SGPA blank');
    expect(await said(awaited, withSgpa(null))).toBe('');
  });

  it('reads Max marks with or without its heading, the template before SGPA, and refuses a date of birth', async () => {
    const heading = (wb: ExcelJS.Workbook) => (wb.getWorksheet('Marks')!.getCell('K1').value = 'Max marks');
    expect(await said(MBA_MARKS, MBA_STUDENTS, 'MBA', heading)).toBe('');
    expect(await said(MBA_MARKS.map((r) => r.slice(0, 10)))).toContain('Total 130 is more than the maximum of 100. Fill Max marks');
    const wrong = (wb: ExcelJS.Workbook) => (wb.getWorksheet('Marks')!.getCell('K1').value = 'Remarks');
    expect(await said(MBA_MARKS, MBA_STUDENTS, 'MBA', wrong)).toContain('Column 11 must be "Max marks"');
    const before = await mba(MBA_MARKS, [['25ZZ1E0001', 'Sample Manager', 'MBA', 'Yes']], 'MBA', (wb) => {
      wb.getWorksheet('Students')!.getCell('D1').value = 'Withheld';
      wb.getWorksheet('Students')!.getCell('E1').value = null;
    });
    expect(before.problems).toEqual([]);
    expect(before.students[0]).toMatchObject({ sgpa: 7.3, withheld: true });
    const dob = (wb: ExcelJS.Workbook) => ['Date of birth', 'SGPA', 'Withheld'].forEach((h, i) => (wb.getWorksheet('Students')!.getCell(1, i + 4).value = h));
    expect(await said(MBA_MARKS, MBA_STUDENTS, 'MBA', dob)).toContain('Delete that whole column');
  });

  it('refuses the B.Tech table or template for MBA, and the MBA one for B.Tech', async () => {
    expect(await said(MBA_MARKS, MBA_STUDENTS, 'B.Tech')).toContain('not an MBA grade table: it passes from 40');
    const p = await parseResultFile(await file(STUDENTS, GOOD_MARKS.slice(0, 3), undefined, 'MBA'), 'HALF_UP', 'B.Tech');
    expect(p.problems.map((x) => x.message).join()).toContain('This is the MBA template');
    const table = (wb: ExcelJS.Workbook) => (wb.getWorksheet('Grades')!.getCell('D7').value = 50);
    expect((await problemsOf(STUDENTS, GOOD_MARKS.slice(0, 3), 'HALF_UP', table)).join()).toContain('not a B.Tech grade table: it passes from 50');
    const noFrom = (wb: ExcelJS.Workbook) => (wb.getWorksheet('Grades')!.getCell('D6').value = null);
    expect(await said(MBA_MARKS, MBA_STUDENTS, 'MBA', noFrom)).toContain('every pass grade needs its From marks');
  });

  it('refuses hall ticket numbers of the other programme', async () => {
    const other = MBA_MARKS.map((r) => ['25ZZ1A0501', ...r.slice(1)]) as Row[];
    expect(await said(other, [['25ZZ1A0501', 'Sample', 'CSE', null, null]])).toContain('25ZZ1A0501 is a B.Tech number, but the programme chosen is MBA');
    const p = await problemsOf([['25ZZ1E0001', 'Sample', 'MBA', null]], [['25ZZ1E0001', 'A1', 'One', 26, 58, 84, 'A', 9, 3, null]]);
    expect(p.join()).toContain('25ZZ1E0001 is an MBA number, but the programme chosen is B.Tech');
  });

  it('refuses a pass below 50 in all, below 24 of 60, or below 50 of 100 in the viva', async () => {
    expect(await said(row(1, 21, 24, 45, 'D', 6))).toContain('Total 45 gives a fail, but this row says D');
    expect(await said(row(1, 36, 20, 56, 'D', 6))).toContain('External 20 is below 24, so it is not a pass in MBA');
    expect(await said(row(3, 90, 45, 135, 'C', 7))).toContain('External 45 is below 50, so it is not a pass in MBA');
    expect(await said(row(1, 20, 24, null, 'D', 6))).toContain('Total is needed for a pass in MBA');
    // The same marks with a fail grade are right.
    expect(await said(row(1, 36, 20, 56, 'F', 0), [['25ZZ1E0001', 'Sample Manager', 'MBA', 6.1, null]])).toBe('');
  });

  it('the title names its own programme and no other', () => {
    expect(titleNames('MBA I-I (R25) Regular, Dec 2026', 'MBA')).toBe(true);
    expect(titleNames('BTECH II-II (R23), Nov 2026', 'B.Tech')).toBe(true);
    expect(titleNames('B. Tech II-II (R23), Nov 2026', 'MBA')).toBe(false);
    expect(titleNames('MBA and MCA I-I, Dec 2026', 'MBA')).toBe(false);
    expect(titleNames('I-I (R25) Regular, Dec 2026', 'MBA')).toBe(false);
  });

  it('a programme whose grade table we do not have gets an empty one', async () => {
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load((await resultTemplate('MCA')) as unknown as ArrayBuffer, { ignoreNodes: ['dataValidations'] } as never);
    expect(wb.getWorksheet('Grades')!.getCell('A2').value).toBeNull();
  });
});
