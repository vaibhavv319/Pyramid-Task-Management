'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { STATUS_COLUMNS, Status, Task } from '@/lib/types';
import TaskCard from './TaskCard';

export default function TaskBoard({
  tasks,
  onStatusChange,
  onAddTask,
}: {
  tasks: Task[];
  onStatusChange: (taskId: string, status: Status) => void;
  onAddTask: (status: Status) => void;
}) {
  const [dragOverCol, setDragOverCol] = useState<Status | null>(null);

  return (
    <div className="flex gap-4 h-full overflow-x-auto pb-4">
      {STATUS_COLUMNS.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.key);
        return (
          <div
            key={col.key}
            className={`w-72 shrink-0 flex flex-col rounded-xl transition ${
              dragOverCol === col.key ? 'bg-accent/5' : ''
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverCol(col.key);
            }}
            onDragLeave={() => setDragOverCol(null)}
            onDrop={(e) => {
              e.preventDefault();
              const taskId = e.dataTransfer.getData('text/task-id');
              if (taskId) onStatusChange(taskId, col.key);
              setDragOverCol(null);
            }}
          >
            <div className="flex items-center justify-between px-1 py-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-ink">{col.label}</span>
                <span className="text-xs text-muted bg-surface-2 px-1.5 py-0.5 rounded">
                  {colTasks.length}
                </span>
              </div>
              <button
                onClick={() => onAddTask(col.key)}
                className="text-muted hover:text-ink transition"
                aria-label={`Add task to ${col.label}`}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 space-y-2 px-1">
              {colTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onDragStart={(e) => e.dataTransfer.setData('text/task-id', task._id)}
                />
              ))}

              <button
                onClick={() => onAddTask(col.key)}
                className="w-full text-left text-xs text-muted hover:text-ink px-3 py-2 rounded-lg hover:bg-surface transition flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> Add Task
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
