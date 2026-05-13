import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from '../users.service';
import { RequestWithSession } from 'src/types/session';

@Injectable()
export class CurrentUserInterceptor implements NestInterceptor {
  constructor(private userService: UsersService) {}

  async intercept(context: ExecutionContext, handle: CallHandler) {
    const request = context.switchToHttp().getRequest<RequestWithSession>();
    const { userId } = request.session || {};

    if (userId) {
      const user = await this.userService.findOneById(userId);
      if (!user) throw new NotFoundException();
      request.currentUser = user;
    }

    return handle.handle();
  }
}
