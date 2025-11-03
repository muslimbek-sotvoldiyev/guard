import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

export type GamesDocument = Games & Document;

@Schema()
export class Games {
  @Prop()
  game_name: string;

  @Prop()
  max_player: number;

  @Prop()
  game_owner: string;

  @Prop({ type: [{type: Types.ObjectId, ref: 'users'}]})
  group1: Types.ObjectId[];

  @Prop({ type: [{type: Types.ObjectId, ref: 'users'}] })
  group2: Types.ObjectId[];
}

export const GamesSchema = SchemaFactory.createForClass(Games);
