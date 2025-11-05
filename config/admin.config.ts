import { registerAs } from '@nestjs/config';
import { isEmail } from 'class-validator';

export interface AdminConfig {
  email?: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  roles?: string[];
}

interface RawAdminConfig {
  email?: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  roles?: string;
}

function parseRoles(value: string | undefined): string[] | undefined {
  if (!value) {
    return undefined;
  }

  return value
    .split(',')
    .map((role) => role.trim().toLowerCase())
    .filter((role) => role.length > 0);
}

function ensureValid(config: RawAdminConfig): AdminConfig {
  const isConfigured = Boolean(config.email || config.password || config.roles);

  if (!isConfigured) {
    return {};
  }

  if (!config.email || !isEmail(config.email)) {
    throw new Error('Invalid admin configuration: ADMIN_EMAIL must be a valid email address');
  }

  if (!config.password || config.password.length < 8) {
    throw new Error('Invalid admin configuration: ADMIN_PASSWORD must be at least 8 characters long');
  }

  const roles = parseRoles(config.roles) ?? ['admin', 'user'];
  if (roles.length === 0) {
    throw new Error('Invalid admin configuration: ADMIN_ROLES must contain at least one role');
  }

  const uniqueRoles = Array.from(new Set(roles));

  return {
    email: config.email,
    password: config.password,
    firstName: config.firstName?.trim() || 'Admin',
    lastName: config.lastName?.trim() || 'User',
    roles: uniqueRoles,
  };
}

export default registerAs<AdminConfig>('admin', () =>
  ensureValid({
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
    firstName: process.env.ADMIN_FIRST_NAME,
    lastName: process.env.ADMIN_LAST_NAME,
    roles: process.env.ADMIN_ROLES,
  }),
);