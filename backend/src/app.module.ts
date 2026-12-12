import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ConfigModule } from '@nestjs/config';
import * as path from 'node:path';

import { FilmsModule } from './films/films.module';
import { OrderModule } from './order/order.module';
import { PostgresModule } from './postgres.module';
import { MongoModule } from './mongo.module';
import { IS_POSTGRES } from './constants';

const connection = IS_POSTGRES ? PostgresModule : MongoModule;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
    }),
    FilmsModule,
    OrderModule,
    ServeStaticModule.forRoot({
      rootPath: path.join(__dirname, '..', 'public'),
    }),
    connection,
  ],
  providers: [],
})
export class AppModule {}
