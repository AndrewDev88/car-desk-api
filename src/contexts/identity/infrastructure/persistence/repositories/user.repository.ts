import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { BaseRepository } from '../../../../../shared/infrastructure/database/base.repository';
import type { UserRepository } from '../../../domain/repositories/user.repository.interface';
import { User } from '../../../domain/models/user.model';
import { UserEntity } from '../entities/user.entity';
import { RoleEntity } from '../entities/role.entity';

@Injectable()
export class TypeOrmUserRepository extends BaseRepository<UserEntity> implements UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    repository: Repository<UserEntity>,
    @InjectRepository(RoleEntity)
    private readonly roleRepository: Repository<RoleEntity>,
  ) {
    super(repository);
  }

  async save(user: User): Promise<User> {
    const roleEntities = await this.resolveRoleEntities(user.roles);
    const entity = UserEntity.fromDomain(user, roleEntities);
    const saved = await this.repository.save(entity);
    return saved.toDomain();
  }

  async findByEmail(email: string): Promise<User | null> {
    const entity = await this.repository.findOne({ where: { email } });
    return entity ? entity.toDomain() : null;
  }

  async findById(id: string): Promise<User | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? entity.toDomain() : null;
  }

  async findAll(): Promise<User[]> {
    const entities = await this.repository.find();
    return entities.map((entity) => entity.toDomain());
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  private async resolveRoleEntities(roleNames: string[]): Promise<RoleEntity[]> {
    const normalised = (roleNames.length > 0 ? roleNames : ['user']).map((role) => role.toLowerCase());
    const uniqueNames = Array.from(new Set(normalised));

    const existing = await this.roleRepository.find({
      where: { name: In(uniqueNames) },
    });

    const missing = uniqueNames.filter((name) => !existing.some((role) => role.name === name));

    if (missing.length > 0) {
      const created = missing.map((name) => RoleEntity.create(name));
      const saved = await this.roleRepository.save(created);
      existing.push(...saved);
    }

    const resolved = uniqueNames
      .map((name) => existing.find((role) => role.name === name))
      .filter((role): role is RoleEntity => Boolean(role));

    if (resolved.length !== uniqueNames.length) {
      const unresolved = uniqueNames.filter(
        (name) => !resolved.some((role) => role.name === name),
      );
      throw new Error(`Unable to resolve roles: ${unresolved.join(', ')}`);
    }

    return resolved;
  }
}