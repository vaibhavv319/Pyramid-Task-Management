'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { LayoutGrid, Briefcase, ChevronsUpDown, Palette, Sun, Moon, LogOut, Settings, Triangle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme, AccentColor } from '@/context/ThemeContext';
import Avatar from './Avatar';

const NAV_ITEMS = [
  { href: '/tasks', label: 'Tasks', icon: LayoutGrid },
  { href: '/projects', label: 'Projects', icon: Briefcase },
];

const ACCENTS: { key: AccentColor; label: string; swatch: string }[] = [
  { key: 'amber', label: 'Amber', swatch: 'bg-amber-500' },
  { key: 'blue', label: 'Blue', swatch: 'bg-blue-600' },
  { key: 'pink', label: 'Pink', swatch: 'bg-pink-500' },
  { key: 'rose', label: 'Rose', swatch: 'bg-rose-500' },
  { key: 'emerald', label: 'Emerald', swatch: 'bg-emerald-500' },
  { key: 'black', label: 'Black', swatch: 'bg-zinc-900' },
];

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { colorMode, accent, setColorMode, setAccent } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [subMenu, setSubMenu] = useState<'theme' | 'color' | null>(null);
  const router = useRouter();

  return (
    <aside className="w-64 shrink-0 h-full bg-surface border-r border-border flex flex-col">
      <div className="h-14 flex items-center gap-2 px-4 border-b border-border">
        <div className="w-6 h-6 rounded-md bg-accent flex items-center justify-center">
          <Triangle className="w-3.5 h-3.5 text-accent-fg" fill="currentColor" />
        </div>
        <span className="font-semibold text-sm text-ink">Pyramid</span>
      </div>

      <div className="p-3 relative">
        <button
          onClick={() => {
            setMenuOpen((v) => !v);
            setSubMenu(null);
          }}
          className="w-full flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-surface-2 transition text-left"
        >
          <Avatar user={user} size={28} />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-ink truncate">{user?.fullName}</p>
            <p className="text-xs text-muted truncate">{user?.email || `@${user?.username}`}</p>
          </div>
          <ChevronsUpDown className="w-3.5 h-3.5 text-muted" />
        </button>

        {menuOpen && (
          <div className="absolute left-3 right-3 top-14 z-20 bg-surface border border-border rounded-xl shadow-lg py-1">
            {subMenu === null && (
              <>
                <MenuButton
                  icon={<Palette className="w-4 h-4" />}
                  label="Change Theme"
                  hasSubmenu
                  onClick={() => setSubMenu('theme')}
                />
                <MenuButton
                  icon={<div className={`w-3.5 h-3.5 rounded-sm ${ACCENTS.find((a) => a.key === accent)?.swatch}`} />}
                  label="Color Mode"
                  hasSubmenu
                  onClick={() => setSubMenu('color')}
                />
                <MenuButton
                  icon={<Settings className="w-4 h-4" />}
                  label="Settings"
                  onClick={() => {
                    setMenuOpen(false);
                    router.push('/profile');
                    onNavigate?.();
                  }}
                />
                <div className="my-1 border-t border-border" />
                <MenuButton
                  icon={<LogOut className="w-4 h-4" />}
                  label="Log out"
                  danger
                  onClick={() => {
                    setMenuOpen(false);
                    logout();
                  }}
                />
              </>
            )}

            {subMenu === 'theme' && (
              <>
                <p className="px-3 py-1.5 text-xs text-muted">Theme</p>
                <MenuButton
                  icon={<Sun className="w-4 h-4" />}
                  label="Light"
                  checked={colorMode === 'light'}
                  onClick={() => setColorMode('light')}
                />
                <MenuButton
                  icon={<Moon className="w-4 h-4" />}
                  label="Dark"
                  checked={colorMode === 'dark'}
                  onClick={() => setColorMode('dark')}
                />
              </>
            )}

            {subMenu === 'color' && (
              <>
                <p className="px-3 py-1.5 text-xs text-muted">Color Mode</p>
                {ACCENTS.map((a) => (
                  <MenuButton
                    key={a.key}
                    icon={<div className={`w-3.5 h-3.5 rounded-sm ${a.swatch}`} />}
                    label={a.label}
                    checked={accent === a.key}
                    onClick={() => setAccent(a.key)}
                  />
                ))}
              </>
            )}
          </div>
        )}
      </div>

      <nav className="px-3 flex-1 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const active = pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                active ? 'bg-accent/10 text-accent' : 'text-ink hover:bg-surface-2'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

function MenuButton({
  icon,
  label,
  onClick,
  hasSubmenu,
  checked,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  hasSubmenu?: boolean;
  checked?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-surface-2 transition ${
        danger ? 'text-red-500' : 'text-ink'
      }`}
    >
      {icon}
      <span className="flex-1 text-left">{label}</span>
      {hasSubmenu && <span className="text-muted">›</span>}
      {checked && <span className="text-accent">✓</span>}
    </button>
  );
}
