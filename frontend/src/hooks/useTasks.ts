'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Task } from '@/lib/types';

export function useTasks(search?: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = search ? `?search=${encodeURIComponent(search)}` : '';
      const data = await api<Task[]>(`/tasks${qs}`);
      setTasks(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    load();
  }, [load]);

  const createTask = async (payload: Partial<Task>) => {
    const created = await api<Task>('/tasks', { method: 'POST', body: JSON.stringify(payload) });
    setTasks((prev) => [created, ...prev]);
    return created;
  };

  const updateTask = async (id: string, payload: Partial<Task>) => {
    const updated = await api<Task>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    return updated;
  };

  const deleteTask = async (id: string) => {
    await api(`/tasks/${id}`, { method: 'DELETE' });
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  return { tasks, loading, error, reload: load, createTask, updateTask, deleteTask };
}
