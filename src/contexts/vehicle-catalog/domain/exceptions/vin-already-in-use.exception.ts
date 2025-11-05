import { DomainException } from '../../../../shared/domain/exceptions/domain.exception';

export class VinAlreadyInUseException extends DomainException {
  constructor(vin: string) {
    super(`Vehicle with VIN "${vin}" already exists`);
    this.name = 'VinAlreadyInUseException';
  }
}