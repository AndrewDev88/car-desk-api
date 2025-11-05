import { Vehicle } from '../entities/vehicle.entity';

export interface VehicleFilters {
  ownerId?: string;
  manufacturer?: string;
  model?: string;
  minYear?: number;
  maxYear?: number;
  minPrice?: number;
  maxPrice?: number;
}

export const VEHICLE_REPOSITORY = Symbol('VEHICLE_REPOSITORY');

export interface VehicleRepository {
  save(vehicle: Vehicle): Promise<Vehicle>;
  findById(id: string): Promise<Vehicle | null>;
  findByVin(vin: string): Promise<Vehicle | null>;
  findAll(filters?: VehicleFilters): Promise<Vehicle[]>;
  delete(id: string): Promise<void>;
}
