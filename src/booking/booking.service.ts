import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { Booking } from './entities/booking.entity';
import { GenericRepository } from 'src/common/generic-repository';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { DeepPartial } from 'typeorm';
import { User } from 'src/user/entities/user.entity';
import { Event } from 'src/events/entities/event.entity';
import { UserService } from 'src/user/user.service';
import { EventsService } from 'src/events/events.service';

@Injectable()
export class BookingService {
  constructor(
    @Inject('BOOKING_GENERIC_REPOSITORY')
    private readonly repo: GenericRepository<Booking>,
    private readonly userService: UserService,
    private readonly eventService: EventsService,
  ) {}

  async create(createBookingDto: CreateBookingDto): Promise<Booking> {
    const existing = await this.repo.findOne({
      where: {
        user: { id: createBookingDto.userId },
        event: { id: createBookingDto.eventId },
      },
    });

    if (existing) {
      throw new HttpException(
        'Вы не можете дважды зарегистрироваться на одно и тоже событие',
        HttpStatus.CONFLICT,
      );
    }

    const user = await this.userService.findOne(createBookingDto.userId);
    const event = await this.eventService.findOne(createBookingDto.eventId);

    return this.repo.save({ user, event });
  }

  findAll() {
    return this.repo.findMany();
  }

  async findOne(id: number): Promise<Booking> {
    const booking = await this.repo.findOne({ where: { id } });

    if (!booking)
      throw new HttpException('Бронь не найдена', HttpStatus.NOT_FOUND);

    return booking;
  }

  async getUserBooking(userId: number) {
    return this.repo.findMany({
      relations: ['user'],
      where: { user: { id: userId } },
      select: { event: { id: true, name: true, total_seats: true } },
    });
  }

  async update(id: number, updateBookingDto: UpdateBookingDto): Promise<void> {
    const booking = await this.repo.findOne({
      where: { id },
    });

    if (!booking)
      throw new HttpException(
        'Бронь с переданным id не найден',
        HttpStatus.NOT_FOUND,
      );

    const partial: DeepPartial<Booking> = {};
    if (updateBookingDto.userId)
      partial.user = { id: updateBookingDto.userId } as User;
    if (updateBookingDto.eventId)
      partial.event = { id: updateBookingDto.eventId } as Event;

    return this.repo.update(id, partial);
  }

  remove(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
