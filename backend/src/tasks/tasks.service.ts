import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Task, TaskDocument } from './task.schema';
import {
  CreateCommentDto,
  CreateSubtaskDto,
  CreateTaskDto,
  UpdateSubtaskDto,
  UpdateTaskDto,
} from './task.dto';

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  async findAll(filters: { projectId?: string; search?: string }) {
    const query: any = {};
    if (filters.projectId) query.projectId = filters.projectId;
    if (filters.search) query.title = { $regex: filters.search, $options: 'i' };
    return this.taskModel
      .find(query)
      .populate('memberIds', 'fullName username avatarUrl')
      .populate('reporterId', 'fullName username avatarUrl')
      .populate('comments.authorId', 'fullName username avatarUrl')
      .sort({ order: 1, createdAt: -1 })
      .exec();
  }

  async findOne(id: string) {
    const task = await this.taskModel
      .findById(id)
      .populate('memberIds', 'fullName username avatarUrl')
      .populate('reporterId', 'fullName username avatarUrl')
      .populate('comments.authorId', 'fullName username avatarUrl')
      .exec();
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async create(dto: CreateTaskDto, reporterId: string) {
    const count = await this.taskModel.countDocuments({ status: dto.status || 'todo' });
    return this.taskModel.create({ ...dto, reporterId, order: count });
  }

  async update(id: string, dto: UpdateTaskDto) {
    const task = await this.taskModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async remove(id: string) {
    const res = await this.taskModel.findByIdAndDelete(id).exec();
    if (!res) throw new NotFoundException('Task not found');
    return { success: true };
  }

  async addSubtask(taskId: string, dto: CreateSubtaskDto) {
    const task = await this.taskModel.findByIdAndUpdate(
      taskId,
      { $push: { subtasks: dto } },
      { new: true },
    );
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async updateSubtask(taskId: string, subtaskId: string, dto: UpdateSubtaskDto) {
    const setFields: any = {};
    for (const [key, value] of Object.entries(dto)) {
      setFields[`subtasks.$.${key}`] = value;
    }
    const task = await this.taskModel.findOneAndUpdate(
      { _id: taskId, 'subtasks._id': new Types.ObjectId(subtaskId) },
      { $set: setFields },
      { new: true },
    );
    if (!task) throw new NotFoundException('Task or subtask not found');
    return task;
  }

  async removeSubtask(taskId: string, subtaskId: string) {
    const task = await this.taskModel.findByIdAndUpdate(
      taskId,
      { $pull: { subtasks: { _id: subtaskId } } },
      { new: true },
    );
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async addComment(taskId: string, dto: CreateCommentDto, authorId: string) {
    const task = await this.taskModel.findByIdAndUpdate(
      taskId,
      { $push: { comments: { text: dto.text, authorId } } },
      { new: true },
    );
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }
}
