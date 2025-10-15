import { DataSource } from 'typeorm';
import { GenericRepository } from 'src/common/generic-repository';
import { Event } from './entities/event.entity';

export const eventRepositoryProvider = {
  provide: 'EVENT_GENERIC_REPOSITORY',
  useFactory: (dataSource: DataSource) => {
    return new GenericRepository<Event>(dataSource.getRepository(Event));
  },
  inject: [DataSource],
};
