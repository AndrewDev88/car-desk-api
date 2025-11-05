import { Injectable } from '@nestjs/common';
import { OwnershipValidatorService } from '../../domain/services/ownership-validator.service';
import { UnauthorizedAccessException } from '../../domain/exceptions/unauthorized-access.exception';

@Injectable()
export class OwnershipValidatorInfrastructureService implements OwnershipValidatorService {
  assertOwner(actorId: string, ownerId: string): void {
    if (actorId !== ownerId) {
      throw new UnauthorizedAccessException();
    }
  }
}