import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

interface ExceptionBody {
  readonly error?: unknown;
  readonly message?: unknown;
}

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApiExceptionFilter.name);

  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const request: unknown = context.getRequest();
    const response: unknown = context.getResponse();
    const { httpAdapter } = this.httpAdapterHost;
    const rawMethod: unknown = httpAdapter.getRequestMethod(request);
    const rawPath: unknown = httpAdapter.getRequestUrl(request);
    const method = typeof rawMethod === 'string' ? rawMethod : 'UNKNOWN';
    const path = typeof rawPath === 'string' ? rawPath : 'unknown';

    const statusCode =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const { error, message } = this.getPublicDetails(exception, statusCode);

    if (statusCode >= 500) {
      this.logger.error(
        `${method} ${path} failed`,
        exception instanceof Error ? exception.stack : String(exception),
      );
    }

    httpAdapter.reply(
      response,
      {
        statusCode,
        error,
        message,
        path,
        timestamp: new Date().toISOString(),
      },
      statusCode,
    );
  }

  private getPublicDetails(
    exception: unknown,
    statusCode: number,
  ): { error: string; message: string | string[] } {
    if (!(exception instanceof HttpException)) {
      return {
        error: 'Internal Server Error',
        message: 'An unexpected error occurred.',
      };
    }

    const exceptionResponse = exception.getResponse();

    if (typeof exceptionResponse === 'string') {
      return {
        error: this.getStatusLabel(statusCode),
        message: exceptionResponse,
      };
    }

    const body = exceptionResponse as ExceptionBody;

    return {
      error:
        typeof body.error === 'string'
          ? body.error
          : this.getStatusLabel(statusCode),
      message: this.toPublicMessage(body.message),
    };
  }

  private getStatusLabel(statusCode: number): string {
    const label: unknown = HttpStatus[statusCode as HttpStatus];
    return typeof label === 'string' ? label : 'Error';
  }

  private toPublicMessage(message: unknown): string | string[] {
    if (typeof message === 'string') {
      return message;
    }

    if (
      Array.isArray(message) &&
      message.every((item) => typeof item === 'string')
    ) {
      return message;
    }

    return 'Request failed.';
  }
}
