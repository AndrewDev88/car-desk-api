import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { promises as fs } from 'fs';
import * as path from 'path';
import { v4 as uuid } from 'uuid';
import { FileUploadConfig } from '../../../../../config/file-upload.config';
import type { FileStorageService, StoredFile } from '../../domain/services/file-storage.service';

@Injectable()
export class LocalFileStorageService implements FileStorageService {
  private readonly uploadDir: string;
  private readonly absoluteUploadDir: string;

  constructor(private readonly configService: ConfigService) {
    const config = this.configService.get<FileUploadConfig>('fileUpload');
    if (!config) {
      throw new Error('File upload configuration is missing');
    }

    this.uploadDir = config.uploadDir;
    this.absoluteUploadDir = path.resolve(process.cwd(), this.uploadDir);
  }

  async save(file: Express.Multer.File, vehicleId: string): Promise<StoredFile> {
    await this.ensureUploadDirectory();
    const vehicleDir = path.join(this.absoluteUploadDir, vehicleId);
    await fs.mkdir(vehicleDir, { recursive: true });

    const extension = path.extname(file.originalname) || '.bin';
    const filename = `${uuid()}${extension}`;
    const relativePath = path.join(vehicleId, filename);
    const absolutePath = path.join(this.absoluteUploadDir, relativePath);

    await fs.writeFile(absolutePath, file.buffer);

    return {
      path: relativePath,
      filename,
    };
  }

  async remove(relativePath: string): Promise<void> {
    const absolutePath = this.getAbsolutePath(relativePath);
    try {
      await fs.unlink(absolutePath);
    } catch (error) {
      // Ignore errors when file already removed
    }
  }

  getAbsolutePath(relativePath: string): string {
    return path.join(this.absoluteUploadDir, relativePath);
  }

  private async ensureUploadDirectory(): Promise<void> {
    await fs.mkdir(this.absoluteUploadDir, { recursive: true });
  }
}