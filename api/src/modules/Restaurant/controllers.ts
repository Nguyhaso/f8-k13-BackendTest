import {Body, Controller, Delete, Get, Inject, Param, Post,} from "@nestjs/common";
import {RestaurantService} from "./services";
import {ApiTags} from "@nestjs/swagger";
import {RestaurantReq} from "./dtos";
import {RestaurantServiceToken} from "@/shares/const";

@ApiTags('Restaurant')
@Controller('/restaurants')
export class RestaurantController {
  constructor(
    @Inject(RestaurantServiceToken)
    private restaurantService: RestaurantService) {}


  @Post()
  createOne(@Body() data: RestaurantReq) {
    return this.restaurantService.createOne(data)
  }

  @Get()
  get() {
    return this.restaurantService.find()
  }


  @Delete(':id')
  deleteOne(@Param('id') id: string) {
    return this.restaurantService.softDelete(id)
  }
}