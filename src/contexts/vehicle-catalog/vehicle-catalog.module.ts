import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { VehicleEntity } from './infrastructure/persistence/entities/vehicle.entity';
import { TypeOrmVehicleRepository } from './infrastructure/persistence/repositories/vehicle.repository';
import { VehicleCatalogService } from './application/services/vehicle-catalog.service';
import { VehiclesController } from './presentation/controllers/vehicles.controller';
import { VinMaskingInfrastructureService } from './infrastructure/services/vin-masking.infrastructure-service';
import { OwnershipValidatorInfrastructureService } from './infrastructure/services/ownership-validator.infrastructure-service';
import { VEHICLE_REPOSITORY } from './domain/repositories/vehicle.repository.interface';
import { VIN_MASKING_SERVICE } from './domain/services/vin-masking.service';
import { OWNERSHIP_VALIDATOR } from './domain/services/ownership-validator.service';
import { JwtAuthGuard } from '../../shared/infrastructure/guards/jwt-auth.guard';
import { MediaManagementModule } from '../media-management/media-management.module';
import { IdentityModule } from '../identity/./identity.module';

@Module({
  imports: [
    ConfigModule,
    IdentityModule,
    MediaManagementModule,
    TypeOrmModule.forFeature([VehicleEntity]),
  ],
  controllers: [VehiclesController],
  providers: [
    VehicleCatalogService,
    TypeOrmVehicleRepository,
    VinMaskingInfrastructureService,
    OwnershipValidatorInfrastructureService,
    JwtAuthGuard,
    { provide: VEHICLE_REPOSITORY, useExisting: TypeOrmVehicleRepository },
    { provide: VIN_MASKING_SERVICE, useExisting: VinMaskingInfrastructureService },
    { provide: OWNERSHIP_VALIDATOR, useExisting: OwnershipValidatorInfrastructureService },
  ],
})
export class VehicleCatalogModule {}