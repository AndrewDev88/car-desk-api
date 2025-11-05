import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as jwt from 'jsonwebtoken';
import type { JwtConfig } from '../../../../../config/jwt.config';
import type {
  TokenPayload,
  TokenService,
} from '../../../../shared/application/interfaces/token-service.interface';

@Injectable()
export class JwtTokenGenerator implements TokenService {
  private readonly config: JwtConfig;

  constructor(private readonly configService: ConfigService) {
    const cfg = this.configService.get<JwtConfig>('jwt');
    if (!cfg) {
      throw new Error('JWT configuration is missing');
    }
    this.config = cfg;
  }

  async generateAccessToken(payload: TokenPayload): Promise<string> {
    const options: jwt.SignOptions = {
      expiresIn: this.config.accessTokenExpiresIn as jwt.SignOptions['expiresIn'],
    };
    return jwt.sign(payload, this.config.accessTokenSecret, options);
  }

  async generateRefreshToken(payload: TokenPayload): Promise<string> {
    const options: jwt.SignOptions = {
      expiresIn: this.config.refreshTokenExpiresIn as jwt.SignOptions['expiresIn'],
    };
    return jwt.sign(payload, this.config.refreshTokenSecret, options);
  }

  async verifyAccessToken(token: string): Promise<TokenPayload> {
    try {
      const decoded = jwt.verify(token, this.config.accessTokenSecret);
      return this.toPayload(decoded);
    } catch (error) {
      throw new UnauthorizedException('Invalid access token');
    }
  }

  async verifyRefreshToken(token: string): Promise<TokenPayload> {
    try {
      const decoded = jwt.verify(token, this.config.refreshTokenSecret);
      return this.toPayload(decoded);
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private toPayload(decoded: string | jwt.JwtPayload): TokenPayload {
    if (typeof decoded === 'string' || !decoded) {
      throw new UnauthorizedException('Invalid token payload');
    }

    const { userId, email, roles } = decoded as TokenPayload;

    if (!userId || !email || !roles) {
      throw new UnauthorizedException('Invalid token payload');
    }

    return { userId, email, roles };
  }
}