import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { DIORAMA_PHENOMENA } from '../data/geologyData';
import {
  AppScreen,
  ExplorerView,
  GameMode,
  ProjectedPin,
  SimulationState,
} from '../types/geology';
import { createExampleModels } from './exampleModels';
import { createFieldSpecimens } from './fieldSpecimens';
import { createGeologyDiorama } from './geologyDiorama';
import { createPhenomenonModels, EarthLayerFocus } from './phenomenonModels';
import { createProceduralTextures } from './proceduralTextures';
import { createSimulationLabs } from './simulationLabs';

interface GeoCanvasProps {
  screen: AppScreen;
  mode: GameMode;
  explorerView: ExplorerView;
  processProgress: number;
  focusedEarthLayer: EarthLayerFocus;
  onSelectEarthLayer: (layer: EarthLayerFocus) => void;
  selectedPhenomenonId: string | null;
  onSelectPhenomenon: (id: string) => void;
  simState: SimulationState;
  activeSpecimenId: string;
  cameraResetTick: number;
  onPinProjections?: (pins: ProjectedPin[]) => void;
}

const _vec3 = new THREE.Vector3();
const _shakeVec3 = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3();
const _targetOrbit = new THREE.Vector3();
const _earthLayerVecs: Record<'kerak' | 'mantel' | 'inti-luar' | 'inti-dalam', THREE.Vector3> = {
  kerak: new THREE.Vector3(),
  mantel: new THREE.Vector3(),
  'inti-luar': new THREE.Vector3(),
  'inti-dalam': new THREE.Vector3(),
};

const EARTH_LAYER_TAGS: Array<{
  id: Exclude<EarthLayerFocus, 'all'>;
  label: string;
  sub: string;
  badgeClass: string;
}> = [
  {
    id: 'kerak',
    label: '1 · Kerak Bumi',
    sub: '5–70 km · Padat',
    badgeClass: 'border-sky-400/70 text-sky-200',
  },
  {
    id: 'mantel',
    label: '2 · Mantel & Konveksi',
    sub: '2.900 km · Plastis',
    badgeClass: 'border-rose-400/70 text-rose-200',
  },
  {
    id: 'inti-luar',
    label: '3 · Inti Luar',
    sub: '5.150 km · Cair',
    badgeClass: 'border-orange-400/70 text-orange-200',
  },
  {
    id: 'inti-dalam',
    label: '4 · Inti Dalam',
    sub: '6.371 km · ~5.500°C',
    badgeClass: 'border-yellow-300/80 text-yellow-200',
  },
];

export const GeoCanvas: React.FC<GeoCanvasProps> = ({
  screen,
  mode,
  explorerView,
  processProgress,
  focusedEarthLayer,
  onSelectEarthLayer,
  selectedPhenomenonId,
  onSelectPhenomenon,
  simState,
  activeSpecimenId,
  cameraResetTick,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [hoveredPinId, setHoveredPinId] = useState<string | null>(null);
  const [projectedPins, setProjectedPins] = useState<ProjectedPin[]>([]);
  const [earthLayerPins, setEarthLayerPins] = useState<
    Array<{ id: Exclude<EarthLayerFocus, 'all'>; x: number; y: number; visible: boolean }>
  >([]);

  // Mutable refs so React updates never tear down the WebGL lifecycle
  const screenRef = useRef(screen);
  const modeRef = useRef(mode);
  const explorerViewRef = useRef(explorerView);
  const processProgressRef = useRef(processProgress);
  const focusedEarthLayerRef = useRef(focusedEarthLayer);
  const selectedIdRef = useRef(selectedPhenomenonId);
  const hoveredIdRef = useRef<string | null>(null);
  const simStateRef = useRef(simState);
  const activeSpecimenRef = useRef(activeSpecimenId);
  const onSelectPhenomenonRef = useRef(onSelectPhenomenon);
  const cameraFlyingRef = useRef(false);

  screenRef.current = screen;
  modeRef.current = mode;
  explorerViewRef.current = explorerView;
  processProgressRef.current = processProgress;
  focusedEarthLayerRef.current = focusedEarthLayer;
  selectedIdRef.current = selectedPhenomenonId;
  simStateRef.current = simState;
  activeSpecimenRef.current = activeSpecimenId;
  onSelectPhenomenonRef.current = onSelectPhenomenon;

  // Trigger camera fly-to when mode, phenomenon, explorerView, or reset changes
  useEffect(() => {
    if (screen === 'title') {
      _targetCamPos.set(11.5, 6.2, 13.5);
      _targetOrbit.set(0, 0.4, 0);
      cameraFlyingRef.current = true;
      return;
    }

    if (mode === 'explorer') {
      if (explorerView === 'example') {
        _targetCamPos.set(0.6, 4.2, 10.6);
        _targetOrbit.set(0, 0.1, 0);
        cameraFlyingRef.current = true;
        return;
      }
      if (explorerView === 'process' || selectedPhenomenonId === 'lapisan-bumi') {
        _targetCamPos.set(
          selectedPhenomenonId === 'lapisan-bumi' ? 5.2 : 0.4,
          selectedPhenomenonId === 'lapisan-bumi' ? 3.1 : 3.8,
          selectedPhenomenonId === 'lapisan-bumi' ? 8.4 : 11.2,
        );
        _targetOrbit.set(
          selectedPhenomenonId === 'lapisan-bumi' ? -0.15 : 0,
          selectedPhenomenonId === 'lapisan-bumi' ? -0.35 : 0.2,
          0,
        );
        cameraFlyingRef.current = true;
        return;
      }
      if (selectedPhenomenonId) {
        const p = DIORAMA_PHENOMENA.find((item) => item.id === selectedPhenomenonId);
        if (p) {
          _targetCamPos.set(...p.cameraPosition);
          _targetOrbit.set(...p.cameraTarget);
          cameraFlyingRef.current = true;
          return;
        }
      }
      _targetCamPos.set(0.5, 6.8, 16.5);
      _targetOrbit.set(0, 0.3, 0);
      cameraFlyingRef.current = true;
    } else if (mode === 'simulation') {
      _targetCamPos.set(0.2, 4.4, 11.4);
      _targetOrbit.set(0, 0.1, 0);
      cameraFlyingRef.current = true;
    } else if (mode === 'mission') {
      _targetCamPos.set(4.8, 3.6, 8.2);
      _targetOrbit.set(0, 0.1, 0);
      cameraFlyingRef.current = true;
    }
  }, [screen, mode, explorerView, selectedPhenomenonId, cameraResetTick]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Software WebGL Detection via GPU renderer string
    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#09111c');
    scene.fog = new THREE.FogExp2('#09111c', 0.015);

    const camera = new THREE.PerspectiveCamera(
      44,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      140,
    );
    camera.position.set(11.5, 6.2, 13.5);

    // 2. Mandatory Studio Environment Map (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3. Warm/Cool 3-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight('#93c5fd', '#1e293b', 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff2da', 1.65);
    keyLight.position.set(12, 16, 11);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 45;
    keyLight.shadow.camera.left = -14;
    keyLight.shadow.camera.right = 14;
    keyLight.shadow.camera.top = 12;
    keyLight.shadow.camera.bottom = -12;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#38bdf8', 0.55);
    rimLight.position.set(-12, 7, -11);
    scene.add(rimLight);

    // Subtle starry/atmospheric horizon grid floor far below for spatial depth
    const gridHelper = new THREE.GridHelper(48, 32, '#1e3a5f', '#0f2036');
    gridHelper.position.y = -3.48;
    scene.add(gridHelper);

    // 4. Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 4.5;
    controls.maxDistance = 28;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(0, 0.3, 0);

    controls.addEventListener('start', () => {
      cameraFlyingRef.current = false;
    });

    // 5. Build 3D Sub-Worlds
    const textures = createProceduralTextures(renderer.capabilities.getMaxAnisotropy());
    const diorama = createGeologyDiorama(textures, isSoftwareGl);
    const phenomenonModels = createPhenomenonModels(textures, isSoftwareGl);
    const exampleModels = createExampleModels(textures, isSoftwareGl);
    const simLabs = createSimulationLabs(textures);
    const fieldSpecimens = createFieldSpecimens(textures);

    scene.add(diorama.group);
    scene.add(phenomenonModels.group);
    scene.add(exampleModels.group);
    scene.add(simLabs.group);
    scene.add(fieldSpecimens.group);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // 6. Raycaster for 7 Diorama Pins (Layer 1)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverCheck = 0;

    const updatePointer = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (ev: PointerEvent) => {
      pointerDownPos = { x: ev.clientX, y: ev.clientY };
    };

    const handlePointerUp = (ev: PointerEvent) => {
      if (
        screenRef.current !== 'playing' ||
        modeRef.current !== 'explorer' ||
        explorerViewRef.current !== 'diorama' ||
        selectedIdRef.current === 'lapisan-bumi'
      ) {
        return;
      }
      const dist = Math.hypot(ev.clientX - pointerDownPos.x, ev.clientY - pointerDownPos.y);
      if (dist > 6) return; // Dragged orbit, not a click

      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(diorama.pinTargets, false);
      if (hits.length > 0) {
        const pid = hits[0].object.userData.phenomenonId as string | undefined;
        if (pid) {
          onSelectPhenomenonRef.current(pid);
        }
      }
    };

    const handlePointerMove = (ev: PointerEvent) => {
      if (
        screenRef.current !== 'playing' ||
        modeRef.current !== 'explorer' ||
        explorerViewRef.current !== 'diorama' ||
        selectedIdRef.current === 'lapisan-bumi'
      ) {
        if (hoveredIdRef.current !== null) {
          hoveredIdRef.current = null;
          setHoveredPinId(null);
          renderer.domElement.style.cursor = 'grab';
        }
        return;
      }
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;

      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(diorama.pinTargets, false);
      const nextId = hits.length > 0 ? (hits[0].object.userData.phenomenonId as string) : null;
      if (nextId !== hoveredIdRef.current) {
        hoveredIdRef.current = nextId;
        setHoveredPinId(nextId);
        renderer.domElement.style.cursor = nextId ? 'pointer' : 'grab';
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    // WebGL context loss safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 7. Animation Loop with Software-WebGL Pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let lastProjectionTime = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const rawDt = clock.getDelta();
      const dt = Math.min(rawDt, 0.05);
      const elapsed = clock.getElapsedTime();

      const curScreen = screenRef.current;
      const curMode = modeRef.current;
      const curExplorerView = explorerViewRef.current;
      const isEarthLayers = selectedIdRef.current === 'lapisan-bumi';

      const showDiorama =
        curScreen === 'title' ||
        (curMode === 'explorer' && curExplorerView === 'diorama' && !isEarthLayers);
      const showExample =
        curScreen === 'playing' && curMode === 'explorer' && curExplorerView === 'example';
      const showProcess =
        curScreen === 'playing' &&
        curMode === 'explorer' &&
        (curExplorerView === 'process' || (curExplorerView === 'diorama' && isEarthLayers));
      const showSim = curScreen === 'playing' && curMode === 'simulation';
      const showMission = curScreen === 'playing' && curMode === 'mission';

      diorama.group.visible = showDiorama;
      phenomenonModels.group.visible = showProcess;
      exampleModels.group.visible = showExample;
      simLabs.group.visible = showSim;
      fieldSpecimens.group.visible = showMission;

      _shakeVec3.set(0, 0, 0);

      if (showDiorama) {
        diorama.update(elapsed, dt, selectedIdRef.current, hoveredIdRef.current);
      }
      if (showProcess) {
        phenomenonModels.update(
          selectedIdRef.current ?? 'lapisan-bumi',
          processProgressRef.current,
          elapsed,
          focusedEarthLayerRef.current,
        );
      }
      if (showExample) {
        exampleModels.update(selectedIdRef.current ?? 'lapisan-bumi', elapsed);
      }
      if (showSim) {
        simLabs.update(simStateRef.current, elapsed, dt, _shakeVec3);
      }
      if (showMission) {
        fieldSpecimens.update(activeSpecimenRef.current, elapsed);
      }

      // Title screen slow cinematic pan
      if (curScreen === 'title') {
        const angle = elapsed * 0.14;
        camera.position.set(Math.sin(angle) * 16.2, 6.2 + Math.sin(elapsed * 0.25) * 0.5, Math.cos(angle) * 16.2);
        controls.target.set(0, 0.4, 0);
        controls.update();
      } else {
        // Smooth camera fly-to damping
        if (cameraFlyingRef.current) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 5.5, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 5.5, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 5.5, dt);

          controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetOrbit.x, 5.5, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetOrbit.y, 5.5, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetOrbit.z, 5.5, dt);

          if (
            camera.position.distanceTo(_targetCamPos) < 0.08 &&
            controls.target.distanceTo(_targetOrbit) < 0.05
          ) {
            cameraFlyingRef.current = false;
          }
        }
        controls.update();
      }

      // Apply subtle transient seismic/eruption shake after controls.update()
      if (_shakeVec3.lengthSq() > 0.00001) {
        camera.position.add(_shakeVec3);
      }

      renderer.render(scene, camera);

      if (_shakeVec3.lengthSq() > 0.00001) {
        camera.position.sub(_shakeVec3);
      }

      // Project 7 pin screen positions OR 4 Earth layer callouts (throttled ~15fps)
      if (
        container &&
        curScreen === 'playing' &&
        curMode === 'explorer' &&
        elapsed - lastProjectionTime > 0.065
      ) {
        lastProjectionTime = elapsed;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (curExplorerView === 'diorama' && !isEarthLayers) {
          const nextPins: ProjectedPin[] = DIORAMA_PHENOMENA.map((p) => {
            diorama.getPinWorldPosition(p.id, _vec3);
            const dist = camera.position.distanceTo(_vec3);
            _vec3.project(camera);
            const visible = _vec3.z >= -1 && _vec3.z <= 1;
            return {
              id: p.id,
              x: ((_vec3.x + 1) / 2) * w,
              y: ((-_vec3.y + 1) / 2) * h,
              visible,
              distance: dist,
            };
          });
          setProjectedPins(nextPins);
        } else if (showProcess && isEarthLayers) {
          phenomenonModels.getEarthLayerPositions(_earthLayerVecs);
          const nextLayerPins = (['kerak', 'mantel', 'inti-luar', 'inti-dalam'] as const).map(
            (lid) => {
              _vec3.copy(_earthLayerVecs[lid]).project(camera);
              const visible = _vec3.z >= -1 && _vec3.z <= 1;
              return {
                id: lid,
                x: ((_vec3.x + 1) / 2) * w,
                y: ((-_vec3.y + 1) / 2) * h,
                visible,
              };
            },
          );
          setEarthLayerPins(nextLayerPins);
        }
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      textures.dispose();
      envTarget.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach((mat) => mat.dispose());
          } else {
            m.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#09111c]">
      {/* Dedicated empty mount node so React HUD updates never tear down WebGL */}
      <div ref={mountRef} className="absolute inset-0" />

      {/* Crisp DOM Layer Callout Chips when 3D Lapisan Bumi is visible */}
      {screen === 'playing' &&
        mode === 'explorer' &&
        selectedPhenomenonId === 'lapisan-bumi' &&
        explorerView !== 'example' &&
        !contextLost && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden z-[5]">
            {earthLayerPins.map((pin) => {
              if (!pin.visible) return null;
              const tag = EARTH_LAYER_TAGS.find((t) => t.id === pin.id);
              if (!tag) return null;
              const isSelected = focusedEarthLayer === tag.id;
              return (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => onSelectEarthLayer(isSelected ? 'all' : tag.id)}
                  style={{
                    transform: `translate3d(${pin.x}px, ${pin.y}px, 0) translate(-50%, -100%)`,
                  }}
                  className={`pointer-events-auto absolute top-0 left-0 rounded-md px-2.5 py-1 text-left border shadow-lg transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 border-white font-semibold'
                      : `bg-[#0c1624]/92 hover:bg-slate-800 ${tag.badgeClass}`
                  }`}
                >
                  <div className="text-[11px] font-semibold leading-tight">{tag.label}</div>
                  <div
                    className={`text-[10px] leading-tight ${
                      isSelected ? 'text-slate-900' : 'text-slate-400'
                    }`}
                  >
                    {tag.sub}
                  </div>
                </button>
              );
            })}
          </div>
        )}

      {/* Crisp DOM Pin Callout Chips in Explorer Mode */}
      {screen === 'playing' &&
        mode === 'explorer' &&
        explorerView === 'diorama' &&
        selectedPhenomenonId !== 'lapisan-bumi' &&
        !contextLost && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-[5]">
          {projectedPins.map((pin) => {
            if (!pin.visible) return null;
            const data = DIORAMA_PHENOMENA.find((p) => p.id === pin.id);
            if (!data) return null;
            const isSelected = selectedPhenomenonId === data.id;
            const isHovered = hoveredPinId === data.id;
            const isEndogen = data.force === 'endogen';

            return (
              <button
                key={data.id}
                type="button"
                onClick={() => onSelectPhenomenon(data.id)}
                style={{
                  transform: `translate3d(${pin.x}px, ${pin.y}px, 0) translate(-50%, -100%)`,
                }}
                className={`pointer-events-auto absolute top-0 left-0 px-2.5 py-1 rounded text-[11px] font-medium tracking-tight whitespace-nowrap transition-colors duration-150 border shadow-lg ${
                  isSelected
                    ? isEndogen
                      ? 'bg-amber-500 text-slate-950 border-amber-200 font-semibold'
                      : 'bg-sky-500 text-slate-950 border-sky-200 font-semibold'
                    : isHovered
                      ? 'bg-slate-800 text-white border-white/40'
                      : 'bg-[#0c1624]/90 text-slate-200 border-white/15 hover:border-white/40'
                }`}
              >
                <span className="tabular-nums font-mono mr-1 opacity-80">{data.index}.</span>
                {data.shortLabel.replace(/^\d+\s*·\s*/, '')}
              </button>
            );
          })}
        </div>
      )}

      {/* Fallback when WebGL context is unavailable or lost */}
      {contextLost && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#09111c] p-6 text-center">
          <div className="max-w-md rounded-xl border border-slate-700 bg-slate-900 p-6">
            <h3 className="text-lg font-semibold text-white">Tampilan 3D WebGL Dijeda</h3>
            <p className="mt-2 text-sm text-slate-300">
              Konteks grafis 3D mengalami gangguan sementara. Silakan muat ulang halaman untuk
              melanjutkan eksplorasi penampang bumi 3D.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
