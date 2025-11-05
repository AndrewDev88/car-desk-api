import { Injectable } from '@nestjs/common';
import { VinMaskingService } from '../../domain/services/vin-masking.service';

@Injectable()
export class VinMaskingInfrastructureService implements VinMaskingService {
  mask(vin: string): string {
    if (!vin || vin.length <= 8) {
      return vin;
    }

    const prefix = vin.slice(0, 4);
    const suffix = vin.slice(-4);
    const masked = '*'.repeat(vin.length - 8);

    return `${prefix}${masked}${suffix}`;
  }
}