import {Body, Controller, Delete, Get, Inject, Param, Post,} from "@nestjs/common";
import {MenuItemService} from "./services";
import {ApiTags} from "@nestjs/swagger";
import {MenuItemReq} from "./dtos";
import {MenuItemServiceToken} from "@/shares/const";

@ApiTags('MenuItem')
@Controller('/menuItems')
export class MenuItemController {
  constructor(
    @Inject(MenuItemServiceToken)
    private menuItemService: MenuItemService) {}


  @Post()
  createOne(@Body() data: MenuItemReq) {
    return this.menuItemService.createOne(data)
  }

  @Get()
  get() {
    return this.menuItemService.find()
  }



}