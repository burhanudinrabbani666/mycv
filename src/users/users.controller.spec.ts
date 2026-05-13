import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { AuthService } from './auth.service';
import { User } from './users.entity';
import { NotFoundException } from '@nestjs/common';
import { AppSession } from 'src/types/session';

describe('UserController', () => {
  let controller: UsersController;
  let fakeUsersService: Partial<UsersService>;
  let fakeAuthService: Partial<AuthService>;

  beforeEach(async () => {
    fakeUsersService = {
      findMany: (email: string) => {
        return Promise.resolve([
          { id: 1, email, password: 'baniBani1' } as User,
        ]);
      },
      findOneById: (id: number) => {
        return Promise.resolve({
          id,
          email: 'bani@bani.io',
          password: 'baniBani1',
        } as User);
      },
    };

    fakeAuthService = {
      // signup: () => {},
      signin: (email: string, password: string) => {
        return Promise.resolve({ id: 1, email, password } as User);
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        { provide: UsersService, useValue: fakeUsersService },
        { provide: AuthService, useValue: fakeAuthService },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be Defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAllUser return list of users with given email', async () => {
    const users = await controller.find('bani@bani.io');
    expect(users.length).toEqual(1);
    expect(users[0].email).toEqual('bani@bani.io');
  });

  it('find User returns a single user with in the given id', async () => {
    const user = await controller.findOnebyId('1');
    expect(user).toBeDefined();
  });

  it('find User throws error with in the given id is not found', async () => {
    fakeUsersService.findOneById = () => Promise.resolve(null);
    await expect(controller.findOnebyId('1')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('signin updates session objec and returns user', async () => {
    const session = { userId: -10 } as AppSession;
    const user = await controller.signin(
      { email: 'bani@bani.io', password: 'baniBani1' },
      session,
    );

    expect(user.id).toEqual(1);
    expect(session.userId).toEqual(1);
  });
});
