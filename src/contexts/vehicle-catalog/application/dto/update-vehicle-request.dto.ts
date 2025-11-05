import { ApiPropertyOptional } from '@nestjs/swagger';
import { UpdateVehicleDto } from './update-vehicle.dto';

export class UpdateVehicleRequestDto extends UpdateVehicleDto {
  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
    isArray: true,
    description: 'Up to 10 updated vehicle images',
  })
  images?: string[];
}