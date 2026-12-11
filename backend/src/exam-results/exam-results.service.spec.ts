import { ExamResultsService } from './exam-results.service';

/** What each kind of student is sent. All made up. */
const HT = '23ZZ1A0501';
const subject = (over: object) => ({
  code: '23A05401', title: 'Operating Systems', internal: 20, external: 45, total: 65,
  grade: 'C', points: 7, credits: 3, pass: true, mooc: false, awaited: false, ...over,
});

function lookup(subjects: object[], student: object = {}, exam: object = {}) {
  const prisma = {
    resultExam: { findFirst: jest.fn().mockResolvedValue({ id: 1, title: 'TEST', showMarks: true, ...exam }) },
    resultStudent: {
      findUnique: jest.fn().mockResolvedValue({
        htNo: HT, name: 'Sample', branch: 'CSE', withheld: false, subjects, sgpa: 7, cgpa: 7.5, backlogs: 0,
        ...student,
      }),
    },
  };
  const service = new ExamResultsService(prisma as never, {} as never);
  return service.lookup(1, { htNo: HT });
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
    expect(r).not.toHaveProperty('cgpa'); // not shown for now (8 December 2026)
  });

  it('a withheld result gives nothing away, not even why', async () => {
    const r = await lookup([subject({ external: 'MP', pass: false })], { withheld: true, backlogs: 1 });
    expect(r).toMatchObject({ withheld: true, subjects: [], sgpa: null, backlogs: null, malpractice: false });
    expect(JSON.stringify(r)).not.toContain('Operating');
  });
});

describe('publishing', () => {
  const publish = async (saved: number) => {
    const exam = { id: 1, status: 'DRAFT', version: 1, uploadedById: 7, uploadedByName: 'Sample', studentCount: 40 };
    const updateMany = jest.fn().mockResolvedValue({ count: 1 });
    const prisma = {
      resultExam: { findUnique: jest.fn().mockResolvedValue(exam), updateMany },
      resultStudent: { count: jest.fn().mockResolvedValue(saved) },
    };
    const log = jest.fn();
    const service = new ExamResultsService(prisma as never, { log } as never);
    const me = { id: 7, name: 'Sample', email: 's@example.test' };
    return { done: service.publish(1, { version: 1 }, me as never), log, updateMany };
  };

  it('the uploader publishes, and the log says who did both', async () => {
    const { done, log } = await publish(40);
    await done;
    expect(log).toHaveBeenCalledWith(expect.objectContaining({ action: 'PUBLISH', adminName: 'Sample', details: expect.objectContaining({ uploadedBy: 'Sample' }) }));
  });

  it('a result that was not saved whole is not published', async () => {
    const { done, updateMany } = await publish(39);
    await expect(done).rejects.toThrow('Upload the file again');
    expect(updateMany).not.toHaveBeenCalled();
  });
});
