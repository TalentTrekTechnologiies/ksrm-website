/**
 * The checks every result goes through before it is saved. Pure functions: no
 * database, no file, no clock - so each rule has its own test.
 *
 * Nothing here decides a grade or a mark. The college's figures are shown as
 * given; these rules refuse a file whose figures do not agree with each other.
 * Only the SGPA is worked out here.
 */

export interface GradeRow {
  grade: string;
  points: number;
  pass: boolean;
  /** Lowest percentage that gives this pass grade; null when not checked. */
  from: number | null;
}

export interface SubjectResult {
  code: string;
  title: string;
  internal: number | null;
  /** A number, or AB (absent) / MP (malpractice) as printed. */
  external: number | 'AB' | 'MP' | null;
  total: number | null;
  grade: string;
  points: number;
  credits: number;
  pass: boolean;
  /** Done through SWAYAM/NPTEL: no internal or external exam of the college. */
  mooc: boolean;
  /** A MOOC whose certificate has not come yet: neither passed nor failed. */
  awaited: boolean;
}

export interface StudentResult {
  row: number;
  htNo: string;
  name: string;
  branch: string | null;
  /** Worked out here from credits and grade points; never read from the file. */
  sgpa: number | null;
  withheld: boolean;
  subjects: SubjectResult[];
  backlogs: number;
}

export type Rounding = 'HALF_UP' | 'TRUNCATE';
/** NONE: a supplementary examination. Its file has only the subjects written, so no SGPA can come from it. */
export type SgpaRule = Rounding | 'NONE';

export const HT_NO = /^[0-9]{2}[A-Z0-9]{8}$/;

/** Whole hundredths, so 2.675 never becomes 2.67499999. */
const cents = (n: number): number => Math.round(n * 100);

/**
 * SGPA = sum(credits x points) / sum(credits), over every registered subject, a
 * failed one counting its credits with 0 points. Subjects with 0 credits do not
 * count. Null when there are no credits at all. Integer arithmetic throughout.
 */
export function computeSgpa(
  subjects: Pick<SubjectResult, 'credits' | 'points'>[],
  rounding: Rounding,
): number | null {
  let weighted = 0; // credits x points, in 1/10000
  let credits = 0; // in 1/100
  for (const s of subjects) {
    weighted += cents(s.credits) * cents(s.points);
    credits += cents(s.credits);
  }
  if (credits === 0) return null;
  // (weighted / 10000) / (credits / 100) x 100 = weighted / credits hundredths.
  const whole = Math.floor(weighted / credits);
  const rest = weighted - whole * credits;
  const hundredths =
    rounding === 'HALF_UP' && rest * 2 >= credits ? whole + 1 : whole;
  return hundredths / 100;
}

/**
 * The pass grade these marks give, or null below the lowest one. Grades go by
 * percentage: 45 of 50 (a summer internship) is 90. R23 rounds any fraction up
 * before the grade is looked up.
 */
export function gradeForMarks(
  total: number,
  grades: GradeRow[],
  maxMarks = 100,
): GradeRow | null {
  const marks = Math.ceil((cents(total) * 100) / cents(maxMarks));
  let best: GradeRow | null = null;
  for (const g of grades) {
    if (g.from === null || !g.pass || marks < g.from) continue;
    if (best === null || g.from > best.from!) best = g;
  }
  return best;
}

export function sameTwoDecimals(a: number, b: number): boolean {
  return cents(a) === cents(b);
}

/** internal + external = total, with an absent student's external counting 0. */
export function totalProblem(
  s: Pick<SubjectResult, 'internal' | 'external' | 'total'>,
): string | null {
  if (s.total === null) return null;
  if (s.internal === null && s.external === null) return null;
  const external = typeof s.external === 'number' ? s.external : 0;
  const sum = (s.internal ?? 0) + external;
  return cents(sum) === cents(s.total)
    ? null
    : `Internal ${s.internal ?? '-'} + External ${s.external ?? '-'} is ${sum}, but Total says ${s.total}.`;
}
