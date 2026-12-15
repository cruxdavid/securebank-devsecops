import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, it } from 'vitest';
import { openDatabase } from '../../src/database/connection.js';
import { createRepository } from '../../src/repositories/bank.js';

it('seeds deterministic, read-only, isolated databases', () => {
  const first = openDatabase();
  const second = openDatabase();
  try {
    const repository = createRepository(first);
    expect(repository.listTransactions()).toEqual(createRepository(second).listTransactions());
    expect(repository.findCustomer(3)).toBeDefined();
    expect(repository.findCustomer(4)).toBeUndefined();
    expect(repository.findAccount(5)).toBeUndefined();
    for (const id of [1, 2, 3, 4]) {
      const transactions = repository.listTransactions(id);
      expect(transactions).toHaveLength(3);
      const balance = transactions.reduce((sum, row) => sum + Number(row.amountCents), 0);
      expect(repository.findAccount(id)?.balanceCents).toBe(balance);
    }
    expect(() => first.exec('CREATE TABLE unexpected (id INTEGER)')).toThrow();
  } finally {
    first.close();
    second.close();
  }
});

it('reopens a lab file without duplicate rows and rejects unrelated databases', () => {
  const folder = mkdtempSync('test-db-');
  try {
    const path = join(folder, 'lab.sqlite');
    openDatabase(path).close();
    const reopened = openDatabase(path);
    try {
      expect(createRepository(reopened).listTransactions()).toHaveLength(12);
    } finally {
      reopened.close();
    }
    const otherPath = join(folder, 'other.sqlite');
    const other = new DatabaseSync(otherPath);
    other.exec('CREATE TABLE example (id INTEGER)');
    other.close();
    expect(() => openDatabase(otherPath)).toThrow('Expected a SecureBank lab database');
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});
