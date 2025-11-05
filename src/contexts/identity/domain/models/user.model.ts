import { randomUUID } from 'crypto';

export type UserProps = {
  id?: string;
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  roles?: string[];
  createdAt?: Date;
  updatedAt?: Date;
};

export class User {
  public readonly id: string;
  public email: string;
  public passwordHash: string;
  public firstName: string;
  public lastName: string;
  public roles: string[];
  public readonly createdAt: Date;
  public updatedAt: Date;

  private constructor(props: UserProps) {
    this.id = props.id ?? randomUUID();
    this.email = props.email;
    this.passwordHash = props.passwordHash;
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.roles = User.normalizeRoles(props.roles);
    this.createdAt = props.createdAt ?? new Date();
    this.updatedAt = props.updatedAt ?? new Date();
  }

  static create(props: UserProps): User {
    return new User(props);
  }

  updateProfile(profile: Partial<Pick<User, 'firstName' | 'lastName' | 'email' | 'roles'>>): void {
    if (profile.email) {
      this.email = profile.email;
    }
    if (profile.firstName) {
      this.firstName = profile.firstName;
    }
    if (profile.lastName) {
      this.lastName = profile.lastName;
    }
    if (profile.roles && profile.roles.length > 0) {
      this.roles = User.normalizeRoles(profile.roles);
    }

    this.touch();
  }

  updatePasswordHash(passwordHash: string): void {
    this.passwordHash = passwordHash;
    this.touch();
  }

  private touch(): void {
    this.updatedAt = new Date();
  }

  private static normalizeRoles(roles?: string[]): string[] {
    const source = roles && roles.length > 0 ? roles : ['user'];
    return Array.from(new Set(source.map((role) => role.toLowerCase())));
  }
}