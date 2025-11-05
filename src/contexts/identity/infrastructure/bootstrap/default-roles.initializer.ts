import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { RoleEntity } from '../persistence/entities/role.entity';

const DEFAULT_ROLES = ['user', 'admin'];

@Injectable()
export class DefaultRolesInitializer implements OnModuleInit {
  private readonly logger = new Logger(DefaultRolesInitializer.name);

  constructor(
    @InjectRepository(RoleEntity)
    private readonly roleRepository: Repository<RoleEntity>,
  ) {}

  async onModuleInit(): Promise<void> {
    const existing = await this.roleRepository.find({
      where: { name: In(DEFAULT_ROLES) },
    });

    const missing = DEFAULT_ROLES.filter(
      (role) => !existing.some((entity) => entity.name === role),
    );

    if (missing.length === 0) {
      return;
    }

    const newRoles = missing.map((name) => RoleEntity.create(name));
    await this.roleRepository.save(newRoles);
    this.logger.log(`Default roles created: ${missing.join(', ')}`);
  }
}