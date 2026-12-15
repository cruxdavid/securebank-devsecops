import express from 'express';
import { handleError } from './middleware/errors.js';
import { apiRoutes } from './routes/api.js';
import { ResourceNotFound, type BankService } from './services/bank.js';

export function createApp(service: BankService) {
  const app = express();
  app.disable('x-powered-by');
  app.disable('etag');
  app.set('query parser', 'simple');
  app.get('/health', (_request, response) => response.json({ status: 'ok' }));
  app.use('/api', apiRoutes(service));
  app.use((_request, _response, next) => next(new ResourceNotFound()));
  app.use(handleError);
  return app;
}
