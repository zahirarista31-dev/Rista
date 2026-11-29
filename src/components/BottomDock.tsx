import React, { useState } from 'react';
import {
  Activity,
  ArrowLeftRight,
  Box,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Flame,
  Globe2,
  HelpCircle,
  Layers,
  Loader2,
  Mic,
  Mountain,
  Pause,
  Play,
  Square,
  Waves,
  Wind,
  XCircle,
} from 'lucide-react';
import {
  ENDOGEN_VS_EKSOGEN_COMPARISON,
  EXPLORER_TOPICS,
  FIELD_SPECIMENS,
  QUIZ_QUESTIONS,
} from '../data/geologyData';
import {
  ExplorerView,
  GameMode,
  MissionStage,
  PelapukanErosiSubMode,
  SedimentasiSubMode,
  SimCategory,
  SimulationState,
  TektonismeSubMode,
  VulkanismeSubMode,
} from '../types/geology';
import { EarthLayerFocus } from '../three/phenomenonModels';
import { DiagramTab, Phenomenon3DDiagram } from './Phenomenon3DDiagram';
import { SeismogramChart } from './SeismogramChart';

const EARTH_LAYER_INFO: Record<
  Exclude<EarthLayerFocus, 'all'>,
  { label: string; stats: string; desc: string }
> = {
  kerak: {
    label: '1. Kerak Bumi (Litosfer)',
    stats: 'Tebal 5–70 km · Wujud Padat',
    desc: 'Lapisan terluar tempat kita tinggal (benua & dasar samudra) yang terpecah menjadi lempeng tektonik.',
  },
  mantel: {
    label: '2. Mantel & Astenosfer',
    stats: 'Kedalaman 70–2.900 km · Semi-Plastis (1.000–3.700°C)',
    desc: 'Batuan silikat panas yang mengalami arus konveksi (lihat titik kuning bergerak!) pendorong lempeng kerak.',
  },
  'inti-luar': {
    label: '3. Inti Luar (Outer Core)',
    stats: 'Kedalaman 2.900–5.150 km · Besi-Nikel Cair (~4.500°C)',
    desc: 'Logam cair yang berputar (efek dinamo) menghasilkan medan magnet pelindung Bumi dari radiasi surya.',
  },
  'inti-dalam': {
    label: '4. Inti Dalam (Inner Core)',
    stats: 'Kedalaman 5.150–6.371 km · Besi-Nikel Padat (~5.500°C)',
    desc: 'Pusat Bumi terpanas yang tetap padat karena tekanan gravitasi jutaan atmosfer dari lapisan di atasnya.',
  },
};

interface BottomDockProps {
  mode: GameMode;
  collapsed: boolean;
  onToggleCollapse: () => void;
  // Explorer props
  selectedPhenomenonId: string | null;
  exploredIds: string[];
  onSelectPhenomenon: (id: string) => void;
  explorerView: ExplorerView;
  onChangeExplorerView: (view: ExplorerView) => void;
  processProgress: number;
  onChangeProcessProgress: (val: number) => void;
  autoPlayProcess: boolean;
  onToggleAutoPlayProcess: () => void;
  focusedEarthLayer: EarthLayerFocus;
  onSelectEarthLayer: (layer: EarthLayerFocus) => void;
  // Simulation props
  simState: SimulationState;
  onUpdateSim: (patch: Partial<SimulationState>) => void;
  onTriggerEruption: () => void;
  onTriggerQuake: () => void;
  // Mission props
  missionStage: MissionStage;
  onChangeMissionStage: (stage: MissionStage) => void;
  specimenIdx: number;
  specimenAnswers: Record<string, number>;
  onAnswerSpecimen: (specimenId: string, optionIdx: number) => void;
  onNextSpecimen: () => void;
  quizIdx: number;
  quizAnswers: Record<string, number>;
  onAnswerQuiz: (questionId: string, optionIdx: number) => void;
  onNextQuiz: () => void;
  onOpenSummary: () => void;
  // Narrator props
  narratorStatus: 'idle' | 'loading' | 'speaking' | 'error';
  narratorError: string | null;
  onNarrateCurrent: (contextType: 'phenomenon' | 'simulation' | 'specimen' | 'quiz') => void;
  onStopNarration: () => void;
}

export const BottomDock: React.FC<BottomDockProps> = ({
  mode,
  collapsed,
  onToggleCollapse,
  selectedPhenomenonId,
  exploredIds,
  onSelectPhenomenon,
  explorerView,
  onChangeExplorerView,
  processProgress,
  onChangeProcessProgress,
  autoPlayProcess,
  onToggleAutoPlayProcess,
  focusedEarthLayer,
  onSelectEarthLayer,
  simState,
  onUpdateSim,
  onTriggerEruption,
  onTriggerQuake,
  missionStage,
  onChangeMissionStage,
  specimenIdx,
  specimenAnswers,
  onAnswerSpecimen,
  onNextSpecimen,
  quizIdx,
  quizAnswers,
  onAnswerQuiz,
  onNextQuiz,
  onOpenSummary,
  narratorStatus,
  narratorError,
  onNarrateCurrent,
  onStopNarration,
}) => {
  const [showCompare, setShowCompare] = useState(false);
  const [enlargedDiagram, setEnlargedDiagram] = useState(false);
  const [detailTab, setDetailTab] = useState<DiagramTab>('process');

  const activePhenomenon =
    EXPLORER_TOPICS.find((p) => p.id === selectedPhenomenonId) ?? EXPLORER_TOPICS[0];

  const activeSpecimen = FIELD_SPECIMENS[specimenIdx] ?? FIELD_SPECIMENS[0];
  const specimenChosen = specimenAnswers[activeSpecimen.id];
  const specimenAnswered = specimenChosen !== undefined;

  const activeQuestion = QUIZ_QUESTIONS[quizIdx] ?? QUIZ_QUESTIONS[0];
  const quizChosen = quizAnswers[activeQuestion.id];
  const quizAnswered = quizChosen !== undefined;

  return (
    <div
      className="pointer-events-none fixed bottom-4 left-1/2 z-20 w-[min(980px,94vw)] -translate-x-1/2 flex flex-col items-center"
    >
      {/* Collapse / Expand Toggle Handle */}
      <button
        type="button"
        onClick={onToggleCollapse}
        className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-slate-700/90 bg-[#0c1624]/95 px-3.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:text-white"
      >
        {collapsed ? (
          <>
            <ChevronUp className="h-3.5 w-3.5 text-amber-400" />
            Tampilkan Kontrol (H)
          </>
        ) : (
          <>
            <ChevronDown className="h-3.5 w-3.5 text-amber-400" />
            Sembunyikan Kontrol (H)
          </>
        )}
      </button>

      {/* Main Dock Container (solid dark slate surface, NO backdrop-blur) */}
      {!collapsed && (
        <div className="pointer-events-auto w-full rounded-xl border border-slate-700/90 bg-[#0c1624]/95 p-3.5 shadow-2xl">
          {/* ===============================================================
              MODE 1: PENJELAJAH PENAMPANG BUMI 3D
             =============================================================== */}
          {mode === 'explorer' && (
            <div className="space-y-3">
              {/* 0 (Lapisan Bumi) + 1..7 Phenomenon Quick Selector + View Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1">
                  {EXPLORER_TOPICS.map((p) => {
                    const isActive = activePhenomenon.id === p.id && !showCompare;
                    const isVisited = exploredIds.includes(p.id);
                    const isEndogen = p.force === 'endogen';
                    const isStruktur = p.force === 'struktur';
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setShowCompare(false);
                          onSelectPhenomenon(p.id);
                        }}
                        className={`rounded-md px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                          isActive
                            ? isStruktur
                              ? 'bg-emerald-400 text-slate-950 font-semibold'
                              : isEndogen
                                ? 'bg-amber-500 text-slate-950 font-semibold'
                                : 'bg-sky-500 text-slate-950 font-semibold'
                            : isVisited
                              ? 'border border-slate-700 bg-slate-800/90 text-slate-200 hover:bg-slate-700'
                              : 'border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-white'
                        }`}
                      >
                        <span className="font-mono tabular-nums mr-1">{p.index}.</span>
                        {p.shortLabel.replace(/^\d+\s*·\s*/, '')}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {/* View Mode Switcher: Archipelago / 3D Process / 3D Indonesian Example */}
                  <div className="inline-flex rounded-md border border-slate-700 bg-slate-900 p-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setShowCompare(false);
                        onChangeExplorerView('diorama');
                      }}
                      className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                        explorerView === 'diorama'
                          ? 'bg-slate-700 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Globe2 className="h-3 w-3 text-sky-400" />
                      {activePhenomenon.id === 'lapisan-bumi' ? 'Bumi 3D' : 'Kepulauan'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCompare(false);
                        setDetailTab('process');
                        onChangeExplorerView('process');
                      }}
                      className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                        explorerView === 'process'
                          ? 'bg-amber-500 text-slate-950 font-semibold'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Box className="h-3 w-3" />
                      Proses 3D
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCompare(false);
                        setDetailTab('example');
                        onChangeExplorerView('example');
                      }}
                      className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                        explorerView === 'example'
                          ? 'bg-emerald-500 text-slate-950 font-semibold'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Mountain className="h-3 w-3" />
                      Contoh 3D
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowCompare((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                      showCompare
                        ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                        : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    <ArrowLeftRight className="h-3 w-3" />
                    Endogen vs Eksogen
                  </button>
                </div>
              </div>

              {/* Detail View or Comparison Table */}
              {!showCompare ? (
                <div className="space-y-2.5 border-t border-slate-800 pt-2.5">
                  <div className="grid gap-3 md:grid-cols-12 items-start">
                    {/* Left 8 cols: Topic header, 3 sub-tabs (Mekanisme / Dampak / Contoh RI) */}
                    <div className="md:col-span-8 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span
                              className={`font-semibold ${
                                activePhenomenon.force === 'struktur'
                                  ? 'text-emerald-400'
                                  : activePhenomenon.force === 'endogen'
                                    ? 'text-amber-400'
                                    : 'text-sky-400'
                              }`}
                            >
                              {activePhenomenon.force === 'struktur'
                                ? 'Struktur Dalam Bumi'
                                : activePhenomenon.force === 'endogen'
                                  ? 'Tenaga Endogen'
                                  : 'Tenaga Eksogen'}
                            </span>
                            <span aria-hidden="true" className="text-slate-600">
                              ·
                            </span>
                            <span className="text-slate-400">{activePhenomenon.layerLocation}</span>
                          </div>
                          <h3 className="text-sm font-bold text-white leading-snug mt-0.5">
                            {activePhenomenon.title}
                          </h3>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {/* Detail Content Tabs */}
                          <div className="inline-flex rounded-md border border-slate-700 bg-slate-900 p-0.5 text-[11px]">
                            {(
                              [
                                { id: 'process', label: 'Mekanisme' },
                                { id: 'impact', label: 'Dampak (+/-)' },
                                { id: 'example', label: 'Contoh RI' },
                              ] as Array<{ id: DiagramTab; label: string }>
                            ).map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => setDetailTab(t.id)}
                                className={`rounded px-2 py-0.5 font-medium transition-colors ${
                                  detailTab === t.id
                                    ? 'bg-slate-700 text-white'
                                    : 'text-slate-400 hover:text-slate-200'
                                }`}
                              >
                                {t.label}
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              narratorStatus === 'speaking' || narratorStatus === 'loading'
                                ? onStopNarration()
                                : onNarrateCurrent('phenomenon')
                            }
                            className="inline-flex items-center gap-1 rounded-md border border-sky-400/40 bg-sky-500/15 px-2 py-1 text-[11px] font-semibold text-sky-200 transition-colors hover:bg-sky-500/25"
                          >
                            {narratorStatus === 'loading' ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : narratorStatus === 'speaking' ? (
                              <Square className="h-3 w-3 fill-sky-300" />
                            ) : (
                              <Mic className="h-3 w-3 text-sky-300" />
                            )}
                            {narratorStatus === 'speaking' ? 'Hentikan' : 'Penyiar'}
                          </button>
                        </div>
                      </div>

                      {detailTab === 'process' && (
                        <div className="grid gap-2.5 sm:grid-cols-12">
                          <p className="sm:col-span-7 text-xs leading-relaxed text-slate-300">
                            {activePhenomenon.mechanism}
                          </p>
                          <div className="sm:col-span-5 rounded-lg border border-slate-800 bg-slate-900/75 p-2.5">
                            <div className="text-[11px] font-semibold text-slate-200">
                              Peran Geologis Utama
                            </div>
                            <p className="mt-1 text-[11px] text-slate-300 leading-snug">
                              {activePhenomenon.roleSummary}
                            </p>
                          </div>
                        </div>
                      )}

                      {detailTab === 'impact' && (
                        <div className="space-y-1.5">
                          <p className="text-[11px] text-slate-300">{activePhenomenon.impacts.summary}</p>
                          <div className="grid gap-2 sm:grid-cols-2 text-[11px]">
                            <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 p-2">
                              <div className="font-semibold text-emerald-300">Dampak Positif (+)</div>
                              <ul className="mt-1 space-y-0.5 text-slate-200">
                                {activePhenomenon.impacts.positive.map((item) => (
                                  <li key={item}>· {item}</li>
                                ))}
                              </ul>
                            </div>
                            <div className="rounded-lg border border-rose-500/30 bg-rose-950/30 p-2">
                              <div className="font-semibold text-rose-300">Dampak Negatif (-)</div>
                              <ul className="mt-1 space-y-0.5 text-slate-200">
                                {activePhenomenon.impacts.negative.map((item) => (
                                  <li key={item}>· {item}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}

                      {detailTab === 'example' && (
                        <div className="grid gap-2.5 sm:grid-cols-12">
                          <div className="sm:col-span-6 rounded-lg border border-slate-800 bg-slate-900/75 p-2.5">
                            <div className="text-[11px] font-semibold text-amber-300">
                              Contoh Nyata di Indonesia
                            </div>
                            <ul className="mt-1 space-y-1 text-[11px] text-slate-200">
                              {activePhenomenon.indonesiaExamples.map((ex) => (
                                <li key={ex}>· {ex}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="sm:col-span-6 rounded-lg border border-emerald-500/25 bg-emerald-950/20 p-2.5">
                            <div className="text-[11px] font-semibold text-emerald-300">
                              {activePhenomenon.example3DTitle}
                            </div>
                            <p className="mt-1 text-[11px] text-slate-300 leading-snug">
                              {activePhenomenon.example3DDescription}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right 4 cols: Interactive Visual Diagram Card (Process / Impact / 3D Example) + Live 3D Stage Trigger */}
                    <div className="md:col-span-4 space-y-1.5">
                      <Phenomenon3DDiagram
                        phenomenonId={activePhenomenon.id}
                        title={activePhenomenon.title}
                        visualTab={detailTab}
                        onChangeVisualTab={setDetailTab}
                        impacts={activePhenomenon.impacts}
                        example3DTitle={activePhenomenon.example3DTitle}
                        example3DDescription={activePhenomenon.example3DDescription}
                        onEnlarge={() => setEnlargedDiagram(true)}
                      />
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setDetailTab('process');
                            onChangeExplorerView(
                              explorerView === 'process' ? 'diorama' : 'process',
                            );
                          }}
                          className={`inline-flex items-center justify-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
                            explorerView === 'process'
                              ? 'border-sky-400 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25'
                              : 'border-amber-400/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25'
                          }`}
                        >
                          <Box className="h-3 w-3" />
                          {explorerView === 'process' ? 'Mode Kepulauan' : 'Animasi Proses 3D'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDetailTab('example');
                            onChangeExplorerView(
                              explorerView === 'example' ? 'diorama' : 'example',
                            );
                          }}
                          className={`inline-flex items-center justify-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
                            explorerView === 'example'
                              ? 'border-sky-400 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25'
                              : 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                          }`}
                        >
                          <Mountain className="h-3 w-3" />
                          {explorerView === 'example' ? 'Tutup Contoh 3D' : 'Buka Contoh 3D'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Process Formation Scrubber when Process 3D or Lapisan Bumi 3D is active */}
                  {(explorerView === 'process' ||
                    (explorerView === 'diorama' && activePhenomenon.id === 'lapisan-bumi')) && (
                    <div className="space-y-1.5 rounded-lg border border-amber-500/30 bg-slate-900/85 px-3 py-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={onToggleAutoPlayProcess}
                          className="inline-flex items-center gap-1 rounded bg-amber-500 px-2.5 py-1 text-[11px] font-semibold text-slate-950 hover:bg-amber-400"
                        >
                          {autoPlayProcess ? (
                            <>
                              <Pause className="h-3 w-3" />
                              Jeda
                            </>
                          ) : (
                            <>
                              <Play className="h-3 w-3" />
                              Putar
                            </>
                          )}
                        </button>
                        <span className="text-xs font-medium text-slate-300">
                          {activePhenomenon.id === 'lapisan-bumi'
                            ? 'Animasi Belah & Pisahkan Lapisan 3D'
                            : 'Tahap Pembentukan 3D'}
                        </span>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={Math.round(processProgress * 100)}
                          onChange={(e) => onChangeProcessProgress(Number(e.target.value) / 100)}
                          className="geo-slider flex-1 min-w-[140px]"
                        />
                        <span className="font-mono text-xs text-amber-300 tabular-nums w-10 text-right">
                          {Math.round(processProgress * 100)}%
                        </span>
                      </div>

                      {activePhenomenon.id === 'lapisan-bumi' && (
                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-1.5">
                          <div className="flex flex-wrap items-center gap-1">
                            {(
                              [
                                { id: 'all', label: 'Semua Lapisan' },
                                { id: 'kerak', label: '1. Kerak' },
                                { id: 'mantel', label: '2. Mantel' },
                                { id: 'inti-luar', label: '3. Inti Luar' },
                                { id: 'inti-dalam', label: '4. Inti Dalam' },
                              ] as Array<{ id: EarthLayerFocus; label: string }>
                            ).map((layerBtn) => (
                              <button
                                key={layerBtn.id}
                                type="button"
                                onClick={() => onSelectEarthLayer(layerBtn.id)}
                                className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                                  focusedEarthLayer === layerBtn.id
                                    ? 'bg-emerald-400 text-slate-950 font-semibold'
                                    : 'border border-slate-700 bg-slate-800/80 text-slate-300 hover:text-white'
                                }`}
                              >
                                {layerBtn.label}
                              </button>
                            ))}
                          </div>
                          {focusedEarthLayer !== 'all' ? (
                            <span className="text-[11px] text-amber-200">
                              <strong>{EARTH_LAYER_INFO[focusedEarthLayer].stats}:</strong>{' '}
                              {EARTH_LAYER_INFO[focusedEarthLayer].desc}
                            </span>
                          ) : (
                            <span className="text-[11px] text-slate-400">
                              Klik label pada bola bumi 3D atau tombol lapisan di kiri untuk sorot detail tiap lapisan.
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="max-h-48 overflow-y-auto custom-scroll border-t border-slate-800 pt-2">
                  <table className="w-full text-left text-xs">
                    <thead className="text-slate-400">
                      <tr>
                        <th className="py-1.5 pr-3 font-semibold">Aspek</th>
                        <th className="py-1.5 pr-3 font-semibold text-amber-300">Tenaga Endogen</th>
                        <th className="py-1.5 font-semibold text-sky-300">Tenaga Eksogen</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 text-slate-200">
                      {ENDOGEN_VS_EKSOGEN_COMPARISON.map((row) => (
                        <tr key={row.aspek}>
                          <td className="py-1.5 pr-3 font-medium text-white">{row.aspek}</td>
                          <td className="py-1.5 pr-3 text-slate-300">{row.endogen}</td>
                          <td className="py-1.5 text-slate-300">{row.eksogen}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ===============================================================
              MODE 2: LABORATORIUM SIMULASI 3D
             =============================================================== */}
          {mode === 'simulation' && (
            <div className="space-y-3">
              {/* 5 Lab Categories */}
              <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800 pb-2.5">
                {(
                  [
                    { id: 'tektonisme', label: 'Tektonisme', icon: Layers, force: 'Endogen' },
                    { id: 'vulkanisme', label: 'Vulkanisme', icon: Flame, force: 'Endogen' },
                    { id: 'seisme', label: 'Seisme', icon: Activity, force: 'Endogen' },
                    { id: 'pelapukan_erosi', label: 'Pelapukan & Erosi', icon: Wind, force: 'Eksogen' },
                    { id: 'sedimentasi', label: 'Sedimentasi', icon: Waves, force: 'Eksogen' },
                  ] as Array<{
                    id: SimCategory;
                    label: string;
                    icon: React.FC<{ className?: string }>;
                    force: string;
                  }>
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = simState.category === tab.id;
                  const isEndo = tab.force === 'Endogen';
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onUpdateSim({ category: tab.id })}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? isEndo
                            ? 'bg-amber-500 text-slate-950 font-semibold'
                            : 'bg-sky-500 text-slate-950 font-semibold'
                          : 'border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() =>
                    narratorStatus === 'speaking' || narratorStatus === 'loading'
                      ? onStopNarration()
                      : onNarrateCurrent('simulation')
                  }
                  className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-sky-400/40 bg-sky-500/15 px-2.5 py-1.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25 whitespace-nowrap"
                >
                  {narratorStatus === 'loading' ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : narratorStatus === 'speaking' ? (
                    <Square className="h-3 w-3 fill-sky-300" />
                  ) : (
                    <Mic className="h-3.5 w-3.5 text-sky-300" />
                  )}
                  {narratorStatus === 'speaking' ? 'Hentikan' : 'Narasi Penyiar'}
                </button>
              </div>

              {/* Dynamic Lab Controls */}
              {simState.category === 'tektonisme' && (
                <div className="grid gap-3 md:grid-cols-12 items-center">
                  <div className="md:col-span-5 space-y-2">
                    <div className="text-xs font-medium text-slate-400">Varian Tektonisme</div>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          { id: 'lipatan', label: 'Lipatan (Antiklinal-Sinklinal)' },
                          { id: 'patahan', label: 'Patahan (Horst-Graben)' },
                          { id: 'epirogenetik', label: 'Epirogenetik (+/-)' },
                        ] as Array<{ id: TektonismeSubMode; label: string }>
                      ).map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => onUpdateSim({ tektonismeSubMode: sub.id })}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                            simState.tektonismeSubMode === sub.id
                              ? 'bg-amber-500/20 border border-amber-400 text-amber-200'
                              : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-7 grid gap-3 sm:grid-cols-2">
                    <label className="block space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300">Gaya Tekanan</span>
                        <span className="font-mono text-amber-300 tabular-nums">
                          {simState.tectonicForce} MPa
                        </span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={100}
                        value={simState.tectonicForce}
                        onChange={(e) => onUpdateSim({ tectonicForce: Number(e.target.value) })}
                        className="geo-slider w-full"
                      />
                    </label>

                    {simState.tektonismeSubMode !== 'epirogenetik' ? (
                      <label className="block space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-300">Plastisitas Batuan</span>
                          <span className="font-mono text-amber-300 tabular-nums">
                            {simState.rockPlasticity}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min={5}
                          max={100}
                          value={simState.rockPlasticity}
                          onChange={(e) => onUpdateSim({ rockPlasticity: Number(e.target.value) })}
                          className="geo-slider w-full"
                        />
                      </label>
                    ) : (
                      <div className="space-y-1">
                        <div className="text-xs text-slate-300">Arah Gerak Vertikal Luas</div>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => onUpdateSim({ epiroDirection: 'positif' })}
                            className={`flex-1 rounded px-2 py-1 text-xs font-medium border ${
                              simState.epiroDirection === 'positif'
                                ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                                : 'border-slate-700 bg-slate-900 text-slate-300'
                            }`}
                          >
                            Positif (Daratan Naik)
                          </button>
                          <button
                            type="button"
                            onClick={() => onUpdateSim({ epiroDirection: 'negatif' })}
                            className={`flex-1 rounded px-2 py-1 text-xs font-medium border ${
                              simState.epiroDirection === 'negatif'
                                ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                                : 'border-slate-700 bg-slate-900 text-slate-300'
                            }`}
                          >
                            Negatif (Daratan Turun)
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {simState.category === 'vulkanisme' && (
                <div className="grid gap-3 md:grid-cols-12 items-center">
                  <div className="md:col-span-5 space-y-2">
                    <div className="text-xs font-medium text-slate-400">
                      Tipe Intrusi &amp; Gunung Api
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          { id: 'intrusi', label: 'Intrusi (Lakolit & Sill)' },
                          { id: 'strato', label: 'Gunung Strato' },
                          { id: 'perisai', label: 'Gunung Perisai' },
                        ] as Array<{ id: VulkanismeSubMode; label: string }>
                      ).map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => onUpdateSim({ vulkanismeSubMode: sub.id })}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                            simState.vulkanismeSubMode === sub.id
                              ? 'bg-amber-500/20 border border-amber-400 text-amber-200'
                              : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-5 grid gap-2.5 sm:grid-cols-2">
                    <label className="block space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300">Tekanan Gas Magma</span>
                        <span className="font-mono text-amber-300 tabular-nums">
                          {simState.magmaPressure} MPa
                        </span>
                      </div>
                      <input
                        type="range"
                        min={15}
                        max={100}
                        value={simState.magmaPressure}
                        onChange={(e) => onUpdateSim({ magmaPressure: Number(e.target.value) })}
                        className="geo-slider w-full"
                      />
                    </label>
                    <label className="block space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300">Kadar Silika (SiO₂)</span>
                        <span className="font-mono text-amber-300 tabular-nums">
                          {simState.silicaViscosity}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={20}
                        max={85}
                        value={simState.silicaViscosity}
                        onChange={(e) => onUpdateSim({ silicaViscosity: Number(e.target.value) })}
                        className="geo-slider w-full"
                      />
                    </label>
                  </div>

                  <div className="md:col-span-2 flex justify-end">
                    <button
                      type="button"
                      onClick={onTriggerEruption}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-500"
                    >
                      <Flame className="h-3.5 w-3.5" />
                      Picu Erupsi
                    </button>
                  </div>
                </div>
              )}

              {simState.category === 'seisme' && (
                <div className="grid gap-3 md:grid-cols-12 items-center">
                  <div className="md:col-span-5 space-y-2.5">
                    <div className="grid grid-cols-2 gap-2.5">
                      <label className="block space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-300">Hiposentrum</span>
                          <span className="font-mono text-amber-300 tabular-nums">
                            {simState.hypocenterDepth} km
                          </span>
                        </div>
                        <input
                          type="range"
                          min={10}
                          max={300}
                          step={5}
                          value={simState.hypocenterDepth}
                          onChange={(e) =>
                            onUpdateSim({ hypocenterDepth: Number(e.target.value) })
                          }
                          className="geo-slider w-full"
                        />
                      </label>
                      <label className="block space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-300">Magnitudo</span>
                          <span className="font-mono text-rose-300 tabular-nums">
                            {simState.magnitudeMw.toFixed(1)} Mw
                          </span>
                        </div>
                        <input
                          type="range"
                          min={4.0}
                          max={8.5}
                          step={0.1}
                          value={simState.magnitudeMw}
                          onChange={(e) => onUpdateSim({ magnitudeMw: Number(e.target.value) })}
                          className="geo-slider w-full"
                        />
                      </label>
                    </div>
                    <button
                      type="button"
                      onClick={onTriggerQuake}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-500"
                    >
                      <Activity className="h-3.5 w-3.5" />
                      Picu Gelombang Gempa ke Episentrum
                    </button>
                  </div>

                  <div className="md:col-span-7">
                    <SeismogramChart
                      hypocenterDepth={simState.hypocenterDepth}
                      magnitudeMw={simState.magnitudeMw}
                      quakeTriggerCount={simState.quakeTriggerCount}
                    />
                  </div>
                </div>
              )}

              {simState.category === 'pelapukan_erosi' && (
                <div className="grid gap-3 md:grid-cols-12 items-center">
                  <div className="md:col-span-6 space-y-2">
                    <div className="text-xs font-medium text-slate-400">
                      Agen Pelapukan &amp; Erosi
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          { id: 'ablasi', label: 'Ablasi (Sungai)' },
                          { id: 'abrasi', label: 'Abrasi (Ombak)' },
                          { id: 'deflasi', label: 'Deflasi (Batu Jamur)' },
                          { id: 'pelapukan', label: 'Pelapukan Batuan' },
                        ] as Array<{ id: PelapukanErosiSubMode; label: string }>
                      ).map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => onUpdateSim({ erosionSubMode: sub.id })}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                            simState.erosionSubMode === sub.id
                              ? 'bg-sky-500/20 border border-sky-400 text-sky-200'
                              : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-6 grid gap-3 sm:grid-cols-2">
                    <label className="block space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300">Intensitas Agen</span>
                        <span className="font-mono text-sky-300 tabular-nums">
                          {simState.agentIntensity}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={100}
                        value={simState.agentIntensity}
                        onChange={(e) => onUpdateSim({ agentIntensity: Number(e.target.value) })}
                        className="geo-slider cyan-slider w-full"
                      />
                    </label>
                    <label className="block space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300">Durasi Proses</span>
                        <span className="font-mono text-sky-300 tabular-nums">
                          {simState.erosionDuration} rb thn
                        </span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={100}
                        value={simState.erosionDuration}
                        onChange={(e) => onUpdateSim({ erosionDuration: Number(e.target.value) })}
                        className="geo-slider cyan-slider w-full"
                      />
                    </label>
                  </div>
                </div>
              )}

              {simState.category === 'sedimentasi' && (
                <div className="grid gap-3 md:grid-cols-12 items-center">
                  <div className="md:col-span-5 space-y-2">
                    <div className="text-xs font-medium text-slate-400">
                      Bentang Alam Hasil Sedimentasi
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          { id: 'delta', label: 'Delta (Fluvial)' },
                          { id: 'tombolo', label: 'Tombolo (Marine)' },
                          { id: 'gumuk_pasir', label: 'Gumuk Pasir (Aeolis)' },
                        ] as Array<{ id: SedimentasiSubMode; label: string }>
                      ).map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => onUpdateSim({ sedimentSubMode: sub.id })}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                            simState.sedimentSubMode === sub.id
                              ? 'bg-sky-500/20 border border-sky-400 text-sky-200'
                              : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-7 grid gap-2.5 sm:grid-cols-3">
                    <label className="block space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300">Suplai Sedimen</span>
                        <span className="font-mono text-sky-300 tabular-nums">
                          {simState.sedimentSupply}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={simState.sedimentSupply}
                        onChange={(e) => onUpdateSim({ sedimentSupply: Number(e.target.value) })}
                        className="geo-slider cyan-slider w-full"
                      />
                    </label>
                    <label className="block space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300">Energi Arus/Angin</span>
                        <span className="font-mono text-sky-300 tabular-nums">
                          {simState.transportEnergy}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={simState.transportEnergy}
                        onChange={(e) => onUpdateSim({ transportEnergy: Number(e.target.value) })}
                        className="geo-slider cyan-slider w-full"
                      />
                    </label>
                    <label className="block space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300">Waktu Endapan</span>
                        <span className="font-mono text-sky-300 tabular-nums">
                          {simState.depositionTime} rb thn
                        </span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={simState.depositionTime}
                        onChange={(e) => onUpdateSim({ depositionTime: Number(e.target.value) })}
                        className="geo-slider cyan-slider w-full"
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ===============================================================
              MODE 3: MISI IDENTIFIKASI LAPANGAN 3D & EVALUASI AKHIR
             =============================================================== */}
          {mode === 'mission' && (
            <div className="space-y-3">
              {/* Sub-stage Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onChangeMissionStage('field')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                      missionStage === 'field'
                        ? 'bg-emerald-500 text-slate-950 font-semibold'
                        : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Mountain className="h-3.5 w-3.5" />
                    Identifikasi Lapangan 3D ({Object.keys(specimenAnswers).length}/6)
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeMissionStage('quiz')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                      missionStage === 'quiz'
                        ? 'bg-emerald-500 text-slate-950 font-semibold'
                        : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
                    }`}
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    Kuis Evaluasi Akhir ({Object.keys(quizAnswers).length}/8)
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      narratorStatus === 'speaking' || narratorStatus === 'loading'
                        ? onStopNarration()
                        : onNarrateCurrent(missionStage === 'field' ? 'specimen' : 'quiz')
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/40 bg-sky-500/15 px-2.5 py-1 text-[11px] font-semibold text-sky-200 transition-colors hover:bg-sky-500/25"
                  >
                    {narratorStatus === 'loading' ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : narratorStatus === 'speaking' ? (
                      <Square className="h-3 w-3 fill-sky-300" />
                    ) : (
                      <Mic className="h-3 w-3 text-sky-300" />
                    )}
                    {narratorStatus === 'speaking' ? 'Hentikan' : 'Bacakan Penyiar'}
                  </button>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {missionStage === 'field'
                      ? `Spesimen ${specimenIdx + 1} dari 6 · Putar 360° untuk inspeksi`
                      : `Butir ${quizIdx + 1} dari 8`}
                  </span>
                </div>
              </div>

              {/* Stage A: 6 3D Field Specimens */}
              {missionStage === 'field' && (
                <div className="grid gap-3 md:grid-cols-12">
                  <div className="md:col-span-5 space-y-1.5">
                    <div className="text-xs text-emerald-300 font-medium">
                      {activeSpecimen.regionHint}
                    </div>
                    <h3 className="text-sm font-bold text-white">{activeSpecimen.title}</h3>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {activeSpecimen.clues.map((c, i) => (
                        <li key={i}>· {c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-7 space-y-2">
                    <div className="grid gap-1.5 sm:grid-cols-2">
                      {activeSpecimen.options.map((opt, idx) => {
                        const isChosen = specimenChosen === idx;
                        const isCorrect = idx === activeSpecimen.correctIndex;
                        let style =
                          'border-slate-700 bg-slate-900/90 text-slate-200 hover:border-slate-500';
                        if (specimenAnswered) {
                          if (isCorrect) {
                            style = 'border-emerald-400 bg-emerald-500/20 text-emerald-200 font-semibold';
                          } else if (isChosen) {
                            style = 'border-rose-400 bg-rose-500/20 text-rose-200';
                          } else {
                            style = 'border-slate-800 bg-slate-900/40 text-slate-500';
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={specimenAnswered}
                            onClick={() => onAnswerSpecimen(activeSpecimen.id, idx)}
                            className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {specimenAnswered && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-700 bg-slate-900/85 px-3 py-2 text-xs">
                        <div className="flex items-start gap-2 max-w-xl">
                          {specimenChosen === activeSpecimen.correctIndex ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                          ) : (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                          )}
                          <span className="text-slate-200">
                            {activeSpecimen.explanation}{' '}
                            <strong className="text-amber-300">
                              ({activeSpecimen.indonesiaExample})
                            </strong>
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={
                            specimenIdx < FIELD_SPECIMENS.length - 1
                              ? onNextSpecimen
                              : () => onChangeMissionStage('quiz')
                          }
                          className="rounded-md bg-emerald-500 px-3 py-1.5 font-semibold text-slate-950 hover:bg-emerald-400 whitespace-nowrap"
                        >
                          {specimenIdx < FIELD_SPECIMENS.length - 1
                            ? 'Spesimen Berikutnya →'
                            : 'Lanjut ke Kuis 8 Butir →'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Stage B: 8 Final Evaluation Quiz Items */}
              {missionStage === 'quiz' && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-sky-300">
                      Topik: {activeQuestion.topic}
                    </span>
                    <span className="font-mono text-slate-400 tabular-nums">
                      Nomor {activeQuestion.number} / 8
                    </span>
                  </div>
                  <p className="text-sm font-medium text-white">{activeQuestion.question}</p>

                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {activeQuestion.options.map((opt, idx) => {
                      const isChosen = quizChosen === idx;
                      const isCorrect = idx === activeQuestion.correctIndex;
                      let style =
                        'border-slate-700 bg-slate-900/90 text-slate-200 hover:border-slate-500';
                      if (quizAnswered) {
                        if (isCorrect) {
                          style = 'border-emerald-400 bg-emerald-500/20 text-emerald-200 font-semibold';
                        } else if (isChosen) {
                          style = 'border-rose-400 bg-rose-500/20 text-rose-200';
                        } else {
                          style = 'border-slate-800 bg-slate-900/40 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={quizAnswered}
                          onClick={() => onAnswerQuiz(activeQuestion.id, idx)}
                          className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {quizAnswered && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-700 bg-slate-900/85 px-3 py-2 text-xs">
                      <div className="flex items-start gap-2 max-w-2xl">
                        {quizChosen === activeQuestion.correctIndex ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                        ) : (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                        )}
                        <span className="text-slate-200">{activeQuestion.explanation}</span>
                      </div>
                      <button
                        type="button"
                        onClick={
                          quizIdx < QUIZ_QUESTIONS.length - 1 ? onNextQuiz : onOpenSummary
                        }
                        className="rounded-md bg-emerald-500 px-3 py-1.5 font-semibold text-slate-950 hover:bg-emerald-400 whitespace-nowrap"
                      >
                        {quizIdx < QUIZ_QUESTIONS.length - 1
                          ? 'Butir Berikutnya →'
                          : 'Lihat Ringkasan Evaluasi →'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {narratorError && (
            <div className="mt-2 rounded border border-rose-500/40 bg-rose-950/50 px-3 py-1.5 text-xs text-rose-200">
              {narratorError}
            </div>
          )}
        </div>
      )}

      {/* Enlarged 3D Cutaway Diagram Modal */}
      {enlargedDiagram && mode === 'explorer' && (
        <Phenomenon3DDiagram
          enlarged
          phenomenonId={activePhenomenon.id}
          title={activePhenomenon.title}
          visualTab={detailTab}
          onChangeVisualTab={setDetailTab}
          impacts={activePhenomenon.impacts}
          example3DTitle={activePhenomenon.example3DTitle}
          example3DDescription={activePhenomenon.example3DDescription}
          onCloseEnlarge={() => setEnlargedDiagram(false)}
        />
      )}
    </div>
  );
};
