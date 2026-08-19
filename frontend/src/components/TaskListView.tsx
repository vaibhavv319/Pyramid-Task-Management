'use client';

import Link from 'next/link';
import { format } from 'date-fns';
import { MoreHorizontal } from 'lucide-react';
import { STATUS_COLUMNS, Task } from '@/lib/types';
import Avatar from './Avatar';
import PriorityBadge from './PriorityBadge';

export default function TaskListView({ tasks }: { tasks: Task[] }) {
  return (
    <div className="space-y-6">
      {STATUS_COLUMNS.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.key);
        if (colTasks.length === 0) return null;
        return (
          <div key={col.key}>
            <p className="text-sm font-medium text-ink mb-2 flex items-center gap-2">
              {col.label}
              <span className="text-xs text-muted bg-surface-2 px-1.5 py-0.5 rounded">
                {colTasks.length}
              </span>
            </p>
            <div className="border border-border rounded-xl overflow-hidden bg-surface">
              <div className="grid grid-cols-[1fr_120px_100px_110px_60px] px-4 py-2 text-xs font-medium text-muted border-b border-border">
                <span>Task</span>
                <span>Priority</span>
                <span>Members</span>
                <span>Due Date</span>
                <span>Actions</span>
              </div>
              {colTasks.map((task) => (
                <Link
                  key={task._id}
                  href={`/tasks/${task._id}`}
                  className="grid grid-cols-[1fr_120px_100px_110px_60px] items-center px-4 py-2.5 text-sm border-b border-border last:border-b-0 hover:bg-surface-2 transition"
                >
                  <span className="text-ink truncate pr-2">{task.title}</span>
                  <PriorityBadge priority={task.priority} />
                  <div className="flex -space-x-1.5">
                    {task.memberIds.slice(0, 3).map((m) => (
                      <Avatar key={m._id} user={m} size={20} />
                    ))}
                  </div>
                  <span className="text-xs text-muted">
                    {task.dueDate ? format(new Date(task.dueDate), 'd MMM yyyy') : '—'}
                  </span>
                  <MoreHorizontal className="w-4 h-4 text-muted" />
                </Link>
              ))}
            </div>
          </div>
        );
      })}

      {tasks.length === 0 && (
        <p className="text-sm text-muted text-center py-12">No tasks yet — add one to get started.</p>
      )}
    </div>
  );
}
