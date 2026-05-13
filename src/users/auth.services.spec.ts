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
    // create a fake copy of the userService
    fakeUserServices = {
      findMany: () => Promise.resolve([]),
      signup: (email: string, password: string) =>
        Promise.resolve({ id: 1, email, password } as User),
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

  it('throws if an password is provided', () => {
    fakeUserServices.findMany = () =>
      Promise.resolve([
        {
          id: 1,
          email: 'bani@bani.io',
          password:
            '5efe281414d3a39c.6e583bd1b61c6f6bda3f1e039c937d63a8686d43732c5ebb6f6c225124627062',
        } as User, // Real password was hash
      ]);
    expect(service.signin('bani@bani.io', 'baniBani1')).toBeDefined();
  });
});
