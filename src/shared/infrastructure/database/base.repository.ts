import type { ObjectLiteral, Repository } from 'typeorm';

export abstract class BaseRepository<TEntity extends ObjectLiteral> {
  protected constructor(protected readonly repository: Repository<TEntity>) {}
}