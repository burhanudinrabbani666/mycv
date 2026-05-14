import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request, { Response } from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { UserResponse } from 'src/users/users-types';

describe('Authentication System', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('Handles A signup request', () => {
    return request(app.getHttpServer())
      .post('/auth/signup')
      .send({ email: 'helo@helo.io', password: 'heloHelo1' })
      .expect(201)
      .then((res: Response) => {
        const { id, email } = res.body as UserResponse;
        expect(id).toBeDefined();
        expect(email).toEqual(email);
      });
  });

  it('Singup New User then get curreny logged in User', async () => {
    const email = 'helo1@helo1.io';
    const res = await request(app.getHttpServer())
      .post('/auth/signup')
      .send({ email, password: 'heloHelo1' })
      .expect(201);

    const cookie = res.get('Set-Cookie');
    if (!cookie) return;

    const { body } = (await request(app.getHttpServer())
      .get('/auth/whoami')
      .set('Cookie', cookie)
      .expect(200)) as { body: UserResponse };

    expect(body.email).toEqual(email);
  });

  afterEach(async () => {
    await app.close();
  });
});
