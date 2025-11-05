import { registerAs } from '@nestjs/config';

export interface JwtConfig {
  accessTokenSecret: string;
  refreshTokenSecret: string;
  accessTokenExpiresIn: string;
  refreshTokenExpiresIn: string;
}

function ensureSecret(value: string | undefined, fallback: string, field: string): string {
  const secret = (value ?? fallback).trim();
  if (secret.length < 16) {
    throw new Error(`Invalid JWT configuration: ${field} must be at least 16 characters long`);
  }
  return secret;
}

function ensureDuration(value: string | undefined, fallback: string, field: string): string {
  const result = (value ?? fallback).trim();
  if (!result) {
    throw new Error(`Invalid JWT configuration: ${field} must not be empty`);
  }
  return result;
}

export default registerAs<JwtConfig>('jwt', () => ({
  accessTokenSecret: ensureSecret(process.env.JWT_ACCESS_SECRET, 'access-secret-access', 'JWT_ACCESS_SECRET'),
  refreshTokenSecret: ensureSecret(process.env.JWT_REFRESH_SECRET, 'refresh-secret-refresh', 'JWT_REFRESH_SECRET'),
  accessTokenExpiresIn: ensureDuration(process.env.JWT_ACCESS_EXPIRES, '15m', 'JWT_ACCESS_EXPIRES'),
  refreshTokenExpiresIn: ensureDuration(process.env.JWT_REFRESH_EXPIRES, '7d', 'JWT_REFRESH_EXPIRES'),
}));