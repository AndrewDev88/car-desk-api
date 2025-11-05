export const PASSWORD_HASHER = Symbol('PASSWORD_HASHER');

export interface PasswordHasherService {
  hash(plain: string): Promise<string>;
  compare(plain: string, hash: string): Promise<boolean>;
}