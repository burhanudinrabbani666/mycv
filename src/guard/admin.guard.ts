import { CanActivate, ExecutionContext } from '@nestjs/common';
import { RequestWithSession } from 'src/types/session';

export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<RequestWithSession>();

    if (!request.currentUser) return false;

    return request.currentUser.admin || false;
  }
}
