import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { MediaFile } from '../../domain/models/media-file.model';
import { MEDIA_FILE_REPOSITORY } from '../../domain/repositories/media-file.repository.interface';
import type { MediaFileRepository } from '../../domain/repositories/media-file.repository.interface';
import { FILE_STORAGE_SERVICE } from '../../domain/services/file-storage.service';
import type { FileStorageService } from '../../domain/services/file-storage.service';
import { FILE_VALIDATOR } from '../../domain/services/file-validator.service';
import type { FileValidatorService } from '../../domain/services/file-validator.service';
import { MediaFileResponseDto } from '../dto/media-file-response.dto';

@Injectable()
export class MediaApplicationService {
  constructor(
    @Inject(MEDIA_FILE_REPOSITORY)
    private readonly repository: MediaFileRepository,
    @Inject(FILE_STORAGE_SERVICE)
    private readonly storage: FileStorageService,
    @Inject(FILE_VALIDATOR)
    private readonly validator: FileValidatorService,
  ) {}

  async uploadVehicleImages(vehicleId: string, ownerId: string, files: Express.Multer.File[]): Promise<MediaFileResponseDto[]> {
    const responses: MediaFileResponseDto[] = [];

    for (const file of files) {
      this.validator.validate(file);
      const stored = await this.storage.save(file, vehicleId);
      const media = MediaFile.create({
        vehicleId,
        ownerId,
        filename: stored.filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        path: stored.path,
      });

      const saved = await this.repository.save(media);
      responses.push(MediaFileResponseDto.fromDomain(saved, this.buildFileUrl(saved.id)));
    }

    return responses;
  }

  async getVehicleImages(vehicleId: string): Promise<MediaFileResponseDto[]> {
    const files = await this.repository.findByVehicle(vehicleId);
    return files.map((file) => MediaFileResponseDto.fromDomain(file, this.buildFileUrl(file.id)));
  }

  async getPrimaryImageUrl(vehicleId: string): Promise<string | null> {
    const file = await this.repository.findPrimaryByVehicle(vehicleId);
    if (!file) {
      return null;
    }

    return this.buildFileUrl(file.id);
  }

  async removeVehicleImages(vehicleId: string): Promise<void> {
    const files = await this.repository.findByVehicle(vehicleId);
    for (const file of files) {
      await this.storage.remove(file.path);
    }
    await this.repository.deleteByVehicle(vehicleId);
  }

  async getFileStreamInfo(
    id: string,
  ): Promise<{ absolutePath: string; mimeType: string; originalName: string }> {
    const file = await this.repository.findById(id);
    if (!file) {
      throw new NotFoundException('File not found');
    }

    const absolutePath = this.storage.getAbsolutePath(file.path);
    return {
      absolutePath,
      mimeType: file.mimeType,
      originalName: file.originalName,
    };
  }

  async deleteFile(id: string): Promise<void> {
    const file = await this.repository.findById(id);
    if (!file) {
      throw new NotFoundException('File not found');
    }

    await this.storage.remove(file.path);
    await this.repository.deleteById(id);
  }

  private buildFileUrl(id: string): string {
    return `/api/media/files/${id}`;
  }
}