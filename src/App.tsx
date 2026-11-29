/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BROADCASTER_STYLE,
  buildPhenomenonBroadcast,
  buildQuizBroadcast,
  buildSimulationBroadcast,
  buildSpecimenBroadcast,
  TITLE_INTRO_SCRIPT,
} from './audio/broadcastScripts';
import { narratorEngine } from './audio/narratorEngine';
import { soundEngine } from './audio/soundEngine';
import { BottomDock } from './components/BottomDock';
import { TeacherKitModal } from './components/TeacherKitModal';
import { TitleScreen } from './components/TitleScreen';
import { TopHud } from './components/TopHud';
import { VictoryModal } from './components/VictoryModal';
import { EXPLORER_TOPICS, FIELD_SPECIMENS, QUIZ_QUESTIONS } from './data/geologyData';
import { GeoCanvas } from './three/GeoCanvas';
import { EarthLayerFocus } from './three/phenomenonModels';
import { AppScreen, ExplorerView, GameMode, MissionStage, SimulationState } from './types/geology';

const INITIAL_SIM_STATE: SimulationState = {
  category: 'tektonisme',
  tektonismeSubMode: 'lipatan',
  tectonicForce: 62,
  rockPlasticity: 72,
  epiroDirection: 'positif',
  vulkanismeSubMode: 'strato',
  magmaPressure: 68,
  silicaViscosity: 70,
  intrusionDepth: 45,
  eruptionTriggerCount: 0,
  hypocenterDepth: 45,
  magnitudeMw: 6.8,
  faultType: 'naik',
  quakeTriggerCount: 0,
  erosionSubMode: 'deflasi',
  agentIntensity: 68,
  erosionDuration: 65,
  sedimentSubMode: 'delta',
  sedimentSupply: 72,
  transportEnergy: 60,
  depositionTime: 70,
};

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('title');
  const [mode, setMode] = useState<GameMode>('explorer');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [muted, setMuted] = useState(false);
  const [autoNarrate, setAutoNarrate] = useState(true);
  const [narratorStatus, setNarratorStatus] = useState<'idle' | 'loading' | 'speaking' | 'error'>('idle');
  const [narratorError, setNarratorError] = useState<string | null>(null);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [victoryOpen, setVictoryOpen] = useState(false);
  const [cameraResetTick, setCameraResetTick] = useState(0);

  useEffect(() => {
    return narratorEngine.subscribe((status, err) => {
      setNarratorStatus(status);
      setNarratorError(err);
    });
  }, []);

  // Explorer state (0 = Lapisan Bumi, followed by 1..7)
  const [selectedPhenomenonId, setSelectedPhenomenonId] = useState<string | null>(
    EXPLORER_TOPICS[0].id,
  );
  const [exploredIds, setExploredIds] = useState<string[]>([EXPLORER_TOPICS[0].id]);
  const [explorerView, setExplorerView] = useState<ExplorerView>('diorama');
  const [processProgress, setProcessProgress] = useState<number>(0.45);
  const [autoPlayProcess, setAutoPlayProcess] = useState<boolean>(true);
  const [focusedEarthLayer, setFocusedEarthLayer] = useState<EarthLayerFocus>('all');
  const processDirRef = useRef<1 | -1>(1);

  useEffect(() => {
    const isAnimatingProcess =
      screen === 'playing' &&
      mode === 'explorer' &&
      autoPlayProcess &&
      (explorerView === 'process' ||
        (explorerView === 'diorama' && selectedPhenomenonId === 'lapisan-bumi'));

    if (!isAnimatingProcess) {
      return;
    }
    let last = performance.now();
    let rafId = 0;
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      setProcessProgress((prev) => {
        const next = prev + dt * 0.22 * processDirRef.current;
        if (next >= 0.98) {
          processDirRef.current = -1;
          return 0.98;
        }
        if (next <= 0.05) {
          processDirRef.current = 1;
          return 0.05;
        }
        return next;
      });
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [screen, mode, explorerView, selectedPhenomenonId, autoPlayProcess]);

  // Simulation Lab state
  const [simState, setSimState] = useState<SimulationState>(INITIAL_SIM_STATE);

  // Mission & Quiz state
  const [missionStage, setMissionStage] = useState<MissionStage>('field');
  const [specimenIdx, setSpecimenIdx] = useState(0);
  const [specimenAnswers, setSpecimenAnswers] = useState<Record<string, number>>({});
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  // Calculate total score
  const specimenCorrectCount = FIELD_SPECIMENS.reduce(
    (acc, sp) => (specimenAnswers[sp.id] === sp.correctIndex ? acc + 1 : acc),
    0,
  );
  const quizCorrectCount = QUIZ_QUESTIONS.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0,
  );
  const score =
    exploredIds.length * 15 + specimenCorrectCount * 50 + quizCorrectCount * 50;

  const handleStart = useCallback((initialMode: GameMode = 'explorer') => {
    soundEngine.playClick();
    narratorEngine.stop();
    setMode(initialMode);
    setScreen('playing');
    setDockCollapsed(false);
  }, []);

  const handleChangeMode = useCallback((nextMode: GameMode) => {
    soundEngine.playClick();
    narratorEngine.stop();
    setMode(nextMode);
    setDockCollapsed(false);
  }, []);

  const handleSelectPhenomenon = useCallback(
    (id: string) => {
      const found = EXPLORER_TOPICS.find((p) => p.id === id);
      if (!found) return;
      soundEngine.playPinSelect(found.force !== 'eksogen');
      setSelectedPhenomenonId(id);
      setDockCollapsed(false);
      setExploredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      if (explorerView === 'process' || id === 'lapisan-bumi') {
        setProcessProgress(0.12);
        setAutoPlayProcess(true);
      }
      if (autoNarrate) {
        void narratorEngine.speak(buildPhenomenonBroadcast(found), BROADCASTER_STYLE);
      }
    },
    [autoNarrate, explorerView],
  );

  const handleUpdateSim = useCallback((patch: Partial<SimulationState>) => {
    if (patch.category || patch.tektonismeSubMode || patch.vulkanismeSubMode || patch.erosionSubMode || patch.sedimentSubMode) {
      soundEngine.playClick();
    }
    setSimState((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleTriggerEruption = useCallback(() => {
    setSimState((prev) => {
      const explosive = prev.vulkanismeSubMode !== 'perisai';
      soundEngine.playEruption(explosive);
      return { ...prev, eruptionTriggerCount: prev.eruptionTriggerCount + 1 };
    });
  }, []);

  const handleTriggerQuake = useCallback(() => {
    setSimState((prev) => {
      soundEngine.playQuake(prev.magnitudeMw);
      return { ...prev, quakeTriggerCount: prev.quakeTriggerCount + 1 };
    });
  }, []);

  const handleAnswerSpecimen = useCallback(
    (specimenId: string, optionIdx: number) => {
      const sp = FIELD_SPECIMENS.find((item) => item.id === specimenId);
      if (!sp) return;
      const isRight = optionIdx === sp.correctIndex;
      if (isRight) {
        soundEngine.playCorrect();
      } else {
        soundEngine.playWrong();
      }
      setSpecimenAnswers((prev) => ({ ...prev, [specimenId]: optionIdx }));
      if (autoNarrate) {
        const prefix = isRight ? 'Tepat sekali! ' : 'Belum tepat. ';
        void narratorEngine.speak(
          `${prefix}${sp.explanation} Contoh nyatanya adalah ${sp.indonesiaExample}.`,
          BROADCASTER_STYLE,
        );
      }
    },
    [autoNarrate],
  );

  const handleNextSpecimen = useCallback(() => {
    soundEngine.playClick();
    narratorEngine.stop();
    setSpecimenIdx((prev) => Math.min(FIELD_SPECIMENS.length - 1, prev + 1));
  }, []);

  const handleAnswerQuiz = useCallback(
    (questionId: string, optionIdx: number) => {
      const q = QUIZ_QUESTIONS.find((item) => item.id === questionId);
      if (!q) return;
      const isRight = optionIdx === q.correctIndex;
      if (isRight) {
        soundEngine.playCorrect();
      } else {
        soundEngine.playWrong();
      }
      setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
      if (autoNarrate) {
        const prefix = isRight ? 'Jawaban Anda benar! ' : 'Kurang tepat. ';
        void narratorEngine.speak(`${prefix}${q.explanation}`, BROADCASTER_STYLE);
      }
    },
    [autoNarrate],
  );

  const handleNextQuiz = useCallback(() => {
    soundEngine.playClick();
    narratorEngine.stop();
    setQuizIdx((prev) => Math.min(QUIZ_QUESTIONS.length - 1, prev + 1));
  }, []);

  const handleOpenSummary = useCallback(() => {
    soundEngine.playVictory();
    narratorEngine.stop();
    setVictoryOpen(true);
  }, []);

  const handleReplayMission = useCallback(() => {
    soundEngine.playClick();
    narratorEngine.stop();
    setSpecimenAnswers({});
    setQuizAnswers({});
    setSpecimenIdx(0);
    setQuizIdx(0);
    setMissionStage('field');
    setVictoryOpen(false);
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      narratorEngine.setMuted(next);
      return next;
    });
  }, []);

  const handleToggleAutoNarrate = useCallback(() => {
    setAutoNarrate((prev) => {
      const next = !prev;
      if (!next) {
        narratorEngine.stop();
      }
      return next;
    });
  }, []);

  const handleNarrateCurrent = useCallback(
    (contextType: 'phenomenon' | 'simulation' | 'specimen' | 'quiz') => {
      if (muted) {
        setMuted(false);
        soundEngine.setMuted(false);
        narratorEngine.setMuted(false);
      }
      if (contextType === 'phenomenon') {
        const p =
          EXPLORER_TOPICS.find((item) => item.id === selectedPhenomenonId) ??
          EXPLORER_TOPICS[0];
        void narratorEngine.speak(buildPhenomenonBroadcast(p), BROADCASTER_STYLE);
      } else if (contextType === 'simulation') {
        void narratorEngine.speak(buildSimulationBroadcast(simState), BROADCASTER_STYLE);
      } else if (contextType === 'specimen') {
        const sp = FIELD_SPECIMENS[specimenIdx] ?? FIELD_SPECIMENS[0];
        void narratorEngine.speak(buildSpecimenBroadcast(sp), BROADCASTER_STYLE);
      } else if (contextType === 'quiz') {
        const q = QUIZ_QUESTIONS[quizIdx] ?? QUIZ_QUESTIONS[0];
        void narratorEngine.speak(buildQuizBroadcast(q), BROADCASTER_STYLE);
      }
    },
    [muted, selectedPhenomenonId, simState, specimenIdx, quizIdx],
  );

  // Global keyboard shortcuts (H = toggle dock, M = mute, 1-3 = switch mode, Esc = close modal)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'Escape') {
        setTeacherOpen(false);
        setVictoryOpen(false);
        return;
      }
      if (e.key === 'm' || e.key === 'M') {
        handleToggleMute();
        return;
      }
      if (screen !== 'playing' || teacherOpen || victoryOpen) return;
      if (e.key === 'h' || e.key === 'H') {
        setDockCollapsed((v) => !v);
      } else if (e.key === '1') {
        handleChangeMode('explorer');
      } else if (e.key === '2') {
        handleChangeMode('simulation');
      } else if (e.key === '3') {
        handleChangeMode('mission');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, teacherOpen, victoryOpen, handleToggleMute, handleChangeMode]);

  const activeSpecimenId = FIELD_SPECIMENS[specimenIdx]?.id ?? FIELD_SPECIMENS[0].id;

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#09111c] select-none">
      {/* Full-Viewport 3D WebGL Scene */}
      <GeoCanvas
        screen={screen}
        mode={mode}
        explorerView={explorerView}
        processProgress={processProgress}
        focusedEarthLayer={focusedEarthLayer}
        onSelectEarthLayer={(layer) => {
          soundEngine.playClick();
          setFocusedEarthLayer(layer);
          if (layer !== 'all') {
            setProcessProgress(0.85);
            setAutoPlayProcess(false);
          }
        }}
        selectedPhenomenonId={selectedPhenomenonId}
        onSelectPhenomenon={handleSelectPhenomenon}
        simState={simState}
        activeSpecimenId={activeSpecimenId}
        cameraResetTick={cameraResetTick}
      />

      {/* Title Screen */}
      {screen === 'title' && (
        <TitleScreen
          onStart={handleStart}
          onOpenTeacherKit={() => {
            soundEngine.playClick();
            setTeacherOpen(true);
          }}
          narratorStatus={narratorStatus}
          narratorError={narratorError}
          onPlayIntroNarration={() => {
            if (muted) {
              setMuted(false);
              soundEngine.setMuted(false);
              narratorEngine.setMuted(false);
            }
            void narratorEngine.speak(TITLE_INTRO_SCRIPT, BROADCASTER_STYLE);
          }}
          onStopNarration={() => narratorEngine.stop()}
        />
      )}

      {/* Playing HUD */}
      {screen === 'playing' && (
        <>
          <TopHud
            mode={mode}
            onChangeMode={handleChangeMode}
            score={score}
            exploredCount={exploredIds.length}
            specimenDoneCount={Object.keys(specimenAnswers).length}
            quizDoneCount={Object.keys(quizAnswers).length}
            muted={muted}
            onToggleMute={handleToggleMute}
            autoNarrate={autoNarrate}
            onToggleAutoNarrate={handleToggleAutoNarrate}
            narratorStatus={narratorStatus}
            onStopNarration={() => narratorEngine.stop()}
            onResetCamera={() => {
              soundEngine.playClick();
              setCameraResetTick((t) => t + 1);
            }}
            onBackToTitle={() => {
              soundEngine.playClick();
              narratorEngine.stop();
              setScreen('title');
            }}
            onOpenTeacherKit={() => {
              soundEngine.playClick();
              setTeacherOpen(true);
            }}
          />

          <BottomDock
            mode={mode}
            collapsed={dockCollapsed}
            onToggleCollapse={() => {
              soundEngine.playClick();
              setDockCollapsed((v) => !v);
            }}
            selectedPhenomenonId={selectedPhenomenonId}
            exploredIds={exploredIds}
            onSelectPhenomenon={handleSelectPhenomenon}
            explorerView={explorerView}
            onChangeExplorerView={(view) => {
              soundEngine.playClick();
              setExplorerView(view);
              if (view === 'process') {
                setProcessProgress(0.1);
                setAutoPlayProcess(true);
              }
            }}
            processProgress={processProgress}
            onChangeProcessProgress={(val) => {
              setAutoPlayProcess(false);
              setProcessProgress(val);
            }}
            autoPlayProcess={autoPlayProcess}
            onToggleAutoPlayProcess={() => {
              soundEngine.playClick();
              setAutoPlayProcess((v) => !v);
            }}
            focusedEarthLayer={focusedEarthLayer}
            onSelectEarthLayer={(layer) => {
              soundEngine.playClick();
              setFocusedEarthLayer(layer);
              if (layer !== 'all') {
                setProcessProgress(0.85);
                setAutoPlayProcess(false);
              } else {
                setAutoPlayProcess(true);
              }
            }}
            simState={simState}
            onUpdateSim={handleUpdateSim}
            onTriggerEruption={handleTriggerEruption}
            onTriggerQuake={handleTriggerQuake}
            missionStage={missionStage}
            onChangeMissionStage={(st) => {
              soundEngine.playClick();
              narratorEngine.stop();
              setMissionStage(st);
            }}
            specimenIdx={specimenIdx}
            specimenAnswers={specimenAnswers}
            onAnswerSpecimen={handleAnswerSpecimen}
            onNextSpecimen={handleNextSpecimen}
            quizIdx={quizIdx}
            quizAnswers={quizAnswers}
            onAnswerQuiz={handleAnswerQuiz}
            onNextQuiz={handleNextQuiz}
            onOpenSummary={handleOpenSummary}
            narratorStatus={narratorStatus}
            narratorError={narratorError}
            onNarrateCurrent={handleNarrateCurrent}
            onStopNarration={() => narratorEngine.stop()}
          />
        </>
      )}

      {/* Perangkat Guru & Prompt Sempurna Modal */}
      <TeacherKitModal isOpen={teacherOpen} onClose={() => setTeacherOpen(false)} />

      {/* Victory / Evaluation Summary Modal */}
      <VictoryModal
        isOpen={victoryOpen}
        score={score}
        specimenCorrect={specimenCorrectCount}
        specimenTotal={FIELD_SPECIMENS.length}
        quizCorrect={quizCorrectCount}
        quizTotal={QUIZ_QUESTIONS.length}
        onReplayMission={handleReplayMission}
        onExploreDiorama={() => {
          setVictoryOpen(false);
          setMode('explorer');
        }}
      />
    </main>
  );
}
