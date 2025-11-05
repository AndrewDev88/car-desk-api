import { registerAs } from '@nestjs/config';

export interface FileUploadConfig {
  uploadDir: string;
  maxFileSizeMb: number;
  allowedMimeTypes: string[];
}

function ensurePositiveNumber(value: string | undefined, fallback: number, field: string): number {
  const parsed = Number(value ?? fallback);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Invalid file upload configuration: ${field} must be a positive number`);
  }
  return parsed;
}

function ensureNonEmpty(value: string | undefined, fallback: string, field: string): string {
  const result = (value ?? fallback).trim();
  if (!result) {
    throw new Error(`Invalid file upload configuration: ${field} must not be empty`);
  }
  return result;
}

function parseMimeTypes(value: string): string[] {
  const types = value
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  if (types.length === 0) {
    throw new Error('Invalid file upload configuration: FILE_ALLOWED_TYPES must contain at least one MIME type');
  }

  return Array.from(new Set(types));
}

export default registerAs<FileUploadConfig>('fileUpload', () => {
  const uploadDir = ensureNonEmpty(process.env.FILE_UPLOAD_DIR, 'uploads', 'FILE_UPLOAD_DIR');
  const maxFileSizeMb = ensurePositiveNumber(process.env.FILE_MAX_SIZE_MB, 10, 'FILE_MAX_SIZE_MB');
  const allowedTypesRaw = ensureNonEmpty(
    process.env.FILE_ALLOWED_TYPES,
    'image/jpeg,image/png,image/webp',
    'FILE_ALLOWED_TYPES',
  );

  return {
    uploadDir,
    maxFileSizeMb,
    allowedMimeTypes: parseMimeTypes(allowedTypesRaw),
  };
});