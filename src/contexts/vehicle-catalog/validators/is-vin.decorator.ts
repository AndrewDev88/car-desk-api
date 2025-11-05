import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

const VIN_REGEX = /^[A-HJ-NPR-Z0-9]{17}$/;

export function IsVin(validationOptions?: ValidationOptions): PropertyDecorator {
  return (object: object, propertyName: string | symbol) => {
    registerDecorator({
      name: 'isVin',
      target: object.constructor,
      propertyName: propertyName.toString(),
      options: validationOptions,
      validator: {
        validate(value: unknown, _args: ValidationArguments): boolean {
          if (value === null || value === undefined) {
            return true;
          }

          if (typeof value !== 'string') {
            return false;
          }

          return VIN_REGEX.test(value);
        },
        defaultMessage(args: ValidationArguments): string {
          return `${args.property} must be a valid VIN`;
        },
      },
    });
  };
}