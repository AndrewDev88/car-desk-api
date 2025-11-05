import { ApiProperty } from '@nestjs/swagger';
import { Vehicle } from '../../domain/entities/vehicle.entity';

export class VehicleListItemDto {
  @ApiProperty()
  id!: string;

  @ApiProperty({ example: 'John Doe' })
  author!: string;

  @ApiProperty()
  carManufacturer!: string;

  @ApiProperty()
  carModel!: string;

  @ApiProperty()
  year!: number;

  @ApiProperty()
  publishDate!: Date;

  @ApiProperty({ example: 'https://.../image.jpg', nullable: true })
  image: string | null = null;

  @ApiProperty({ description: 'Truncated description up to 240 characters.' })
  description!: string;

  static fromDomain(vehicle: Vehicle, authorName: string, imageUrl: string | null): VehicleListItemDto {
    const dto = new VehicleListItemDto();
    dto.id = vehicle.id;
    dto.author = authorName;
    dto.carManufacturer = vehicle.carManufacturer;
    dto.carModel = vehicle.carModel;
    dto.year = vehicle.year;
    dto.publishDate = vehicle.publishDate;
    dto.image = imageUrl;
    dto.description = vehicle.description.length > 240
      ? `${vehicle.description.slice(0, 237)}...`
      : vehicle.description;
    return dto;
  }
}
