import { Module, Type } from '@nestjs/common';

import { PostgresModule } from './postgres.module';
import { MongoModule } from './mongo.module';

const drivers: Record<string, Type<unknown>> = {
  postgres: PostgresModule,
  mongodb: MongoModule,
};

const database = drivers[process.env.DATABASE_DRIVER];

if (!database) {
  throw new Error(
    `Неизвестное значение DATABASE_DRIVER: "${process.env.DATABASE_DRIVER}". Ожидается "postgres" или "mongodb"`,
  );
}

@Module({
  imports: [database],
  exports: [database],
})
export class DatabaseModule {}
