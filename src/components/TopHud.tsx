import React from 'react';
import {
  BookOpen,
  Compass,
  FlaskConical,
  Home,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Square,
  Target,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GameMode } from '../types/geology';

interface TopHudProps {
  mode: GameMode;
  onChangeMode: (mode: GameMode) => void;
  score: number;
  exploredCount: number;
  specimenDoneCount: number;
  quizDoneCount: number;
  muted: boolean;
  onToggleMute: () => void;
  autoNarrate: boolean;
  onToggleAutoNarrate: () => void;
  narratorStatus: 'idle' | 'loading' | 'speaking' | 'error';
  onStopNarration: () => void;
  onResetCamera: () => void;
  onBackToTitle: () => void;
  onOpenTeacherKit: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  mode,
  onChangeMode,
  score,
  exploredCount,
  specimenDoneCount,
  quizDoneCount,
  muted,
  onToggleMute,
  autoNarrate,
  onToggleAutoNarrate,
  narratorStatus,
  onStopNarration,
  onResetCamera,
  onBackToTitle,
  onOpenTeacherKit,
}) => {
  return (
    <header className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
      {/* Left: Brand & Home */}
      <div className="pointer-events-auto flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0c1624]/92 px-3 py-1.5 shadow-lg">
        <button
          type="button"
          onClick={onBackToTitle}
          title="Kembali ke Layar Judul"
          className="rounded p-1 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <Home className="h-4 w-4" />
        </button>
        <span className="text-sm font-bold tracking-tight text-white whitespace-nowrap shrink-0">
          GeoNusantara 3D
        </span>
      </div>

      {/* Center: 3 Main Modes */}
      <nav
        aria-label="Mode Pembelajaran"
        className="pointer-events-auto flex items-center gap-1 rounded-lg border border-slate-700/80 bg-[#0c1624]/92 p-1 shadow-lg"
      >
        <button
          type="button"
          onClick={() => onChangeMode('explorer')}
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            mode === 'explorer'
              ? 'bg-amber-500 text-slate-950 font-semibold'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Compass className="h-3.5 w-3.5" />
          Penjelajah Bumi
        </button>
        <button
          type="button"
          onClick={() => onChangeMode('simulation')}
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            mode === 'simulation'
              ? 'bg-sky-500 text-slate-950 font-semibold'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <FlaskConical className="h-3.5 w-3.5" />
          Lab Simulasi
        </button>
        <button
          type="button"
          onClick={() => onChangeMode('mission')}
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            mode === 'mission'
              ? 'bg-emerald-500 text-slate-950 font-semibold'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Target className="h-3.5 w-3.5" />
          Misi &amp; Evaluasi
        </button>
      </nav>

      {/* Right: Metrics, Camera Reset, Audio & Perangkat Guru */}
      <div className="pointer-events-auto flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0c1624]/92 px-3 py-1.5 shadow-lg">
        <div className="hidden xl:flex items-center gap-2 text-xs text-slate-300 tabular-nums pr-2 border-r border-slate-700">
          <span>
            Skor: <strong className="text-amber-300">{score}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>Materi {exploredCount}/8</span>
          <span aria-hidden="true">·</span>
          <span>Lapangan {specimenDoneCount}/6</span>
          <span aria-hidden="true">·</span>
          <span>Kuis {quizDoneCount}/8</span>
        </div>

        <button
          type="button"
          onClick={onResetCamera}
          title="Atur Ulang Sudut Kamera 3D"
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Reset Kamera</span>
        </button>

        {(narratorStatus === 'speaking' || narratorStatus === 'loading') && (
          <button
            type="button"
            onClick={onStopNarration}
            title="Hentikan Suara Penyiar"
            className="inline-flex items-center gap-1 rounded bg-sky-500/20 border border-sky-400/40 px-2 py-1 text-xs font-medium text-sky-200 hover:bg-sky-500/30 whitespace-nowrap shrink-0"
          >
            {narratorStatus === 'loading' ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-300" />
            ) : (
              <Square className="h-3 w-3 fill-sky-300 text-sky-300" />
            )}
            <span>{narratorStatus === 'loading' ? 'Memuat...' : 'Stop Penyiar'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onToggleAutoNarrate}
          title={
            autoNarrate
              ? 'Narasi Otomatis Penyiar Aktif (klik untuk nonaktifkan)'
              : 'Aktifkan Narasi Otomatis Penyiar'
          }
          className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            autoNarrate
              ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          {autoNarrate ? <Mic className="h-3.5 w-3.5 text-sky-300" /> : <MicOff className="h-3.5 w-3.5" />}
          <span className="hidden md:inline">Penyiar {autoNarrate ? 'ON' : 'OFF'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          title={muted ? 'Nyalakan Audio (M)' : 'Bisukan Audio (M)'}
          className="rounded p-1.5 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          {muted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={onOpenTeacherKit}
          className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25 whitespace-nowrap shrink-0"
        >
          <BookOpen className="h-3.5 w-3.5 text-amber-400" />
          Perangkat Guru
        </button>
      </div>
    </header>
  );
};
