import { DataSource } from 'typeorm';
import { GenericRepository } from 'src/common/generic-repository';
import { Booking } from './entities/booking.entity';

export const bookingRepositoryProvider = {
  provide: 'BOOKING_GENERIC_REPOSITORY',
  useFactory: (dataSource: DataSource) => {
    return new GenericRepository<Booking>(dataSource.getRepository(Booking));
  },
  inject: [DataSource],
};
