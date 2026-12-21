import type {
  Model,
  PopulateOptions,
  QueryFilter,
  UpdateQuery,
  SortOrder,
} from "mongoose";
import { BadRequestException, NotFoundException } from "../common/index";

export class DatabaseRepo<TRaw> {
  private readonly model: Model<TRaw>;
  //model : userModel<IUser>
  constructor(model: Model<TRaw>) {
    this.model = model;
  }

  // CREATE
  async create({ data }: { data: TRaw }) { //create({data:})
    return await this.model.create(data);
  }

  // FIND ONE
  async findOne({
    filter,
    select,
    populate,
  }: {
    filter: QueryFilter<TRaw>; // filter:{email:"vsdnv"}
    select?: string; //"name email " , "-password"
    populate?: PopulateOptions | PopulateOptions[];
  }) {
    let query = this.model.findOne(filter);

    if (select) {
      query = query.select(select); //this.model.findOne(filter).select(select)
    }

    if (populate) {
      query = query.populate(populate); //this.model.findOne(filter).populate(populate)
    }

    return await query; //{} object bs m4 arr gwaha obj
  }

  // FIND ALL
  async findAll({
    filter,
    select,
    populate,
    limit,
    skip,
    sort,
  }: {
    filter: QueryFilter<TRaw>;
    select?: string;
    populate?: PopulateOptions | PopulateOptions[];
    limit?: number;
    skip?: number;
    sort?: Record<string, SortOrder>;
  }) {
    let query = this.model.find(filter);

    if (select) {
      query = query.select(select);
    }

    if (populate) {
      query = query.populate(populate);
    }

    if (sort) {
      query = query.sort(sort);
    }

    if (skip !== undefined) {
      query = query.skip(skip);
    }

    if (limit !== undefined) {
      query = query.limit(limit);
    }

    return await query; // arr gwaha mgmo3a mn el obj
  }

  // FIND BY ID
  async findById({
    id,
    select,
    populate,
  }: {
    id: string;
    select?: string;
    populate?: PopulateOptions | PopulateOptions[];
  }) {
    let query = this.model.findById(id);

    if (select) {
      query = query.select(select);
    }

    if (populate) {
      query = query.populate(populate);
    }

    return await query;
  }

  // UPDATE ONE
  async updateOne({
    filter,
    data, // data:{name:"abdjabd"}
  }: {
    filter: QueryFilter<TRaw>;
    data: UpdateQuery<TRaw>;
  }) {
    try {
      return await this.model.findOneAndUpdate(filter, data, {
        returnDocument: "after", // return data after update 
        runValidators: true,
      });
    } catch (error) {
      throw new BadRequestException({ message: `Error , ${error}` })
    }

  }

  // DELETE ONE
  async deleteOne({ filter }: { filter: QueryFilter<TRaw> }) {
    return await this.model.deleteOne(filter);
  }

  async deleteAll({ filter }: { filter: QueryFilter<TRaw> }) {
    return this.model.deleteMany(filter)
  }

  //Exist or no
  async exists({ filter }: { filter: QueryFilter<TRaw> }) {
    let data = await this.findOne({ filter })
    if (!data) throw new NotFoundException({ message: "Not Found" })
    return data
  }

}
