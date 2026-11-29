import React, { useState } from 'react';
import {
  Activity,
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Flame,
  HelpCircle,
  Layers,
  Mountain,
  Waves,
  Wind,
  XCircle,
} from 'lucide-react';
import {
  DIORAMA_PHENOMENA,
  ENDOGEN_VS_EKSOGEN_COMPARISON,
  FIELD_SPECIMENS,
  QUIZ_QUESTIONS,
} from '../data/geologyData';
import {
  GameMode,
  MissionStage,
  PelapukanErosiSubMode,
  SedimentasiSubMode,
  SimCategory,
  SimulationState,
  TektonismeSubMode,
  VulkanismeSubMode,
} from '../types/geology';
import { SeismogramChart } from './SeismogramChart';

interface BottomDockProps {
  mode: GameMode;
  collapsed: boolean;
  onToggleCollapse: () => void;
  // Explorer props
  selectedPhenomenonId: string | null;
  exploredIds: string[];
  onSelectPhenomenon: (id: string) => void;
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
}

export const BottomDock: React.FC<BottomDockProps> = ({
  mode,
  collapsed,
  onToggleCollapse,
  selectedPhenomenonId,
  exploredIds,
  onSelectPhenomenon,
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
}) => {
  const [showCompare, setShowCompare] = useState(false);

  const activePhenomenon =
    DIORAMA_PHENOMENA.find((p) => p.id === selectedPhenomenonId) ?? DIORAMA_PHENOMENA[0];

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
              {/* 7 Phenomenon Quick Selector + Compare Button */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1">
                  {DIORAMA_PHENOMENA.map((p) => {
                    const isActive = activePhenomenon.id === p.id && !showCompare;
                    const isVisited = exploredIds.includes(p.id);
                    const isEndogen = p.force === 'endogen';
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setShowCompare(false);
                          onSelectPhenomenon(p.id);
                        }}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                          isActive
                            ? isEndogen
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

                <button
                  type="button"
                  onClick={() => setShowCompare((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                    showCompare
                      ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                      : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                  Bandingkan Endogen vs Eksogen
                </button>
              </div>

              {/* Detail View or Comparison Table */}
              {!showCompare ? (
                <div className="grid gap-3 border-t border-slate-800 pt-3 md:grid-cols-12">
                  <div className="md:col-span-7 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`font-semibold ${
                          activePhenomenon.force === 'endogen' ? 'text-amber-400' : 'text-sky-400'
                        }`}
                      >
                        {activePhenomenon.force === 'endogen' ? 'Tenaga Endogen' : 'Tenaga Eksogen'}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span className="text-slate-400">{activePhenomenon.layerLocation}</span>
                    </div>
                    <h3 className="text-base font-bold text-white">{activePhenomenon.title}</h3>
                    <p className="text-xs leading-relaxed text-slate-300">
                      {activePhenomenon.mechanism}
                    </p>
                  </div>

                  <div className="md:col-span-5 rounded-lg border border-slate-800 bg-slate-900/75 p-3">
                    <div className="text-xs font-semibold text-slate-200">
                      Peran &amp; Contoh di Indonesia
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{activePhenomenon.roleSummary}</p>
                    <ul className="mt-2 space-y-1 text-xs text-amber-200">
                      {activePhenomenon.indonesiaExamples.map((ex) => (
                        <li key={ex} className="truncate">
                          · {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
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

                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {missionStage === 'field'
                    ? `Spesimen ${specimenIdx + 1} dari 6 · Putar 360° untuk inspeksi`
                    : `Butir ${quizIdx + 1} dari 8`}
                </span>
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
        </div>
      )}
    </div>
  );
};
