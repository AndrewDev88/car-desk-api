import { ApiProperty } from '@nestjs/swagger';
import { MediaFile } from '../../domain/models/media-file.model';

export class MediaFileResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  vehicleId!: string;

  @ApiProperty()
  url!: string;

  @ApiProperty()
  filename!: string;

  @ApiProperty()
  originalName!: string;

  @ApiProperty()
  mimeType!: string;

  @ApiProperty()
  size!: number;

  @ApiProperty()
  createdAt!: Date;

  static fromDomain(file: MediaFile, url: string): MediaFileResponseDto {
    const dto = new MediaFileResponseDto();
    dto.id = file.id;
    dto.vehicleId = file.vehicleId;
    dto.url = url;
    dto.filename = file.filename;
    dto.originalName = file.originalName;
    dto.mimeType = file.mimeType;
    dto.size = file.size;
    dto.createdAt = file.createdAt;
    return dto;
  }
}