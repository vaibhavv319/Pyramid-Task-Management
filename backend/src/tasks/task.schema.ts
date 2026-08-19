import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TaskStatus = 'todo' | 'doing' | 'completed' | 'onhold';
export type TaskPriority = 'no_priority' | 'urgent' | 'high' | 'medium' | 'low';

export type TaskDocument = Task & Document;

@Schema({ _id: true, timestamps: true })
export class Comment {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  authorId: Types.ObjectId;

  @Prop({ required: true })
  text: string;
}
export const CommentSchema = SchemaFactory.createForClass(Comment);

@Schema({ _id: true })
export class Subtask {
  @Prop({ required: true })
  title: string;

  @Prop({ type: String, enum: ['no_priority', 'urgent', 'high', 'medium', 'low'], default: 'no_priority' })
  priority: TaskPriority;

  @Prop({ type: [Types.ObjectId], ref: 'User', default: [] })
  memberIds: Types.ObjectId[];

  @Prop()
  dueDate?: Date;

  @Prop({ default: false })
  done: boolean;
}
export const SubtaskSchema = SchemaFactory.createForClass(Subtask);

@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true })
  title: string;

  @Prop({ default: '' })
  description: string;

  @Prop({
    type: String,
    enum: ['todo', 'doing', 'completed', 'onhold'],
    default: 'todo',
  })
  status: TaskStatus;

  @Prop({
    type: String,
    enum: ['no_priority', 'urgent', 'high', 'medium', 'low'],
    default: 'no_priority',
  })
  priority: TaskPriority;

  @Prop({ type: [String], default: [] })
  labels: string[];

  @Prop({ type: [Types.ObjectId], ref: 'User', default: [] })
  memberIds: Types.ObjectId[];

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  reporterId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Project', required: false })
  projectId?: Types.ObjectId;

  @Prop()
  dueDate?: Date;

  @Prop({ default: 0 })
  order: number;

  @Prop({ type: [SubtaskSchema], default: [] })
  subtasks: Subtask[];

  @Prop({ type: [CommentSchema], default: [] })
  comments: Comment[];
}

export const TaskSchema = SchemaFactory.createForClass(Task);
