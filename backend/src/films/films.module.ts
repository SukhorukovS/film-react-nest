import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Film, FilmSchema } from './entities/film.entity';
import { Film as TypeOrmFilm } from './entities/film.orm.entity';
import { Schedule } from './entities/schedule.orm.entity';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';
import { FilmsRepository } from '../repository/film.repository';
import { MongooseFilmsRepository } from '../repository/mongoose-films.repository';
import { PostgresFilmsRepository } from '../repository/postgres-films.repository';
import { IS_POSTGRES } from 'src/constants';

const imports = IS_POSTGRES
  ? [TypeOrmModule.forFeature([TypeOrmFilm, Schedule])]
  : [MongooseModule.forFeature([{ name: Film.name, schema: FilmSchema }])];

const provider = IS_POSTGRES
  ? PostgresFilmsRepository
  : MongooseFilmsRepository;

@Module({
  imports,
  controllers: [FilmsController],
  providers: [
    FilmsService,
    {
      provide: FilmsRepository,
      useClass: provider,
    },
  ],
  exports: [FilmsRepository],
})
export class FilmsModule {}
