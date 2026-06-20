import { Controller, Get, Query } from '@nestjs/common';
import { HealthQueryDto } from './health-query.dto';
import { HealthService } from './health.service';
import type { HealthStatus } from './health.service';

@Controller({
  path: 'health',
  version: '1',
})
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  getStatus(@Query() query: HealthQueryDto): HealthStatus {
    return this.healthService.getStatus(query.details ?? false);
  }
}
