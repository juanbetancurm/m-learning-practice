const ALLOWED_ENVIRONMENTS = ['development', 'test', 'production'] as const;

type NodeEnvironment = (typeof ALLOWED_ENVIRONMENTS)[number];

export interface ValidatedEnvironment extends Record<string, unknown> {
  readonly NODE_ENV: NodeEnvironment;
  readonly PORT: number;
}

export function validateEnvironment(
  rawEnvironment: Record<string, unknown>,
): ValidatedEnvironment {
  const rawPort = rawEnvironment.PORT;
  const rawNodeEnvironment = rawEnvironment.NODE_ENV;
  const port =
    rawPort === undefined
      ? 3000
      : typeof rawPort === 'string' || typeof rawPort === 'number'
        ? Number(rawPort)
        : Number.NaN;
  const nodeEnvironment =
    rawNodeEnvironment === undefined
      ? 'development'
      : typeof rawNodeEnvironment === 'string'
        ? rawNodeEnvironment
        : '';

  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
  }

  if (!isNodeEnvironment(nodeEnvironment)) {
    throw new Error(
      `NODE_ENV must be one of ${ALLOWED_ENVIRONMENTS.join(', ')}.`,
    );
  }

  return {
    ...rawEnvironment,
    NODE_ENV: nodeEnvironment,
    PORT: port,
  };
}

function isNodeEnvironment(value: string): value is NodeEnvironment {
  return ALLOWED_ENVIRONMENTS.some((environment) => environment === value);
}
