import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { User, UserDocument } from './user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async createGuest(): Promise<UserDocument> {
    const shortId = uuid().split('-')[0];
    return this.userModel.create({
      fullName: 'Guest',
      username: `guest_${shortId}`,
      isGuest: true,
    });
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec();
  }

  async updateProfile(
    id: string,
    data: Partial<Pick<User, 'fullName' | 'title' | 'username' | 'avatarUrl'>>,
  ): Promise<UserDocument | null> {
    return this.userModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }
}
