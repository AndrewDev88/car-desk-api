import { ApiProperty } from '@nestjs/swagger';
import { CreateVehicleDto } from './create-vehicle.dto';

export class CreateVehicleRequestDto extends CreateVehicleDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    isArray: true,
    required: false,
    description: 'Up to 10 vehicle images',
  })
  images?: string[];
}