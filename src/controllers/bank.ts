import type { Request, Response } from 'express';
import type { BankService } from '../services/bank.js';

export class InvalidIdentifier extends Error {}

function identifier(input: unknown): number {
  if (typeof input !== 'string' || !/^[1-9]\d*$/.test(input) || !Number.isSafeInteger(Number(input))) {
    throw new InvalidIdentifier();
  }
  return Number(input);
}

export function createControllers(service: BankService) {
  return {
    customer(request: Request, response: Response) {
      response.json(service.customer(identifier(request.params.id)));
    },
    account(request: Request, response: Response) {
      response.json(service.account(identifier(request.params.id)));
    },
    transactions(request: Request, response: Response) {
      const query = request.query;
      if (Object.keys(query).some(key => key !== 'accountId')) throw new InvalidIdentifier();
      const { accountId } = query;
      response.json(service.transactions(accountId === undefined ? undefined : identifier(accountId)));
    },
  };
}
