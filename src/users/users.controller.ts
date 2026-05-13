import {
  Body,
  // ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './users.entity';
import { UsersService } from 'src/users/users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { SerializeInterceptor } from '../interception/serialize.interceptor';
import { UserDto } from './dto/user.dto';

@Controller('auth')
export class UsersController {
  constructor(private usersServices: UsersService) {}

  @Post('/signup')
  Signup(@Body() createUserDto: CreateUserDto) {
    const { email, password } = createUserDto;
    return this.usersServices.signup(email, password);
  }

  @UseInterceptors(new SerializeInterceptor(UserDto))
  @Get('/:id')
  findOnebyId(@Param('id') id: string): Promise<User> {
    console.log('handle is running');
    return this.usersServices.findOneById(Number(id));
  }

  @Get()
  find(@Query('email') email: string): Promise<User[]> {
    return this.usersServices.findMany(email);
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
