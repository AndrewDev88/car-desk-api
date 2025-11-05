import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../../../../shared/infrastructure/database/base.repository';
import { MediaFile } from '../../../domain/models/media-file.model';
import type {
  MediaFileRepository,
} from '../../../domain/repositories/media-file.repository.interface';
import { MediaFileEntity } from '../entities/media-file.entity';

@Injectable()
export class TypeOrmMediaFileRepository extends BaseRepository<MediaFileEntity> implements MediaFileRepository {
  constructor(
    @InjectRepository(MediaFileEntity)
    repository: Repository<MediaFileEntity>,
  ) {
    super(repository);
  }

  async save(file: MediaFile): Promise<MediaFile> {
    const entity = MediaFileEntity.fromDomain(file);
    const saved = await this.repository.save(entity);
    return saved.toDomain();
  }

  async findByVehicle(vehicleId: string): Promise<MediaFile[]> {
    const entities = await this.repository.find({
      where: { vehicleId },
      order: { createdAt: 'ASC' },
    });
    return entities.map((entity) => entity.toDomain());
  }

  async findPrimaryByVehicle(vehicleId: string): Promise<MediaFile | null> {
    const entity = await this.repository.findOne({
      where: { vehicleId },
      order: { createdAt: 'ASC' },
    });
    return entity ? entity.toDomain() : null;
  }

  async findById(id: string): Promise<MediaFile | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? entity.toDomain() : null;
  }

  async deleteByVehicle(vehicleId: string): Promise<void> {
    await this.repository.delete({ vehicleId });
  }

  async deleteById(id: string): Promise<void> {
    await this.repository.delete({ id });
  }
}