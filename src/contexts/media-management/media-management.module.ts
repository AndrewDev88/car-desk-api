import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MediaController } from './presentation/controllers/media.controller';
import { MediaApplicationService } from './application/services/media.service';
import { TypeOrmMediaFileRepository } from './infrastructure/persistence/repositories/media-file.repository';
import { MediaFileEntity } from './infrastructure/persistence/entities/media-file.entity';
import { LocalFileStorageService } from './infrastructure/storage/local-file-storage.service';
import { FileValidatorStorageService } from './infrastructure/storage/file-validator.storage-service';
import { MEDIA_FILE_REPOSITORY } from './domain/repositories/media-file.repository.interface';
import { FILE_STORAGE_SERVICE } from './domain/services/file-storage.service';
import { FILE_VALIDATOR } from './domain/services/file-validator.service';

@Module({
  imports: [ConfigModule, TypeOrmModule.forFeature([MediaFileEntity])],
  controllers: [MediaController],
  providers: [
    MediaApplicationService,
    TypeOrmMediaFileRepository,
    LocalFileStorageService,
    FileValidatorStorageService,
    { provide: MEDIA_FILE_REPOSITORY, useExisting: TypeOrmMediaFileRepository },
    { provide: FILE_STORAGE_SERVICE, useExisting: LocalFileStorageService },
    { provide: FILE_VALIDATOR, useExisting: FileValidatorStorageService },
  ],
  exports: [MediaApplicationService],
})
export class MediaManagementModule {}