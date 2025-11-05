import { randomUUID } from 'crypto';

export interface VehicleProps {
  id?: string;
  ownerId: string;
  carManufacturer: string;
  carModel: string;
  year: number;
  vin: string;
  price: number;
  mileage: number;
  description: string;
  publishDate?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Vehicle {
  public readonly id: string;
  public readonly ownerId: string;
  public carManufacturer: string;
  public carModel: string;
  public year: number;
  public vin: string;
  public price: number;
  public mileage: number;
  public description: string;
  public readonly publishDate: Date;
  public readonly createdAt: Date;
  public updatedAt: Date;

  private constructor(props: VehicleProps) {
    this.id = props.id ?? randomUUID();
    this.ownerId = props.ownerId;
    this.carManufacturer = props.carManufacturer;
    this.carModel = props.carModel;
    this.year = props.year;
    this.vin = props.vin;
    this.price = props.price;
    this.mileage = props.mileage;
    this.description = props.description;
    this.publishDate = props.publishDate ?? new Date();
    this.createdAt = props.createdAt ?? new Date();
    this.updatedAt = props.updatedAt ?? new Date();
  }

  static create(props: VehicleProps): Vehicle {
    return new Vehicle(props);
  }

  update(details: Partial<Omit<VehicleProps, 'id' | 'ownerId'>>): void {
    if (details.carManufacturer) {
      this.carManufacturer = details.carManufacturer;
    }
    if (details.carModel) {
      this.carModel = details.carModel;
    }
    if (typeof details.year === 'number') {
      this.year = details.year;
    }
    if (details.vin) {
      this.vin = details.vin;
    }
    if (typeof details.price === 'number') {
      this.price = details.price;
    }
    if (typeof details.mileage === 'number') {
      this.mileage = details.mileage;
    }
    if (details.description) {
      this.description = details.description;
    }

    this.touch();
  }

  private touch(): void {
    this.updatedAt = new Date();
  }
}