import type { BankRepository } from '../repositories/bank.js';

export class ResourceNotFound extends Error {}

function requireResource<Resource>(resource: Resource | undefined): Resource {
  if (resource === undefined) throw new ResourceNotFound();
  return resource;
}

export function createBankService(repository: BankRepository) {
  return {
    customer: (id: number) => requireResource(repository.findCustomer(id)),
    account: (id: number) => requireResource(repository.findAccount(id)),
    transactions: (accountId?: number) => repository.listTransactions(accountId),
  };
}

export type BankService = ReturnType<typeof createBankService>;
