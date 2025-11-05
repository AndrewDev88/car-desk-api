import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsPositive, IsString, Max, Min } from 'class-validator';
import { IsVin } from '../../validators/is-vin.decorator';

export class UpdateVehicleDto {
  @ApiPropertyOptional({ example: 'Tesla' })
  @IsOptional()
  @IsString()
  carManufacturer?: string;

  @ApiPropertyOptional({ example: 'Model S' })
  @IsOptional()
  @IsString()
  carModel?: string;

  @ApiPropertyOptional({ example: 2023 })
  @IsOptional()
  @IsInt()
  @Min(1900)
  @Max(new Date().getFullYear() + 1)
  year?: number;

  @ApiPropertyOptional({ example: '5YJSA1DG9DFP01234' })
  @IsOptional()
  @IsString()
  @IsVin()
  vin?: string;

  @ApiPropertyOptional({ example: 47000 })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  price?: number;

  @ApiPropertyOptional({ example: 12000 })
  @IsOptional()
  @IsInt()
  @Min(0)
  mileage?: number;

  @ApiPropertyOptional({ example: 'Updated description with maintenance notes.' })
  @IsOptional()
  @IsString()
  description?: string;
}