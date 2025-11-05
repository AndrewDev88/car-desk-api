import { Inject, Injectable } from '@nestjs/common';
import type { TokenPayload } from '../../../../shared/application/interfaces/token-service.interface';
import { PASSWORD_HASHER } from '../../domain/services/password-hasher.service';
import type { PasswordHasherService } from '../../domain/services/password-hasher.service';
import { USER_REPOSITORY } from '../../domain/repositories/user.repository.interface';
import type { UserRepository } from '../../domain/repositories/user.repository.interface';
import { UserAlreadyExistsException } from '../../domain/exceptions/user-already-exists.exception';
import { UserNotFoundException } from '../../domain/exceptions/user-not-found.exception';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserResponseDto } from '../dto/user-response.dto';

export interface UserSummary {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export const USER_SERVICE = Symbol('USER_SERVICE');

@Injectable()
export class UserService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
    @Inject(PASSWORD_HASHER)
    private readonly passwordHasher: PasswordHasherService,
  ) {}

  async getUsers(): Promise<UserResponseDto[]> {
    const users = await this.userRepository.findAll();
    return users.map(UserResponseDto.fromDomain);
  }

  async getUserById(id: string): Promise<UserResponseDto> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new UserNotFoundException(id);
    }
    return UserResponseDto.fromDomain(user);
  }

  async updateUser(id: string, dto: UpdateUserDto, actor: TokenPayload): Promise<UserResponseDto> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new UserNotFoundException(id);
    }

    if (dto.email && dto.email !== user.email) {
      const emailOwner = await this.userRepository.findByEmail(dto.email);
      if (emailOwner && emailOwner.id !== user.id) {
        throw new UserAlreadyExistsException(dto.email);
      }
    }

    user.updateProfile({
      email: dto.email,
      firstName: dto.firstName,
      lastName: dto.lastName,
      roles: actor.roles.includes('admin') ? dto.roles : undefined,
    });

    if (dto.password) {
      const passwordHash = await this.passwordHasher.hash(dto.password);
      user.updatePasswordHash(passwordHash);
    }

    const saved = await this.userRepository.save(user);
    return UserResponseDto.fromDomain(saved);
  }

  async deleteUser(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new UserNotFoundException(id);
    }

    await this.userRepository.delete(id);
  }

  async findSummaryById(id: string): Promise<UserSummary | null> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };
  }
}