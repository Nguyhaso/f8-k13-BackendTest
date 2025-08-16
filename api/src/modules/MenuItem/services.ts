import {Inject, Injectable} from "@nestjs/common";
import {Repository} from 'typeorm';
import {
  MenuItemEntityRepository,
  RestaurantEntityRepository,
  RestaurantServiceToken,
  UserEntityRepository
} from "@/shares/const";
import {UsersEntity} from "@/modules/User/entities";
import {MenuItemsEntity} from "@/modules/MenuItem/entities";
import {MenuItemReq} from "@/modules/MenuItem/dtos";
import {BaseService} from "@/modules/Base/services";
import {MenuItemReqI} from "@/shares";
import {RestaurantsEntity} from "@/modules/Restaurant/entities";
import {RestaurantService} from "@/modules/Restaurant/services";

@Injectable()
export class MenuItemService extends BaseService<MenuItemsEntity> {

  constructor(
    // @Inject(DATA_SOURCE)
    // private dataSource: DataSource
    @Inject(MenuItemEntityRepository)
    protected repository: Repository<MenuItemsEntity>,
    @Inject(RestaurantServiceToken)
    protected restaurantService: RestaurantService
  ) {
    super(repository)
  }

  async createOne(data: MenuItemReq & { is_available: boolean }) {
    const {is_available, ...saveData} = data;
    const baseRespond = await super.createOne(saveData)
    const feResponse = {...baseRespond, is_available}
    return feResponse
  }

  async find() {
    const menuItems = await super.find()
    const restaurants = await this.restaurantService.find();
    const response = restaurants.map((restaurant) => {
      const menu = menuItems
        .filter((item) => item.restaurant_id === restaurant.id)
        .map(item=>({...item, is_available: true}));
      return {
        restaurant: {
          id: restaurant.id,
          name: restaurant.name,
          address: restaurant.address,
        },
        menu,
      };
    });

    return response;
  }
}