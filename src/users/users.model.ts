import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

export type UsersDocument = Users & Document;

@Schema()
export class Users {
  @Prop()
  user_name: string;

  @Prop()
  email: string;

  @Prop()
  password: string;
}

export const Usersschema = SchemaFactory.createForClass(Users);
