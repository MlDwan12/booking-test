import { Test, TestingModule } from '@nestjs/testing';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { Booking } from './entities/booking.entity';

describe('BookingController', () => {
  let controller: BookingController;
  let service: BookingService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookingController],
      providers: [{ provide: BookingService, useValue: mockService }],
    }).compile();

    controller = module.get<BookingController>(BookingController);
    service = module.get<BookingService>(BookingService);
  });

  afterEach(() => jest.clearAllMocks());

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call service.create', async () => {
      const dto: CreateBookingDto = { userId: 1, eventId: 2 };
      const booking: Booking = { id: 1 } as Booking;
      mockService.create.mockResolvedValue(booking);

      const result = await controller.create(dto);
      expect(result).toEqual(booking);
      expect(mockService.create).toHaveBeenCalledWith(dto);
    });
  });

  describe('findAll', () => {
    it('should call service.findAll', async () => {
      const bookings: Booking[] = [{ id: 1 } as Booking];
      mockService.findAll.mockResolvedValue(bookings);

      const result = await controller.findAll();
      expect(result).toEqual(bookings);
      expect(mockService.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should call service.findOne', async () => {
      const booking: Booking = { id: 1 } as Booking;
      mockService.findOne.mockResolvedValue(booking);

      const result = await controller.findOne('1');
      expect(result).toEqual(booking);
      expect(mockService.findOne).toHaveBeenCalledWith(1);
    });
  });

  describe('update', () => {
    it('should call service.update', async () => {
      const dto: UpdateBookingDto = { userId: 2 };
      mockService.update.mockResolvedValue(undefined);

      const result = await controller.update('1', dto);
      expect(result).toBeUndefined();
      expect(mockService.update).toHaveBeenCalledWith(1, dto);
    });
  });

  describe('remove', () => {
    it('should call service.remove', async () => {
      mockService.remove.mockResolvedValue(undefined);

      const result = await controller.remove('1');
      expect(result).toBeUndefined();
      expect(mockService.remove).toHaveBeenCalledWith(1);
    });
  });
});
