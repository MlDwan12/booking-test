import { DataSource } from 'typeorm';
import { Booking } from './booking/entities/booking.entity';
import { User } from './user/entities/user.entity';
import { Event } from './events/entities/event.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'password',
  database: 'booking_test',
  entities: [User, Event, Booking],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});
