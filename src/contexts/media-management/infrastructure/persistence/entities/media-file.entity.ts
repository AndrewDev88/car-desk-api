import { Column, CreateDateColumn, Entity, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { MediaFile } from '../../../domain/models/media-file.model';
import { VehicleEntity } from '../../../../vehicle-catalog/infrastructure/persistence/entities/vehicle.entity';

@Entity({ name: 'media' })
export class MediaFileEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'vehicle_id' })
  vehicleId!: string;

  @ManyToOne(() => VehicleEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'vehicle_id' })
  vehicle!: VehicleEntity;

  @Column({ name: 'owner_id' })
  ownerId!: string;

  @Column()
  filename!: string;

  @Column({ name: 'original_name' })
  originalName!: string;

  @Column({ name: 'mime_type' })
  mimeType!: string;

  @Column({ type: 'bigint' })
  size!: number;

  @Column()
  path!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  static fromDomain(file: MediaFile): MediaFileEntity {
    const entity = new MediaFileEntity();
    entity.id = file.id;
    entity.vehicleId = file.vehicleId;
    entity.ownerId = file.ownerId;
    entity.filename = file.filename;
    entity.originalName = file.originalName;
    entity.mimeType = file.mimeType;
    entity.size = file.size;
    entity.path = file.path;
    entity.createdAt = file.createdAt;
    return entity;
  }

  toDomain(): MediaFile {
    return MediaFile.create({
      id: this.id,
      vehicleId: this.vehicleId,
      ownerId: this.ownerId,
      filename: this.filename,
      originalName: this.originalName,
      mimeType: this.mimeType,
      size: Number(this.size),
      path: this.path,
      createdAt: this.createdAt,
    });
  }
}