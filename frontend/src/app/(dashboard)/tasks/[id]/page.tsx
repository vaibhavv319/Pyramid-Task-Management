'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft, Plus, Send, Trash2, Eye } from 'lucide-react';
import { api } from '@/lib/api';
import { Task, Priority, PRIORITY_LABELS, Status, STATUS_COLUMNS } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';
import Avatar from '@/components/Avatar';
import PriorityBadge from '@/components/PriorityBadge';

const PRIORITIES: Priority[] = ['no_priority', 'urgent', 'high', 'medium', 'low'];

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [newSubtask, setNewSubtask] = useState('');
  const [newComment, setNewComment] = useState('');
  const [priorityOpen, setPriorityOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await api<Task>(`/tasks/${id}`);
      setTask(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const patch = async (payload: Partial<Task>) => {
    const updated = await api<Task>(`/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
    setTask(updated);
  };

  const addSubtask = async () => {
    if (!newSubtask.trim()) return;
    const updated = await api<Task>(`/tasks/${id}/subtasks`, {
      method: 'POST',
      body: JSON.stringify({ title: newSubtask.trim() }),
    });
    setTask(updated);
    setNewSubtask('');
  };

  const toggleSubtask = async (subtaskId: string, done: boolean) => {
    const updated = await api<Task>(`/tasks/${id}/subtasks/${subtaskId}`, {
      method: 'PATCH',
      body: JSON.stringify({ done }),
    });
    setTask(updated);
  };

  const removeSubtask = async (subtaskId: string) => {
    const updated = await api<Task>(`/tasks/${id}/subtasks/${subtaskId}`, { method: 'DELETE' });
    setTask(updated);
  };

  const addComment = async () => {
    if (!newComment.trim()) return;
    const updated = await api<Task>(`/tasks/${id}/comments`, {
      method: 'POST',
      body: JSON.stringify({ text: newComment.trim() }),
    });
    setTask(updated);
    setNewComment('');
  };

  const deleteTask = async () => {
    if (!confirm('Delete this task?')) return;
    await api(`/tasks/${id}`, { method: 'DELETE' });
    router.push('/tasks');
  };

  if (loading || !task) {
    return <div className="p-6 text-sm text-muted">Loading…</div>;
  }

  const statusLabel = STATUS_COLUMNS.find((s) => s.key === task.status)?.label;

  return (
    <div className="flex flex-col md:flex-row h-full">
      {/* Main column */}
      <div className="flex-1 min-w-0 overflow-auto p-4 md:p-6">
        <button
          onClick={() => router.push('/tasks')}
          className="flex items-center gap-1.5 text-sm text-muted hover:text-ink mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Back to tasks
        </button>

        <div className="flex items-start justify-between gap-3">
          <input
            defaultValue={task.title}
            onBlur={(e) => e.target.value !== task.title && patch({ title: e.target.value })}
            className="text-xl font-semibold text-ink bg-transparent outline-none flex-1 min-w-0"
          />
          <button onClick={deleteTask} className="text-muted hover:text-red-500 shrink-0">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <textarea
          defaultValue={task.description}
          onBlur={(e) => e.target.value !== task.description && patch({ description: e.target.value })}
          placeholder="Add a description…"
          rows={3}
          className="w-full mt-2 text-sm text-muted bg-transparent outline-none resize-none"
        />

        {/* Subtasks */}
        <div className="mt-6">
          <p className="text-sm font-medium text-ink mb-2">Subtasks</p>
          {task.subtasks.length > 0 && (
            <div className="border border-border rounded-xl overflow-hidden mb-2 bg-surface">
              {task.subtasks.map((st) => (
                <div
                  key={st._id}
                  className="flex items-center gap-3 px-3 py-2 border-b border-border last:border-b-0 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={st.done}
                    onChange={(e) => toggleSubtask(st._id, e.target.checked)}
                    className="accent-current"
                  />
                  <span className={`flex-1 ${st.done ? 'line-through text-muted' : 'text-ink'}`}>
                    {st.title}
                  </span>
                  <PriorityBadge priority={st.priority} />
                  <button onClick={() => removeSubtask(st._id)} className="text-muted hover:text-red-500">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="flex items-center gap-2">
            <input
              value={newSubtask}
              onChange={(e) => setNewSubtask(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addSubtask()}
              placeholder="Add subtask"
              className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-border bg-surface-2 text-ink outline-none focus:border-accent"
            />
            <button onClick={addSubtask} className="text-accent hover:opacity-80">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Comments */}
        <div className="mt-6">
          <p className="text-sm font-medium text-ink mb-2">Comments</p>
          <div className="space-y-3 mb-3">
            {task.comments.map((c) => (
              <div key={c._id} className="flex gap-2.5">
                <Avatar user={c.authorId} size={26} />
                <div className="flex-1 bg-surface border border-border rounded-xl px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-ink">{c.authorId?.fullName}</span>
                    <span className="text-[11px] text-muted">
                      {c.createdAt ? format(new Date(c.createdAt), 'MMM d, p') : ''}
                    </span>
                  </div>
                  <p className="text-sm text-ink mt-0.5">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Avatar user={user} size={26} />
            <input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addComment()}
              placeholder="Leave a comment…"
              className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-border bg-surface-2 text-ink outline-none focus:border-accent"
            />
            <button onClick={addComment} className="text-accent hover:opacity-80">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Details sidebar */}
      <div className="w-full md:w-72 shrink-0 border-t md:border-t-0 md:border-l border-border p-4 md:p-5 space-y-4">
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <Eye className="w-3.5 h-3.5" /> Details
        </div>

        <DetailRow label="Status">
          <div className="relative">
            <button
              onClick={() => setStatusOpen((v) => !v)}
              className="text-sm text-ink hover:underline"
            >
              {statusLabel}
            </button>
            {statusOpen && (
              <div className="absolute right-0 mt-1 z-10 bg-surface border border-border rounded-lg shadow-lg py-1 w-32">
                {STATUS_COLUMNS.map((s) => (
                  <button
                    key={s.key}
                    onClick={() => {
                      patch({ status: s.key });
                      setStatusOpen(false);
                    }}
                    className="w-full text-left px-3 py-1.5 text-sm text-ink hover:bg-surface-2"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </DetailRow>

        <DetailRow label="Priority">
          <div className="relative">
            <button onClick={() => setPriorityOpen((v) => !v)}>
              <PriorityBadge priority={task.priority} />
            </button>
            {priorityOpen && (
              <div className="absolute right-0 mt-1 z-10 bg-surface border border-border rounded-lg shadow-lg py-1 w-36">
                {PRIORITIES.map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      patch({ priority: p });
                      setPriorityOpen(false);
                    }}
                    className="w-full text-left px-3 py-1.5 text-sm text-ink hover:bg-surface-2 flex items-center gap-2"
                  >
                    <PriorityBadge priority={p} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </DetailRow>

        <DetailRow label="Members">
          <div className="flex -space-x-1.5">
            {task.memberIds.length === 0 && <span className="text-sm text-muted">—</span>}
            {task.memberIds.map((m) => (
              <Avatar key={m._id} user={m} size={22} />
            ))}
          </div>
        </DetailRow>

        <DetailRow label="Due Date">
          <input
            type="date"
            defaultValue={task.dueDate ? task.dueDate.slice(0, 10) : ''}
            onChange={(e) => patch({ dueDate: e.target.value || undefined })}
            className="text-sm text-ink bg-transparent outline-none"
          />
        </DetailRow>

        <DetailRow label="Labels">
          <div className="flex flex-wrap gap-1.5 justify-end">
            {task.labels.length === 0 && <span className="text-sm text-muted">—</span>}
            {task.labels.map((l) => (
              <span key={l} className="text-xs text-muted bg-surface-2 px-1.5 py-0.5 rounded">
                {l}
              </span>
            ))}
          </div>
        </DetailRow>

        <DetailRow label="Reporter">
          <div className="flex items-center gap-1.5">
            <Avatar user={task.reporterId} size={20} />
            <span className="text-sm text-ink">{task.reporterId?.fullName}</span>
          </div>
        </DetailRow>
      </div>
    </div>
  );
}

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-muted shrink-0">{label}</span>
      <div className="text-right">{children}</div>
    </div>
  );
}
