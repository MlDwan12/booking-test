import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { Event } from './entities/event.entity';
import { GenericRepository } from 'src/common/generic-repository';

@Injectable()
export class EventsService {
  constructor(
    @Inject('EVENT_GENERIC_REPOSITORY')
    private readonly repo: GenericRepository<Event>,
  ) {}

  create(createEventDto: CreateEventDto): Promise<Event> {
    return this.repo.save(createEventDto);
  }

  findAll(): Promise<Event[]> {
    return this.repo.findMany();
  }

  async findOne(id: number): Promise<Event> {
    const event = await this.repo.findOne({ where: { id } });

    if (!event)
      throw new HttpException('Событие не найдено', HttpStatus.NOT_FOUND);

    return event;
  }

  update(id: number, updateEventDto: UpdateEventDto): Promise<void> {
    return this.repo.update(id, updateEventDto);
  }

  remove(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
