import type { Request, Response } from 'express';
import { renderHealthStatus } from '../views/health-view';

export function getHealth(_request: Request, response: Response): void {
  response.status(200).json(renderHealthStatus());
}
