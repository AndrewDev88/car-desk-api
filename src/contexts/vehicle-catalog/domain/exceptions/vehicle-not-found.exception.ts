import { DomainException } from '../../../../shared/domain/exceptions/domain.exception';

export class VehicleNotFoundException extends DomainException {
  constructor(id: string) {
    super(`Vehicle listing with id ${id} was not found`);
    this.name = 'VehicleNotFoundException';
  }
}