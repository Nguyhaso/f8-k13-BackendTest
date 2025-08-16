import {DataSource, InsertQueryBuilder, Repository, SelectQueryBuilder} from 'typeorm';
import {NotFoundException} from "@nestjs/common";
import {BaseEntity} from "@/modules/Base/entities";


export abstract class BaseService <Entity extends BaseEntity>{
  constructor(
    protected repository: Repository<Entity>
  ) {
  }

  protected getPublicColumns() {
    const privateColumns = ['createdAt', 'createdBy', 'modifiedAt', 'modifiedBy', 'deletedAt', 'deletedBy', 'active']
    const columns = this.repository.metadata.columns.map((column) => column.propertyName)
    return columns.filter(col => !privateColumns.includes(col))
  }


  protected getTableName() {
    return this.repository.metadata.name
  }

  protected handleSelect() {
    const query: SelectQueryBuilder<Entity> = this.repository
      .createQueryBuilder(this.getTableName())
      .select(this.getPublicColumns())
    return query
  }

  protected handleFind(query, condition) {
    return query.where({...condition})
  }

  async find(condition= {}) {
    let query = this.handleSelect()
    query = this.handleFind(query, {...condition, active: true})
    return query.execute()
  }

 async findOne(id) {
   let query = this.handleSelect()
   query = this.handleFind(query, {id : id, active: true})
   const result = await query.getRawOne()
   if (!result) {
     throw new NotFoundException(`id ${id} not found`);
   }
   return result
 }

  protected handleCreate(data) {
    const query: InsertQueryBuilder<Entity> = this.repository
      .createQueryBuilder()
      .insert()
      .values(data)
      .returning(this.getPublicColumns())
    return query
  }

  async create(data) {
    const query = this.handleCreate(data)
    const response = await query.execute()
    return response.raw
  }

  async createOne(data) {
   const query = this.handleCreate(data)

    const response = await query.execute()
    return response.raw[0]
  }

  async updateOne(id, data) {
    const query = this.repository
      .createQueryBuilder("class")
      .update(data)
      .where('id = :id', {id})
      .returning(this.getPublicColumns())

    const response = await query.execute()

    return response.raw
  }

  updateMany() {

  }

  async softDelete(id) {
    const query = this.repository
      .createQueryBuilder(this.getTableName())
      .update({
        active: false,
        deletedAt: new Date()
      } as any)
      .where('id = :id', {id})

    await query.execute()

    return {'msg': 'deleted successflly'}
  }
}