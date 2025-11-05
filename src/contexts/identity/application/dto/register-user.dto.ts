import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';
import { IsStrongPassword } from '../../../../shared/application/validators/is-strong-password.decorator';

export class RegisterUserDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({
    minLength: 8,
    description:
      'Minimum 8 characters with uppercase, lowercase, number, and symbol',
    example: 'Str0ngP@ss!',
  })
  @IsNotEmpty()
  @IsStrongPassword()
  password!: string;

  @ApiProperty({ example: 'John' })
  @IsNotEmpty()
  firstName!: string;

  @ApiProperty({ example: 'Doe' })
  @IsNotEmpty()
  lastName!: string;
}