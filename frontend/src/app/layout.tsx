import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: 'Pyramid',
  description: 'Task management, built for AbleSpace assessment',
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var mode = localStorage.getItem('pyramid_color_mode') || 'light';
    var accent = localStorage.getItem('pyramid_accent') || 'blue';
    if (mode === 'dark') document.documentElement.classList.add('dark');
    document.documentElement.setAttribute('data-accent', accent);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
