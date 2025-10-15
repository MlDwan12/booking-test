import { Test, TestingModule } from '@nestjs/testing';
import { BookingService } from './booking.service';
import { Booking } from './entities/booking.entity';
import { User } from 'src/user/entities/user.entity';
import { Event } from 'src/events/entities/event.entity';
import { DeepPartial } from 'typeorm';

describe('BookingService', () => {
  let service: BookingService;

  const mockRepo = {
    save: jest.fn(),
    findMany: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingService,
        { provide: 'BOOKING_GENERIC_REPOSITORY', useValue: mockRepo },
      ],
    }).compile();

    service = module.get<BookingService>(BookingService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a booking', async () => {
      const dto = { userId: 1, eventId: 2 };
      const booking = { id: 1, user: { id: 1 }, event: { id: 2 } } as Booking;
      mockRepo.save.mockResolvedValue(booking);

      const result = await service.create(dto);
      expect(result).toEqual(booking);
      expect(mockRepo.save).toHaveBeenCalledWith({
        user: { id: 1 } as User,
        event: { id: 2 } as Event,
      });
    });
  });

  describe('findAll', () => {
    it('should return all bookings', async () => {
      const bookings = [{ id: 1 }] as Booking[];
      mockRepo.findMany.mockResolvedValue(bookings);

      const result = await service.findAll();
      expect(result).toEqual(bookings);
      expect(mockRepo.findMany).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a booking', async () => {
      const booking = { id: 1 } as Booking;
      mockRepo.findOne.mockResolvedValue(booking);

      const result = await service.findOne(1);
      expect(result).toEqual(booking);
      expect(mockRepo.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    it('should throw if booking not found', async () => {
      mockRepo.findOne.mockResolvedValue(null);
      await expect(service.findOne(99)).rejects.toThrow('Бронь не найдена');
    });
  });

  describe('update', () => {
    it('should update a booking', async () => {
      const existing = { id: 1 } as Booking;
      mockRepo.findOne.mockResolvedValue(existing);
      mockRepo.update.mockResolvedValue(undefined);

      const dto = { userId: 2, eventId: 3 };
      await service.update(1, dto);
      expect(mockRepo.update).toHaveBeenCalledWith(1, {
        user: { id: 2 } as User,
        event: { id: 3 } as Event,
      });
    });

    it('should throw if booking to update not found', async () => {
      mockRepo.findOne.mockResolvedValue(null);
      await expect(service.update(99, {})).rejects.toThrow(
        'Бронь с переданным id не найден',
      );
    });
  });

  describe('remove', () => {
    it('should remove a booking', async () => {
      mockRepo.delete.mockResolvedValue(undefined);
      await service.remove(1);
      expect(mockRepo.delete).toHaveBeenCalledWith(1);
    });
  });
});
