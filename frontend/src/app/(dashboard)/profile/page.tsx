'use client';

import { useState } from 'react';
import { Pencil } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/api';
import Avatar from '@/components/Avatar';

export default function ProfilePage() {
  const { user, refreshUser, logout } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [title, setTitle] = useState(user?.title || '');
  const [username, setUsername] = useState(user?.username || '');
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  const save = async (field: 'fullName' | 'title' | 'username', value: string) => {
    setSaving(true);
    try {
      await api('/users/me', { method: 'PATCH', body: JSON.stringify({ [field]: value }) });
      await refreshUser();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-xl">
      <div className="bg-surface border border-border rounded-2xl p-6">
        <h1 className="text-lg font-semibold text-ink mb-5">Profile</h1>

        <div className="space-y-5">
          <Field label="Profile picture">
            <Avatar user={user} size={40} />
          </Field>

          <Field label="Email">
            <div className="flex items-center gap-1.5">
              <span className="text-sm text-ink">{user.email || 'Not set (guest account)'}</span>
              <Pencil className="w-3 h-3 text-muted" />
            </div>
          </Field>

          <EditableField
            label="Full name"
            value={fullName}
            onChange={setFullName}
            onBlurSave={() => fullName !== user.fullName && save('fullName', fullName)}
          />

          <EditableField
            label="Title"
            hint="Your job title or role"
            value={title}
            onChange={setTitle}
            onBlurSave={() => title !== user.title && save('title', title)}
          />

          <EditableField
            label="Username"
            hint="One word, like a nickname or first name"
            value={username}
            onChange={setUsername}
            onBlurSave={() => username !== user.username && save('username', username)}
          />
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6 mt-4">
        <h2 className="text-sm font-medium text-ink mb-3">Workspace access</h2>
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted">Remove yourself from the workspace</p>
          <button
            onClick={logout}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition"
          >
            Leave Workspace
          </button>
        </div>
      </div>

      {saving && <p className="text-xs text-muted mt-2">Saving…</p>}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-4 last:border-b-0 last:pb-0">
      <span className="text-sm text-ink">{label}</span>
      {children}
    </div>
  );
}

function EditableField({
  label,
  hint,
  value,
  onChange,
  onBlurSave,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  onBlurSave: () => void;
}) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-4 last:border-b-0 last:pb-0 gap-4">
      <div>
        <p className="text-sm text-ink">{label}</p>
        {hint && <p className="text-xs text-muted">{hint}</p>}
      </div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlurSave}
        className="text-sm text-ink bg-surface-2 border border-border rounded-lg px-2.5 py-1.5 outline-none focus:border-accent w-40 text-right"
      />
    </div>
  );
}
