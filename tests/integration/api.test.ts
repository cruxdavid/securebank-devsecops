import type { DatabaseSync } from 'node:sqlite';
import request from 'supertest';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { createApp } from '../../src/app.js';
import { openDatabase } from '../../src/database/connection.js';
import { createRepository } from '../../src/repositories/bank.js';
import { createBankService } from '../../src/services/bank.js';

let database: DatabaseSync;
let app: ReturnType<typeof createApp>;

beforeEach(() => {
  database = openDatabase();
  app = createApp(createBankService(createRepository(database)));
});

afterEach(() => database.close());

it('serves health, synthetic customers and accounts', async () => {
  await request(app).get('/health').expect(200, { status: 'ok' });
  await request(app).get('/api/customers/1').expect(200, {
    id: 1, name: 'Avery Demo', email: 'avery@example.com',
  });
  await request(app).get('/api/accounts/1').expect(200, {
    id: 1, customerId: 1, accountType: 'checking', balanceCents: 9300, currency: 'USD',
  });
});

it.each(['/api/customers/99', '/api/accounts/99', '/unknown'])('returns 404 for %s', async path => {
  await request(app).get(path).expect(404, { code: 'NOT_FOUND', message: 'Resource not found.' });
});

it.each(['/api/customers/0', '/api/accounts/-1', '/api/customers/%ZZ', '/api/accounts/1.5'])(
  'returns 400 for %s', async path => {
    await request(app).get(path).expect(400, { code: 'INVALID_INPUT', message: 'Invalid request.' });
  },
);

it('returns a stable, ordered subset without altering unfiltered results', async () => {
  const all = await request(app).get('/api/transactions').expect(200);
  expect(all.body.map((row: { id: number }) => row.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  const subset = await request(app).get('/api/transactions?accountId=2').expect(200);
  expect(subset.body).toEqual(all.body.slice(3, 6));
  for (const row of subset.body) expect(row.accountId).toBe(2);
  await request(app).get('/api/transactions?accountId=99').expect(200, []);
  await request(app).get('/api/transactions').expect(200, all.body);
});

it.each(['', '0', '-1', '01', '1.5', '1e1', 'abc', '1%20', '1&accountId=2', '9007199254740992'])(
  'rejects malformed accountId=%s', async value => {
    await request(app).get(`/api/transactions?accountId=${value}`).expect(400, {
      code: 'INVALID_INPUT', message: 'Invalid request.',
    });
  },
);

it('does not treat unsupported filters as unfiltered requests', async () => {
  await request(app).get('/api/transactions?accountId[]=1').expect(400);
});

it('does not expose internal errors in HTTP responses', async () => {
  const service = createBankService(createRepository(database));
  const broken = createApp({ ...service, customer() { throw new Error('Internal details'); } });
  await request(broken).get('/api/customers/1').expect(500, {
    code: 'INTERNAL_ERROR', message: 'Internal server error.',
  });
});
