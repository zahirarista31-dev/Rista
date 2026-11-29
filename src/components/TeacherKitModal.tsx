import React, { useState } from 'react';
import { BookOpen, Check, Copy, Layers, ListChecks, Sparkles, X } from 'lucide-react';
import { TEACHER_KIT_DATA } from '../data/geologyData';

interface TeacherKitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TeacherTab = 'analisis' | 'alur' | 'storyboard' | 'prompt';

export const TeacherKitModal: React.FC<TeacherKitModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<TeacherTab>('analisis');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(TEACHER_KIT_DATA.promptSempurna);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback textarea selection
      const ta = document.createElement('textarea');
      ta.value = TEACHER_KIT_DATA.promptSempurna;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Perangkat Guru dan Prompt Sempurna"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 md:p-6"
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-700 bg-[#0d1726] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div>
            <div className="text-xs font-medium text-amber-300">
              Panduan Pedagogis &amp; Desain Pembelajaran Geografi
            </div>
            <h2 className="text-xl font-bold text-white">Perangkat Guru &amp; Prompt Sempurna</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 p-2 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
            aria-label="Tutup Perangkat Guru"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 bg-[#09111c] px-6 py-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('analisis')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === 'analisis'
                ? 'bg-amber-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Analisis Materi
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('alur')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === 'alur'
                ? 'bg-amber-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <ListChecks className="h-3.5 w-3.5" />
            Alur Pembelajaran Sistematis
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('storyboard')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === 'storyboard'
                ? 'bg-amber-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Papan Cerita (Storyboard)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('prompt')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === 'prompt'
                ? 'bg-amber-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Prompt Sempurna
          </button>
        </div>

        {/* Content Body */}
        <div className="custom-scroll flex-1 overflow-y-auto p-6">
          {activeTab === 'analisis' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-semibold text-white">Identitas &amp; Capaian Pembelajaran</h3>
                <p className="mt-1 text-sm text-slate-300">{TEACHER_KIT_DATA.analisisMateri.identitas}</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-200">
                  {TEACHER_KIT_DATA.analisisMateri.capaianPembelajaran.map((cp, idx) => (
                    <li key={idx} className="rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-2.5">
                      <span className="font-mono text-xs text-amber-400 mr-2">CP-{idx + 1}</span>
                      {cp}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-base font-semibold text-white">
                  Matriks Perbandingan Tenaga Endogen vs Tenaga Eksogen
                </h3>
                <div className="mt-3 overflow-x-auto rounded-lg border border-slate-800">
                  <table className="w-full text-left text-xs md:text-sm">
                    <thead className="bg-slate-900 text-slate-300">
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">Aspek Kajian</th>
                        <th className="px-4 py-2.5 font-semibold text-amber-300">Tenaga Endogen</th>
                        <th className="px-4 py-2.5 font-semibold text-sky-300">Tenaga Eksogen</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 bg-[#0b1320]">
                      {TEACHER_KIT_DATA.analisisMateri.perbandingan.map((row) => (
                        <tr key={row.aspek}>
                          <td className="px-4 py-3 font-medium text-white">{row.aspek}</td>
                          <td className="px-4 py-3 text-slate-300">{row.endogen}</td>
                          <td className="px-4 py-3 text-slate-300">{row.eksogen}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-base font-semibold text-white">Peta Konsep &amp; Lokus Indonesia</h3>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {TEACHER_KIT_DATA.analisisMateri.petaKonsep.map((item) => (
                    <div
                      key={item.cabang}
                      className="rounded-lg border border-slate-800 bg-slate-900/60 p-4"
                    >
                      <div className="text-xs font-semibold text-amber-300">{item.cabang}</div>
                      <div className="mt-1 text-sm text-white">{item.subkonsep}</div>
                      <div className="mt-2 text-xs text-slate-400">
                        Contoh Indonesia: <span className="text-slate-200">{item.contohIndonesia}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'alur' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-white">
                  Alur Pembelajaran Sistematis (Model Inkuiri Spasial 80 Menit)
                </h3>
                <span className="font-mono text-xs text-slate-400 tabular-nums">5 Tahap · 80 Menit</span>
              </div>
              <div className="space-y-3">
                {TEACHER_KIT_DATA.alurPembelajaran.map((step) => (
                  <div
                    key={step.tahap}
                    className="rounded-lg border border-slate-800 bg-slate-900/65 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-amber-300">{step.tahap}</h4>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {step.durasi} · {step.fiturApp}
                      </span>
                    </div>
                    <div className="mt-2 grid gap-3 text-xs md:grid-cols-2 md:text-sm">
                      <div>
                        <span className="font-medium text-slate-400">Aktivitas Siswa: </span>
                        <span className="text-slate-200">{step.aktivitasSiswa}</span>
                      </div>
                      <div>
                        <span className="font-medium text-slate-400">Fasilitasi Guru: </span>
                        <span className="text-slate-200">{step.peranGuru}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'storyboard' && (
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-white">
                Papan Cerita (Storyboard) Interaksi &amp; Visual 3D
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {TEACHER_KIT_DATA.storyboard.map((sb) => (
                  <div
                    key={sb.frame}
                    className="rounded-lg border border-slate-800 bg-slate-900/65 p-4"
                  >
                    <div className="flex items-center justify-between text-xs text-sky-300">
                      <span className="font-mono font-semibold">{sb.frame}</span>
                      <span className="text-slate-400">{sb.layar}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-200">
                      <strong className="text-white">Visual 3D:</strong> {sb.visual3D}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      <strong className="text-white">Interaksi &amp; Audio:</strong> {sb.interaksiAudio}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'prompt' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Prompt Sempurna (Integrasi 8 Komponen Rancangan)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Memadukan seluruh komponen rancangan: Cangkang Gim 3D, Analisis Materi, Penjelajah 7 Pin, Lab Simulasi Variabel &amp; Seismogram, Misi Lapangan, Kuis 8 Butir, Audio Prosedural, dan Perangkat Guru.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Prompt Tersalin!' : 'Salin Prompt Sempurna'}
                </button>
              </div>

              <div className="rounded-lg border border-slate-700 bg-[#070e18] p-4">
                <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-200">
                  {TEACHER_KIT_DATA.promptSempurna}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
