import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../../../../shared/infrastructure/database/base.repository';
import type { VehicleRepository, VehicleFilters } from '../../../domain/repositories/vehicle.repository.interface';
import { Vehicle } from '../../../domain/entities/vehicle.entity';
import { VehicleEntity } from '../entities/vehicle.entity';

@Injectable()
export class TypeOrmVehicleRepository extends BaseRepository<VehicleEntity> implements VehicleRepository {
  constructor(
    @InjectRepository(VehicleEntity)
    repository: Repository<VehicleEntity>,
  ) {
    super(repository);
  }

  async save(vehicle: Vehicle): Promise<Vehicle> {
    const entity = VehicleEntity.fromDomain(vehicle);
    const saved = await this.repository.save(entity);
    return saved.toDomain();
  }

  async findById(id: string): Promise<Vehicle | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? entity.toDomain() : null;
  }

  async findByVin(vin: string): Promise<Vehicle | null> {
    const entity = await this.repository.findOne({ where: { vin } });
    return entity ? entity.toDomain() : null;
  }

  async findAll(filters?: VehicleFilters): Promise<Vehicle[]> {
    const qb = this.repository.createQueryBuilder('vehicle');

    if (filters?.ownerId) {
      qb.andWhere('vehicle.ownerId = :ownerId', { ownerId: filters.ownerId });
    }

    if (filters?.manufacturer) {
      qb.andWhere('vehicle.carManufacturer ILIKE :manufacturer', {
        manufacturer: `%${filters.manufacturer}%`,
      });
    }

    if (filters?.model) {
      qb.andWhere('vehicle.carModel ILIKE :model', { model: `%${filters.model}%` });
    }

    if (typeof filters?.minYear === 'number') {
      qb.andWhere('vehicle.year >= :minYear', { minYear: filters.minYear });
    }

    if (typeof filters?.maxYear === 'number') {
      qb.andWhere('vehicle.year <= :maxYear', { maxYear: filters.maxYear });
    }

    if (typeof filters?.minPrice === 'number') {
      qb.andWhere('vehicle.price >= :minPrice', { minPrice: filters.minPrice });
    }

    if (typeof filters?.maxPrice === 'number') {
      qb.andWhere('vehicle.price <= :maxPrice', { maxPrice: filters.maxPrice });
    }

    qb.orderBy('vehicle.publishDate', 'DESC');

    const entities = await qb.getMany();
    return entities.map((entity) => entity.toDomain());
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
