import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../../shared/infrastructure/guards/jwt-auth.guard';
import { CurrentUser } from '../../../../shared/infrastructure/decorators/current-user.decorator';
import type { TokenPayload } from '../../../../shared/application/interfaces/token-service.interface';
import { UpdateUserDto } from '../../application/dto/update-user.dto';
import { UserResponseDto } from '../../application/dto/user-response.dto';
import { AdminGuard } from '../../../../shared/infrastructure/guards/admin.guard';
import { SelfOrAdminGuard } from '../../../../shared/infrastructure/guards/self-or-admin.guard';
import { UserService } from '../../application/services/user.service';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @UseGuards(AdminGuard)
  @ApiResponse({ status: HttpStatus.OK, type: [UserResponseDto] })
  async getUsers(): Promise<UserResponseDto[]> {
    return this.userService.getUsers();
  }

  @Get('me')
  @ApiResponse({ status: HttpStatus.OK, type: UserResponseDto })
  async me(@CurrentUser() actor: TokenPayload): Promise<UserResponseDto> {
    return this.userService.getUserById(actor.userId);
  }

  @Get(':id')
  @UseGuards(SelfOrAdminGuard)
  @ApiResponse({ status: HttpStatus.OK, type: UserResponseDto })
  async getById(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ): Promise<UserResponseDto> {
    return this.userService.getUserById(id);
  }

  @Patch(':id')
  @UseGuards(SelfOrAdminGuard)
  @ApiResponse({ status: HttpStatus.OK, type: UserResponseDto })
  async updateUser(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @Body() dto: UpdateUserDto,
    @CurrentUser() actor: TokenPayload,
  ): Promise<UserResponseDto> {
    return this.userService.updateUser(id, dto, actor);
  }

  @Delete(':id')
  @UseGuards(SelfOrAdminGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteUser(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ): Promise<void> {
    await this.userService.deleteUser(id);
  }
}