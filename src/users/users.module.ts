import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Users, Usersschema } from './users.model';
import { SharedModule } from '../common/shared/shared.module'; 

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Users.name, schema: Usersschema }]), 
    SharedModule,  
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
