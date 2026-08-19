import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: false, unique: true, sparse: true })
  email?: string;

  @Prop({ required: true })
  fullName: string;

  @Prop({ default: '' })
  title: string;

  @Prop({ required: true, unique: true })
  username: string;

  @Prop({ default: '' })
  avatarUrl: string;

  @Prop({ default: true })
  isGuest: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);
