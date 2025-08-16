import { Module } from '@nestjs/common';
import {DataSource} from "typeorm";
import {DATA_SOURCE, MenuItemEntityRepository, MenuItemServiceToken, RestaurantServiceToken} from "@/shares/const";
import {MenuItemsEntity} from "@/modules/MenuItem/entities";
import {MenuItemService} from "@/modules/MenuItem/services";
import {MenuItemController} from "@/modules/MenuItem/controllers";
import {DatabaseModule} from "@/database/module";
import {RestaurantModule} from "@/modules/Restaurant/module";
import {RestaurantService} from "@/modules/Restaurant/services";

@Module({
  imports: [DatabaseModule, RestaurantModule],
  controllers: [MenuItemController],
  providers: [
    {
      provide: MenuItemEntityRepository,
      useFactory: (dataSource: DataSource) => dataSource.getRepository(MenuItemsEntity),
      inject: [DATA_SOURCE]
    },
    {
      provide: MenuItemServiceToken,
      useClass: MenuItemService
    },
    {
      provide: RestaurantServiceToken,
      useClass: RestaurantService
    }
  ],
})
export class MenuItemModule {}
