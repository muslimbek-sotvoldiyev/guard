import { Module } from '@nestjs/common';

import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { GamesModule } from './games/games.module';

@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost:27017/najottalim'), UsersModule, GamesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
