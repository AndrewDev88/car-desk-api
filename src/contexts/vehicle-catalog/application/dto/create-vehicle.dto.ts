import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, Max, Min } from 'class-validator';
import { IsVin } from '../../validators/is-vin.decorator';

export class CreateVehicleDto {
  @ApiProperty({ example: 'Tesla' })
  @IsNotEmpty()
  @IsString()
  carManufacturer!: string;

  @ApiProperty({ example: 'Model 3' })
  @IsNotEmpty()
  @IsString()
  carModel!: string;

  @ApiProperty({ example: 2022 })
  @IsInt()
  @Min(1900)
  @Max(new Date().getFullYear() + 1)
  year!: number;

  @ApiProperty({ example: '5YJ3E1EA7JF000001' })
  @IsNotEmpty()
  @IsString()
  @IsVin()
  vin!: string;

  @ApiProperty({ example: 45000 })
  @IsNumber()
  @IsPositive()
  price!: number;

  @ApiProperty({ example: 15000 })
  @IsInt()
  @Min(0)
  mileage!: number;

  @ApiProperty({ example: 'Excellent condition, single owner, autopilot included.' })
  @IsNotEmpty()
  @IsString()
  description!: string;
}