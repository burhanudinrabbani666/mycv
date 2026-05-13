import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.entity';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  public async signup(email: string, password: string): Promise<User> {
    // See if email is Already exist in database
    const users = await this.usersService.findMany(email);
    if (users.length) throw new BadRequestException(`Email already exist`);

    // Hash User password
    // Create new User
    // Return the user
  }

  public signin() {}
}
