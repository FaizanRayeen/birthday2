'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, ShieldAlert, Volume2, VolumeX } from 'lucide-react';
import { useDetectiveSfx } from './useDetectiveSfx';

export const LoginGate: React.FC = () => {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const sfx = useDetectiveSfx(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setError(null);
    setLoading(true);
    sfx.play('typewriter');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        sfx.play('stamp');
        setError(data.error || 'Access denied. Incorrect clearance code.');
        setLoading(false);
        return;
      }

      sfx.play('ping');
      router.replace('/case');
      router.refresh();
    } catch {
      setError('Connection hiccup at Detective HQ. Please try again.');
      setLoading(false);
    }
  }

  return (
    <main className="noir-grain relative flex min-h-screen flex-col items-center justify-center px-4 py-10">
      {/* Subtle radial spotlight */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(142,25,30,0.22) 0%, rgba(16,10,9,0.65) 50%, rgba(5,4,4,0.96) 100%)',
        }}
      />

      {/* Top right sound toggle */}
      <button
        type="button"
        onClick={sfx.toggle}
        aria-label={sfx.enabled ? 'Mute sound effects' : 'Enable sound effects'}
        className="fixed right-4 top-4 z-20 flex items-center gap-2 rounded-full border border-champagne-500/35 bg-noir-800/85 px-3.5 py-2 font-mono text-xs text-champagne-400 backdrop-blur transition hover:border-champagne-400"
      >
        {sfx.enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        <span>{sfx.enabled ? 'SFX ON' : 'SFX OFF'}</span>
      </button>

      {/* Case File Card */}
      <div className="relative z-10 w-full max-w-md rounded-xl border border-champagne-500/35 bg-noir-800/90 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.85)] backdrop-blur-md sm:p-8">
        <div className="mb-6 flex items-center justify-between border-b border-champagne-500/20 pb-4">
          <span className="classified-stamp inline-block -rotate-2 rounded px-3 py-1 text-xs">
            CONFIDENTIAL
          </span>
          <span className="font-mono text-xs tracking-[0.22em] text-parchment-400">
            CASE NO. 001
          </span>
        </div>

        <div className="text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-champagne-400/90">
            CLASSIFIED BIRTHDAY INVESTIGATION
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold tracking-wide text-champagne-400 sm:text-4xl">
            THE HEART THEFT
          </h1>
          <p className="mt-4 font-serif text-base italic text-parchment-200/90">
            “A very special case has been assigned to you.”
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="case-passcode"
              className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-parchment-300"
            >
              <Lock className="h-3.5 w-3.5 text-champagne-400" />
              Enter Clearance Passcode
            </label>
            <div className="relative">
              <input
                id="case-passcode"
                type={showPass ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="off"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (sfx.enabled) sfx.play('typewriter');
                }}
                placeholder="••••"
                className="w-full rounded-lg border border-champagne-500/40 bg-noir-950/90 px-4 py-3.5 pr-12 text-center font-mono text-xl tracking-[0.4em] text-parchment-100 placeholder:tracking-widest placeholder:text-parchment-400/40 focus:border-champagne-400 focus:outline-none focus:ring-2 focus:ring-champagne-400/25"
              />
              <button
                type="button"
                onClick={() => setShowPass((s) => !s)}
                aria-label={showPass ? 'Hide passcode' : 'Show passcode'}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1.5 text-parchment-400 hover:text-champagne-400"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-burgundy-600/70 bg-burgundy-900/45 px-3.5 py-3 text-xs leading-relaxed text-parchment-100"
            >
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg border border-champagne-400/60 bg-burgundy-700 px-5 py-3.5 font-mono text-sm font-bold uppercase tracking-[0.22em] text-parchment-100 shadow-lg transition hover:bg-burgundy-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'VERIFYING CLEARANCE...' : 'ENTER CASE'}
          </button>
        </form>

        <p className="mt-6 text-center font-mono text-[11px] text-parchment-400/70">
          RESTRICTED ARCHIVE • AUTHORIZED FOR SUKKU ONLY
        </p>
      </div>
    </main>
  );
};

