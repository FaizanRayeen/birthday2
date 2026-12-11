'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  FileText,
  Film,
  Heart,
  LogOut,
  Search,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { PhotoClue, VideoClue } from '@/lib/assets';
import { CaseClosedReveal } from './CaseClosedReveal';
import { EvidenceRoom } from './EvidenceRoom';
import { SuspectDossier } from './SuspectDossier';
import { useDetectiveSfx } from './useDetectiveSfx';
import { VideoEvidence } from './VideoEvidence';

type Stage = 'dossier' | 'evidence' | 'videos' | 'reveal';

interface Props {
  herPhotos: PhotoClue[];
  ourPhotos: PhotoClue[];
  videos: VideoClue[];
  birthdayMessage: string;
  boardUrl: string;
}

const STEPS: { id: Stage; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dossier', label: '01. Suspect', icon: Search },
  { id: 'evidence', label: '02. Evidence', icon: FileText },
  { id: 'videos', label: '03. Videos', icon: Film },
  { id: 'reveal', label: '04. Reveal', icon: Heart },
];

export const CaseExperience: React.FC<Props> = ({
  herPhotos,
  ourPhotos,
  videos,
  birthdayMessage,
  boardUrl,
}) => {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>('dossier');
  const [loggingOut, setLoggingOut] = useState(false);
  const sfx = useDetectiveSfx(true);

  function goToStage(next: Stage) {
    setStage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleLogout() {
    setLoggingOut(true);
    sfx.play('stamp', 0.35);
    await fetch('/api/auth/logout', { method: 'POST' });
    router.replace('/');
    router.refresh();
  }

  return (
    <div className="noir-grain min-h-screen bg-noir-950 pb-16">
      {/* Top Sticky Detective Header */}
      <header className="sticky top-0 z-30 border-b border-champagne-500/25 bg-noir-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate font-mono text-[10px] uppercase tracking-[0.22em] text-champagne-400">
              CONFIDENTIAL // CASE NO. 001
            </p>
            <h1 className="truncate font-serif text-base font-bold text-parchment-100 sm:text-lg">
              THE HEART THEFT
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={sfx.toggle}
              aria-label={sfx.enabled ? 'Mute detective sound effects' : 'Enable detective sound effects'}
              className="flex items-center gap-1.5 rounded-lg border border-champagne-500/35 bg-noir-800 px-2.5 py-1.5 font-mono text-xs text-champagne-400 transition hover:border-champagne-400"
            >
              {sfx.enabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{sfx.enabled ? 'SFX ON' : 'SFX OFF'}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex items-center gap-1.5 rounded-lg border border-burgundy-600/60 bg-burgundy-900/40 px-2.5 py-1.5 font-mono text-xs text-parchment-100 transition hover:bg-burgundy-700 disabled:opacity-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{loggingOut ? 'Locking...' : 'Lock Case'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          aria-label="Investigation Chapters"
          className="mx-auto grid max-w-5xl grid-cols-4 gap-1.5 px-4 pb-3"
        >
          {STEPS.map((step) => {
            const Icon = step.icon;
            const active = stage === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  sfx.play(step.id === 'reveal' ? 'chime' : 'paper', 0.4);
                  goToStage(step.id);
                }}
                className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 font-mono text-[11px] transition sm:text-xs ${
                  active
                    ? 'border-champagne-400 bg-burgundy-700 font-bold text-parchment-100 shadow-md'
                    : 'border-champagne-500/20 bg-noir-900/75 text-parchment-400 hover:border-champagne-400/50 hover:text-parchment-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{step.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-4 pt-7 sm:pt-10">
        {stage === 'dossier' && (
          <SuspectDossier
            photos={herPhotos}
            onPlaySfx={sfx.play}
            onNext={() => goToStage('evidence')}
          />
        )}
        {stage === 'evidence' && (
          <EvidenceRoom
            photos={ourPhotos}
            onPlaySfx={sfx.play}
            onNext={() => goToStage('videos')}
          />
        )}
        {stage === 'videos' && (
          <VideoEvidence
            videos={videos}
            onPlaySfx={sfx.play}
            onNext={() => goToStage('reveal')}
          />
        )}
        {stage === 'reveal' && (
          <CaseClosedReveal
            birthdayMessage={birthdayMessage}
            boardUrl={boardUrl}
            onPlaySfx={sfx.play}
          />
        )}
      </main>
    </div>
  );
};

