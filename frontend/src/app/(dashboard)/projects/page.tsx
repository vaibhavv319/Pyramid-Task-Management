'use client';

import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Plus, X } from 'lucide-react';
import { api } from '@/lib/api';
import { Project } from '@/lib/types';
import Avatar from '@/components/Avatar';
import PriorityBadge from '@/components/PriorityBadge';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    const data = await api<Project[]>('/projects');
    setProjects(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const createProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    try {
      const created = await api<Project>('/projects', {
        method: 'POST',
        body: JSON.stringify({ name: name.trim() }),
      });
      setProjects((prev) => [created, ...prev]);
      setName('');
      setModalOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold text-ink">Projects</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg bg-accent text-accent-fg font-medium"
        >
          <Plus className="w-3.5 h-3.5" /> Add Project
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-muted">Loading…</p>
      ) : (
        <div className="border border-border rounded-xl overflow-hidden bg-surface">
          <div className="grid grid-cols-[1fr_100px_100px_120px] px-4 py-2 text-xs font-medium text-muted border-b border-border">
            <span>Projects</span>
            <span>Priority</span>
            <span>Lead</span>
            <span>Due Date</span>
          </div>
          {projects.map((p) => (
            <div
              key={p._id}
              className="grid grid-cols-[1fr_100px_100px_120px] items-center px-4 py-2.5 text-sm border-b border-border last:border-b-0 hover:bg-surface-2 transition"
            >
              <span className="text-ink font-medium">{p.name}</span>
              <PriorityBadge priority={p.priority} />
              {p.leadId ? <Avatar user={p.leadId} size={22} /> : <span className="text-muted">—</span>}
              <span className="text-xs text-muted">
                {p.dueDate ? format(new Date(p.dueDate), 'd MMM yyyy') : '—'}
              </span>
            </div>
          ))}
          {projects.length === 0 && (
            <p className="text-sm text-muted text-center py-10">No projects yet.</p>
          )}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md bg-surface border border-border rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-ink">New Project</h2>
              <button onClick={() => setModalOpen(false)} className="text-muted hover:text-ink">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={createProject} className="space-y-3">
              <input
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Project name"
                className="w-full px-3 py-2 rounded-lg border border-border bg-surface-2 text-sm text-ink outline-none focus:border-accent"
              />
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-3 py-1.5 text-sm rounded-lg text-muted hover:bg-surface-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || !name.trim()}
                  className="px-3 py-1.5 text-sm rounded-lg bg-accent text-accent-fg font-medium disabled:opacity-50"
                >
                  {submitting ? 'Adding…' : 'Add Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
