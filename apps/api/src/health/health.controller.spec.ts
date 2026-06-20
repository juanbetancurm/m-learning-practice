import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

describe('HealthController', () => {
  let controller: HealthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [HealthService],
    }).compile();

    controller = module.get(HealthController);
  });

  it('returns an API health status', () => {
    const result = controller.getStatus({});

    expect(result.service).toBe('api');
    expect(result.status).toBe('ok');
    expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
    expect(result.uptimeSeconds).toBeUndefined();
  });

  it('includes process details only when requested', () => {
    const result = controller.getStatus({ details: true });

    expect(result.uptimeSeconds).toEqual(expect.any(Number));
  });
});
