import { registerAs } from '@nestjs/config';

export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  name: string;
  synchronize: boolean;
}

function ensureString(value: string | undefined, fallback: string, field: string): string {
  const result = (value ?? fallback).trim();
  if (!result) {
    throw new Error(`Invalid database configuration: ${field} must not be empty`);
  }
  return result;
}

function ensurePort(value: string | undefined, fallback: number): number {
  const parsed = Number(value ?? fallback);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error('Invalid database configuration: DB_PORT must be a positive integer');
  }
  return parsed;
}

function ensureBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) {
    return fallback;
  }

  const normalised = value.toLowerCase();
  if (normalised === 'true') {
    return true;
  }
  if (normalised === 'false') {
    return false;
  }

  throw new Error('Invalid database configuration: DB_SYNCHRONIZE must be "true" or "false"');
}

export default registerAs<DatabaseConfig>('database', () => ({
  host: ensureString(process.env.DB_HOST, 'localhost', 'DB_HOST'),
  port: ensurePort(process.env.DB_PORT, 5432),
  username: ensureString(process.env.DB_USER, 'postgres', 'DB_USER'),
  password: ensureString(process.env.DB_PASSWORD, 'postgres', 'DB_PASSWORD'),
  name: ensureString(process.env.DB_NAME, 'auto_desk', 'DB_NAME'),
  synchronize: ensureBoolean(process.env.DB_SYNCHRONIZE, true),
}));