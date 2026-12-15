import { expect, it } from 'vitest';
import { createBankService, ResourceNotFound } from '../../src/services/bank.js';

const service = createBankService({
  findCustomer: id => id === 1 ? { id, name: 'Example' } : undefined,
  findAccount: id => id === 2 ? { id, balanceCents: 0 } : undefined,
  listTransactions: accountId => accountId === 2 ? [{ accountId }] : [],
});

it('preserves valid resources and passes through the account filter', () => {
  expect(service.customer(1)).toEqual({ id: 1, name: 'Example' });
  expect(service.account(2)).toEqual({ id: 2, balanceCents: 0 });
  expect(service.transactions(2)).toEqual([{ accountId: 2 }]);
});

it('distinguishes missing resources from empty collections', () => {
  expect(() => service.customer(3)).toThrow(ResourceNotFound);
  expect(() => service.account(3)).toThrow(ResourceNotFound);
  expect(service.transactions(3)).toEqual([]);
});
