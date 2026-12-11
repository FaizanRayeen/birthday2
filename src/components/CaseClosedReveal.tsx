'use client';

import React, { useMemo, useState } from 'react';
import { Heart, Sparkles, X } from 'lucide-react';
import type { SfxKind } from './useDetectiveSfx';

interface Props {
  birthdayMessage: string;
  boardUrl: string;
  onPlaySfx: (kind: SfxKind, vol?: number) => void;
}

export const CaseClosedReveal: React.FC<Props> = ({
  birthdayMessage,
  boardUrl,
  onPlaySfx,
}) => {
  const [boardZoom, setBoardZoom] = useState(false);

  const paragraphs = useMemo(
    () =>
      birthdayMessage
        .trim()
        .split(/\r?\n\s*\r?\n/)
        .map((block) => block.trim())
        .filter(Boolean),
    [birthdayMessage]
  );

  return (
    <section className="space-y-10">
      {/* Golden Reveal Header */}
      <div
        className="relative overflow-hidden rounded-2xl border border-champagne-400/50 p-6 text-center shadow-[0_28px_90px_rgba(0,0,0,0.85)] sm:p-10"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, rgba(240, 204, 130, 0.22) 0%, rgba(74, 13, 17, 0.45) 45%, rgba(16, 10, 9, 0.95) 100%)',
        }}
      >
        <div className="inline-block rounded border-2 border-champagne-400 px-5 py-1.5 font-mono text-sm font-bold tracking-[0.3em] text-champagne-400">
          CASE CLOSED.
        </div>

        <p className="mt-6 font-serif text-xl italic text-parchment-200 sm:text-2xl">
          “The heart thief has finally been identified.”
        </p>
        <p className="mt-2 font-serif text-2xl font-bold text-parchment-100 sm:text-3xl">
          “The culprit is... YOU, SUKKU.”
        </p>

        <div className="mx-auto my-6 h-px w-48 bg-gradient-to-r from-transparent via-champagne-400 to-transparent" />

        <div className="inline-flex items-center gap-2 rounded-full border border-champagne-400/40 bg-noir-900/70 px-4 py-1.5 font-mono text-xs tracking-wider text-champagne-300">
          <Sparkles className="h-3.5 w-3.5 text-champagne-400" />
          Meri Sukku — officially 18+ ✨
        </div>

        <h2 className="mt-6 font-serif text-3xl font-bold leading-tight text-champagne-400 sm:text-5xl">
          HAPPY BIRTHDAYYYYY MERI SUKKUUUU!!!
        </h2>
        <p className="font-script mt-4 text-3xl text-parchment-100 sm:text-4xl">
          — Mr. Plum ❤️
        </p>
      </div>

      {/* Complete Personal Birthday Wish Letter with Stylish Readable Typography */}
      <div className="love-letter-paper relative rounded-2xl border-2 border-champagne-500/70 p-4 text-noir-900 shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:p-6">
        <div className="rounded-xl border border-burgundy-800/20 p-5 sm:p-10">
          {/* Letter Header */}
          <div className="mb-8 flex flex-col items-center border-b border-burgundy-800/20 pb-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-burgundy-800/30 bg-burgundy-900/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-burgundy-800">
              <Heart className="h-3 w-3 fill-burgundy-700 text-burgundy-700" />
              Sealed With Love • For Sukku
            </span>
            <h3 className="font-script mt-4 text-4xl text-burgundy-800 sm:text-5xl">
              Meri Sukku ke Naam…
            </h3>
            <p className="font-letter-display mt-1 text-sm italic tracking-wide text-noir-700/80">
              A letter from the heart — every word preserved just as written
            </p>
          </div>

          {/* Letter Body */}
          <div className="mx-auto max-w-2xl space-y-6">
            {paragraphs.map((block, index) => {
              const lines = block.split(/\r?\n/);
              const isShayariVerse = lines.length >= 3;
              const isHighlight =
                block.includes('BREAKING NEWS:') ||
                block.includes('HAPPY BIRTHDAYYYYY') ||
                block.includes('I LOVE YOU SOOOOO MUCHHHH');

              if (isShayariVerse) {
                return (
                  <blockquote
                    key={index}
                    className="font-letter my-6 rounded-r-xl border-l-4 border-burgundy-700 bg-burgundy-900/[0.05] px-5 py-4 text-[17px] italic leading-[1.9] tracking-[0.01em] text-burgundy-900 sm:px-6 sm:text-[19px]"
                  >
                    {lines.map((line, li) => (
                      <React.Fragment key={li}>
                        {line}
                        {li < lines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </blockquote>
                );
              }

              if (isHighlight) {
                return (
                  <p
                    key={index}
                    className="font-letter-display rounded-xl border border-champagne-500/45 bg-champagne-400/15 px-4 py-3 text-center text-xl font-bold leading-relaxed tracking-wide text-burgundy-900 sm:text-2xl"
                  >
                    {block}
                  </p>
                );
              }

              return (
                <p
                  key={index}
                  className={`font-letter whitespace-pre-line text-[17px] leading-[1.92] tracking-[0.01em] text-noir-900/95 sm:text-[18.5px] sm:leading-[1.98] ${
                    index === 0
                      ? 'first-letter:font-letter-display first-letter:float-left first-letter:mr-3 first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.88] first-letter:text-burgundy-800'
                      : ''
                  }`}
                >
                  {block}
                </p>
              );
            })}
          </div>

          {/* Letter Footer Signature */}
          <div className="mt-10 flex flex-col items-end border-t border-burgundy-800/20 pt-5 text-right">
            <span className="font-letter-display text-sm italic text-noir-700/80">
              Always yours,
            </span>
            <span className="font-script mt-1 text-3xl text-burgundy-800 sm:text-4xl">
              — Mr. Plum ❤️
            </span>
          </div>
        </div>
      </div>

      {/* Bonus Memory: Evidence Board */}
      <div className="rounded-xl border border-champagne-500/35 bg-noir-800/85 p-5 shadow-2xl sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne-400">
              FINAL BONUS MEMORY
            </p>
            <h3 className="font-serif text-2xl font-bold text-parchment-100">
              Official Case No. 001 Evidence Board
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              onPlaySfx('paper', 0.4);
              setBoardZoom(true);
            }}
            className="rounded-lg border border-champagne-400/50 bg-noir-900 px-3.5 py-2 font-mono text-xs text-champagne-400 transition hover:bg-burgundy-800"
          >
            Tap to View Full Size
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onPlaySfx('paper', 0.4);
            setBoardZoom(true);
          }}
          className="mx-auto block w-full max-w-xl overflow-hidden rounded-lg border-2 border-champagne-500/40 bg-noir-950 shadow-2xl transition hover:scale-[1.01]"
        >
          <img
            src={boardUrl}
            alt="CASE NO. 001 — THE HEART THEFT Evidence Board"
            className="h-auto w-full object-contain"
          />
        </button>
      </div>

      {/* Final Romantic Closing Line */}
      <div className="rounded-xl border border-champagne-400/30 bg-noir-900/90 px-6 py-8 text-center">
        <Heart className="mx-auto mb-3 h-6 w-6 text-burgundy-600" />
        <p className="font-serif text-xl italic text-champagne-300 sm:text-2xl">
          “Case closed. But loving you? That investigation never ends.”
        </p>
      </div>

      {boardZoom && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setBoardZoom(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-champagne-400/60 bg-noir-950 p-3"
          >
            <button
              type="button"
              onClick={() => setBoardZoom(false)}
              aria-label="Close evidence board preview"
              className="absolute right-4 top-4 z-10 rounded-full bg-noir-900/90 p-2 text-parchment-100 hover:bg-burgundy-700"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={boardUrl}
              alt="Full size Case No. 001 Evidence Board"
              className="h-auto w-full rounded"
            />
          </div>
        </div>
      )}
    </section>
  );
};
