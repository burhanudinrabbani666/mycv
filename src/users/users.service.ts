import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './users.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repository: Repository<User>) {}

  public signup(email: string, password: string): Promise<User> {
    const user = this.repository.create({ email, password });
    return this.repository.save(user);
  }

  public async findOneById(id: number): Promise<User | null> {
    if (!id) {
      return null;
    }

    const result = await this.repository.findOne({ where: { id } });
    if (!result) throw new NotFoundException();
    return result;
  }

  public async findMany(email: string): Promise<User[]> {
    return this.repository.find({ where: { email } });
  }

  public async updateUserById(id: number, user: Partial<User>): Promise<void> {
    const result = await this.repository.findOne({ where: { id } });
    if (!result) throw new NotFoundException();
    const updateUser = {
      ...result,
      ...user,
    };
    await this.repository.save(updateUser);
  }

  public async removeUserById(id: number): Promise<void> {
    const result = await this.repository.findOne({ where: { id } });
    if (!result) throw new NotFoundException();
    await this.repository.remove(result);
  }
}
