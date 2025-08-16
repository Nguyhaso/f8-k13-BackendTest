import { ApiProperty } from '@nestjs/swagger';
import {IsString, IsNotEmpty, IsNumber, IsBoolean, IsEmail, IsEnum} from 'class-validator';
import {RoleEnum, UserReqI} from '@/shares';

export class UserReq implements UserReqI {
  @ApiProperty({
    example: "Nguyen Van A",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 123456789,
  })
  @IsNumber()
  @IsNotEmpty()
  phone: number;

  @ApiProperty({
    example: 'nguyenvana@gmail.com',
  })
  @IsString()
  @IsEmail()
  email: string;

  @IsEnum(RoleEnum, {
    message: `Role must be one of: ${Object.values(RoleEnum).join(', ')}`,
  })
  role: RoleEnum;

  @ApiProperty({
    example: "12345678",
  })
  @IsString()
  @IsNotEmpty()
  password_hash: string;
}