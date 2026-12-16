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
  /** A number, or AB (absent) / MP (malpractice) as printed. */
  internal: number | 'AB' | 'MP' | null;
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
  /** Worked out here from credits and grade points. One typed in the file is only compared with it. */
  sgpa: number | null;
  withheld: boolean;
  subjects: SubjectResult[];
  backlogs: number;
}

export type Rounding = 'HALF_UP' | 'TRUNCATE';
/** NONE: a supplementary examination. Its file has only the subjects written, so no SGPA can come from it. */
export type SgpaRule = Rounding | 'NONE';

export const HT_NO = /^[0-9]{2}[A-Z0-9]{8}$/;

export const PROGRAMMES = ['B.Tech', 'M.Tech', 'MBA', 'MCA'] as const;
export type Programme = (typeof PROGRAMMES)[number];

/**
 * The programme a hall ticket number itself tells: 23XX1A0501 and 23XX5A0501 (second-year
 * entry) are B.Tech, 25XX1E0001 is MBA. Null when the number does not say.
 */
export function programmeOf(htNo: string): Programme | null {
  const course = htNo.slice(4, 6);
  if (course === '1A' || course === '5A') return 'B.Tech';
  return course === '1E' ? 'MBA' : null;
}

/** The title names its programme and no other: in the students' list nothing else tells them apart. */
export function titleNames(title: string, programme: Programme): boolean {
  const named = PROGRAMMES.filter((p) =>
    new RegExp(`(^|[^A-Z])${p.replace('.', '[. ]*')}([^A-Z]|$)`, 'i').test(title),
  );
  return named.length === 1 && named[0] === programme;
}

/**
 * Why these marks cannot be an MBA pass, or null. The MBA book asks 50% in all, which the
 * grade table checks, and 40% in the end examination (24 of 60); in the project work, out of
 * 200, 50% in the viva (50 of 100). A subject with college marks only has no end examination.
 */
export function mbaPassProblem(
  s: Pick<SubjectResult, 'internal' | 'external' | 'total'>,
  max: number,
): string | null {
  if (s.total === null) return 'Total is needed for a pass in MBA.';
  if (typeof s.external !== 'number' || typeof s.internal !== 'number') return null;
  const least = max === 100 ? 24 : max === 200 ? 50 : null;
  return least !== null && s.external < least
    ? `External ${s.external} is below ${least}, so it is not a pass in MBA.`
    : null;
}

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

/** internal + external = total, AB and MP counting 0. */
export function totalProblem(
  s: Pick<SubjectResult, 'internal' | 'external' | 'total'>,
): string | null {
  if (s.total === null) return null;
  if (s.internal === null && s.external === null) return null;
  const count = (m: number | string | null) => (typeof m === 'number' ? m : 0);
  const sum = count(s.internal) + count(s.external);
  return cents(sum) === cents(s.total)
    ? null
    : `Internal ${s.internal ?? '-'} + External ${s.external ?? '-'} is ${sum}, but Total says ${s.total}.`;
}
