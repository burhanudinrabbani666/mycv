import { BadRequestException, Injectable } from '@nestjs/common';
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

    // Hash User password
    // Generating salt
    const salt = randomBytes(8).toString('hex');

    // Hash the salt and the password together
    const hash = (await scrypt(password, salt, 32)) as Buffer;

    // Join the hash pass and hash salt
    const result = salt + '.' + hash.toString('hex');

    // Create new User

    // Return the user
  }

  public signin() {}
}
