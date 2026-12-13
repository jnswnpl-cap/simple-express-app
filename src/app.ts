import express, { type ErrorRequestHandler } from 'express';
import path from 'node:path';
import OpenApiValidator = require('express-openapi-validator');
import healthRoutes from './routes/health-routes';

const openApiPath = path.resolve(process.cwd(), 'openapi.yaml');

const validationErrorHandler: ErrorRequestHandler = (error, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  const status =
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    typeof error.status === 'number'
      ? error.status
      : 500;

  response.status(status).json({
    error: status >= 500 ? 'Internal server error' : 'Request validation failed',
  });
};

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(
    OpenApiValidator.middleware({
      apiSpec: openApiPath,
      validateRequests: true,
      validateResponses: true,
    }),
  );
  app.use('/api', healthRoutes);
  app.use(validationErrorHandler);

  return app;
}
