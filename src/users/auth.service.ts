import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { randomBytes, scrypt as _srcypt } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(_srcypt);

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  public async signup(email: string, password: string): Promise<User> {
    // See if email is Already exist in database
    const users = await this.usersService.findMany(email);
    if (users.length) throw new BadRequestException(`Email already exist`);

    const salt = randomBytes(8).toString('hex');
    const hash = (await scrypt(password, salt, 32)) as Buffer;
    const result = salt + '.' + hash.toString('hex');

    const user = await this.usersService.signup(email, result);
    return user;
  }

  public async signin(email: string, password: string): Promise<User> {
    const [user] = await this.usersService.findMany(email);
    if (!user) throw new NotFoundException();

    const [salt, storedHash] = user.password.split('.');
    const hash = (await scrypt(password, salt, 32)) as Buffer;

    if (storedHash !== hash.toString('hex')) {
      throw new UnauthorizedException();
    }

    return user;
  }
}
