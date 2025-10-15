import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { GenericRepository } from 'src/common/generic-repository';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @Inject('USER_GENERIC_REPOSITORY')
    private readonly repo: GenericRepository<User>,
  ) {}
  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = await this.repo.findOne({
      where: { email: createUserDto.email },
    });

    if (user)
      throw new HttpException(
        'Пользователь с такой почтой уже существует',
        HttpStatus.CONFLICT,
      );

    return await this.repo.save(createUserDto);
  }

  async findAll(): Promise<User[]> {
    return this.repo.findMany();
  }

  async findOne(id: number): Promise<User> {
    const user = await this.repo.findOne({ where: { id } });

    if (!user)
      throw new HttpException('Пользователь не найден', HttpStatus.NOT_FOUND);

    return user;
  }
  async findOneBy<K extends keyof User>(
    key: K,
    value: User[K],
  ): Promise<User | null> {
    return this.repo.findOne({ where: { [key]: value } as Record<K, User[K]> });
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<void> {
    const user = await this.repo.findOne({
      where: { id },
    });

    if (!user)
      throw new HttpException(
        'Пользователь с переданным id не найден',
        HttpStatus.NOT_FOUND,
      );

    return this.repo.update(id, updateUserDto);
  }

  remove(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
