import type { DatabaseSync } from 'node:sqlite';

export function seed(database: DatabaseSync) {
  const customer = database.prepare('INSERT INTO customers (id, name, email) VALUES (?, ?, ?)');
  customer.run(1, 'Avery Demo', 'avery@example.com');
  customer.run(2, 'Robin Sample', 'robin@example.com');
  customer.run(3, 'Morgan Example', 'morgan@example.com');

  const account = database.prepare(`
    INSERT INTO accounts (id, customerId, accountType, balanceCents, currency)
    VALUES (?, ?, ?, ?, 'USD')
  `);
  const transaction = database.prepare(`
    INSERT INTO transactions (accountId, amountCents, description, createdAt)
    VALUES (?, ?, ?, ?)
  `);
  for (const [id, customerId, accountType] of [
    [1, 1, 'checking'], [2, 1, 'savings'], [3, 2, 'checking'], [4, 3, 'savings'],
  ] as const) {
    const opening = id * 10000;
    account.run(id, customerId, accountType, opening - 1200 + 500);
    transaction.run(id, opening, 'Opening deposit', '2026-01-01T12:00:00Z');
    transaction.run(id, -1200, 'Bookshop', '2026-01-02T12:00:00Z');
    transaction.run(id, 500, 'Credit', '2026-01-03T12:00:00Z');
  }
}
