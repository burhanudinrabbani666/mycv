import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('auth')
export class UsersController {
  @Post('/signup')
  Signup(@Body() createUserDto: CreateUserDto) {
    console.log(createUserDto);
  }
}
