import { Module } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingController } from './booking.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { bookingRepositoryProvider } from './booking.providers';
import { UserModule } from 'src/user/user.module';
import { EventsModule } from 'src/events/events.module';

@Module({
  imports: [TypeOrmModule.forFeature([Booking]), UserModule, EventsModule],
  controllers: [BookingController],
  providers: [BookingService, bookingRepositoryProvider],
})
export class BookingModule {}
