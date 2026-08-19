'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import AuthGuard from '@/components/AuthGuard';
import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="h-screen flex bg-surface-2 overflow-hidden">
        {/* Desktop sidebar */}
        <div className="hidden md:block h-full">
          <Sidebar />
        </div>

        {/* Mobile sidebar drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-30 md:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
            <div className="absolute left-0 top-0 h-full">
              <Sidebar onNavigate={() => setMobileOpen(false)} />
            </div>
          </div>
        )}

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="md:hidden h-14 flex items-center px-4 border-b border-border bg-surface">
            <button onClick={() => setMobileOpen((v) => !v)} className="text-ink">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <span className="ml-3 font-semibold text-sm text-ink">Pyramid</span>
          </div>
          <main className="flex-1 min-h-0 overflow-auto">{children}</main>
        </div>
      </div>
    </AuthGuard>
  );
}
