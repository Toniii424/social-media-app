
///base repository

import {
  AnyKeys,
  HydratedDocument,
  Model,
  MongooseBaseQueryOptions,
  PopulateOptions,
  ProjectionType,
  QueryFilter,
  QueryOptions,
  SaveOptions,
  UpdateQuery,
  UpdateWriteOpResult,
} from "mongoose";


export abstract class DataBaseRepository<TDocument> {
  constructor(protected readonly model: Model<TDocument>) {}

  async findOne({
    filter,
    select,
    options,
  }: {
    filter?: QueryFilter<TDocument>;
    select?: ProjectionType<TDocument> | null;
    options?: QueryOptions<TDocument> | null;
  }) {
    const doc = this.model.findOne(filter).select(select || "");
    if (options?.populate) {
      doc.populate(options.populate as PopulateOptions[]); //[{path:"fieldName",select:"field1 field2"}]
    }
    return await doc.exec();
  }

  async findById({
    id,
    select,
    options,
  }: {
    id: string;
    select?: ProjectionType<TDocument> | null;
    options?: QueryOptions<TDocument> | null;
  }) {
    const doc = this.model.findById(id).select(select || "");
    if (options?.populate) {
      doc.populate(options.populate as PopulateOptions[]); //[{path:"fieldName",select:"field1 field2"}]
    }
    return await doc.exec();
  }
  // there is a problem in data argument
  async create({
    data,
    options,
  }: {
    data: Partial<TDocument>[] | Partial<TDocument>;
    options?: SaveOptions | undefined;
  }): Promise<HydratedDocument<TDocument>[] | undefined> {
    return await this.model.create(data as any, options);
  }

    async insertMany({
    data,
  }: {
    data: AnyKeys<TDocument>;
   
  })  {
    return await this.model.insertMany(data as any);
  }
  async updateOne({
    filter,
    update,
    options,
  }: {
    filter: QueryFilter<TDocument>;
    update: UpdateQuery<TDocument>;
    options: MongooseBaseQueryOptions<TDocument> | null;
  }): Promise<UpdateWriteOpResult> {
    return await this.model.updateOne(
      filter,
      { ...update, $inc: { __v: 1 } },
      options,
    );
  }
}

//model repository
