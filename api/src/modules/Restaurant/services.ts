import {Inject, Injectable} from "@nestjs/common";
import {Repository} from 'typeorm';
import {RestaurantEntityRepository, UserEntityRepository} from "@/shares/const";
import {UsersEntity} from "@/modules/User/entities";
import {RestaurantsEntity} from "@/modules/Restaurant/entities";
import {RestaurantReq} from "@/modules/Restaurant/dtos";
import {BaseService} from "@/modules/Base/services";

@Injectable()
export class RestaurantService extends BaseService<RestaurantsEntity> {

  constructor(
    // @Inject(DATA_SOURCE)
    // private dataSource: DataSource
    @Inject(RestaurantEntityRepository)
    protected repository: Repository<RestaurantsEntity>
  ) {
    super(repository)
  }

   async find(condition ={}){
    const data = await super.find(condition)
    const restaurants = data.map(d =>({
      ...d,
      distance_km: 1.2
    }))
    return restaurants;
  }

  async createOne(data: RestaurantReq) {
    const { distance_km, ...saveData } = data;

    const saved = await super.createOne(saveData);

    return {
      ...saved,
      distance_km,
    };
  }
}