const test = require('node:test');
const assert = require('node:assert');
process.env.DATABASE_URL = process.env.DATABASE_URL || 'file:./dev.db';
const app = require('../src/server');
const prisma = require('../src/db');

let server, base, cookie;

async function get(path, c = cookie) {
  const r = await fetch(base + path, { headers: c ? { cookie: c } : {} });
  return { status: r.status, body: await r.json() };
}

test.before(async () => {
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}`;
  const r = await fetch(base + '/api/auth/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: 'student1@placetrack.test', password: process.env.TEST_STUDENT_PASSWORD || 'StudentPass123!' }),
  });
  assert.strictEqual(r.status, 200, 'login failed - run `npm run seed` first');
  cookie = r.headers.get('set-cookie').split(';')[0];
});
test.after(async () => { server.close(); await prisma.$disconnect(); });

test('requires login', async () => {
  assert.strictEqual((await get('/api/drives', null)).status, 401);
  assert.strictEqual((await get('/api/companies', null)).status, 401);
});

test('GET /api/companies sorted by name, {id,name} only', async () => {
  const { status, body } = await get('/api/companies');
  assert.strictEqual(status, 200);
  assert.strictEqual(body.length, 5);
  assert.deepStrictEqual(Object.keys(body[0]).sort(), ['id', 'name']);
  const names = body.map((c) => c.name);
  assert.deepStrictEqual(names, [...names].sort());
});

test('AC2: no companyId returns all drives', async () => {
  const { body } = await get('/api/drives');
  assert.strictEqual(body.length, 12);
});

test('AC1: companyId filters, sorted by deadline asc', async () => {
  const company = (await get('/api/companies')).body[0];
  const { status, body } = await get(`/api/drives?companyId=${company.id}`);
  assert.strictEqual(status, 200);
  assert.ok(body.length > 0);
  assert.ok(body.every((d) => d.company === company.name));
  const t = body.map((d) => new Date(d.deadline).getTime());
  assert.deepStrictEqual(t, [...t].sort((a, b) => a - b));
});

test('AC3: invalid companyId -> 400 VALIDATION_ERROR', async () => {
  const { status, body } = await get('/api/drives?companyId=%27%3B%20DROP');
  assert.strictEqual(status, 400);
  assert.strictEqual(body.error.code, 'VALIDATION_ERROR');
});

test('AC4: valid but unknown companyId -> 200 []', async () => {
  const { status, body } = await get('/api/drives?companyId=c' + 'a'.repeat(24));
  assert.strictEqual(status, 200);
  assert.deepStrictEqual(body, []);
});

test('AC5: companyId combines with status', async () => {
  const company = (await get('/api/companies')).body[0];
  const all = (await get(`/api/drives?companyId=${company.id}`)).body;
  const open = (await get(`/api/drives?companyId=${company.id}&status=OPEN`)).body;
  assert.ok(open.every((d) => d.status === 'OPEN'));
  assert.strictEqual(open.length, all.filter((d) => d.status === 'OPEN').length);
});
