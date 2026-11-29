import * as THREE from 'three';
import { ProceduralTextureSet } from './proceduralTextures';

export type EarthLayerFocus = 'all' | 'kerak' | 'mantel' | 'inti-luar' | 'inti-dalam';

export interface PhenomenonModelController {
  group: THREE.Group;
  update: (
    phenomenonId: string,
    progress: number,
    elapsed: number,
    focusedEarthLayer?: EarthLayerFocus,
  ) => void;
  getEarthLayerPositions: (out: Record<'kerak' | 'mantel' | 'inti-luar' | 'inti-dalam', THREE.Vector3>) => void;
}

export function createPhenomenonModels(
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean,
): PhenomenonModelController {
  const group = new THREE.Group();

  const strataMat = new THREE.MeshStandardMaterial({ map: textures.strata, roughness: 0.86 });
  const grassMat = new THREE.MeshStandardMaterial({ map: textures.terrain, roughness: 0.82 });
  const sandMat = new THREE.MeshStandardMaterial({ map: textures.sand, roughness: 0.92 });
  const magmaMat = new THREE.MeshStandardMaterial({
    map: textures.magma,
    emissive: '#f97316',
    emissiveMap: textures.magma,
    emissiveIntensity: 1.45,
    roughness: 0.35,
  });
  const waterMat = new THREE.MeshPhysicalMaterial({
    map: textures.water,
    color: '#0284c7',
    transparent: true,
    opacity: isSoftwareGl ? 0.55 : 0.65,
    roughness: 0.14,
    depthWrite: false,
  });

  // Grounding shadow
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 11),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -2.6;
  group.add(shadow);

  // Helper: glowing 3D force arrow
  const makeForceArrow = (color: string, dirX: number, dirY: number) => {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.55,
      roughness: 0.3,
    });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.0, 10), mat);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.45, 12), mat);
    head.position.y = 0.65;
    g.add(shaft, head);
    const angle = Math.atan2(dirY, dirX) - Math.PI / 2;
    g.rotation.z = angle;
    return g;
  };

  // =========================================================================
  // 0. LAPISAN BUMI (KERAK, MANTEL/ASTENOSFER, INTI LUAR, INTI DALAM)
  // =========================================================================
  const g0 = new THREE.Group();
  g0.position.set(-0.2, 0.2, 0);
  group.add(g0);

  // Build 270° cutaway shell (missing quadrant faces +X/+Z: phi = PI*0.5..PI)
  const buildLayerWedge = (
    innerR: number,
    outerR: number,
    outerMat: THREE.MeshStandardMaterial,
    cutMat: THREE.MeshStandardMaterial,
  ) => {
    const wedge = new THREE.Group();
    const phiStart = Math.PI;
    const phiLen = Math.PI * 1.5;

    const outerMesh = new THREE.Mesh(
      new THREE.SphereGeometry(outerR, 36, 24, phiStart, phiLen, 0, Math.PI),
      outerMat,
    );
    outerMesh.castShadow = true;

    // Cross-section wall at phi = PI (+X half-plane: x >= 0, z = 0)
    const cap1 = new THREE.Mesh(
      new THREE.RingGeometry(innerR, outerR, 32, 1, -Math.PI / 2, Math.PI),
      cutMat,
    );

    // Cross-section wall at phi = PI*0.5 (+Z half-plane: z >= 0, x = 0)
    const cap2 = new THREE.Mesh(
      new THREE.RingGeometry(innerR, outerR, 32, 1, -Math.PI / 2, Math.PI),
      cutMat,
    );
    cap2.rotation.y = -Math.PI / 2;

    wedge.add(outerMesh, cap1, cap2);
    return wedge;
  };

  // 4. Inti Dalam (Inner Core — solid iron-nickel ~5.500°C)
  const innerCoreMat0 = new THREE.MeshStandardMaterial({
    color: '#fef08a',
    emissive: '#facc15',
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });
  const innerCore0 = new THREE.Mesh(new THREE.SphereGeometry(0.74, 28, 22), innerCoreMat0);
  g0.add(innerCore0);

  // 3. Inti Luar (Outer Core — molten liquid iron-nickel)
  const outerCoreMat0 = new THREE.MeshStandardMaterial({
    color: '#f97316',
    emissive: '#ea580c',
    emissiveIntensity: 0.85,
    roughness: 0.35,
    side: THREE.DoubleSide,
  });
  const outerCore0 = buildLayerWedge(0.76, 1.46, outerCoreMat0, outerCoreMat0);
  g0.add(outerCore0);

  // 2. Mantel & Astenosfer (Silicate Mantle + Convection)
  const mantleMat0 = new THREE.MeshStandardMaterial({
    color: '#b91c1c',
    emissive: '#7f1d1d',
    emissiveIntensity: 0.45,
    roughness: 0.68,
    side: THREE.DoubleSide,
  });
  const mantleCutMat0 = new THREE.MeshStandardMaterial({
    map: textures.magma,
    color: '#dc2626',
    emissive: '#991b1b',
    emissiveIntensity: 0.55,
    roughness: 0.55,
    side: THREE.DoubleSide,
  });
  const mantle0 = buildLayerWedge(1.48, 2.48, mantleMat0, mantleCutMat0);
  g0.add(mantle0);

  // 1. Kerak Bumi / Litosfer (Ocean & Continents shell)
  const crustMat0 = new THREE.MeshStandardMaterial({
    color: '#0284c7',
    emissive: '#0369a1',
    emissiveIntensity: 0.12,
    roughness: 0.42,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const crustCutMat0 = new THREE.MeshStandardMaterial({
    color: '#927452',
    emissive: '#451a03',
    emissiveIntensity: 0.1,
    roughness: 0.85,
    side: THREE.DoubleSide,
  });
  const crust0 = buildLayerWedge(2.5, 2.8, crustMat0, crustCutMat0);

  // Continents on the left/top exterior of the globe
  const contPatchA = new THREE.Mesh(
    new THREE.SphereGeometry(2.83, 20, 14, Math.PI * 1.15, 0.72, 0.75, 0.62),
    grassMat,
  );
  const contPatchB = new THREE.Mesh(
    new THREE.SphereGeometry(2.83, 20, 14, Math.PI * 1.75, 0.82, 1.05, 0.72),
    grassMat,
  );
  crust0.add(contPatchA, contPatchB);
  g0.add(crust0);

  // Matching 90° Front-Right Wedge (phi = PI*0.5 .. PI) that peels open smoothly!
  const peelSlice0 = new THREE.Group();
  const buildPeelLayer = (innerR: number, outerR: number, mat: THREE.Material) => {
    const grp = new THREE.Group();
    const outer = new THREE.Mesh(
      new THREE.SphereGeometry(outerR, 24, 18, Math.PI * 0.5, Math.PI * 0.5, 0, Math.PI),
      mat,
    );
    const wallX = new THREE.Mesh(
      new THREE.RingGeometry(innerR, outerR, 24, 1, -Math.PI / 2, Math.PI),
      mat,
    );
    const wallZ = new THREE.Mesh(
      new THREE.RingGeometry(innerR, outerR, 24, 1, -Math.PI / 2, Math.PI),
      mat,
    );
    wallZ.rotation.y = -Math.PI / 2;
    grp.add(outer, wallX, wallZ);
    return grp;
  };
  peelSlice0.add(
    buildPeelLayer(0.76, 1.46, outerCoreMat0),
    buildPeelLayer(1.48, 2.48, mantleCutMat0),
    buildPeelLayer(2.5, 2.8, crustMat0),
  );
  // Green island continent patch on the peeled front wedge too
  const peelContinent = new THREE.Mesh(
    new THREE.SphereGeometry(2.83, 18, 12, Math.PI * 0.62, 0.55, 0.85, 0.58),
    grassMat,
  );
  peelSlice0.add(peelContinent);
  g0.add(peelSlice0);

  // Animated 3D Mantle Convection Particles flowing along the cutaway faces
  const convLoopMat = new THREE.MeshStandardMaterial({
    color: '#fde047',
    emissive: '#fb923c',
    emissiveIntensity: 1.3,
    roughness: 0.2,
  });
  const convParticles0: THREE.Mesh[] = [];
  for (let i = 0; i < 12; i++) {
    const pMesh = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), convLoopMat);
    g0.add(pMesh);
    convParticles0.push(pMesh);
  }

  // 3D anchor nodes (attached in g0 local space so projected DOM labels track exact layers)
  const anchorKerak = new THREE.Object3D();
  const anchorMantel = new THREE.Object3D();
  const anchorIntiLuar = new THREE.Object3D();
  const anchorIntiDalam = new THREE.Object3D();
  g0.add(anchorKerak, anchorMantel, anchorIntiLuar, anchorIntiDalam);

  // =========================================================================
  // 1. SUBDUKSI & TEKTONISME LIPATAN
  // =========================================================================
  const g1 = new THREE.Group();
  group.add(g1);

  const astheno1 = new THREE.Mesh(new THREE.BoxGeometry(10.6, 1.0, 4.6), magmaMat);
  astheno1.position.set(0, -1.9, 0);
  g1.add(astheno1);

  const oceanSlab1 = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.72, 4.4),
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.85 }),
  );
  oceanSlab1.position.set(-2.5, -0.5, 0);
  oceanSlab1.rotation.z = -0.42;
  g1.add(oceanSlab1);

  const sea1 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.1, 4.36), waterMat);
  sea1.position.set(-3.1, 0.45, 0);
  g1.add(sea1);

  const foldLayers1: Array<{ mesh: THREE.Mesh; baseY: Float32Array; yOff: number }> = [];
  ['#3b6f38', '#c29b61', '#785e47', '#475569'].forEach((col, idx) => {
    const geo = new THREE.BoxGeometry(6.6, 0.44, 4.4, 40, 2, 10);
    const pos = geo.attributes.position;
    const baseY = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) baseY[i] = pos.getY(i);
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, roughness: 0.86 }));
    const yOff = 0.85 - idx * 0.44;
    mesh.position.set(1.8, yOff, 0);
    mesh.castShadow = true;
    g1.add(mesh);
    foldLayers1.push({ mesh, baseY, yOff });
  });

  const subArrow1 = makeForceArrow('#fb923c', 1, -0.45);
  subArrow1.position.set(-3.4, -0.1, 2.45);
  const compArrow1L = makeForceArrow('#f59e0b', 1, 0);
  compArrow1L.position.set(-1.3, 1.15, 2.45);
  const compArrow1R = makeForceArrow('#f59e0b', -1, 0);
  compArrow1R.position.set(5.3, 1.15, 2.45);
  g1.add(subArrow1, compArrow1L, compArrow1R);

  // =========================================================================
  // 2. PATAHAN (HORST & GRABEN)
  // =========================================================================
  const g2 = new THREE.Group();
  group.add(g2);

  const makeBlock2 = (w: number) => {
    const b = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, 2.1, 4.4), strataMat);
    const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.25, 4.42), grassMat);
    top.position.y = 1.15;
    b.add(body, top);
    b.castShadow = true;
    return b;
  };
  const hLeft2 = makeBlock2(3.0);
  hLeft2.position.set(-3.1, 0, 0);
  const graben2 = makeBlock2(3.0);
  graben2.position.set(0, 0, 0);
  const hRight2 = makeBlock2(3.0);
  hRight2.position.set(3.1, 0, 0);
  g2.add(hLeft2, graben2, hRight2);

  const faultPlane2L = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 3.0),
    new THREE.MeshBasicMaterial({ color: '#fb923c', side: THREE.DoubleSide }),
  );
  faultPlane2L.position.set(-1.55, 0, 2.24);
  const faultPlane2R = faultPlane2L.clone();
  faultPlane2R.position.x = 1.55;
  const arrowDown2 = makeForceArrow('#fb7185', 0, -1);
  arrowDown2.position.set(0, 1.9, 2.4);
  const arrowUp2L = makeForceArrow('#f59e0b', 0, 1);
  arrowUp2L.position.set(-3.1, 1.75, 2.4);
  const arrowUp2R = makeForceArrow('#f59e0b', 0, 1);
  arrowUp2R.position.set(3.1, 1.75, 2.4);
  g2.add(faultPlane2L, faultPlane2R, arrowDown2, arrowUp2L, arrowUp2R);

  // =========================================================================
  // 3. VULKANISME, INTRUSI & ERUPSI
  // =========================================================================
  const g3 = new THREE.Group();
  group.add(g3);

  const vBase3 = new THREE.Mesh(new THREE.BoxGeometry(9.6, 2.1, 4.6), strataMat);
  vBase3.position.y = -1.1;
  g3.add(vBase3);

  const vConeGeo3 = new THREE.CylinderGeometry(0.36, 3.2, 3.0, 28, 6, false, 0, Math.PI * 1.35);
  vConeGeo3.rotateY(Math.PI * 0.82);
  const vCone3 = new THREE.Mesh(
    vConeGeo3,
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.88, side: THREE.DoubleSide }),
  );
  vCone3.position.y = 1.45;
  g3.add(vCone3);

  const batolit3 = new THREE.Mesh(
    new THREE.SphereGeometry(1.4, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    magmaMat,
  );
  batolit3.scale.set(1.45, 0.75, 0.85);
  batolit3.position.set(0, -2.1, 0.7);
  const conduit3 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 4.2, 14), magmaMat);
  conduit3.position.y = 0.7;
  const lakolit3 = new THREE.Mesh(
    new THREE.SphereGeometry(0.85, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    magmaMat,
  );
  lakolit3.scale.set(1.3, 0.75, 0.75);
  lakolit3.position.set(2.3, -0.5, 1.65);
  const lakCap3 = new THREE.Mesh(
    new THREE.SphereGeometry(0.98, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    grassMat,
  );
  lakCap3.scale.set(1.38, 0.65, 0.8);
  lakCap3.position.set(2.3, 0.0, 1.65);
  const sill3 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 0.55), magmaMat);
  sill3.position.set(-2.2, -0.8, 2.02);
  g3.add(batolit3, conduit3, lakolit3, lakCap3, sill3);

  const ashInst3 = new THREE.InstancedMesh(
    new THREE.DodecahedronGeometry(0.18, 0),
    new THREE.MeshStandardMaterial({ color: '#fb923c', emissive: '#ef4444', emissiveIntensity: 1.0 }),
    36,
  );
  ashInst3.frustumCulled = false;
  g3.add(ashInst3);

  // =========================================================================
  // 4. SEISME MEGATHRUST (HIPOSENTRUM -> EPISENTRUM)
  // =========================================================================
  const g4 = new THREE.Group();
  group.add(g4);

  const qCrust4 = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 3.2, 4.4),
    new THREE.MeshStandardMaterial({ map: textures.strata, transparent: true, opacity: 0.72 }),
  );
  qCrust4.position.y = -0.45;
  const qTop4 = new THREE.Mesh(new THREE.BoxGeometry(9.7, 0.24, 4.5), grassMat);
  qTop4.position.y = 1.25;
  g4.add(qCrust4, qTop4);

  const hypo4 = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 18, 18),
    new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#ef4444', emissiveIntensity: 1.8 }),
  );
  hypo4.position.set(0, -1.0, 0);
  const beam4 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 2.2, 8),
    new THREE.MeshBasicMaterial({ color: '#fbbf24' }),
  );
  beam4.position.set(0, 0.12, 0);
  const epi4 = new THREE.Mesh(
    new THREE.RingGeometry(0.25, 0.42, 28),
    new THREE.MeshBasicMaterial({ color: '#f59e0b', side: THREE.DoubleSide }),
  );
  epi4.rotation.x = -Math.PI / 2;
  epi4.position.set(0, 1.39, 0);

  const pShell4 = new THREE.Mesh(
    new THREE.SphereGeometry(1, 20, 14),
    new THREE.MeshBasicMaterial({ color: '#38bdf8', wireframe: true, transparent: true, opacity: 0.6 }),
  );
  pShell4.position.copy(hypo4.position);
  const sShell4 = new THREE.Mesh(
    new THREE.SphereGeometry(1, 18, 12),
    new THREE.MeshBasicMaterial({ color: '#fb7185', wireframe: true, transparent: true, opacity: 0.7 }),
  );
  sShell4.position.copy(hypo4.position);
  g4.add(hypo4, beam4, epi4, pShell4, sShell4);

  // =========================================================================
  // 5. PELAPUKAN KARST & ABRASI PESISIR
  // =========================================================================
  const g5 = new THREE.Group();
  group.add(g5);

  const cliffUpper5 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.35, 4.5), strataMat);
  cliffUpper5.position.set(-2.1, 0.9, 0);
  const cliffNotch5 = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 1.25, 4.45),
    new THREE.MeshStandardMaterial({ color: '#6b5b4b', roughness: 0.9 }),
  );
  cliffNotch5.position.set(-2.4, -0.4, 0);
  const karstPillar5 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.65, 1.3, 12),
    new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.85 }),
  );
  karstPillar5.position.set(-2.6, 2.05, -0.6);
  const sea5 = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.15, 4.46), waterMat);
  sea5.position.set(1.5, -0.55, 0);
  const waveArrow5 = makeForceArrow('#38bdf8', -1, 0);
  waveArrow5.position.set(1.6, 0.35, 2.35);
  g5.add(cliffUpper5, cliffNotch5, karstPillar5, sea5, waveArrow5);

  // =========================================================================
  // 6. EROSI SUNGAI (ABLASI) & ANGIN (DEFLASI BATU JAMUR)
  // =========================================================================
  const g6 = new THREE.Group();
  group.add(g6);

  // Left: River V-canyon (Ablasi)
  const canyonGeo6 = new THREE.PlaneGeometry(4.5, 4.6, 32, 24);
  canyonGeo6.rotateX(-Math.PI / 2);
  const canyonMesh6 = new THREE.Mesh(
    canyonGeo6,
    new THREE.MeshStandardMaterial({ map: textures.terrain, roughness: 0.85, side: THREE.DoubleSide }),
  );
  canyonMesh6.position.set(-2.5, 0.3, 0);
  const riverRibbon6 = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.16, 4.62),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.15 }),
  );
  riverRibbon6.position.set(-2.5, -0.25, 0);
  g6.add(canyonMesh6, riverRibbon6);

  // Right: Batu Jamur (Deflasi)
  const desert6 = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.6, 4.6), sandMat);
  desert6.position.set(2.5, -1.2, 0);
  const stem6 = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 1.35, 16), strataMat);
  stem6.position.set(2.5, -0.2, 0);
  const cap6 = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.25, 0.85, 16), strataMat);
  cap6.position.set(2.5, 0.9, 0);
  const windInst6 = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.06, 6, 6),
    new THREE.MeshBasicMaterial({ color: '#fde68a' }),
    32,
  );
  windInst6.frustumCulled = false;
  const windArrow6 = makeForceArrow('#fbbf24', 1, 0);
  windArrow6.position.set(0.7, -0.35, 2.35);
  g6.add(desert6, stem6, cap6, windInst6, windArrow6);

  // =========================================================================
  // 7. SEDIMENTASI DELTA, TOMBOLO & GUMUK PASIR
  // =========================================================================
  const g7 = new THREE.Group();
  group.add(g7);

  const sea7 = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.8, 4.8), waterMat);
  sea7.position.set(0.8, -0.6, 0);
  const land7 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.3, 4.8), grassMat);
  land7.position.set(-3.1, -0.25, 0);
  const river7 = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.15, 0.6),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.15 }),
  );
  river7.position.set(-3.0, 0.4, 0);
  g7.add(sea7, land7, river7);

  const deltaLobes7: THREE.Mesh[] = [];
  [-0.5, -0.15, 0.2, 0.55].forEach((ang) => {
    const lobe = new THREE.Mesh(
      new THREE.ConeGeometry(1.45, 0.34, 12, 1, false, 0, Math.PI * 0.65),
      sandMat,
    );
    lobe.rotation.y = Math.PI * 0.22 + ang;
    lobe.position.set(-1.3, -0.15, ang * 1.4);
    g7.add(lobe);
    deltaLobes7.push(lobe);
  });

  const dune7 = new THREE.Mesh(
    new THREE.SphereGeometry(1.1, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    sandMat,
  );
  dune7.position.set(-2.8, 0.4, -1.4);
  const sedArrow7 = makeForceArrow('#2dd4bf', 1, 0);
  sedArrow7.position.set(-1.3, 0.9, 2.35);
  g7.add(dune7, sedArrow7);

  const mapById: Record<string, THREE.Group> = {
    'lapisan-bumi': g0,
    'subduksi-lipatan': g1,
    'patahan-horst-graben': g2,
    'vulkanisme-intrusi': g3,
    'seisme-megathrust': g4,
    'pelapukan-abrasi': g5,
    'ablasi-deflasi': g6,
    'sedimentasi-delta': g7,
  };

  const dummy = new THREE.Object3D();

  return {
    group,
    getEarthLayerPositions: (out) => {
      anchorKerak.getWorldPosition(out.kerak);
      anchorMantel.getWorldPosition(out.mantel);
      anchorIntiLuar.getWorldPosition(out['inti-luar']);
      anchorIntiDalam.getWorldPosition(out['inti-dalam']);
    },
    update: (
      phenomenonId: string,
      progress: number,
      elapsed: number,
      focusedEarthLayer: EarthLayerFocus = 'all',
    ) => {
      Object.entries(mapById).forEach(([id, grp]) => {
        grp.visible = id === phenomenonId;
      });

      const p = THREE.MathUtils.clamp(progress, 0, 1);

      // 0. Lapisan Bumi (Smooth 3-phase animation: Closed Earth -> Peel Open -> Telescoped Layers + Convection)
      if (g0.visible) {
        g0.rotation.y = Math.sin(elapsed * 0.3) * 0.18;

        // Phase 1 (0..0.5): front 90-degree wedge peels outward cleanly to reveal interior
        const peelAmt = THREE.MathUtils.smoothstep(p, 0.04, 0.55);
        // Phase 2 (0.35..1.0): 4 concentric layers telescope apart for crystal-clear inspection
        const explodeAmt = THREE.MathUtils.smoothstep(p, 0.35, 1.0);

        peelSlice0.position.set(peelAmt * 2.35, peelAmt * 0.25, peelAmt * 2.35);
        peelSlice0.rotation.y = peelAmt * 0.22;

        innerCore0.scale.setScalar(1 + Math.sin(elapsed * 3.0) * 0.045);
        outerCore0.position.set(-explodeAmt * 0.38, 0, -explodeAmt * 0.38);
        mantle0.position.set(-explodeAmt * 0.82, 0, -explodeAmt * 0.82);
        crust0.position.set(-explodeAmt * 1.28, 0, -explodeAmt * 1.28);

        // Animate mantle convection particles circling inside the exposed mantle walls
        const showConv = peelAmt > 0.12;
        for (let i = 0; i < convParticles0.length; i++) {
          const pm = convParticles0[i];
          pm.visible = showConv;
          if (showConv) {
            const onZWall = i >= 6;
            const localPhase = ((elapsed * 0.45 + (i % 6) / 6) % 1) * Math.PI * 2;
            const rMid = 1.98 + Math.sin(localPhase) * 0.34;
            const elev = (onZWall ? 0.35 : -0.2) + Math.cos(localPhase) * 0.72;
            const mPos = mantle0.position;
            if (onZWall) {
              pm.position.set(mPos.x + 0.06, elev, mPos.z + rMid);
            } else {
              pm.position.set(mPos.x + rMid, elev, mPos.z + 0.06);
            }
          }
        }

        // Highlight focused layer cleanly
        const f = focusedEarthLayer;
        innerCoreMat0.emissiveIntensity = f === 'all' || f === 'inti-dalam' ? 1.85 : 0.45;
        outerCoreMat0.emissiveIntensity = f === 'all' || f === 'inti-luar' ? 1.05 : 0.28;
        mantleMat0.emissiveIntensity = f === 'all' || f === 'mantel' ? 0.65 : 0.15;
        mantleCutMat0.emissiveIntensity = f === 'all' || f === 'mantel' ? 0.78 : 0.2;
        crustMat0.emissiveIntensity = f === 'kerak' ? 0.65 : 0.12;

        // Position 3D label anchors right on each visible layer surface/cutaway edge
        anchorIntiDalam.position.set(0.15, 0.15, 0.35);
        anchorIntiLuar.position.set(
          outerCore0.position.x + 1.15,
          outerCore0.position.y + 0.55,
          outerCore0.position.z + 0.15,
        );
        anchorMantel.position.set(
          mantle0.position.x + 0.15,
          mantle0.position.y + 1.15,
          mantle0.position.z + 1.95,
        );
        anchorKerak.position.set(
          crust0.position.x - 1.35,
          crust0.position.y + 2.35,
          crust0.position.z + 0.5,
        );
      }

      // 1. Subduksi & Lipatan
      if (g1.visible) {
        oceanSlab1.position.x = -3.4 + p * 1.1;
        oceanSlab1.position.y = -0.15 - p * 0.45;
        const amp = p * 0.85;
        const compress = 1 - p * 0.18;
        foldLayers1.forEach((layer) => {
          const pos = layer.mesh.geometry.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const lx = pos.getX(i);
            pos.setY(i, layer.baseY[i] + Math.cos(lx * 1.35) * amp);
          }
          pos.needsUpdate = true;
          layer.mesh.geometry.computeVertexNormals();
          layer.mesh.scale.x = compress;
        });
        subArrow1.position.x = -3.4 + ((elapsed * 0.6) % 0.6);
      }

      // 2. Patahan Horst-Graben
      if (g2.visible) {
        hLeft2.position.y = p * 0.55;
        graben2.position.y = -p * 0.9;
        hRight2.position.y = p * 0.55;
      }

      // 3. Vulkanisme & Intrusi
      if (g3.visible) {
        lakolit3.scale.set(0.6 + p * 0.75, 0.35 + p * 0.55, 0.75);
        lakCap3.position.y = -0.2 + p * 0.45;
        lakCap3.scale.set(0.7 + p * 0.7, 0.35 + p * 0.4, 0.8);
        sill3.scale.x = 0.35 + p * 0.75;
        conduit3.scale.y = 0.25 + p * 0.8;
        conduit3.position.y = -1.1 + p * 1.8;
        ashInst3.visible = p > 0.45;
        if (ashInst3.visible) {
          for (let i = 0; i < 36; i++) {
            const age = ((elapsed * 0.9 + i / 36) % 1.2);
            const ang = i * 2.4;
            dummy.position.set(
              Math.cos(ang) * age * 0.75,
              2.8 + age * 2.1 - age * age * 1.1,
              Math.sin(ang) * age * 0.75,
            );
            dummy.scale.setScalar((1 - age / 1.3) * p);
            dummy.updateMatrix();
            ashInst3.setMatrixAt(i, dummy.matrix);
          }
          ashInst3.instanceMatrix.needsUpdate = true;
        }
      }

      // 4. Seisme Megathrust
      if (g4.visible) {
        const waveCycle = (elapsed * 0.55 + p) % 1;
        pShell4.scale.setScalar(0.3 + waveCycle * 4.2);
        (pShell4.material as THREE.MeshBasicMaterial).opacity = (1 - waveCycle) * 0.75;
        const sCycle = Math.max(0.05, waveCycle - 0.18);
        sShell4.scale.setScalar(0.2 + sCycle * 2.9);
        (sShell4.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (1 - sCycle) * 0.85);
        qTop4.position.x = Math.sin(elapsed * 32) * 0.08 * p;
      }

      // 5. Pelapukan & Abrasi
      if (g5.visible) {
        cliffNotch5.position.x = -2.2 - p * 1.15;
        cliffUpper5.position.x = -2.0 - p * 0.45;
        karstPillar5.scale.set(1 - p * 0.35, 0.7 + p * 0.45, 1 - p * 0.35);
        sea5.position.x = 1.5 + Math.sin(elapsed * 3.0) * 0.22;
      }

      // 6. Ablasi & Deflasi Batu Jamur
      if (g6.visible) {
        const cPos = canyonGeo6.attributes.position;
        for (let i = 0; i < cPos.count; i++) {
          const lx = cPos.getX(i);
          const lz = cPos.getZ(i);
          const dist = Math.abs(lx);
          const cut = dist < 0.9 ? (1 - dist / 0.9) * (0.15 + p * 1.05) : 0;
          cPos.setY(i, 0.55 + Math.abs(lx) * 0.25 - cut + Math.sin(lz) * 0.05);
        }
        cPos.needsUpdate = true;
        canyonGeo6.computeVertexNormals();
        riverRibbon6.position.y = 0.55 - p * 0.95;

        const neckScale = Math.max(0.26, 1.0 - p * 0.74);
        stem6.scale.set(neckScale, 1, neckScale);
        for (let i = 0; i < 32; i++) {
          const px = ((elapsed * 3.2 + i * 0.28) % 4.4) + 0.3;
          const py = -0.8 + ((i * 13) % 9) * 0.1;
          const pz = Math.sin(i * 3.1) * 1.4;
          dummy.position.set(px, py, pz);
          dummy.scale.setScalar(0.6 + p * 0.7);
          dummy.updateMatrix();
          windInst6.setMatrixAt(i, dummy.matrix);
        }
        windInst6.instanceMatrix.needsUpdate = true;
      }

      // 7. Sedimentasi Delta & Gumuk Pasir
      if (g7.visible) {
        deltaLobes7.forEach((lobe, idx) => {
          const s = 0.2 + p * 1.25 * (1 - Math.abs(idx - 1.5) * 0.1);
          lobe.scale.set(s, 0.65 + p * 0.45, s);
          lobe.position.x = -1.6 + p * 1.35;
        });
        dune7.scale.set(0.7 + p * 0.55, 0.25 + p * 0.75, 0.8 + p * 0.4);
      }
    },
  };
}
