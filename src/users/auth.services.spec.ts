import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from './users.service';
import { User } from './users.entity';
import {
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

describe('AuthService', () => {
  let service: AuthService;
  let fakeUserServices: Partial<UsersService>;

  beforeEach(async () => {
    const users: User[] = [];
    // create a fake copy of the userService
    fakeUserServices = {
      findMany: (email: string) => {
        const filteredUsers = users.filter((user) => user.email === email);
        return Promise.resolve(filteredUsers);
      },
      signup: (email: string, password: string) => {
        const user = {
          id: Math.floor(Math.random() * 9999),
          email,
          password,
        } as User;
        users.push(user);
        return Promise.resolve(user);
      },
    };

    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: fakeUserServices,
        },
      ],
    }).compile();

    service = module.get(AuthService);
  });

  it('can create an instance of auth service', () => {
    expect(service).toBeDefined();
  });

  it('Create New user  with a salted and hash Password', async () => {
    const user = await service.signup('bani@bani.io', 'baniBani1');

    expect(user.password).not.toEqual('asasasdb');
    const [salt, hash] = user.password.split('.'); // anwdih3b239b.1974hhn34n2o813b8173b1knjnb912en12t
    expect(salt).toBeDefined();
    expect(hash).toBeDefined();
  });

  it('Throws an Error if email already exist', async () => {
    fakeUserServices.findMany = () =>
      Promise.resolve([
        { id: 1, email: 'bani@bani.io', password: 'baniBani1' } as User,
      ]);
    await expect(service.signup('bani @bani.io', 'baniBani1')).rejects.toThrow(
      BadRequestException,
    );
  });

  it('Throws if Signin is called with an unuse email', async () => {
    await expect(service.signin('awdaw', 'awdada')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('throws if an invlaid password is invalid', async () => {
    fakeUserServices.findMany = () =>
      Promise.resolve([
        { id: 1, email: 'bani@bani.io', password: 'baniBani1' } as User, // Real password was hash
      ]);

    await expect(service.signin('bani@bani.io', 'baniBani1')).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('throws if an password is provided', async () => {
    await service.signup('bani@bani.io', 'baniBani1');
    const user = await service.signin('bani@bani.io', 'baniBani1');

    expect(user).toBeDefined();
  });
});
