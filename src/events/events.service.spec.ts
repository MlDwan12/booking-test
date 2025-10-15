import { Test, TestingModule } from '@nestjs/testing';
import { EventsService } from './events.service';
import { HttpException } from '@nestjs/common';
import { UpdateEventDto } from './dto/update-event.dto';
import { CreateEventDto } from './dto/create-event.dto';

describe('EventsService', () => {
  let service: EventsService;

  const mockEventRepository = {
    save: jest.fn(),
    findMany: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EventsService,
        {
          provide: 'EVENT_GENERIC_REPOSITORY',
          useValue: mockEventRepository,
        },
      ],
    }).compile();

    service = module.get<EventsService>(EventsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create an event', async () => {
      const dto: CreateEventDto = { name: 'Event 1', total_seats: 10 };
      const expected = { id: 1, ...dto };
      mockEventRepository.save.mockResolvedValue(expected);

      const result = await service.create(dto);
      expect(result).toEqual(expected);
      expect(mockEventRepository.save).toHaveBeenCalledWith(dto);
    });
  });

  describe('findAll', () => {
    it('should return array of events', async () => {
      const events = [{ id: 1 }, { id: 2 }];
      mockEventRepository.findMany.mockResolvedValue(events);

      const result = await service.findAll();
      expect(result).toEqual(events);
      expect(mockEventRepository.findMany).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return an event by id', async () => {
      const event = { id: 1, title: 'Test' };
      mockEventRepository.findOne.mockResolvedValue(event);

      const result = await service.findOne(1);
      expect(result).toEqual(event);
      expect(mockEventRepository.findOne).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });

    it('should throw if event not found', async () => {
      mockEventRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne(1)).rejects.toThrow(HttpException);
      await expect(service.findOne(1)).rejects.toThrow('Событие не найдено');
    });
  });

  describe('update', () => {
    it('should update an event', async () => {
      const dto: UpdateEventDto = { name: 'Updated' };
      mockEventRepository.update.mockResolvedValue(undefined);

      await service.update(1, dto);
      expect(mockEventRepository.update).toHaveBeenCalledWith(1, dto);
    });
  });

  describe('remove', () => {
    it('should delete an event', async () => {
      mockEventRepository.delete.mockResolvedValue(undefined);

      await service.remove(1);
      expect(mockEventRepository.delete).toHaveBeenCalledWith(1);
    });
  });
});
