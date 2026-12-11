'use client';

import { useCallback, useRef, useState } from 'react';

export type SfxKind =
  | 'typewriter'
  | 'paper'
  | 'ping'
  | 'stamp'
  | 'flash'
  | 'chime'
  | 'drone';

const SFX_FILES: Record<SfxKind, string> = {
  typewriter: '/api/media/sfx/typewriter_tick.wav',
  paper: '/api/media/sfx/paper_slide.wav',
  ping: '/api/media/sfx/detective_ping.wav',
  stamp: '/api/media/sfx/stamp_thud.wav',
  flash: '/api/media/sfx/camera_flash.wav',
  chime: '/api/media/sfx/chime_reveal.wav',
  drone: '/api/media/sfx/suspense_drone.wav',
};

export function useDetectiveSfx(useAuthenticatedWav = true) {
  const [enabled, setEnabled] = useState(true);
  const audioCache = useRef<Partial<Record<SfxKind, HTMLAudioElement>>>({});

  const playWebClick = useCallback((freq = 720, duration = 0.045) => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
      setTimeout(() => void ctx.close(), 200);
    } catch {
      // Audio playback blocked or unavailable
    }
  }, []);

  const play = useCallback(
    (kind: SfxKind, volume = 0.45) => {
      if (!enabled || typeof window === 'undefined') return;
      if (!useAuthenticatedWav) {
        playWebClick(kind === 'stamp' ? 140 : 680, kind === 'stamp' ? 0.1 : 0.04);
        return;
      }
      try {
        let el = audioCache.current[kind];
        if (!el) {
          el = new Audio(SFX_FILES[kind]);
          audioCache.current[kind] = el;
        }
        el.pause();
        el.currentTime = 0;
        el.volume = Math.min(1, Math.max(0, volume));
        void el.play().catch(() => {
          // Ignore autoplay restrictions
        });
      } catch {
        // Ignore audio errors
      }
    },
    [enabled, playWebClick, useAuthenticatedWav]
  );

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      if (next) {
        playWebClick(860, 0.05);
      }
      return next;
    });
  }, [playWebClick]);

  return { enabled, toggle, play };
}

