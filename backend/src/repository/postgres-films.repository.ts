import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { FilmsRepository } from './film.repository';
import { Schedule } from '../films/entities/schedule.orm.entity';
import { Film } from '../films/entities/film.orm.entity';

@Injectable()
export class PostgresFilmsRepository extends FilmsRepository {
  constructor(
    @InjectRepository(Film) private readonly filmRepository: Repository<Film>,
    @InjectRepository(Schedule)
    private readonly scheduleRepository: Repository<Schedule>,
  ) {
    super();
  }

  async findAll(): Promise<Film[]> {
    return this.filmRepository.find();
  }

  async findScheduleByFilmId(filmId: string): Promise<Schedule[] | null> {
    const film = await this.filmRepository.findOneBy({ id: filmId });
    if (!film) {
      return null;
    }
    const schedule = await this.scheduleRepository.findBy({ film });
    return schedule ?? null;
  }

  async occupySeats(
    filmId: string,
    sessionId: string,
    places: string[],
  ): Promise<Schedule | null> {
    const result = await this.scheduleRepository
      .createQueryBuilder()
      .update()
      .set({ taken: () => 'taken || :places' })
      .where(
        'id = :sessionId AND "filmId" = :filmId AND NOT (taken && :places)',
        {
          sessionId,
          filmId,
          places,
        },
      )
      .execute();

    if (result.affected === 0) {
      return null;
    }

    return this.scheduleRepository.findOneBy({ id: sessionId });
  }
}
