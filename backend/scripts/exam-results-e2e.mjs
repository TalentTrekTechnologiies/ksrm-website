// Runs the whole results flow over HTTP against a THROW-AWAY database with made-up students.
//   BASE=http://127.0.0.1:4100/api DATABASE_URL=<test db> node scripts/exam-results-e2e.mjs
import bcrypt from 'bcrypt';
import ExcelJS from 'exceljs';
import { PrismaClient } from '@prisma/client';

const BASE = process.env.BASE;
if (!/_test(\?|$)/.test(process.env.DATABASE_URL ?? '')) throw new Error('Only against a database whose name ends in _test.');
const db = new PrismaClient();
let failed = 0;
const ok = (name, cond, extra = '') => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${cond ? '' : '  ' + JSON.stringify(extra).slice(0, 400)}`); if (!cond) failed++; };

async function admin(email, withRole) {
  const a = await db.admin.upsert({ where: { email }, update: {}, create: { email, name: email.split('@')[0], password: await bcrypt.hash('Test-Only-Pass-123', 10), permissions: [] } });
  if (withRole) {
    const role = await db.role.findUniqueOrThrow({ where: { name: 'Exam Results' } });
    await db.adminRole.upsert({ where: { adminId_roleId: { adminId: a.id, roleId: role.id } }, update: {}, create: { adminId: a.id, roleId: role.id } });
  }
  const r = await call('POST', '/auth/login', { json: { email, password: 'Test-Only-Pass-123' } });
  return r.body.access_token ?? r.body.accessToken ?? r.body.token;
}
async function call(method, path, { token, json, form } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (json) headers['Content-Type'] = 'application/json';
  const res = await fetch(BASE + path, { method, headers, body: json ? JSON.stringify(json) : form });
  const type = res.headers.get('content-type') ?? '';
  return { status: res.status, headers: res.headers, body: type.includes('json') ? await res.json() : Buffer.from(await res.arrayBuffer()) };
}
const ht = (i) => `23ZZ1A${String(i).padStart(4, '0')}`;
const G = [['S', 10, 95], ['A', 9, 84], ['B', 8, 75], ['C', 7, 66], ['D', 6, 55], ['E', 5, 44], ['F', 0, 30]];
async function workbook(template, n, wrongSgpa = false) {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load(template, { ignoreNodes: ['dataValidations'] });
  const st = wb.getWorksheet('Students'), mk = wb.getWorksheet('Marks');
  let r = 2; const truth = {};
  for (let i = 1; i <= n; i++) {
    let cp = 0, c = 0; const subs = [];
    for (let s = 1; s <= 9; s++) {
      const [g, p, t] = G[(i * 7 + s * 3) % G.length]; const cr = s > 6 ? 1.5 : 3;
      mk.getRow(r++).values = [ht(i), `23A0540${s}`, `Subject ${s}`, 20, t - 20, t, g, p, cr, 'No'];
      cp += cr * 10 * p; c += cr * 10; subs.push([g, t]);
    }
    const sgpa = Math.floor((cp * 100) / c + 0.5 + 1e-9) / 100;
    truth[ht(i)] = { sgpa: sgpa.toFixed(2), subs };
    st.getRow(i + 1).values = [ht(i), `Student ${String.fromCharCode(65 + (i % 26))}`, 'CSE', '19-07-2005', wrongSgpa && i === 5 ? 1.11 : sgpa, null, i === 3 ? 'Yes' : 'No'];
  }
  return { file: Buffer.from(await wb.xlsx.writeBuffer()), truth };
}
const form = (file, extra = {}) => {
  const f = new FormData();
  f.append('file', new Blob([file]), 'results.xlsx');
  for (const [k, v] of Object.entries({ title: 'B.Tech II-II (R23) Regular, TEST', programme: 'B.Tech', semester: 'II-II', regulation: 'R23', examMonth: 'Nov 2026', showMarks: 'true', sgpaRounding: 'HALF_UP', ...extra })) f.append(k, v);
  return f;
};

await db.resultExam.deleteMany(); await db.resultLookupAttempt.deleteMany();
const up = await admin('uploader@example.test', true), pub = await admin('publisher@example.test', true), other = await admin('other@example.test', false);
ok('logins', up && pub && other);
ok('no login: template refused', (await call('GET', '/exam-results/admin/template')).status === 401);
ok('no role: template refused', (await call('GET', '/exam-results/admin/template', { token: other })).status === 403);
const template = (await call('GET', '/exam-results/admin/template', { token: up })).body;
ok('template downloads', template.length > 5000);

const N = 1000;
const bad = await workbook(template, 20, true);
let r = await call('POST', '/exam-results/admin', { token: up, form: form(bad.file) });
ok('one wrong SGPA: nothing saved', r.body.saved === false && r.body.report.problems.length === 1 && (await db.resultExam.count()) === 0, r.body);
const good = await workbook(template, N);
console.log('file KB', Math.round(good.file.length / 1024));
let t = Date.now();
r = await call('POST', '/exam-results/admin', { token: up, form: form(good.file) });
ok(`1000 students, 9000 marks saved (${Date.now() - t} ms)`, r.body.saved === true && r.body.exam.studentCount === N && r.body.exam.marksCount === N * 9, r.body);
const exam = r.body.exam;
ok('draft is not public', (await call('GET', '/exam-results')).body.length === 0);
ok('draft lookup refused', (await call('POST', `/exam-results/${exam.id}/lookup`, { json: { htNo: ht(1), dob: '2005-07-19' } })).status === 404);
const sample = (await call('GET', `/exam-results/admin/${exam.id}/sample`, { token: pub })).body;
ok('sample to compare', sample.length >= 3, sample);
ok('uploader cannot publish', (await call('POST', `/exam-results/admin/${exam.id}/publish`, { token: up, json: { version: exam.version, checkedHtNos: sample } })).status === 403);
ok('publish needs 3 real students', (await call('POST', `/exam-results/admin/${exam.id}/publish`, { token: pub, json: { version: exam.version, checkedHtNos: [ht(1), ht(2), '23ZZ1A9999'] } })).status === 400);
ok('no role cannot publish', (await call('POST', `/exam-results/admin/${exam.id}/publish`, { token: other, json: { version: exam.version, checkedHtNos: sample } })).status === 403);
const two = await Promise.all([1, 2].map(() => call('POST', `/exam-results/admin/${exam.id}/publish`, { token: pub, json: { version: exam.version, checkedHtNos: sample } })));
ok('double click publishes once', two.map((x) => x.status).sort().join() === '200,409', two.map((x) => x.status));
const list = (await call('GET', '/exam-results')).body;
ok('public list has no names of staff', list.length === 1 && !JSON.stringify(list).match(/uploader|publisher|sha/i), list);

const look = (h, dob = '2005-07-19', id = exam.id) => call('POST', `/exam-results/${id}/lookup`, { json: { htNo: h, dob } });
let wrong = 0; t = Date.now();
for (let i = 0; i < N; i += 50) {
  const rs = await Promise.all(Array.from({ length: 50 }, (_, k) => look(ht(i + k + 1))));
  rs.forEach((x, k) => { const h = ht(i + k + 1), tr = good.truth[h];
    if (h === ht(3)) { if (!x.body.withheld || x.body.subjects.length || x.body.sgpa !== null) wrong++; return; }
    if (x.status !== 200 || x.body.sgpa !== tr.sgpa || x.body.subjects.some((s, j) => s.grade !== tr.subs[j][0] || s.total !== tr.subs[j][1])) wrong++; });
}
ok(`all 1000 students see exactly their own marks (${Date.now() - t} ms)`, wrong === 0, wrong);
const one = await look(ht(1).toLowerCase());
ok('small letters accepted; answer not cached; no DOB in it', one.status === 200 && one.headers.get('cache-control') === 'no-store' && !JSON.stringify(one.body).match(/dob|2005/i));
const a = await look(ht(7), '2005-07-20'), b = await look('23ZZ1A9999', '2005-07-19');
ok('wrong date and unknown number get the same answer', a.status === 404 && b.status === 404 && a.body.message === b.body.message);
const burst = await Promise.all(Array.from({ length: 40 }, (_, i) => look(ht(8), `2004-01-${String((i % 28) + 1).padStart(2, '0')}`)));
ok('40 guesses at once: only 10 are answered', burst.filter((x) => x.status === 404).length === 10 && burst.filter((x) => x.status === 429).length === 30, burst.map((x) => x.status));
ok('locked even with the right date', (await look(ht(8))).status === 429);
ok('others are not affected', (await look(ht(9))).status === 200);
await db.resultLookupAttempt.update({ where: { htNo: ht(8) }, data: { since: new Date(Date.now() - 61 * 60_000) } });
ok('open again after an hour', (await look(ht(8))).status === 200);
ok('SQL in the number refused', (await look("23ZZ' OR 1=1")).status === 400);

const pv = (await db.resultExam.findUnique({ where: { id: exam.id } })).version;
ok('published cannot be replaced', (await call('POST', `/exam-results/admin/${exam.id}/replace?version=${pv}`, { token: up, form: form(good.file) })).status === 409);
ok('published cannot be deleted', (await call('DELETE', `/exam-results/admin/${exam.id}?version=${pv}`, { token: up })).status === 409);
ok('withdraw needs a reason', (await call('POST', `/exam-results/admin/${exam.id}/withdraw`, { token: pub, json: { version: pv, reason: '' } })).status === 400);
r = await call('POST', `/exam-results/admin/${exam.id}/withdraw`, { token: pub, json: { version: pv, reason: 'Test of withdrawing' } });
ok('withdrawn disappears at once', r.status === 200 && (await call('GET', '/exam-results')).body.length === 0 && (await look(ht(1))).status === 404);
r = await call('POST', `/exam-results/admin/${exam.id}/replace?version=${r.body.version}`, { token: pub, form: form(good.file, { showMarks: 'false' }) });
ok('corrected file after withdrawing', r.body.saved === true && r.body.exam.status === 'DRAFT', r.body);
ok('now the new uploader cannot publish', (await call('POST', `/exam-results/admin/${exam.id}/publish`, { token: pub, json: { version: r.body.exam.version, checkedHtNos: sample } })).status === 403);
r = await call('POST', `/exam-results/admin/${exam.id}/publish`, { token: up, json: { version: r.body.exam.version, checkedHtNos: sample } });
const g = await look(ht(1));
ok('grades only when marks are hidden', r.status === 200 && g.body.subjects.every((s) => s.total === null && s.internal === null && s.external === null && s.grade), g.body);
let refused = false;
try { await db.$executeRawUnsafe('UPDATE "ResultExam" SET "publishedById" = "uploadedById"'); } catch { refused = true; }
ok('the database refuses one person doing both', refused);
const logs = await db.auditLog.findMany({ where: { module: 'exam_results' } });
ok('audit: every step, no marks or dates of birth', ['CREATE', 'PUBLISH', 'UNPUBLISH', 'REPLACE'].every((x) => logs.some((l) => l.action === x)) && !logs.some((l) => /subjects|2005-07|dob/i.test(l.details ?? '')));
ok('no date of birth in the table', !(await db.resultStudent.findMany({ take: 50 })).some((s) => JSON.stringify(s).includes('2005')));
console.log(failed ? `\n${failed} FAILED` : '\nALL PASSED');
await db.$disconnect(); process.exit(failed ? 1 : 0);
