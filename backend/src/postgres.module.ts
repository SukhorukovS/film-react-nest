import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Film } from './films/entities/film.orm.entity';
import { Schedule } from './films/entities/schedule.orm.entity';
import { FilmsRepository } from './repository/film.repository';
import { PostgresFilmsRepository } from './repository/postgres-films.repository';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DATABASE_HOST'),
        port: Number(configService.get<string>('DATABASE_PORT')),
        username: configService.get<string>('DATABASE_USERNAME'),
        password: configService.get<string>('DATABASE_PASSWORD'),
        database: configService.get<string>('DATABASE_NAME'),
        entities: [Film, Schedule],
        synchronize: true,
      }),
    }),
    TypeOrmModule.forFeature([Film, Schedule]),
  ],
  providers: [
    {
      provide: FilmsRepository,
      useClass: PostgresFilmsRepository,
    },
  ],
  exports: [FilmsRepository],
})
export class PostgresModule {}
