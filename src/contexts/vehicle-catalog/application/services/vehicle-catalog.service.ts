import { Inject, Injectable } from '@nestjs/common';
import type { TokenPayload } from '../../../../shared/application/interfaces/token-service.interface';
import { VEHICLE_REPOSITORY } from '../../domain/repositories/vehicle.repository.interface';
import type { VehicleFilters, VehicleRepository } from '../../domain/repositories/vehicle.repository.interface';
import { CreateVehicleDto } from '../dto/create-vehicle.dto';
import { UpdateVehicleDto } from '../dto/update-vehicle.dto';
import { VehicleFiltersDto } from '../dto/vehicle-filters.dto';
import { VehicleListItemDto } from '../dto/vehicle-list-item.dto';
import { VehicleDetailDto } from '../dto/vehicle-detail.dto';
import { Vehicle } from '../../domain/entities/vehicle.entity';
import { VIN_MASKING_SERVICE } from '../../domain/services/vin-masking.service';
import type { VinMaskingService } from '../../domain/services/vin-masking.service';
import { OWNERSHIP_VALIDATOR } from '../../domain/services/ownership-validator.service';
import type { OwnershipValidatorService } from '../../domain/services/ownership-validator.service';
import { VehicleNotFoundException } from '../../domain/exceptions/vehicle-not-found.exception';
import { USER_SERVICE, UserService } from '../../../identity/application/services/user.service';
import { MediaApplicationService } from '../../../media-management/application/services/media.service';
import { VinAlreadyInUseException } from '../../domain/exceptions/vin-already-in-use.exception';

@Injectable()
export class VehicleCatalogService {
  constructor(
    @Inject(VEHICLE_REPOSITORY)
    private readonly repository: VehicleRepository,
    @Inject(VIN_MASKING_SERVICE)
    private readonly vinMaskingService: VinMaskingService,
    @Inject(OWNERSHIP_VALIDATOR)
    private readonly ownershipValidator: OwnershipValidatorService,
    @Inject(USER_SERVICE)
    private readonly userService: UserService,
    private readonly mediaService: MediaApplicationService,
  ) {}

  async createVehicle(owner: TokenPayload, dto: CreateVehicleDto, files: Express.Multer.File[]): Promise<VehicleDetailDto> {
    const existingVin = await this.repository.findByVin(dto.vin);
    if (existingVin) {
      throw new VinAlreadyInUseException(dto.vin);
    }

    const vehicle = Vehicle.create({
      ownerId: owner.userId,
      carManufacturer: dto.carManufacturer,
      carModel: dto.carModel,
      year: dto.year,
      vin: dto.vin,
      price: dto.price,
      mileage: dto.mileage,
      description: dto.description,
    });

    const saved = await this.repository.save(vehicle);

    if (files.length > 0) {
      await this.mediaService.uploadVehicleImages(saved.id, owner.userId, files);
    }

    const authorName = await this.resolveAuthorName(saved.ownerId);
    const images = await this.mediaService.getVehicleImages(saved.id);

    return VehicleDetailDto.fromDomain(saved, authorName, saved.vin, images);
  }

  async listVehicles(filtersDto: VehicleFiltersDto): Promise<VehicleListItemDto[]> {
    const filters = this.mapFilters(filtersDto);
    const vehicles = await this.repository.findAll(filters);
    const authorNames = await this.resolveAuthorNames(vehicles);

    const result: VehicleListItemDto[] = [];

    for (const vehicleItem of vehicles) {
      const image = await this.mediaService.getPrimaryImageUrl(vehicleItem.id);
      const author = authorNames.get(vehicleItem.ownerId) ?? 'Unknown';
      result.push(VehicleListItemDto.fromDomain(vehicleItem, author, image));
    }

    return result;
  }

  async getVehicle(id: string, actor?: TokenPayload): Promise<VehicleDetailDto> {
    const vehicle = await this.repository.findById(id);
    if (!vehicle) {
      throw new VehicleNotFoundException(id);
    }

    const isOwner = actor?.userId === vehicle.ownerId;
    const vin = isOwner ? vehicle.vin : this.vinMaskingService.mask(vehicle.vin);
    const authorName = await this.resolveAuthorName(vehicle.ownerId);
    const images = await this.mediaService.getVehicleImages(vehicle.id);

    return VehicleDetailDto.fromDomain(vehicle, authorName, vin, images);
  }

  async updateVehicle(
    id: string,
    actor: TokenPayload,
    dto: UpdateVehicleDto,
    files: Express.Multer.File[],
  ): Promise<VehicleDetailDto> {
    const vehicle = await this.repository.findById(id);
    if (!vehicle) {
      throw new VehicleNotFoundException(id);
    }

    this.ownershipValidator.assertOwner(actor.userId, vehicle.ownerId);

    if (dto.vin && dto.vin !== vehicle.vin) {
      const existingVin = await this.repository.findByVin(dto.vin);
      if (existingVin && existingVin.id !== vehicle.id) {
        throw new VinAlreadyInUseException(dto.vin);
      }
    }

    vehicle.update({
      carManufacturer: dto.carManufacturer,
      carModel: dto.carModel,
      year: dto.year,
      vin: dto.vin,
      price: dto.price,
      mileage: dto.mileage,
      description: dto.description,
    });

    const saved = await this.repository.save(vehicle);

    if (files.length > 0) {
      await this.mediaService.uploadVehicleImages(saved.id, actor.userId, files);
    }

    const authorName = await this.resolveAuthorName(saved.ownerId);
    const images = await this.mediaService.getVehicleImages(saved.id);

    return VehicleDetailDto.fromDomain(saved, authorName, saved.vin, images);
  }

  async deleteVehicle(id: string, actor: TokenPayload): Promise<void> {
    const vehicle = await this.repository.findById(id);
    if (!vehicle) {
      throw new VehicleNotFoundException(id);
    }

    this.ownershipValidator.assertOwner(actor.userId, vehicle.ownerId);

    await this.repository.delete(id);
    await this.mediaService.removeVehicleImages(id);
  }

  private mapFilters(filtersDto: VehicleFiltersDto): VehicleFilters {
    return {
      manufacturer: filtersDto.manufacturer,
      model: filtersDto.model,
      minYear: filtersDto.minYear,
      maxYear: filtersDto.maxYear,
      minPrice: filtersDto.minPrice,
      maxPrice: filtersDto.maxPrice,
    };
  }

  private async resolveAuthorName(ownerId: string): Promise<string> {
    const user = await this.userService.findSummaryById(ownerId);
    if (!user) {
      return 'Unknown';
    }
    return `${user.firstName} ${user.lastName}`.trim();
  }

  private async resolveAuthorNames(vehicles: Vehicle[]): Promise<Map<string, string>> {
    const uniqueOwnerIds = Array.from(new Set(vehicles.map((vehicle) => vehicle.ownerId)));
    const users = await Promise.all(uniqueOwnerIds.map((id) => this.userService.findSummaryById(id)));

    const result = new Map<string, string>();
    users.forEach((user, index) => {
      const ownerId = uniqueOwnerIds[index];
      if (user) {
        result.set(ownerId, `${user.firstName} ${user.lastName}`.trim());
      }
    });

    return result;
  }
}