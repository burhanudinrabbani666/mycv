import { Session } from 'express-session';
import { User } from 'src/users/users.entity';

export interface AppSession extends Session {
  userId?: number;
}

export interface RequestWithSession extends Request {
  session?: AppSession;
  currentUser?: User;
}
