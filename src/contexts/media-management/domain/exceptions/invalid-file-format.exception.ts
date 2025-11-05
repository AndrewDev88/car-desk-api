import { DomainException } from '../../../../shared/domain/exceptions/domain.exception';

export class InvalidFileFormatException extends DomainException {
  constructor(mimeType: string) {
    super(`Files of type ${mimeType} are not allowed`);
    this.name = 'InvalidFileFormatException';
  }
}