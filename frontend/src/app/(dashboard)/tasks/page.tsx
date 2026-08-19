'use client';

import { useState } from 'react';
import { Search, Table2, Kanban as KanbanIcon, Plus, SlidersHorizontal } from 'lucide-react';
import { useTasks } from '@/hooks/useTasks';
import { Status } from '@/lib/types';
import TaskBoard from '@/components/TaskBoard';
import TaskListView from '@/components/TaskListView';
import NewTaskModal from '@/components/NewTaskModal';

export default function TasksPage() {
  const [view, setView] = useState<'board' | 'list'>('board');
  const [search, setSearch] = useState('');
  const [modalStatus, setModalStatus] = useState<Status | null>(null);
  const { tasks, loading, error, updateTask, createTask } = useTasks(search);

  return (
    <div className="p-4 md:p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h1 className="text-lg font-semibold text-ink">Tasks</h1>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="pl-8 pr-3 py-1.5 text-sm rounded-lg border border-border bg-surface text-ink outline-none focus:border-accent w-40"
            />
          </div>

          <button className="flex items-center gap-1.5 px-2.5 py-1.5 text-sm rounded-lg border border-border bg-surface text-ink">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Fields
          </button>

          <div className="flex items-center bg-surface border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setView('list')}
              className={`px-2.5 py-1.5 flex items-center gap-1.5 text-sm ${
                view === 'list' ? 'bg-surface-2 text-ink' : 'text-muted'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" /> List
            </button>
            <button
              onClick={() => setView('board')}
              className={`px-2.5 py-1.5 flex items-center gap-1.5 text-sm ${
                view === 'board' ? 'bg-surface-2 text-ink' : 'text-muted'
              }`}
            >
              <KanbanIcon className="w-3.5 h-3.5" /> Board
            </button>
          </div>

          <button
            onClick={() => setModalStatus('todo')}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg bg-accent text-accent-fg font-medium"
          >
            <Plus className="w-3.5 h-3.5" /> Add Task
          </button>
        </div>
      </div>

      {loading && <p className="text-sm text-muted">Loading tasks…</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="flex-1 min-h-0">
          {view === 'board' ? (
            <TaskBoard
              tasks={tasks}
              onStatusChange={(id, status) => updateTask(id, { status })}
              onAddTask={(status) => setModalStatus(status)}
            />
          ) : (
            <div className="overflow-auto h-full">
              <TaskListView tasks={tasks} />
            </div>
          )}
        </div>
      )}

      {modalStatus && (
        <NewTaskModal
          initialStatus={modalStatus}
          onClose={() => setModalStatus(null)}
          onCreate={async (payload) => {
            await createTask(payload);
          }}
        />
      )}
    </div>
  );
}
