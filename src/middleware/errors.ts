import type { ErrorRequestHandler } from 'express';
import { InvalidIdentifier } from '../controllers/bank.js';
import { ResourceNotFound } from '../services/bank.js';

export const handleError: ErrorRequestHandler = (error: unknown, _request, response, _next) => {
  if (error instanceof InvalidIdentifier || error instanceof URIError) {
    response.status(400).json({ code: 'INVALID_INPUT', message: 'Invalid request.' });
  } else if (error instanceof ResourceNotFound) {
    response.status(404).json({ code: 'NOT_FOUND', message: 'Resource not found.' });
  } else {
    response.status(500).json({ code: 'INTERNAL_ERROR', message: 'Internal server error.' });
  }
};
