import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import type { TokenPayload } from '../../application/interfaces/token-service.interface';

interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const user = request.user;

    if (!user?.roles?.includes('admin')) {
      throw new ForbiddenException('Admin permission required');
    }

    return true;
  }
}