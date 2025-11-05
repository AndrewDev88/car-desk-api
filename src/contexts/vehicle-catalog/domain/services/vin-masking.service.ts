export const VIN_MASKING_SERVICE = Symbol('VIN_MASKING_SERVICE');

export interface VinMaskingService {
  mask(vin: string): string;
}