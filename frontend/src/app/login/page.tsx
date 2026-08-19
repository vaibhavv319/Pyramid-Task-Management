'use client';

import { useState } from 'react';
import { Triangle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const { loginAsGuest } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGuest = async () => {
    setLoading(true);
    setError(null);
    try {
      await loginAsGuest();
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => {
    // Google OAuth is documented as a deviation in the README — it needs a
    // registered OAuth client, so it's not wired up for this assessment.
    setError('Google login isn\u2019t configured for this deployment — use "Continue as Guest".');
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-surface-2 px-4">
      <div className="w-full max-w-[380px] flex flex-col items-center">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-7 h-7 rounded-md bg-ink flex items-center justify-center">
            <Triangle className="w-4 h-4 text-surface" fill="currentColor" />
          </div>
          <span className="font-semibold text-ink">Pyramid</span>
        </div>

        <div className="w-full bg-surface border border-border rounded-2xl p-8 flex flex-col items-center">
          <h1 className="text-xl font-semibold text-ink text-center">Let&apos;s get back on track</h1>
          <p className="text-sm text-muted text-center mt-2 mb-6">
            Enter your email below to login to your account.
          </p>

          <button
            onClick={handleGuest}
            disabled={loading}
            className="w-full h-11 rounded-full bg-ink text-surface font-medium text-sm hover:opacity-90 transition disabled:opacity-60"
          >
            {loading ? 'Signing in…' : 'Continue as Guest'}
          </button>

          <button
            onClick={handleGoogle}
            className="w-full h-11 rounded-full border border-border text-ink font-medium text-sm mt-3 flex items-center justify-center gap-2 hover:bg-surface-2 transition"
          >
            <GoogleIcon />
            Login with Google
          </button>

          {error && <p className="text-xs text-red-500 mt-4 text-center">{error}</p>}
        </div>

        <p className="text-xs text-muted text-center mt-6 leading-relaxed">
          By clicking continue, you agree to our{' '}
          <a className="underline" href="#">Terms of Service</a> and{' '}
          <a className="underline" href="#">Privacy Policy</a>
        </p>
      </div>
    </main>
  );
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l6-6C34.6 5.5 29.6 3.5 24 3.5 12.7 3.5 3.5 12.7 3.5 24S12.7 44.5 24 44.5 44.5 35.3 44.5 24c0-1.2-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.9 18.9 13 24 13c3.1 0 5.8 1.1 8 3l6-6C34.6 5.5 29.6 3.5 24 3.5c-7.7 0-14.4 4.4-17.7 10.8z" />
      <path fill="#4CAF50" d="M24 44.5c5.5 0 10.4-1.9 14.2-5.1l-6.6-5.4C29.6 35.6 26.9 36.5 24 36.5c-5.3 0-9.7-3.4-11.3-8.1l-6.6 5.1C9.5 40 16.2 44.5 24 44.5z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.3 5.7l6.6 5.4C41.4 36 44.5 30.5 44.5 24c0-1.2-.1-2.4-.9-3.5z" />
    </svg>
  );
}
