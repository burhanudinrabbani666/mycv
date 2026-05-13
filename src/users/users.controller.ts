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
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './users.entity';
import { UsersService } from 'src/users/users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user.dto';
import { UseSerialize } from 'src/interception/serialize.interceptor';
import { AuthService } from './auth.service';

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

  @Post('/signup')
  signup(@Body() createUserDto: CreateUserDto) {
    const { email, password } = createUserDto;
    return this.authServices.signup(email, password);
  }

  @Post('/signin')
  signin(@Body() body: CreateUserDto) {
    const { email, password } = body;
    return this.authServices.signin(email, password);
  }

  @Get('/:id')
  findOnebyId(@Param('id') id: string): Promise<User> {
    console.log('handle is running');
    return this.usersServices.findOneById(Number(id));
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
