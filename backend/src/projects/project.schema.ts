import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ProjectDocument = Project & Document;

@Schema({ timestamps: true })
export class Project {
  @Prop({ required: true })
  name: string;

  @Prop({
    type: String,
    enum: ['no_priority', 'urgent', 'high', 'medium', 'low'],
    default: 'no_priority',
  })
  priority: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: false })
  leadId?: Types.ObjectId;

  @Prop()
  dueDate?: Date;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
