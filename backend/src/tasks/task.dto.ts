import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsIn,
  IsMongoId,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

const STATUSES = ['todo', 'doing', 'completed', 'onhold'];
const PRIORITIES = ['no_priority', 'urgent', 'high', 'medium', 'low'];

export class CreateTaskDto {
  @IsString() @MaxLength(200) title: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsIn(STATUSES) status?: string;
  @IsOptional() @IsIn(PRIORITIES) priority?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) labels?: string[];
  @IsOptional() @IsArray() @IsMongoId({ each: true }) memberIds?: string[];
  @IsOptional() @IsMongoId() projectId?: string;
  @IsOptional() @IsDateString() dueDate?: string;
}

export class UpdateTaskDto {
  @IsOptional() @IsString() @MaxLength(200) title?: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsIn(STATUSES) status?: string;
  @IsOptional() @IsIn(PRIORITIES) priority?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) labels?: string[];
  @IsOptional() @IsArray() @IsMongoId({ each: true }) memberIds?: string[];
  @IsOptional() @IsMongoId() projectId?: string;
  @IsOptional() @IsDateString() dueDate?: string;
  @IsOptional() order?: number;
}

export class CreateSubtaskDto {
  @IsString() @MaxLength(200) title: string;
  @IsOptional() @IsIn(PRIORITIES) priority?: string;
  @IsOptional() @IsArray() @IsMongoId({ each: true }) memberIds?: string[];
  @IsOptional() @IsDateString() dueDate?: string;
}

export class UpdateSubtaskDto {
  @IsOptional() @IsString() @MaxLength(200) title?: string;
  @IsOptional() @IsIn(PRIORITIES) priority?: string;
  @IsOptional() @IsArray() @IsMongoId({ each: true }) memberIds?: string[];
  @IsOptional() @IsDateString() dueDate?: string;
  @IsOptional() @IsBoolean() done?: boolean;
}

export class CreateCommentDto {
  @IsString() @MaxLength(2000) text: string;
}
