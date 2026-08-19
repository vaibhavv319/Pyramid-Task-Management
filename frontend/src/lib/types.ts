export type Priority = 'no_priority' | 'urgent' | 'high' | 'medium' | 'low';
export type Status = 'todo' | 'doing' | 'completed' | 'onhold';

export interface User {
  _id: string;
  email?: string;
  fullName: string;
  title: string;
  username: string;
  avatarUrl: string;
  isGuest: boolean;
}

export interface Subtask {
  _id: string;
  title: string;
  priority: Priority;
  memberIds: User[];
  dueDate?: string;
  done: boolean;
}

export interface Comment {
  _id: string;
  authorId: User;
  text: string;
  createdAt: string;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  labels: string[];
  memberIds: User[];
  reporterId: User;
  projectId?: string;
  dueDate?: string;
  order: number;
  subtasks: Subtask[];
  comments: Comment[];
  createdAt: string;
}

export interface Project {
  _id: string;
  name: string;
  priority: Priority;
  leadId?: User;
  dueDate?: string;
  createdAt: string;
}

export const STATUS_COLUMNS: { key: Status; label: string }[] = [
  { key: 'todo', label: 'To Do' },
  { key: 'doing', label: 'Doing' },
  { key: 'completed', label: 'Completed' },
  { key: 'onhold', label: 'On Hold' },
];

export const PRIORITY_LABELS: Record<Priority, string> = {
  no_priority: 'No Priority',
  urgent: 'Urgent',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};
