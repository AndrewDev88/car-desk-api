import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  JoinColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Vehicle } from '../../../domain/entities/vehicle.entity';
import { UserEntity } from '../../../../identity/infrastructure/persistence/entities/user.entity';

@Entity({ name: 'vehicle' })
export class VehicleEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'owner_id' })
  ownerId!: string;

  @ManyToOne(() => UserEntity, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'owner_id' })
  owner!: UserEntity;

  @Column({ name: 'car_manufacturer' })
  carManufacturer!: string;

  @Column({ name: 'car_model' })
  carModel!: string;

  @Column()
  year!: number;

  @Column()
  vin!: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price!: number;

  @Column('int')
  mileage!: number;

  @Column('text')
  description!: string;

  @Column({ name: 'publish_date', type: 'timestamp with time zone' })
  publishDate!: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  static fromDomain(vehicle: Vehicle): VehicleEntity {
    const entity = new VehicleEntity();
    entity.id = vehicle.id;
    entity.ownerId = vehicle.ownerId;
    entity.carManufacturer = vehicle.carManufacturer;
    entity.carModel = vehicle.carModel;
    entity.year = vehicle.year;
    entity.vin = vehicle.vin;
    entity.price = vehicle.price;
    entity.mileage = vehicle.mileage;
    entity.description = vehicle.description;
    entity.publishDate = vehicle.publishDate;
    entity.createdAt = vehicle.createdAt;
    entity.updatedAt = vehicle.updatedAt;
    return entity;
  }

  toDomain(): Vehicle {
    return Vehicle.create({
      id: this.id,
      ownerId: this.ownerId,
      carManufacturer: this.carManufacturer,
      carModel: this.carModel,
      year: this.year,
      vin: this.vin,
      price: Number(this.price),
      mileage: this.mileage,
      description: this.description,
      publishDate: this.publishDate,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    });
  }
}