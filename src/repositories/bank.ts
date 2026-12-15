import type { DatabaseSync } from 'node:sqlite';

export function createRepository(database: DatabaseSync) {
  const customer = database.prepare('SELECT id, name, email FROM customers WHERE id = ?');
  const account = database.prepare(`
    SELECT id, customerId, accountType, balanceCents, currency FROM accounts WHERE id = ?
  `);
  const transactions = 'SELECT id, accountId, amountCents, description, createdAt FROM transactions';
  const all = database.prepare(`${transactions} ORDER BY id`);
  const filtered = database.prepare(`${transactions} WHERE accountId = ? ORDER BY id`);

  return {
    findCustomer: (id: number) => customer.get(id),
    findAccount: (id: number) => account.get(id),
    listTransactions: (accountId?: number) =>
      accountId === undefined ? all.all() : filtered.all(accountId),
  };
}

export type BankRepository = ReturnType<typeof createRepository>;
