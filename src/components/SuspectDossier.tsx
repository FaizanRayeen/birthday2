'use client';

import React, { useState } from 'react';
import { AlertTriangle, Camera, ChevronRight, X } from 'lucide-react';
import type { PhotoClue } from '@/lib/assets';
import type { SfxKind } from './useDetectiveSfx';

interface Props {
  photos: PhotoClue[];
  onPlaySfx: (kind: SfxKind, vol?: number) => void;
  onNext: () => void;
}

export const SuspectDossier: React.FC<Props> = ({ photos, onPlaySfx, onNext }) => {
  const [selected, setSelected] = useState<PhotoClue | null>(null);
  const primary = photos[0];
  const gallery = photos.slice(1);

  return (
    <section className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-xl border border-champagne-500/30 bg-noir-800/85 p-5 shadow-2xl sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-champagne-500/20 pb-4">
          <span className="classified-stamp rounded px-3 py-1 text-xs">
            SUSPECT IDENTIFIED
          </span>
          <span className="font-mono text-xs tracking-[0.2em] text-champagne-400">
            FILE #001 // PRIME SUSPECT
          </span>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[280px_1fr] md:items-start">
          {/* Primary Mugshot Polaroid */}
          <button
            type="button"
            onClick={() => {
              onPlaySfx('flash', 0.4);
              setSelected(primary);
            }}
            className="paper-texture group mx-auto w-full max-w-[280px] -rotate-1 rounded-md border-2 border-parchment-300 p-3 pb-5 text-left text-noir-900 shadow-[0_18px_45px_rgba(0,0,0,0.75)] transition hover:rotate-0 hover:scale-[1.01]"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-noir-700/30 bg-noir-900">
              <img
                src={primary.url}
                alt={primary.caption}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                style={{ objectPosition: `50% ${primary.focusY || '20%'}` }}
              />
              <span className="absolute left-2 top-2 rounded bg-burgundy-800/90 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-champagne-400">
                {primary.label}
              </span>
            </div>
            <p className="mt-3 font-serif text-sm font-semibold italic text-noir-900">
              “{primary.caption}”
            </p>
            <p className="mt-1 font-mono text-[11px] text-burgundy-700">
              Tap to inspect clue
            </p>
          </button>

          {/* Suspect Metadata */}
          <div className="space-y-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-parchment-400">
                OFFICIAL CASE PROFILE
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-champagne-400 sm:text-4xl">
                Codename: SUKKU
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-burgundy-600/50 bg-burgundy-900/25 p-3.5">
                <span className="block font-mono text-[11px] uppercase tracking-widest text-parchment-400">
                  Threat Level
                </span>
                <span className="mt-1 flex items-center gap-2 font-mono text-sm font-bold text-red-400">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  DANGEROUSLY CUTE
                </span>
              </div>
              <div className="rounded-lg border border-champagne-500/25 bg-noir-900/70 p-3.5">
                <span className="block font-mono text-[11px] uppercase tracking-widest text-parchment-400">
                  Case Status
                </span>
                <span className="mt-1 block font-mono text-sm font-bold text-champagne-300">
                  UNDER ACTIVE INVESTIGATION
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-parchment-400/20 bg-noir-900/60 p-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-champagne-400">
                Known Crimes
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-parchment-200 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy-600" />
                  <span>Stealing hearts.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy-600" />
                  <span>Being impossibly adorable.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy-600" />
                  <span>Making Mr. Plum smile without warning.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* All 10 Additional Solo Evidence Polaroids (Total 11 solo photos) */}
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne-400">
              PHOTOGRAPHIC EVIDENCE ARCHIVE
            </p>
            <h3 className="font-serif text-2xl font-bold text-parchment-100">
              Classified Solo Exhibits ({photos.length} Photos)
            </h3>
          </div>
          <span className="flex items-center gap-1.5 font-mono text-xs text-parchment-400">
            <Camera className="h-3.5 w-3.5 text-champagne-400" />
            Tap any Polaroid to enlarge
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((photo, idx) => {
            const tilt = idx % 2 === 0 ? '-rotate-1' : 'rotate-1';
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => {
                  onPlaySfx('paper', 0.4);
                  setSelected(photo);
                }}
                className={`paper-texture group relative rounded-md border-2 border-parchment-300 p-3 pb-4 text-left text-noir-900 shadow-xl transition hover:rotate-0 hover:scale-[1.02] ${tilt}`}
              >
                {/* Red pushpin */}
                <span
                  aria-hidden
                  className="absolute -top-2.5 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-burgundy-900 bg-red-600 shadow-md"
                />
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-noir-700/25 bg-noir-900">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    style={{ objectPosition: `50% ${photo.focusY || '22%'}` }}
                  />
                  <span className="absolute left-2 top-2 rounded bg-noir-950/80 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-champagne-400">
                    {photo.label}
                  </span>
                </div>
                <p className="mt-3 font-serif text-sm font-semibold italic leading-snug text-noir-900">
                  “{photo.caption}”
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-burgundy-800">
                  ✎ {photo.note}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Continue Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={() => {
            onPlaySfx('paper', 0.45);
            onNext();
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-champagne-400/60 bg-burgundy-700 px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-parchment-100 shadow-lg transition hover:bg-burgundy-600"
        >
          Proceed to Evidence Room
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="paper-texture relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-lg border-2 border-champagne-400 p-4 text-noir-900 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 rounded-full bg-noir-900/85 p-1.5 text-parchment-100 hover:bg-burgundy-700"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="inline-block rounded bg-burgundy-800 px-2.5 py-1 font-mono text-xs font-bold text-champagne-400">
              {selected.label}
            </span>
            <div className="mt-3 overflow-hidden rounded border border-noir-700/25 bg-noir-900">
              <img
                src={selected.url}
                alt={selected.caption}
                className="max-h-[65vh] w-full object-contain"
              />
            </div>
            <p className="mt-3 font-serif text-base font-semibold italic">
              “{selected.caption}”
            </p>
            <p className="mt-1 font-mono text-xs text-burgundy-800">
              Detective Note: {selected.note}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

