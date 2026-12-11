'use client';

import React, { useState } from 'react';
import { ChevronRight, HeartHandshake, X } from 'lucide-react';
import type { PhotoClue } from '@/lib/assets';
import type { SfxKind } from './useDetectiveSfx';

interface Props {
  photos: PhotoClue[];
  onPlaySfx: (kind: SfxKind, vol?: number) => void;
  onNext: () => void;
}

export const EvidenceRoom: React.FC<Props> = ({ photos, onPlaySfx, onNext }) => {
  const [selected, setSelected] = useState<PhotoClue | null>(null);

  return (
    <section className="space-y-8">
      <div className="rounded-xl border border-champagne-500/30 bg-noir-800/85 p-5 shadow-2xl sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-champagne-500/20 pb-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-champagne-400">
            <HeartHandshake className="h-4 w-4" />
            EVIDENCE ROOM // SHARED TIMELINE
          </div>
          <span className="font-mono text-xs text-parchment-400">
            {photos.length} COUPLE EXHIBITS CONNECTED
          </span>
        </div>

        <h2 className="mt-4 font-serif text-3xl font-bold text-champagne-400">
          The Suspect &amp; The Detective Share a History
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-parchment-200/90 sm:text-base">
          As the investigation deepened, the evidence stopped looking like a crime scene and started looking like our favorite memories. Follow the red string through every chapter.
        </p>

        {/* Visual Red-String Timeline */}
        <div className="relative mt-8 space-y-8">
          {/* Vertical red investigation thread */}
          <div
            aria-hidden
            className="absolute bottom-4 left-4 top-4 w-0.5 bg-gradient-to-b from-burgundy-600 via-red-500 to-champagne-400 sm:left-1/2 sm:-translate-x-1/2"
          />

          {photos.map((photo, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={photo.id}
                className={`relative flex flex-col pl-10 sm:flex-row sm:items-center sm:pl-0 ${
                  isLeft ? 'sm:justify-start' : 'sm:justify-end'
                }`}
              >
                {/* Red Pushpin node on the thread */}
                <div
                  aria-hidden
                  className="absolute left-2 top-6 z-10 h-4 w-4 rounded-full border-2 border-parchment-100 bg-red-600 shadow-[0_0_12px_rgba(220,38,38,0.85)] sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
                />

                <div className={`w-full sm:w-[46%] ${isLeft ? 'sm:pr-4' : 'sm:pl-4'}`}>
                  <button
                    type="button"
                    onClick={() => {
                      onPlaySfx('paper', 0.42);
                      setSelected(photo);
                    }}
                    className={`paper-texture group relative w-full rounded-md border-2 border-parchment-300 p-3 pb-4 text-left text-noir-900 shadow-2xl transition hover:rotate-0 hover:scale-[1.01] ${
                      isLeft ? '-rotate-1' : 'rotate-1'
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="rounded bg-burgundy-800 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-champagne-400">
                        {photo.label}
                      </span>
                      <span className="font-mono text-[10px] text-noir-700">
                        {photo.id}
                      </span>
                    </div>

                    <div
                      className={`w-full overflow-hidden border border-noir-700/25 bg-noir-900 ${
                        photo.landscape ? 'aspect-video' : 'aspect-[3/4]'
                      }`}
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        style={{ objectPosition: `50% ${photo.focusY || '22%'}` }}
                      />
                    </div>

                    <p className="mt-3 font-serif text-base font-semibold italic leading-snug text-noir-900">
                      “{photo.caption}”
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-burgundy-800">
                      ✎ {photo.note}
                    </p>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Continue Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            onPlaySfx('ping', 0.45);
            onNext();
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-champagne-400/60 bg-burgundy-700 px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-parchment-100 shadow-lg transition hover:bg-burgundy-600"
        >
          Inspect Video Evidence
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
            className="paper-texture relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-lg border-2 border-champagne-400 p-4 text-noir-900 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close memory preview"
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

