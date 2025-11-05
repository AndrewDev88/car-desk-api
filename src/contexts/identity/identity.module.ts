import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UserEntity } from './infrastructure/persistence/entities/user.entity';
import { RoleEntity } from './infrastructure/persistence/entities/role.entity';
import { AuthController } from './presentation/controllers/auth.controller';
import { UserController } from './presentation/controllers/user.controller';
import { AuthService } from './application/services/auth.service';
import { TypeOrmUserRepository } from './infrastructure/persistence/repositories/user.repository';
import { BcryptPasswordHasher } from './infrastructure/services/bcrypt-password-hasher';
import { JwtTokenGenerator } from './infrastructure/services/jwt-token-generator';
import { PASSWORD_HASHER } from './domain/services/password-hasher.service';
import { USER_REPOSITORY } from './domain/repositories/user.repository.interface';
import { TOKEN_SERVICE } from '../../shared/application/interfaces/token-service.interface';
import { JwtAuthGuard } from '../../shared/infrastructure/guards/jwt-auth.guard';
import { AdminGuard } from '../../shared/infrastructure/guards/admin.guard';
import { SelfOrAdminGuard } from '../../shared/infrastructure/guards/self-or-admin.guard';
import { USER_SERVICE, UserService } from './application/services/user.service';
import { DefaultAdminInitializer } from './application/bootstrap/default-admin.initializer';
import { DefaultRolesInitializer } from './infrastructure/bootstrap/default-roles.initializer';

@Module({
  imports: [ConfigModule, TypeOrmModule.forFeature([UserEntity, RoleEntity])],
  controllers: [AuthController, UserController],
  providers: [
    AuthService,
    TypeOrmUserRepository,
    BcryptPasswordHasher,
    JwtTokenGenerator,
    UserService,
    { provide: USER_REPOSITORY, useExisting: TypeOrmUserRepository },
    { provide: PASSWORD_HASHER, useExisting: BcryptPasswordHasher },
    { provide: TOKEN_SERVICE, useExisting: JwtTokenGenerator },
    { provide: USER_SERVICE, useExisting: UserService },
    JwtAuthGuard,
    AdminGuard,
    SelfOrAdminGuard,
    DefaultRolesInitializer,
    DefaultAdminInitializer,
  ],
  exports: [AuthService, TOKEN_SERVICE, USER_SERVICE],
})
export class IdentityModule {}