import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';
import { TOKEN_SERVICE } from '../../application/interfaces/token-service.interface';
import type { TokenPayload, TokenService } from '../../application/interfaces/token-service.interface';

interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    @Inject(TOKEN_SERVICE)
    private readonly tokenService: TokenService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = this.extractToken(request);

    if (!token) {
      throw new UnauthorizedException('Authorization token is missing');
    }

    try {
      const payload = await this.tokenService.verifyAccessToken(token);
      request.user = payload;
      return true;
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  private extractToken(request: AuthenticatedRequest): string | undefined {
    const authHeader = request.headers.authorization ?? '';
    const [type, token] = authHeader.split(' ');

    if (type?.toLowerCase() === 'bearer' && token) {
      return token;
    }

    if (request.cookies?.accessToken) {
      return request.cookies.accessToken;
    }

    return undefined;
  }
}