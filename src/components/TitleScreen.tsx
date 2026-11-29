import React, { useEffect } from 'react';
import { BookOpen, Compass, FlaskConical, Loader2, Mic, Play, Square, Target } from 'lucide-react';
import { GameMode } from '../types/geology';

interface TitleScreenProps {
  onStart: (initialMode?: GameMode) => void;
  onOpenTeacherKit: () => void;
  narratorStatus: 'idle' | 'loading' | 'speaking' | 'error';
  narratorError: string | null;
  onPlayIntroNarration: () => void;
  onStopNarration: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onStart,
  onOpenTeacherKit,
  narratorStatus,
  narratorError,
  onPlayIntroNarration,
  onStopNarration,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onStart('explorer');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onStart]);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-6 md:p-10">
      {/* Top Perimeter */}
      <div className="pointer-events-auto flex items-center justify-between">
        <div className="text-xs font-medium tracking-wide text-slate-300">
          Geografi Dinamika Litosfer · Kepulauan Indonesia
        </div>
        <button
          type="button"
          onClick={onOpenTeacherKit}
          className="inline-flex items-center gap-2 rounded-lg border border-amber-400/35 bg-[#0e1726]/95 px-3.5 py-2 text-xs font-semibold text-amber-200 transition-colors hover:border-amber-300 hover:bg-[#162338]"
        >
          <BookOpen className="h-3.5 w-3.5 text-amber-400" />
          Perangkat Guru
        </button>
      </div>

      {/* Left-aligned Title Lockup leaving calm negative space over the live rotating 3D diorama */}
      <div className="pointer-events-auto max-w-xl rounded-xl border border-slate-700/80 bg-[#0b1320]/90 p-6 md:p-8 shadow-2xl">
        {/* Bespoke inline SVG geological strata & volcano lockup */}
        <div className="mb-4 flex items-center gap-3.5">
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="44" height="44" rx="10" fill="#132033" stroke="#F59E0B" strokeOpacity="0.45" />
            <path d="M8 31L18 14L24 22L28 17L36 31H8Z" fill="#334155" stroke="#94A3B8" strokeWidth="1.4" />
            <path d="M16 18L18 14L20 18" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
            <path d="M8 34C13 32 19 36 24 34C29 32 33 35 36 34" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="18" cy="11" r="2" fill="#F59E0B" />
          </svg>
          <div>
            <div className="text-xs font-medium text-amber-300">
              Laboratorium Geodinamika Interaktif
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              GeoNusantara 3D
            </h1>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-300">
          Jelajahi penampang tektonik kepulauan Indonesia dalam 3D, eksperimen langsung dengan
          variabel Tenaga Endogen dan Tenaga Eksogen, serta tuntaskan misi identifikasi bentang alam.
        </p>

        {/* Primary CTA & Female Broadcaster Intro */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onStart('explorer')}
            className="inline-flex items-center gap-2.5 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-amber-300"
          >
            <Play className="h-4 w-4 fill-slate-950" />
            Mulai Eksplorasi
          </button>

          <button
            type="button"
            onClick={
              narratorStatus === 'speaking' || narratorStatus === 'loading'
                ? onStopNarration
                : onPlayIntroNarration
            }
            className="inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-500/15 px-4 py-2.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25"
          >
            {narratorStatus === 'loading' ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-300" />
                Menyiapkan Suara Penyiar...
              </>
            ) : narratorStatus === 'speaking' ? (
              <>
                <Square className="h-3.5 w-3.5 fill-sky-300 text-sky-300" />
                Hentikan Penyiar
              </>
            ) : (
              <>
                <Mic className="h-3.5 w-3.5 text-sky-300" />
                Suara Penyiar (Pengantar)
              </>
            )}
          </button>
        </div>
        {narratorError && (
          <p className="mt-2.5 text-xs text-rose-300">{narratorError}</p>
        )}

        {/* Direct Mode Entry Strip */}
        <div className="mt-5 grid grid-cols-1 gap-2 border-t border-slate-800 pt-4 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => onStart('explorer')}
            className="flex items-center gap-2 rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-2 text-left text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/50 hover:text-white"
          >
            <Compass className="h-4 w-4 shrink-0 text-amber-400" />
            <span>Penjelajah 3D</span>
          </button>
          <button
            type="button"
            onClick={() => onStart('simulation')}
            className="flex items-center gap-2 rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-2 text-left text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
          >
            <FlaskConical className="h-4 w-4 shrink-0 text-sky-400" />
            <span>Lab Simulasi</span>
          </button>
          <button
            type="button"
            onClick={() => onStart('mission')}
            className="flex items-center gap-2 rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-2 text-left text-xs font-medium text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-white"
          >
            <Target className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>Misi &amp; Kuis</span>
          </button>
        </div>
      </div>

      {/* Single Flat Control-Hint Line */}
      <div className="pointer-events-auto flex justify-center">
        <p className="rounded-lg border border-slate-800 bg-[#0b1320]/90 px-4 py-1.5 text-xs text-slate-300">
          Seret: Putar 360° · Gulir: Perbesar · Klik Pin: Inspeksi Fenomena · H: Sembunyikan Kontrol · M: Audio
        </p>
      </div>
    </div>
  );
};
