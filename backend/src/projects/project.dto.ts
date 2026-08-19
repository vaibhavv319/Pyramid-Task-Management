import { IsDateString, IsIn, IsMongoId, IsOptional, IsString, MaxLength } from 'class-validator';

const PRIORITIES = ['no_priority', 'urgent', 'high', 'medium', 'low'];

export class CreateProjectDto {
  @IsString() @MaxLength(120) name: string;
  @IsOptional() @IsIn(PRIORITIES) priority?: string;
  @IsOptional() @IsMongoId() leadId?: string;
  @IsOptional() @IsDateString() dueDate?: string;
}

export class UpdateProjectDto {
  @IsOptional() @IsString() @MaxLength(120) name?: string;
  @IsOptional() @IsIn(PRIORITIES) priority?: string;
  @IsOptional() @IsMongoId() leadId?: string;
  @IsOptional() @IsDateString() dueDate?: string;
}
