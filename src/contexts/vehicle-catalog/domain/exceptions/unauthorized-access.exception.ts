import { DomainException } from '../../../../shared/domain/exceptions/domain.exception';

export class UnauthorizedAccessException extends DomainException {
  constructor() {
    super('You are not allowed to modify this vehicle listing');
    this.name = 'UnauthorizedAccessException';
  }
}