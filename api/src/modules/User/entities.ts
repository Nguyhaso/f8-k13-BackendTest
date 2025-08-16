import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";
import {BaseEntity} from "@/modules/Base/entities";
import {RoleEnum} from "@/shares";

@Entity('user')
export class UsersEntity  extends BaseEntity{
  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  phone: number;

  @Column()
  password_hash: string;


  @Column({
    type: 'enum',
    enum: RoleEnum,
    default: RoleEnum.BUYER,
  } )
  role: RoleEnum;

}