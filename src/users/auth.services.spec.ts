import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from './users.service';
import { User } from './users.entity';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    // create a fake copy of the userService
    const fakeUserServices: Partial<UsersService> = {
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
});
