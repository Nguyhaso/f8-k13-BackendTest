import {ApiProperty} from '@nestjs/swagger';
import {IsBoolean, IsNotEmpty, IsNumber, IsString} from 'class-validator';
import {MenuItemReqI} from '@/shares';

export class MenuItemReq implements MenuItemReqI {
  @ApiProperty({
    example: 1,
  })
  @IsNumber()
  restaurant_id: number;

  @ApiProperty({
    example: "Bun Cha Truyen Thong",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'Bun cha thit nuong an kem nuoc mam chua ngot',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    example: 'https://example.com/bunchangon.jpg',
  })
  @IsString()
  @IsNotEmpty()
  image_url: string;


  @ApiProperty({
    example: 45000,
  })
  @IsNumber()
  @IsNotEmpty()
  price : number;

  @ApiProperty({
    example: true
  })
  @IsBoolean()
  is_available: boolean;

}