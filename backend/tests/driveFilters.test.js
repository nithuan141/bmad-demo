const test = require('node:test');
const assert = require('node:assert');
const { buildDriveWhere } = require('../src/lib/driveFilters');
const { DriveListQuerySchema } = require('../src/validation/schemas');

test('buildDriveWhere: empty query -> no filter', () => {
  assert.deepStrictEqual(buildDriveWhere({}), {});
});
test('buildDriveWhere: companyId and status combine', () => {
  assert.deepStrictEqual(buildDriveWhere({ companyId: 'abc', status: 'OPEN' }), { companyId: 'abc', status: 'OPEN' });
});
test('schema: rejects bad companyId and unknown fields', () => {
  assert.ok(!DriveListQuerySchema.safeParse({ companyId: 'not valid!' }).success);
  assert.ok(!DriveListQuerySchema.safeParse({ foo: '1' }).success);
  assert.ok(DriveListQuerySchema.safeParse({}).success);
});
