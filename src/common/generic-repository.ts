import {
  Repository,
  FindManyOptions,
  FindOneOptions,
  DeepPartial,
  ObjectLiteral,
  FindOptionsWhere,
} from 'typeorm';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';

export interface PaginationOptions {
  page?: number;
  limit?: number;
}

export interface PaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class GenericRepository<T extends ObjectLiteral> {
  constructor(private readonly repo: Repository<T>) {}

  async findWithOptionalPagination(
    findOptions: FindManyOptions<T> = {},
    pagination: PaginationOptions = {},
  ): Promise<T[] | PaginationResult<T>> {
    const { page, limit } = pagination;
    if (page && limit) {
      const skip = (page - 1) * limit;
      const [data, total] = await this.repo.findAndCount({
        ...findOptions,
        skip,
        take: limit,
      });
      const totalPages = Math.ceil(total / limit);
      return { data, total, page, limit, totalPages };
    }

    return this.repo.find(findOptions);
  }

  async findOne(options: FindOneOptions<T> | number): Promise<T | null> {
    if (typeof options === 'number') {
      const where: FindOptionsWhere<T> = {
        id: options,
      } as unknown as FindOptionsWhere<T>;
      return this.repo.findOneBy(where);
    }
    return this.repo.findOne(options);
  }

  async findMany(findOptions?: FindManyOptions<T>): Promise<T[]> {
    return this.repo.find(findOptions);
  }

  async create(data: DeepPartial<T>): Promise<T> {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  async save(entity: DeepPartial<T>): Promise<T> {
    return this.repo.save(entity as T);
  }

  async update(
    criteria: number | FindOptionsWhere<T>,
    partial: QueryDeepPartialEntity<T>,
  ): Promise<void> {
    let where: FindOptionsWhere<T>;
    if (typeof criteria === 'number') {
      where = { id: criteria } as unknown as FindOptionsWhere<T>;
    } else {
      where = criteria;
    }
    await this.repo.update(where, partial);
  }

  async delete(criteria: number | FindOptionsWhere<T>): Promise<void> {
    let where: FindOptionsWhere<T>;
    if (typeof criteria === 'number') {
      where = { id: criteria } as unknown as FindOptionsWhere<T>;
    } else {
      where = criteria;
    }
    await this.repo.delete(where);
  }

  async count(options?: FindManyOptions<T>): Promise<number> {
    return options?.where ? this.repo.count(options) : this.repo.count();
  }

  get raw(): Repository<T> {
    return this.repo;
  }
}
