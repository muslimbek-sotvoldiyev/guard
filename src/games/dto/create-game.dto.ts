import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Types } from 'mongoose';

export class CreateGameDto {
  @IsString()
  @IsNotEmpty()
  game_name: string;

  @IsNumber()
  @IsNotEmpty()
  max_player: number;

  @IsArray()
  @IsOptional()
  group1: Types.ObjectId[];

  @IsArray()
  @IsOptional()
  group2: Types.ObjectId[];
}
