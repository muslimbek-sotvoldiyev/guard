import { Injectable } from '@nestjs/common';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Games, GamesDocument } from './games.model';
import { Model, Types } from 'mongoose';

@Injectable()
export class GamesService {
  constructor(
    @InjectModel(Games.name) private gamesModel: Model<GamesDocument>,
  ) {}
  create(createGameDto: CreateGameDto) {
    const group1Id = Array.isArray(createGameDto.group1)
      ? createGameDto.group1.map((group11) => new Types.ObjectId(group11))
      : [];
    const group2Id = Array.isArray(createGameDto.group2)
      ? createGameDto.group2.map((group22) => new Types.ObjectId(group22))
      : [];

    return this.gamesModel.create({
      ...createGameDto,
      group1: group1Id,
      group2: group2Id,
    });
  }

  findAll() {
    return this.gamesModel.aggregate([
      {
        $lookup: {
          from: 'users',
          localField: 'group1',
          foreignField: '_id',
          as: 'group1Users',
        },
      },
      {
        $lookup: {
          from: 'users',
          localField: 'group2',
          foreignField: '_id',
          as: 'group2Users',
        },
      },
    ]);
  }

  findOne(id: string) {
    return this.gamesModel.findById(id);
  }

  update(id: string, updateGameDto: UpdateGameDto) {
    const updatedData = {
      ...updateGameDto,
      group1: updateGameDto.group1.map((group) => new Types.ObjectId(group)),
      group2: updateGameDto.group2.map((group) => new Types.ObjectId(group)),
    };
    return this.gamesModel.findByIdAndUpdate(id, updatedData, { new: true });
  }

  remove(id: string) {
    return this.gamesModel.findByIdAndDelete(id);
  }

  async addgames(gameId: string, userId: string, groupName: string) {
    // const gameObjectId = new Types.ObjectId(gameId);
    const userObjectId = new Types.ObjectId(userId);

    const game_ID = await this.gamesModel.findById(gameId);
    console.log(game_ID);

    console.log(groupName);

    if (groupName === 'group1') {
      game_ID.group1.push(userObjectId);
    } else {
      game_ID.group2.push(userObjectId);
    }
    console.log(game_ID);

    return game_ID.save();
  }
}
