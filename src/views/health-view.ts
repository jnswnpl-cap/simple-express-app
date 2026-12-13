import type { HealthStatus } from '../models/health-model';

export function renderHealthStatus(): HealthStatus {
  return { status: 'ok' };
}
