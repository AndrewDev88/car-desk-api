import { ApiProperty } from '@nestjs/swagger';
import { Vehicle } from '../../domain/entities/vehicle.entity';
import { MediaFileResponseDto } from '../../../media-management/application/dto/media-file-response.dto';

export class VehicleDetailDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  ownerId!: string;

  @ApiProperty({ example: 'John Doe' })
  author!: string;

  @ApiProperty()
  carManufacturer!: string;

  @ApiProperty()
  carModel!: string;

  @ApiProperty()
  year!: number;

  @ApiProperty()
  vin!: string;

  @ApiProperty()
  price!: number;

  @ApiProperty()
  mileage!: number;

  @ApiProperty()
  description!: string;

  @ApiProperty()
  publishDate!: Date;

  @ApiProperty({ type: [MediaFileResponseDto] })
  images!: MediaFileResponseDto[];

  static fromDomain(vehicle: Vehicle, authorName: string, vin: string, images: MediaFileResponseDto[]): VehicleDetailDto {
    const dto = new VehicleDetailDto();
    dto.id = vehicle.id;
    dto.ownerId = vehicle.ownerId;
    dto.author = authorName;
    dto.carManufacturer = vehicle.carManufacturer;
    dto.carModel = vehicle.carModel;
    dto.year = vehicle.year;
    dto.vin = vin;
    dto.price = vehicle.price;
    dto.mileage = vehicle.mileage;
    dto.description = vehicle.description;
    dto.publishDate = vehicle.publishDate;
    dto.images = images;
    return dto;
  }
}