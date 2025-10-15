import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

describe('UserController', () => {
  let controller: UserController;
  let service: UserService;

  const mockUserService = {
    create: jest.fn((dto: CreateUserDto) => Promise.resolve({ id: 1, ...dto })),
    findAll: jest.fn(() =>
      Promise.resolve([{ id: 1, username: 'test', email: 'test@example.com' }]),
    ),
    findOne: jest.fn((id: number) =>
      Promise.resolve({ id, username: 'test', email: 'test@example.com' }),
    ),
    update: jest.fn((id: number, dto: UpdateUserDto) =>
      Promise.resolve({ id, ...dto }),
    ),
    remove: jest.fn((id: number) => Promise.resolve({ deleted: true })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [{ provide: UserService, useValue: mockUserService }],
    }).compile();

    controller = module.get<UserController>(UserController);
    service = module.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a user', async () => {
      const dto: CreateUserDto = {
        username: 'test',
        email: 'test@example.com',
        password: '123456',
      };
      const result = await controller.create(dto);
      expect(result).toEqual({ id: 1, ...dto });
      expect(mockUserService.create).toHaveBeenCalledWith(dto);
    });
  });

  describe('findAll', () => {
    it('should return an array of users', async () => {
      const result = await controller.findAll();
      expect(result).toEqual([
        { id: 1, username: 'test', email: 'test@example.com' },
      ]);
      expect(mockUserService.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a single user', async () => {
      const result = await controller.findOne(1);
      expect(result).toEqual({
        id: 1,
        username: 'test',
        email: 'test@example.com',
      });
      expect(mockUserService.findOne).toHaveBeenCalledWith(1);
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      const dto: UpdateUserDto = { username: 'updated' };
      const result = await controller.update(1, dto);
      expect(result).toEqual({ id: 1, ...dto });
      expect(mockUserService.update).toHaveBeenCalledWith(1, dto);
    });
  });

  describe('remove', () => {
    it('should remove a user', async () => {
      const result = await controller.remove(1);
      expect(result).toEqual({ deleted: true });
      expect(mockUserService.remove).toHaveBeenCalledWith(1);
    });
  });
});
