import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Inject, Param, ParseUUIDPipe, Patch, Post, Query, Request, UploadedFiles, UseGuards, UseInterceptors } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { Request as ExpressRequest } from 'express';
import { VehicleCatalogService } from '../../application/services/vehicle-catalog.service';
import { CreateVehicleDto } from '../../application/dto/create-vehicle.dto';
import { UpdateVehicleDto } from '../../application/dto/update-vehicle.dto';
import { VehicleFiltersDto } from '../../application/dto/vehicle-filters.dto';
import { VehicleListItemDto } from '../../application/dto/vehicle-list-item.dto';
import { VehicleDetailDto } from '../../application/dto/vehicle-detail.dto';
import { CreateVehicleRequestDto } from '../../application/dto/create-vehicle-request.dto';
import { UpdateVehicleRequestDto } from '../../application/dto/update-vehicle-request.dto';
import { JwtAuthGuard } from '../../../../shared/infrastructure/guards/jwt-auth.guard';
import { CurrentUser } from '../../../../shared/infrastructure/decorators/current-user.decorator';
import { TOKEN_SERVICE } from '../../../../shared/application/interfaces/token-service.interface';
import type { TokenPayload, TokenService } from '../../../../shared/application/interfaces/token-service.interface';

@ApiTags('Vehicles')
@Controller('vehicles')
export class VehiclesController {
  constructor(
    private readonly vehicleCatalogService: VehicleCatalogService,
    @Inject(TOKEN_SERVICE)
    private readonly tokenService: TokenService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Post()
  @UseInterceptors(FilesInterceptor('images', 10))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateVehicleRequestDto })
  @ApiResponse({ status: HttpStatus.CREATED, type: VehicleDetailDto })
  async createVehicle(
    @CurrentUser() actor: TokenPayload,
    @Body() dto: CreateVehicleDto,
    @UploadedFiles() files: Express.Multer.File[] = [],
  ): Promise<VehicleDetailDto> {
    return this.vehicleCatalogService.createVehicle(actor, dto, files ?? []);
  }

  @Get()
  @ApiQuery({ name: 'manufacturer', required: false })
  @ApiQuery({ name: 'model', required: false })
  @ApiQuery({ name: 'minYear', required: false })
  @ApiQuery({ name: 'maxYear', required: false })
  @ApiQuery({ name: 'minPrice', required: false })
  @ApiQuery({ name: 'maxPrice', required: false })
  @ApiResponse({ status: HttpStatus.OK, type: [VehicleListItemDto] })
  async listVehicles(
    @Query() filters: VehicleFiltersDto,
  ): Promise<VehicleListItemDto[]> {
    return this.vehicleCatalogService.listVehicles(filters);
  }

  @Get(':id')
  @ApiResponse({ status: HttpStatus.OK, type: VehicleDetailDto })
  async getVehicle(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @Request() req: ExpressRequest,
  ): Promise<VehicleDetailDto> {
    const actor = await this.tryResolveActor(req);
    return this.vehicleCatalogService.getVehicle(id, actor);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Patch(':id')
  @UseInterceptors(FilesInterceptor('images', 10))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UpdateVehicleRequestDto })
  @ApiResponse({ status: HttpStatus.OK, type: VehicleDetailDto })
  async updateVehicle(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @CurrentUser() actor: TokenPayload,
    @Body() dto: UpdateVehicleDto,
    @UploadedFiles() files: Express.Multer.File[] = [],
  ): Promise<VehicleDetailDto> {
    return this.vehicleCatalogService.updateVehicle(
      id,
      actor,
      dto,
      files ?? [],
    );
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteVehicle(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @CurrentUser() actor: TokenPayload,
  ): Promise<void> {
    await this.vehicleCatalogService.deleteVehicle(id, actor);
  }

  private async tryResolveActor(
    request: ExpressRequest,
  ): Promise<TokenPayload | undefined> {
    const authHeader = request.headers.authorization;
    if (!authHeader) {
      return undefined;
    }

    const [type, token] = authHeader.split(' ');
    if (type?.toLowerCase() !== 'bearer' || !token) {
      return undefined;
    }

    try {
      return await this.tokenService.verifyAccessToken(token);
    } catch (error) {
      return undefined;
    }
  }
}