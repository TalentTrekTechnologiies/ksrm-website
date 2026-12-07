import { hashDob } from './result-rules';
import { ExamResultsService } from './exam-results.service';

/** What each kind of student is sent. All made up. */
const KEY = 'k'.repeat(32);
const HT = '23ZZ1A0501';
const subject = (over: object) => ({
  code: '23A05401', title: 'Operating Systems', internal: 20, external: 45, total: 65,
  grade: 'C', points: 7, credits: 3, pass: true, mooc: false, awaited: false, ...over,
});

function lookup(subjects: object[], student: object = {}, exam: object = {}) {
  const prisma = {
    $queryRaw: jest.fn().mockResolvedValue([{ wrong: 1 }]),
    resultExam: { findFirst: jest.fn().mockResolvedValue({ id: 1, title: 'TEST', showMarks: true, ...exam }) },
    resultStudent: {
      findUnique: jest.fn().mockResolvedValue({
        htNo: HT, name: 'Sample', branch: 'CSE', withheld: false, subjects, sgpa: 7, cgpa: null, backlogs: 0,
        dobHash: hashDob(KEY, HT, '2005-07-19'), ...student,
      }),
    },
    resultLookupAttempt: { deleteMany: jest.fn() },
  };
  const service = new ExamResultsService(prisma as never, {} as never, { get: () => KEY } as never);
  return service.lookup(1, { htNo: HT, dob: '2005-07-19' });
}

describe('what a student is sent', () => {
  it('a malpractice case is marked, also when marks are hidden', async () => {
    const mp = subject({ external: 'MP', total: 20, grade: 'F', points: 0, pass: false });
    expect(await lookup([mp], { backlogs: 1 })).toMatchObject({ malpractice: true, backlogs: 1 });
    const hidden = await lookup([mp], { backlogs: 1 }, { showMarks: false });
    expect(hidden.malpractice).toBe(true);
    expect(hidden.subjects[0].external).toBeNull();
  });

  it('an absent or failed student is not a malpractice case', async () => {
    const r = await lookup([subject({ external: 'AB', grade: 'Ab', points: 0, pass: false }), subject({ grade: 'F', pass: false })], { backlogs: 2 });
    expect(r).toMatchObject({ malpractice: false, backlogs: 2, sgpa: '7.00' });
  });

  it('a withheld result gives nothing away, not even why', async () => {
    const r = await lookup([subject({ external: 'MP', pass: false })], { withheld: true, backlogs: 1 });
    expect(r).toMatchObject({ withheld: true, subjects: [], sgpa: null, backlogs: null, malpractice: false });
    expect(JSON.stringify(r)).not.toContain('Operating');
  });
});
