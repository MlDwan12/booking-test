import { DataSource } from 'typeorm';
import { User } from './entities/user.entity';
import { GenericRepository } from 'src/common/generic-repository';

export const userRepositoryProvider = {
  provide: 'USER_GENERIC_REPOSITORY',
  useFactory: (dataSource: DataSource) => {
    return new GenericRepository<User>(dataSource.getRepository(User));
  },
  inject: [DataSource],
};
