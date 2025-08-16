import { Module } from '@nestjs/common';
import {DatabaseModule} from "../../database/module";
import {DataSource} from "typeorm";
import {DATA_SOURCE, RestaurantEntityRepository, RestaurantServiceToken} from "@/shares/const";
import {RestaurantsEntity} from "@/modules/Restaurant/entities";
import {RestaurantService} from "@/modules/Restaurant/services";
import {RestaurantController} from "@/modules/Restaurant/controllers";

@Module({
  imports: [DatabaseModule],
  controllers: [RestaurantController],
  providers: [
    {
      provide: RestaurantEntityRepository,
      useFactory: (dataSource: DataSource) => dataSource.getRepository(RestaurantsEntity),
      inject: [DATA_SOURCE]
    },
    {
      provide: RestaurantServiceToken,
      useClass: RestaurantService
    }
  ],
  exports: [RestaurantEntityRepository, RestaurantServiceToken],
})
export class RestaurantModule {}
