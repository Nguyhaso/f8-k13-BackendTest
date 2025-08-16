import {Column, Entity, IsNull, PrimaryGeneratedColumn} from "typeorm";
import {BaseEntity} from "@/modules/Base/entities";
import {RoleEnum} from "@/shares";
import {IsNumber} from "class-validator";

@Entity('menu_items')
export class MenuItemsEntity  extends BaseEntity{
  @Column()
  restaurant_id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  price: number;

  @Column()
  image_url: string;




}