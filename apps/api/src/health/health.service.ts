import { Injectable } from '@nestjs/common';

export interface HealthStatus {
  readonly service: 'api';
  readonly status: 'ok';
  readonly timestamp: string;
  readonly uptimeSeconds?: number;
}

@Injectable()
export class HealthService {
  getStatus(includeDetails: boolean): HealthStatus {
    const status: HealthStatus = {
      service: 'api',
      status: 'ok',
      timestamp: new Date().toISOString(),
    };

    if (!includeDetails) {
      return status;
    }

    return {
      ...status,
      uptimeSeconds: Math.floor(process.uptime()),
    };
  }
}
