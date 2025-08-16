import {Inject, Injectable} from "@nestjs/common";
import {Repository} from 'typeorm';
import {UserEntityRepository} from "@/shares/const";
import {UsersEntity} from "@/modules/User/entities";

@Injectable()
export class UserService {

  constructor(
    @Inject(UserEntityRepository)
    protected repository: Repository<UsersEntity>
  ) {}

  async create(data:any){
console.log(data)
  }

}