import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FileUploadConfig } from '../../../../../config/file-upload.config';
import { FileValidatorService } from '../../domain/services/file-validator.service';
import { InvalidFileFormatException } from '../../domain/exceptions/invalid-file-format.exception';
import { FileTooLargeException } from '../../domain/exceptions/file-too-large.exception';

@Injectable()
export class FileValidatorStorageService implements FileValidatorService {
  private readonly config: FileUploadConfig;
  private readonly maxSizeBytes: number;

  constructor(private readonly configService: ConfigService) {
    const config = this.configService.get<FileUploadConfig>('fileUpload');
    if (!config) {
      throw new Error('File upload configuration is missing');
    }

    this.config = config;
    this.maxSizeBytes = config.maxFileSizeMb * 1024 * 1024;
  }

  validate(file: Express.Multer.File): void {
    if (!this.config.allowedMimeTypes.includes(file.mimetype)) {
      throw new InvalidFileFormatException(file.mimetype);
    }

    if (file.size > this.maxSizeBytes) {
      throw new FileTooLargeException(this.config.maxFileSizeMb);
    }
  }
}