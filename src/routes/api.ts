import { Router } from 'express';
import { createControllers } from '../controllers/bank.js';
import type { BankService } from '../services/bank.js';

export function apiRoutes(service: BankService) {
  const router = Router();
  const controllers = createControllers(service);
  router.get('/customers/:id', controllers.customer);
  router.get('/accounts/:id', controllers.account);
  router.get('/transactions', controllers.transactions);
  return router;
}
