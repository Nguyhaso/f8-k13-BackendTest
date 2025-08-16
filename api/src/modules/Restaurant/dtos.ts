import { ApiProperty } from '@nestjs/swagger';
import {IsString, IsNotEmpty, IsNumber, IsBoolean, IsEmail, IsEnum} from 'class-validator';
import {RoleEnum, RestaurantReqI} from '@/shares';

export class RestaurantReq implements RestaurantReqI {
  @ApiProperty({
    example: 1,
  })
  @IsNumber()
  user_id: number;

  @ApiProperty({
    example: "Bun Cha Ha Noi",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: '123 Nguyen Trai, Ha Noi',
  })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({
    example: 21.123123,
  })
  @IsNumber()
  @IsNotEmpty()
  latitude: number;

  @ApiProperty({
    example: 105.86232,
  })
  @IsNumber()
  @IsNotEmpty()
  longitude : number;

  @ApiProperty({
    example: 1.2,
  })
  @IsNumber()
  @IsNotEmpty()
  distance_km : number;


}