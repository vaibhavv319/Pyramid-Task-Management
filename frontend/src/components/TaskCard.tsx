'use client';

import Link from 'next/link';
import { format } from 'date-fns';
import { MoreHorizontal, Tag } from 'lucide-react';
import { Task } from '@/lib/types';
import Avatar from './Avatar';

export default function TaskCard({
  task,
  onDragStart,
}: {
  task: Task;
  onDragStart?: (e: React.DragEvent) => void;
}) {
  return (
    <Link
      href={`/tasks/${task._id}`}
      draggable
      onDragStart={onDragStart}
      className="block bg-surface border border-border rounded-xl p-3 hover:border-accent/50 transition cursor-pointer"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-ink leading-snug">{task.title}</p>
        <MoreHorizontal className="w-4 h-4 text-muted shrink-0" />
      </div>

      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-1.5">
          {task.memberIds.slice(0, 1).map((m) => (
            <Avatar key={m._id} user={m} size={20} />
          ))}
          {task.dueDate && (
            <span className="text-[11px] font-medium text-orange-500 bg-orange-500/10 px-1.5 py-0.5 rounded">
              {format(new Date(task.dueDate), 'd MMM')}
            </span>
          )}
        </div>
      </div>

      {task.labels.length > 0 && (
        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
          {task.labels.slice(0, 2).map((label) => (
            <span
              key={label}
              className="inline-flex items-center gap-1 text-[11px] text-muted bg-surface-2 px-1.5 py-0.5 rounded"
            >
              <Tag className="w-2.5 h-2.5" />
              {label}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
