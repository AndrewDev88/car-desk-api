export const OWNERSHIP_VALIDATOR = Symbol('OWNERSHIP_VALIDATOR');

export interface OwnershipValidatorService {
  assertOwner(actorId: string, ownerId: string): void;
}