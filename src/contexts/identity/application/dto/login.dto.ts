import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({
    minLength: 6,
    description: 'Minimum 6 characters; use same rules as registration if set',
    example: 'Str0ngP@ss!',
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  password!: string;
}