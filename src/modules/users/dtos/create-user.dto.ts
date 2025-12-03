import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  IsEnum,
} from 'class-validator';
import type { UserRole } from 'src/common/enums/user-role.enum';
import type { UserStatus } from 'src/common/enums/user-status.enum';

export class CreateUserDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'StrongPass123!' })
  @IsNotEmpty()
  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password: string; // server sẽ hash sang password_hash

  @ApiProperty({ example: 'Nguyễn Văn A', required: false })
  @IsOptional()
  @IsString()
  full_name?: string;

  @ApiProperty({ example: '0912345678', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 'https://example.com/avatar.png', required: false })
  @IsOptional()
  @IsString()
  avatar_url?: string;

  @ApiProperty({ enum: ['USER', 'ADMIN'], default: 'USER', required: false })
  @IsOptional()
  @IsEnum(['USER', 'ADMIN'])
  role?: UserRole;

  @ApiProperty({
    enum: ['ACTIVE', 'SUSPENDED'],
    default: 'ACTIVE',
    required: false,
  })
  @IsOptional()
  @IsEnum(['ACTIVE', 'SUSPENDED'])
  status?: UserStatus;
}
