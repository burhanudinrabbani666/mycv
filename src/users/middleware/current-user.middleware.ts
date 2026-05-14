import { Injectable, NestMiddleware } from '@nestjs/common';
import { Response, NextFunction } from 'express';
import { UsersService } from '../users.service';
import { RequestWithSession } from '../../types/session';

@Injectable()
export class CurrentUserMiddleware implements NestMiddleware {
  constructor(private userService: UsersService) {}

  async use(req: RequestWithSession, res: Response, next: NextFunction) {
    const { userId } = req.session || {};

    if (userId) {
      const user = await this.userService.findOneById(userId);
      req.currentUser = user ?? undefined;
    }

    next(); // <---- Error disini
  }
}
