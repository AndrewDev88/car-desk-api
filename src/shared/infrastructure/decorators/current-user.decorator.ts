import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { TokenPayload } from '../../application/interfaces/token-service.interface';

type PropertySelector = keyof TokenPayload;

export const CurrentUser = createParamDecorator(
  (data: PropertySelector | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<{ user?: TokenPayload }>();
    const user = request.user;

    if (!user) {
      return;
    }

    if (data) {
      return user[data];
    }

    return user;
  },
);