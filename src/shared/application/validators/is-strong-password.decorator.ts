import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export interface StrongPasswordOptions {
  minLength?: number;
  requireUppercase?: boolean;
  requireLowercase?: boolean;
  requireDigit?: boolean;
  requireSymbol?: boolean;
}

export function IsStrongPassword(options: StrongPasswordOptions = {}, validationOptions?: ValidationOptions,): PropertyDecorator {
  const {
    minLength = 8,
    requireUppercase = true,
    requireLowercase = true,
    requireDigit = true,
    requireSymbol = true,
  } = options;

  return (object: object, propertyName: string | symbol) => {
    registerDecorator({
      name: 'isStrongPassword',
      target: object.constructor,
      propertyName: propertyName.toString(),
      options: validationOptions,
      validator: {
        validate(value: unknown): boolean {
          if (value === null || value === undefined) {
            return true;
          }

          if (typeof value !== 'string') {
            return false;
          }

          if (value.length < minLength) {
            return false;
          }

          if (requireUppercase && !/[A-Z]/.test(value)) {
            return false;
          }

          if (requireLowercase && !/[a-z]/.test(value)) {
            return false;
          }

          if (requireDigit && !/[0-9]/.test(value)) {
            return false;
          }

          if (requireSymbol && !/[^A-Za-z0-9]/.test(value)) {
            return false;
          }

          return true;
        },
        defaultMessage(args: ValidationArguments): string {
          return `${args.property} must contain at least ${minLength} characters, including uppercase, lowercase, number, and symbol`;
        },
      },
    });
  };
}