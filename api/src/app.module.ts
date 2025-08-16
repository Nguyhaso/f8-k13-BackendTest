import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {UserModule} from "@/modules/User/module";
import {RestaurantModule} from "@/modules/Restaurant/module";
import {MenuItemModule} from "@/modules/MenuItem/module";

@Module({
  imports: [UserModule, RestaurantModule, MenuItemModule],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}
