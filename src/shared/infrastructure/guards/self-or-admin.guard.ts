import {
  BadRequestException,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import type { TokenPayload } from '../../application/interfaces/token-service.interface';

interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

@Injectable()
export class SelfOrAdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const user = request.user;

    if (!user) {
      throw new UnauthorizedException('Authorization token is missing');
    }

    const targetId = request.params?.id;

    if (!targetId) {
      throw new BadRequestException('Missing resource identifier');
    }

    if (user.userId === targetId || user.roles?.includes('admin')) {
      return true;
    }

    throw new ForbiddenException('You are not allowed to access this resource');
  }
}