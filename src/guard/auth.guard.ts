import { CanActivate, ExecutionContext } from '@nestjs/common';
import { RequestWithSession } from 'src/types/session';

export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<RequestWithSession>();
    const { userId } = request.session || {};

    if (!userId) return false;

    return true;
  }
}
