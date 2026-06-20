import { Test, TestingModule } from '@nestjs/testing';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import request from 'supertest';
import { configureApp } from './../src/app.config';
import { AppModule } from './../src/app.module';

describe('API foundation (e2e)', () => {
  let app: NestFastifyApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication<NestFastifyApplication>(
      new FastifyAdapter(),
    );
    configureApp(app);
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
  });

  it('GET /v1/health returns the service status', () => {
    return request(app.getHttpServer())
      .get('/v1/health')
      .expect(200)
      .expect((response) => {
        const body = requireRecord(response.body);

        expect(body.service).toBe('api');
        expect(body.status).toBe('ok');
        expect(typeof body.timestamp).toBe('string');
      });
  });

  it('transforms a valid details query value', () => {
    return request(app.getHttpServer())
      .get('/v1/health?details=true')
      .expect(200)
      .expect((response) => {
        const body = requireRecord(response.body);

        expect(typeof body.uptimeSeconds).toBe('number');
      });
  });

  it('rejects an invalid details query value', () => {
    return request(app.getHttpServer())
      .get('/v1/health?details=yes')
      .expect(400)
      .expect((response) => {
        const body = requireRecord(response.body);

        expect(body.statusCode).toBe(400);
        expect(body.error).toBe('Bad Request');
        expect(body.message).toEqual(['details must be a boolean value']);
      });
  });

  it('rejects unknown query properties', () => {
    return request(app.getHttpServer())
      .get('/v1/health?admin=true')
      .expect(400)
      .expect((response) => {
        const body = requireRecord(response.body);

        expect(body.statusCode).toBe(400);
        expect(body.message).toEqual(['property admin should not exist']);
      });
  });

  it('returns the standard error shape for an unknown route', () => {
    return request(app.getHttpServer())
      .get('/v1/does-not-exist')
      .expect(404)
      .expect((response) => {
        const body = requireRecord(response.body);

        expect(body.statusCode).toBe(404);
        expect(body.error).toBe('Not Found');
        expect(body.message).toBe('Cannot GET /v1/does-not-exist');
        expect(body.path).toBe('/v1/does-not-exist');
        expect(typeof body.timestamp).toBe('string');
      });
  });

  afterEach(async () => {
    await app.close();
  });
});

function requireRecord(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error('Expected the HTTP response body to be a JSON object.');
  }

  return value as Record<string, unknown>;
}
