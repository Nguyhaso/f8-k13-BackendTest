import { Module } from '@nestjs/common';
import { UserService } from './services';
import {DatabaseModule} from "../../database/module";
import {DataSource} from "typeorm";
import {DATA_SOURCE, UserEntityRepository, UserServiceToken} from "@/shares/const";
import {UsersEntity} from "@/modules/User/entities";

@Module({
  imports: [DatabaseModule],
  controllers: [],
  providers: [
    {
      provide: UserEntityRepository,
      useFactory: (dataSource: DataSource) => dataSource.getRepository(UsersEntity),
      inject: [DATA_SOURCE]
    },
    {
      provide: UserServiceToken,
      useClass: UserService
    }
  ],
  exports: [UserEntityRepository, UserServiceToken],
})
export class UserModule {}
