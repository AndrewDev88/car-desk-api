import { DomainException } from '../../../../shared/domain/exceptions/domain.exception';

export class FileTooLargeException extends DomainException {
  constructor(maxSizeMb: number) {
    super(`File size exceeds the allowed limit of ${maxSizeMb}MB`);
    this.name = 'FileTooLargeException';
  }
}