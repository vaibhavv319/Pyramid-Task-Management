'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type ColorMode = 'light' | 'dark';
export type AccentColor = 'amber' | 'blue' | 'pink' | 'rose' | 'emerald' | 'black';

interface ThemeContextValue {
  colorMode: ColorMode;
  accent: AccentColor;
  setColorMode: (m: ColorMode) => void;
  setAccent: (a: AccentColor) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [colorMode, setColorModeState] = useState<ColorMode>('light');
  const [accent, setAccentState] = useState<AccentColor>('blue');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedMode = (localStorage.getItem('pyramid_color_mode') as ColorMode) || 'light';
    const storedAccent = (localStorage.getItem('pyramid_accent') as AccentColor) || 'blue';
    setColorModeState(storedMode);
    setAccentState(storedAccent);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle('dark', colorMode === 'dark');
    document.documentElement.setAttribute('data-accent', accent);
    localStorage.setItem('pyramid_color_mode', colorMode);
    localStorage.setItem('pyramid_accent', accent);
  }, [colorMode, accent, ready]);

  const setColorMode = (m: ColorMode) => setColorModeState(m);
  const setAccent = (a: AccentColor) => setAccentState(a);

  return (
    <ThemeContext.Provider value={{ colorMode, accent, setColorMode, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
