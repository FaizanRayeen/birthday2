'use client';

import React, { useRef, useState } from 'react';
import { ChevronRight, Film, Pause, Play } from 'lucide-react';
import type { VideoClue } from '@/lib/assets';
import type { SfxKind } from './useDetectiveSfx';

interface Props {
  videos: VideoClue[];
  onPlaySfx: (kind: SfxKind, vol?: number) => void;
  onNext: () => void;
}

const VideoEvidenceCard: React.FC<{
  clue: VideoClue;
  index: number;
  isActive: boolean;
  onActivate: () => void;
  onPlaySfx: (kind: SfxKind, vol?: number) => void;
}> = ({ clue, index, isActive, onActivate, onPlaySfx }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  function togglePlay() {
    const el = videoRef.current;
    if (!el) return;
    onActivate();
    if (el.paused) {
      onPlaySfx('ping', 0.35);
      void el.play();
    } else {
      el.pause();
    }
  }

  return (
    <article
      className={`rounded-xl border p-5 transition sm:p-7 ${
        isActive
          ? 'border-champagne-400 bg-noir-800 shadow-[0_0_40px_rgba(240,204,130,0.12)]'
          : 'border-champagne-500/25 bg-noir-800/75'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-champagne-500/20 pb-3">
        <span className="rounded bg-burgundy-800 px-3 py-1 font-mono text-xs font-bold tracking-wider text-champagne-400">
          {clue.evidenceTag}
        </span>
        <div className="flex items-center gap-2 font-mono text-xs text-parchment-400">
          {isActive && (
            <span className="rounded-full border border-champagne-400/50 bg-champagne-400/15 px-2.5 py-0.5 text-[11px] font-bold text-champagne-300">
              CURRENTLY VIEWING
            </span>
          )}
          <span>REEL 0{index + 1} • {clue.durationLabel}</span>
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_340px] lg:items-center">
        <div className="space-y-4">
          <h3 className="font-serif text-2xl font-bold text-parchment-100 sm:text-3xl">
            {clue.title}
          </h3>
          <p className="text-sm leading-relaxed text-parchment-200/90 sm:text-base">
            {clue.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2 rounded-lg border border-champagne-400/60 bg-burgundy-700 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-parchment-100 transition hover:bg-burgundy-600"
            >
              {playing ? (
                <>
                  <Pause className="h-4 w-4" />
                  Pause Evidence
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Play Evidence
                </>
              )}
            </button>
            <span className="font-mono text-xs text-parchment-400">
              Tap play when ready (sound included)
            </span>
          </div>
        </div>

        {/* 9:16 Vertical Video Frame */}
        <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-xl border-2 border-champagne-500/40 bg-black shadow-2xl">
          <div className="relative aspect-[9/16] w-full bg-black">
            <video
              ref={videoRef}
              src={clue.url}
              controls
              playsInline
              preload="metadata"
              onPlay={() => {
                onActivate();
                setPlaying(true);
              }}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </article>
  );
};

export const VideoEvidence: React.FC<Props> = ({ videos, onPlaySfx, onNext }) => {
  const [activeId, setActiveId] = useState<string>(videos[0]?.id ?? 'VID-01');

  return (
    <section className="space-y-8">
      <div className="rounded-xl border border-champagne-500/30 bg-noir-800/85 p-5 shadow-2xl sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-champagne-500/20 pb-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-champagne-400">
            <Film className="h-4 w-4" />
            VIDEO EVIDENCE VAULT
          </div>
          <span className="font-mono text-xs text-parchment-400">
            WATCH IN ORDER: 01 → 02 → 03
          </span>
        </div>

        <h2 className="mt-4 font-serif text-3xl font-bold text-champagne-400">
          Recovered Case Reels
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-parchment-200/90 sm:text-base">
          Play each classified video clue in sequence below. Nothing autoplays — press play whenever you are ready.
        </p>

        {/* Sequence Indicator */}
        <div className="mt-5 flex flex-wrap gap-2">
          {videos.map((v, i) => (
            <button
              key={v.id}
              type="button"
              onClick={() => {
                onPlaySfx('typewriter', 0.3);
                setActiveId(v.id);
              }}
              className={`rounded-md border px-3 py-1.5 font-mono text-xs transition ${
                activeId === v.id
                  ? 'border-champagne-400 bg-burgundy-700 font-bold text-parchment-100'
                  : 'border-champagne-500/25 bg-noir-900/70 text-parchment-400 hover:border-champagne-400/60'
              }`}
            >
              0{i + 1}. {v.evidenceTag.split('—')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {videos.map((clue, index) => (
          <VideoEvidenceCard
            key={clue.id}
            clue={clue}
            index={index}
            isActive={activeId === clue.id}
            onActivate={() => setActiveId(clue.id)}
            onPlaySfx={onPlaySfx}
          />
        ))}
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={() => {
            onPlaySfx('chime', 0.5);
            onNext();
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-champagne-400/70 bg-burgundy-700 px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-parchment-100 shadow-lg transition hover:bg-burgundy-600"
        >
          Open Final Verdict &amp; Birthday Reveal
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};

