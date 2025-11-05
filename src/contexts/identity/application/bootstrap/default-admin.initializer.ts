import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PASSWORD_HASHER } from '../../domain/services/password-hasher.service';
import type { PasswordHasherService } from '../../domain/services/password-hasher.service';
import { USER_REPOSITORY } from '../../domain/repositories/user.repository.interface';
import type { UserRepository } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/models/user.model';
import type { AdminConfig } from '../../../../../config/admin.config';

@Injectable()
export class DefaultAdminInitializer implements OnModuleInit {
  constructor(
    private readonly configService: ConfigService,
    @Inject(USER_REPOSITORY) private readonly userRepository: UserRepository,
    @Inject(PASSWORD_HASHER) private readonly passwordHasher: PasswordHasherService,
  ) {}

  async onModuleInit(): Promise<void> {
    const adminConfig = this.configService.get<AdminConfig>('admin', { infer: true });
    if (!adminConfig?.email || !adminConfig.password) {
      return;
    }

    const existing = await this.userRepository.findByEmail(adminConfig.email);
    if (existing) {
      return;
    }

    const passwordHash = await this.passwordHasher.hash(adminConfig.password);
    const admin = User.create({
      email: adminConfig.email,
      passwordHash,
      firstName: adminConfig.firstName ?? 'Admin',
      lastName: adminConfig.lastName ?? 'User',
      roles: adminConfig.roles ?? ['admin', 'user'],
    });

    await this.userRepository.save(admin);
  }
}