/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { soundEngine } from './audio/soundEngine';
import { BottomDock } from './components/BottomDock';
import { TeacherKitModal } from './components/TeacherKitModal';
import { TitleScreen } from './components/TitleScreen';
import { TopHud } from './components/TopHud';
import { VictoryModal } from './components/VictoryModal';
import { DIORAMA_PHENOMENA, FIELD_SPECIMENS, QUIZ_QUESTIONS } from './data/geologyData';
import { GeoCanvas } from './three/GeoCanvas';
import { AppScreen, GameMode, MissionStage, SimulationState } from './types/geology';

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
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [victoryOpen, setVictoryOpen] = useState(false);
  const [cameraResetTick, setCameraResetTick] = useState(0);

  // Explorer state
  const [selectedPhenomenonId, setSelectedPhenomenonId] = useState<string | null>(
    DIORAMA_PHENOMENA[0].id,
  );
  const [exploredIds, setExploredIds] = useState<string[]>([DIORAMA_PHENOMENA[0].id]);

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
    setMode(initialMode);
    setScreen('playing');
    setDockCollapsed(false);
  }, []);

  const handleChangeMode = useCallback((nextMode: GameMode) => {
    soundEngine.playClick();
    setMode(nextMode);
    setDockCollapsed(false);
  }, []);

  const handleSelectPhenomenon = useCallback((id: string) => {
    const found = DIORAMA_PHENOMENA.find((p) => p.id === id);
    if (!found) return;
    soundEngine.playPinSelect(found.force === 'endogen');
    setSelectedPhenomenonId(id);
    setDockCollapsed(false);
    setExploredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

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

  const handleAnswerSpecimen = useCallback((specimenId: string, optionIdx: number) => {
    const sp = FIELD_SPECIMENS.find((item) => item.id === specimenId);
    if (!sp) return;
    if (optionIdx === sp.correctIndex) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playWrong();
    }
    setSpecimenAnswers((prev) => ({ ...prev, [specimenId]: optionIdx }));
  }, []);

  const handleNextSpecimen = useCallback(() => {
    soundEngine.playClick();
    setSpecimenIdx((prev) => Math.min(FIELD_SPECIMENS.length - 1, prev + 1));
  }, []);

  const handleAnswerQuiz = useCallback((questionId: string, optionIdx: number) => {
    const q = QUIZ_QUESTIONS.find((item) => item.id === questionId);
    if (!q) return;
    if (optionIdx === q.correctIndex) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playWrong();
    }
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  }, []);

  const handleNextQuiz = useCallback(() => {
    soundEngine.playClick();
    setQuizIdx((prev) => Math.min(QUIZ_QUESTIONS.length - 1, prev + 1));
  }, []);

  const handleOpenSummary = useCallback(() => {
    soundEngine.playVictory();
    setVictoryOpen(true);
  }, []);

  const handleReplayMission = useCallback(() => {
    soundEngine.playClick();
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
      return next;
    });
  }, []);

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
            onResetCamera={() => {
              soundEngine.playClick();
              setCameraResetTick((t) => t + 1);
            }}
            onBackToTitle={() => {
              soundEngine.playClick();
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
            simState={simState}
            onUpdateSim={handleUpdateSim}
            onTriggerEruption={handleTriggerEruption}
            onTriggerQuake={handleTriggerQuake}
            missionStage={missionStage}
            onChangeMissionStage={(st) => {
              soundEngine.playClick();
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
