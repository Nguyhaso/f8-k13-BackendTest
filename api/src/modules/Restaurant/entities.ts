import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";
import {BaseEntity} from "@/modules/Base/entities";
import {RoleEnum} from "@/shares";

@Entity('restaurants')
export class RestaurantsEntity  extends BaseEntity{
  @Column()
  user_id: number;

  @Column()
  name: string;

  @Column()
  address: string;

  @Column({ type: 'double precision' })
  latitude: number;

  @Column({ type: 'double precision' })
  longitude: number;




}