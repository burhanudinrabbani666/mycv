import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';

@Controller('auth')
export class UsersController {
  constructor(private usersServices: UsersService) {}

  /**
   * CreateUserDto is Guard
   * If Request not Valid --> Error 400
   * Expected : {
   *  email: string, ...@email...
   *  password: string
   * }
   */
  @Post('/signup')
  Signup(@Body() createUserDto: CreateUserDto) {
    const { email, password } = createUserDto;
    return this.usersServices.signup(email, password);
  }
}
