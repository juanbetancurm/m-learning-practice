import { validateEnvironment } from './environment';

describe('validateEnvironment', () => {
  it('uses safe local defaults', () => {
    expect(validateEnvironment({})).toMatchObject({
      NODE_ENV: 'development',
      PORT: 3000,
    });
  });

  it('converts a valid string port to a number', () => {
    expect(
      validateEnvironment({ NODE_ENV: 'test', PORT: '3100' }),
    ).toMatchObject({
      NODE_ENV: 'test',
      PORT: 3100,
    });
  });

  it.each(['0', '65536', 'not-a-number', '3000.5'])(
    'rejects invalid port %p',
    (port) => {
      expect(() => validateEnvironment({ PORT: port })).toThrow(
        'PORT must be an integer between 1 and 65535',
      );
    },
  );

  it('rejects an unsupported environment name', () => {
    expect(() => validateEnvironment({ NODE_ENV: 'staging' })).toThrow(
      'NODE_ENV must be one of development, test, production',
    );
  });

  it('rejects non-string environment values', () => {
    expect(() => validateEnvironment({ NODE_ENV: { name: 'test' } })).toThrow(
      'NODE_ENV must be one of development, test, production',
    );
  });
});
