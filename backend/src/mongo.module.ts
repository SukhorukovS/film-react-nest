import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { Film, FilmSchema } from './films/entities/film.entity';
import { FilmsRepository } from './repository/film.repository';
import { MongooseFilmsRepository } from './repository/mongoose-films.repository';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('DATABASE_URL'),
      }),
      inject: [ConfigService],
    }),
    MongooseModule.forFeature([{ name: Film.name, schema: FilmSchema }]),
  ],
  providers: [
    {
      provide: FilmsRepository,
      useClass: MongooseFilmsRepository,
    },
  ],
  exports: [FilmsRepository],
})
export class MongoModule {}
