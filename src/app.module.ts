import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import databaseConfig from '../config/database.config';
import jwtConfig from '../config/jwt.config';
import fileUploadConfig from '../config/file-upload.config';
import adminConfig from '../config/admin.config';
import { TypeOrmConfigService } from './shared/infrastructure/database/typeorm.config';
import { IdentityModule } from './contexts/identity/./identity.module';
import { VehicleCatalogModule } from './contexts/vehicle-catalog/vehicle-catalog.module';
import { MediaManagementModule } from './contexts/media-management/media-management.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, jwtConfig, fileUploadConfig, adminConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useClass: TypeOrmConfigService,
    }),
    IdentityModule,
    MediaManagementModule,
    VehicleCatalogModule,
  ],
})

export class AppModule {}