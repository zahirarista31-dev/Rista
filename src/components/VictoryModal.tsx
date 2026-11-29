import React from 'react';
import { Award, RotateCcw, Compass } from 'lucide-react';

interface VictoryModalProps {
  isOpen: boolean;
  score: number;
  specimenCorrect: number;
  specimenTotal: number;
  quizCorrect: number;
  quizTotal: number;
  onReplayMission: () => void;
  onExploreDiorama: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  isOpen,
  score,
  specimenCorrect,
  specimenTotal,
  quizCorrect,
  quizTotal,
  onReplayMission,
  onExploreDiorama,
}) => {
  if (!isOpen) return null;

  const totalCorrect = specimenCorrect + quizCorrect;
  const totalItems = specimenTotal + quizTotal;
  const pct = Math.round((totalCorrect / totalItems) * 100);

  const rankTitle =
    pct >= 85
      ? 'Ahli Geodinamika Nusantara'
      : pct >= 65
        ? 'Peneliti Lapangan Tangguh'
        : 'Penjelajah Muda Litosfer';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ringkasan Evaluasi Akhir"
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/80 p-4"
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-700 bg-[#0d1726] p-6 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-500/15">
            <Award className="h-6 w-6 text-amber-400" />
          </div>
          <div>
            <div className="text-xs font-medium text-amber-300">Evaluasi Selesai</div>
            <h2 className="text-xl font-bold text-white">{rankTitle}</h2>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-xs text-slate-400">Total Skor</div>
            <div className="mt-1 font-mono text-xl font-bold text-amber-300 tabular-nums">
              {score}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-xs text-slate-400">Identifikasi 3D</div>
            <div className="mt-1 font-mono text-xl font-bold text-emerald-300 tabular-nums">
              {specimenCorrect}/{specimenTotal}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-xs text-slate-400">Kuis Akhir</div>
            <div className="mt-1 font-mono text-xl font-bold text-sky-300 tabular-nums">
              {quizCorrect}/{quizTotal}
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          Tingkat penguasaan gabungan Anda mencapai{' '}
          <strong className="font-mono text-white tabular-nums">{pct}%</strong>. Anda telah
          menghubungkan proses Tenaga Endogen dan Tenaga Eksogen dengan bentang alam nyata di
          Indonesia.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onExploreDiorama}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-slate-700"
          >
            <Compass className="h-3.5 w-3.5" />
            Kembali ke Diorama
          </button>
          <button
            type="button"
            onClick={onReplayMission}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Ulangi Misi &amp; Kuis
          </button>
        </div>
      </div>
    </div>
  );
};
