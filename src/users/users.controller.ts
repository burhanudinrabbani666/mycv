import {
  Body,
  // ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
  Session,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './users.entity';
import { UsersService } from 'src/users/users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user.dto';
import { UseSerialize } from 'src/interception/serialize.interceptor';
import { AuthService } from './auth.service';
import { CurrentUser } from './decorators/current-user.decorator';

/**
 * UseSerialize is for removing password when send to client.
 * Client only get id and email.
 */
@UseSerialize(UserDto)
@Controller('auth')
export class UsersController {
  constructor(
    private usersServices: UsersService,
    private authServices: AuthService,
  ) {}

  // @Get('/whoami')
  // whoami(@Session() session: { userId: string }) {
  //   return this.usersServices.findOneById(Number(session.userId));
  // }

  @Get('/whoami')
  whoami(@CurrentUser() user: string) {
    return user;
  }

  @Post('/signup')
  async signup(
    @Body() createUserDto: CreateUserDto,
    @Session() session: { userId?: number },
  ) {
    const { email, password } = createUserDto;
    const user = await this.authServices.signup(email, password);
    session.userId = user.id;

    return user;
  }

  @Post('/signout')
  signout(@Session() session: { userId?: number }) {
    session.userId = undefined;
    return;
  }

  @Post('/signin')
  async signin(
    @Body() body: CreateUserDto,
    @Session() session: { userId?: number },
  ) {
    const { email, password } = body;
    const user = await this.authServices.signin(email, password);
    session.userId = user.id;
    return user;
  }

  @Get('/:id')
  async findOnebyId(@Param('id') id: string): Promise<User> {
    const user = await this.usersServices.findOneById(Number(id));
    if (!user) {
      throw new NotFoundException();
    }
    return user;
  }

  @Get()
  async find(@Query('email') email: string): Promise<User[]> {
    const users = await this.usersServices.findMany(email);
    if (!users.length) throw new NotFoundException();
    return users;
  }

  @Patch('/:id')
  updateUserById(
    @Body() updateUserDto: UpdateUserDto,
    @Param('id') id: string,
  ): Promise<void> {
    return this.usersServices.updateUserById(Number(id), updateUserDto);
  }

  @Delete('/:id')
  removeUser(@Param('id') id: string): Promise<void> {
    console.log(id);
    return this.usersServices.removeUserById(Number(id));
  }
}
