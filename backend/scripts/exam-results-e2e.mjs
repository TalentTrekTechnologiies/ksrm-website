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
  // Each sign-in comes from another address, so the limit per address is not what is tested.
  if (path === '/auth/login') headers['X-Forwarded-For'] = `10.9.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`;
  const res = await fetch(BASE + path, { method, headers, body: json ? JSON.stringify(json) : form });
  const type = res.headers.get('content-type') ?? '';
  return { status: res.status, headers: res.headers, body: type.includes('json') ? await res.json() : Buffer.from(await res.arrayBuffer()) };
}
const ht = (i) => `23ZZ1A${String(i).padStart(4, '0')}`;
const G = [['S', 10, 95], ['A', 9, 84], ['B', 8, 75], ['C', 7, 66], ['D', 6, 55], ['E', 5, 44], ['F', 0, 30]];
async function workbook(template, n, wrongGrade = false) {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load(template, { ignoreNodes: ['dataValidations'] });
  const st = wb.getWorksheet('Students'), mk = wb.getWorksheet('Marks');
  let r = 2; const truth = {};
  for (let i = 1; i <= n; i++) {
    let cp = 0, c = 0; const subs = [];
    for (let s = 1; s <= 9; s++) {
      const [g, p, t] = G[(i * 7 + s * 3) % G.length]; const cr = s > 6 ? 1.5 : 3;
      mk.getRow(r++).values = [ht(i), `23A0540${s}`, `Subject ${s}`, 20, t - 20, t, wrongGrade && i === 5 && s === 1 ? (g === 'S' ? 'A' : 'S') : g, wrongGrade && i === 5 && s === 1 ? (g === 'S' ? 9 : 10) : p, cr, 'No'];
      cp += cr * 10 * p; c += cr * 10; subs.push([g, t]);
    }
    const sgpa = Math.floor((cp * 100) / c + 0.5 + 1e-9) / 100;
    truth[ht(i)] = { sgpa: sgpa.toFixed(2), subs };
    st.getRow(i + 1).values = [ht(i), `Student ${String.fromCharCode(65 + (i % 26))}`, 'CSE', i === 3 ? 'Yes' : 'No'];
  }
  return { file: Buffer.from(await wb.xlsx.writeBuffer()), truth };
}
const form = (file, extra = {}) => {
  const f = new FormData();
  f.append('file', new Blob([file]), 'results.xlsx');
  for (const [k, v] of Object.entries({ title: 'B.Tech II-II (R23) Regular, TEST', programme: 'B.Tech', semester: 'II-II', regulation: 'R23', examMonth: 'Nov 2026', showMarks: 'true', sgpaRounding: 'HALF_UP', ...extra })) f.append(k, v);
  return f;
};

await db.resultExam.deleteMany();
const up = await admin('uploader@example.test', true), pub = await admin('publisher@example.test', true), other = await admin('other@example.test', false);
ok('logins', up && pub && other);
ok('no login: template refused', (await call('GET', '/exam-results/admin/template?programme=B.Tech')).status === 401);
ok('no role: template refused', (await call('GET', '/exam-results/admin/template?programme=B.Tech', { token: other })).status === 403);
const template = (await call('GET', '/exam-results/admin/template?programme=B.Tech', { token: up })).body;
ok('template downloads', template.length > 5000);

const N = 1000;
const bad = await workbook(template, 20, true);
let r = await call('POST', '/exam-results/admin', { token: up, form: form(bad.file) });
ok('one wrong grade: nothing saved', r.body.saved === false && r.body.report.problems.length === 1 && (await db.resultExam.count()) === 0, r.body);
const good = await workbook(template, N);
console.log('file KB', Math.round(good.file.length / 1024));
let t = Date.now();
r = await call('POST', '/exam-results/admin', { token: up, form: form(good.file) });
ok(`1000 students, 9000 marks saved (${Date.now() - t} ms)`, r.body.saved === true && r.body.exam.studentCount === N && r.body.exam.marksCount === N * 9, r.body);
const exam = r.body.exam;
r = await call('POST', '/exam-results/admin', { token: up, form: form(good.file, { title: ' b.tech II-II  (R23) Regular, TEST ' }) });
ok('the same title twice is refused', r.status === 409 && /already saved as a draft/.test(r.body.message) && (await db.resultExam.count()) === 1, r.body);
const small = (await workbook(template, 5)).file;
const twice = await Promise.all([1, 2].map(() => call('POST', '/exam-results/admin', { token: up, form: form(small, { title: 'B.Tech double click, TEST' }) })));
ok('a double click saves one draft', twice.map((x) => x.status).sort().join() === '200,409', twice.map((x) => x.status));
ok('MBA and B.Tech are kept apart', (await Promise.all([
  { programme: 'MBA' }, // the title says B.Tech
  { programme: 'mba', title: 'MBA I-I, TEST' },
  { title: 'I-I without the programme, TEST' },
].map((x) => call('POST', '/exam-results/admin', { token: up, form: form(small, x) })))).every((x) => x.status === 400));
r = await call('POST', '/exam-results/admin', { token: up, form: form(small, { programme: 'MBA', title: 'MBA I-I, TEST' }) });
ok('a B.Tech file is not saved as MBA', r.body.saved === false && /not an MBA grade table/.test(JSON.stringify(r.body.report.problems)) && /is a B.Tech number/.test(JSON.stringify(r.body.report.problems)), r.body);
const extra = await db.resultExam.findFirstOrThrow({ where: { title: 'B.Tech double click, TEST' } });
ok('a draft cannot take the title of another', (await call('POST', `/exam-results/admin/${extra.id}/replace?version=${extra.version}`, { token: up, form: form(small) })).status === 409);
ok('an unpublished draft can be deleted', (await call('DELETE', `/exam-results/admin/${extra.id}?version=${extra.version}`, { token: up })).status === 200);
ok('draft is not public', (await call('GET', '/exam-results')).body.length === 0);
ok('draft lookup refused', (await call('POST', `/exam-results/${exam.id}/lookup`, { json: { htNo: ht(1) } })).status === 404);
const rowsOf = async (q) => (await call('GET', `/exam-results/admin/${exam.id}/students?${q}`, { token: pub })).body;
const p1 = await rowsOf('page=1'), p40 = await rowsOf('page=40'), found = await rowsOf(`page=1&branch=CSE&search=${ht(7).toLowerCase()}`);
ok('everything saved is shown in the order of the file', p1.total === N && p1.students[0].htNo === ht(1) && p1.students[24].htNo === ht(25) && p40.students[24].htNo === ht(1000) && p1.students.every((s) => s.sgpa === good.truth[s.htNo].sgpa && s.subjects.every((x, j) => x.total === good.truth[s.htNo].subs[j][1])), p1.total);
ok('found by number; only with the role; odd questions refused', found.total === 1 && found.students[0].htNo === ht(7) && (await call('GET', `/exam-results/admin/${exam.id}/students?page=1`, { token: other })).status === 403 && (await call('GET', `/exam-results/admin/${exam.id}/students?page=0`, { token: pub })).status === 400 && (await call('GET', `/exam-results/admin/${exam.id}/students?page=1&search=%25`, { token: pub })).status === 400);
ok('no role cannot publish', (await call('POST', `/exam-results/admin/${exam.id}/publish`, { token: other, json: { version: exam.version } })).status === 403);
const two = await Promise.all([1, 2].map(() => call('POST', `/exam-results/admin/${exam.id}/publish`, { token: up, json: { version: exam.version } })));
ok('the uploader publishes, and a double click publishes once', two.map((x) => x.status).sort().join() === '200,409', two.map((x) => x.status));
const list = (await call('GET', '/exam-results')).body;
ok('public list has no names of staff', list.length === 1 && !JSON.stringify(list).match(/uploader|publisher|sha/i), list);

const look = (h) => call('POST', `/exam-results/${exam.id}/lookup`, { json: { htNo: h } });
let wrong = 0; t = Date.now();
for (let i = 0; i < N; i += 50) {
  const rs = await Promise.all(Array.from({ length: 50 }, (_, k) => look(ht(i + k + 1))));
  rs.forEach((x, k) => { const h = ht(i + k + 1), tr = good.truth[h];
    if (h === ht(3)) { if (!x.body.withheld || x.body.subjects.length || x.body.sgpa !== null) wrong++; return; }
    if (x.status !== 200 || x.body.sgpa !== tr.sgpa || x.body.subjects.some((s, j) => s.grade !== tr.subs[j][0] || s.total !== tr.subs[j][1])) wrong++; });
}
ok(`all 1000 students see exactly their own marks (${Date.now() - t} ms)`, wrong === 0, wrong);
const one = await look(ht(1).toLowerCase());
ok('small letters accepted; answer not cached', one.status === 200 && one.headers.get('cache-control') === 'no-store');
ok('unknown number: no result', (await look('23ZZ1A9999')).status === 404);
ok('SQL in the number refused', (await look("23ZZ' OR 1=1")).status === 400);

const pv = (await db.resultExam.findUnique({ where: { id: exam.id } })).version;
ok('published cannot be replaced', (await call('POST', `/exam-results/admin/${exam.id}/replace?version=${pv}`, { token: up, form: form(good.file) })).status === 409);
ok('published cannot be deleted', (await call('DELETE', `/exam-results/admin/${exam.id}?version=${pv}`, { token: up })).status === 409);
ok('withdraw needs a reason', (await call('POST', `/exam-results/admin/${exam.id}/withdraw`, { token: pub, json: { version: pv, reason: '' } })).status === 400);
r = await call('POST', `/exam-results/admin/${exam.id}/withdraw`, { token: pub, json: { version: pv, reason: 'Test of withdrawing' } });
ok('withdrawn disappears at once', r.status === 200 && (await call('GET', '/exam-results')).body.length === 0 && (await look(ht(1))).status === 404);
r = await call('POST', `/exam-results/admin/${exam.id}/replace?version=${r.body.version}`, { token: pub, form: form(good.file, { showMarks: 'false', sgpaRounding: 'NONE' }) });
ok('corrected file after withdrawing', r.body.saved === true && r.body.exam.status === 'DRAFT', r.body);
r = await call('POST', `/exam-results/admin/${exam.id}/publish`, { token: up, json: { version: r.body.exam.version } });
const g = await look(ht(1));
ok('supplementary: no SGPA', g.body.sgpa === null, g.body.sgpa);
ok('grades only when marks are hidden', r.status === 200 && g.body.subjects.every((s) => s.total === null && s.internal === null && s.external === null && s.grade), g.body);
const logs = await db.auditLog.findMany({ where: { module: 'exam_results' } });
ok('audit: every step, no marks', ['CREATE', 'PUBLISH', 'UNPUBLISH', 'REPLACE'].every((x) => logs.some((l) => l.action === x)) && !logs.some((l) => /subjects|sgpa/i.test(l.details ?? '')));

// ---- who may work with results ----
const login = (email, password) => call('POST', '/auth/login', { json: { email, password } });
await db.admin.deleteMany({ where: { email: { in: ['head@example.test', 'new.person@example.test', 'boss@example.test'] } } });
await admin('head@example.test', false);
const head = await db.admin.findUniqueOrThrow({ where: { email: 'head@example.test' } });
await db.adminRole.create({ data: { adminId: head.id, roleId: (await db.role.findUniqueOrThrow({ where: { name: 'Exam Results' } })).id } });
const ht1 = (await login(head.email, 'Test-Only-Pass-123')).body.accessToken;
ok('staff list: not without the role or sign-in', (await call('GET', '/exam-results/staff', { token: other })).status === 403 && (await call('GET', '/exam-results/staff')).status === 401);
ok('one role: whoever manages staff also uploads', (await call('GET', '/exam-results/admin/template?programme=MBA', { token: ht1 })).status === 200);
const person = { name: 'New Person', email: ' New.Person@example.test ' };
r = await call('POST', '/exam-results/staff', { token: ht1, json: person });
const temp = r.body.password, np = r.body.staff;
ok('account made, temporary password in this answer only', r.status === 200 && /^.{5}-.{4}-.{5}$/.test(temp) && np.email === 'new.person@example.test' && r.headers.get('cache-control') === 'no-store', r.status);
ok('the same e-mail twice is refused', (await call('POST', '/exam-results/staff', { token: ht1, json: person })).status === 409);
const list2 = await call('GET', '/exam-results/staff', { token: ht1 });
ok('staff list has no passwords', list2.body.some((x) => x.id === np.id) && !/\$2b\$|"password"/.test(JSON.stringify(list2.body)));
r = await login(np.email, temp);
let mine = r.body.accessToken;
ok('a temporary password opens nothing', r.body.admin.mustChangePassword === true && (await call('GET', '/exam-results/admin', { token: mine })).status === 403);
const change = (token, current, next) => call('POST', '/exam-results/staff/password', { token, json: { current, next } });
ok('weak, wrong or same passwords refused', (await Promise.all([change(mine, temp, 'short1'), change(mine, 'not-it', 'Good-Pass-4321'), change(mine, temp, temp), change(mine, temp, 'New.Person99x')])).every((x) => x.status === 400));
ok('own password set', (await change(mine, temp, 'Good-Pass-4321')).status === 200);
ok('the older sign-in and the temporary password have ended', (await call('GET', '/exam-results/admin', { token: mine })).status === 401 && (await login(np.email, temp)).status === 401);
mine = (await login(np.email, 'Good-Pass-4321')).body.accessToken;
ok('now results open', (await call('GET', '/exam-results/admin', { token: mine })).status === 200);
const act = (id, what) => call('POST', `/exam-results/staff/${id}/${what}`, { token: ht1 });
ok('access removed at once', (await act(np.id, 'remove-access')).status === 200 && (await call('GET', '/exam-results/admin', { token: mine })).status === 401 && (await login(np.email, 'Good-Pass-4321')).status === 401);
ok('access given back', (await act(np.id, 'give-access')).status === 200 && !!(await login(np.email, 'Good-Pass-4321')).body.accessToken);
ok('a reset ends the sign-in', (await act(np.id, 'reset-password')).body.password !== temp && (await call('GET', '/exam-results/admin', { token: mine })).status === 401);
ok('nobody removes or resets themselves', (await act(head.id, 'remove-access')).status === 400 && (await act(head.id, 'reset-password')).status === 400);
const boss = await db.admin.create({ data: { email: 'boss@example.test', name: 'Boss', password: 'x', isSuperAdmin: true, permissions: [] } });
const norole = await db.admin.findUniqueOrThrow({ where: { email: 'other@example.test' } });
ok('accounts outside results cannot be reached', (await act(boss.id, 'reset-password')).status === 404 && (await act(norole.id, 'reset-password')).status === 404);
const staffLogs = await db.auditLog.findMany({ where: { module: 'exam_results_staff' } });
ok('audit: staff steps, no passwords', ['CREATE', 'DISABLE', 'ENABLE', 'RESET_PASSWORD', 'UPDATE'].every((x) => staffLogs.some((l) => l.action === x)) && !staffLogs.some((l) => (l.details ?? '').includes(temp) || /Good-Pass|\$2b\$/.test(l.details ?? '')));
const tries = [];
for (let i = 0; i < 11; i++) tries.push((await login(np.email, 'wrong-password')).status);
ok('guessing one password is stopped', tries.slice(0, 10).every((x) => x === 401) && tries[10] === 429, tries);
ok('others still sign in', !!(await login(head.email, 'Test-Only-Pass-123')).body.accessToken);

console.log(failed ? `\n${failed} FAILED` : '\nALL PASSED');
await db.$disconnect(); process.exit(failed ? 1 : 0);
