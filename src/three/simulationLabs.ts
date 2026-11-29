import * as THREE from 'three';
import { SimulationState } from '../types/geology';
import { ProceduralTextureSet } from './proceduralTextures';

export interface SimulationLabController {
  group: THREE.Group;
  update: (
    state: SimulationState,
    elapsed: number,
    dt: number,
    outCameraShake: THREE.Vector3,
  ) => void;
}

export function createSimulationLabs(textures: ProceduralTextureSet): SimulationLabController {
  const group = new THREE.Group();

  // Shared grounded survey base pedestal shadow
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -2.35;
  group.add(shadowPlane);

  // =========================================================================
  // 1. TEKTONISME GROUP
  // =========================================================================
  const tektonismeGroup = new THREE.Group();
  group.add(tektonismeGroup);

  // 1A. Lipatan (3-layer deformable sedimentary strata slab)
  const lipatanSub = new THREE.Group();
  tektonismeGroup.add(lipatanSub);

  const foldLayers: Array<{
    mesh: THREE.Mesh;
    baseY: Float32Array;
    baseOffset: number;
  }> = [];

  const layerColors = ['#3b6f38', '#c29b61', '#785e47', '#475569'];
  layerColors.forEach((col, idx) => {
    const geo = new THREE.BoxGeometry(9.6, 0.52, 4.4, 48, 2, 12);
    const pos = geo.attributes.position;
    const baseY = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      baseY[i] = pos.getY(i);
    }
    const mat = new THREE.MeshStandardMaterial({
      color: col,
      roughness: idx === 0 ? 0.8 : 0.9,
      metalness: 0.02,
    });
    const mesh = new THREE.Mesh(geo, mat);
    const baseOffset = 0.78 - idx * 0.52;
    mesh.position.y = baseOffset;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    lipatanSub.add(mesh);
    foldLayers.push({ mesh, baseY, baseOffset });
  });

  // Compression force arrows (left & right)
  const arrowMat = new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    emissive: '#d97706',
    emissiveIntensity: 0.4,
    roughness: 0.35,
  });
  const makeArrow = (dir: 1 | -1) => {
    const g = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.9, 10), arrowMat);
    shaft.rotation.z = Math.PI / 2;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.45, 12), arrowMat);
    head.rotation.z = dir === 1 ? -Math.PI / 2 : Math.PI / 2;
    head.position.x = dir * 0.55;
    g.add(shaft, head);
    return g;
  };
  const leftArrow = makeArrow(1);
  leftArrow.position.set(-5.7, 0.3, 0);
  const rightArrow = makeArrow(-1);
  rightArrow.position.set(5.7, 0.3, 0);
  lipatanSub.add(leftArrow, rightArrow);

  // 1B. Patahan (Horst-Graben 3 fault blocks)
  const patahanSub = new THREE.Group();
  tektonismeGroup.add(patahanSub);

  const strataBlockMat = new THREE.MeshStandardMaterial({
    map: textures.strata,
    roughness: 0.86,
  });
  const topGrassMat = new THREE.MeshStandardMaterial({
    map: textures.terrain,
    roughness: 0.82,
  });

  const makeFaultBlock = (w: number) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, 2.2, 4.4), strataBlockMat);
    body.castShadow = true;
    body.receiveShadow = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w, 0.24, 4.42), topGrassMat);
    cap.position.y = 1.12;
    cap.castShadow = true;
    cap.receiveShadow = true;
    g.add(body, cap);
    return g;
  };

  const horstLeft = makeFaultBlock(3.0);
  horstLeft.position.set(-3.1, 0, 0);
  const grabenCenter = makeFaultBlock(3.1);
  grabenCenter.position.set(0, 0, 0);
  const horstRight = makeFaultBlock(3.0);
  horstRight.position.set(3.1, 0, 0);
  patahanSub.add(horstLeft, grabenCenter, horstRight);

  const faultGlowMat = new THREE.MeshBasicMaterial({
    color: '#fb923c',
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
  });
  const faultSlipL = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 2.8), faultGlowMat);
  faultSlipL.position.set(-1.55, 0.1, 2.22);
  const faultSlipR = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 2.8), faultGlowMat);
  faultSlipR.position.set(1.55, 0.1, 2.22);
  patahanSub.add(faultSlipL, faultSlipR);

  // 1C. Epirogenetik (+/-)
  const epiroSub = new THREE.Group();
  tektonismeGroup.add(epiroSub);

  const epiroLand = new THREE.Group();
  const landBase = new THREE.Mesh(new THREE.BoxGeometry(5.8, 2.2, 4.4), strataBlockMat);
  landBase.position.set(-1.8, -0.3, 0);
  const landTop = new THREE.Mesh(new THREE.BoxGeometry(5.82, 0.25, 4.42), topGrassMat);
  landTop.position.set(-1.8, 0.82, 0);
  // Coastal coral terrace & survey markers on landmass
  const terrace = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.4, 4.35),
    new THREE.MeshStandardMaterial({ color: '#d6b47c', roughness: 0.9 }),
  );
  terrace.position.set(1.5, 0.45, 0);
  epiroLand.add(landBase, landTop, terrace);
  // Trees on landmass
  const treeMat = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.85 });
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.9 });
  for (let i = 0; i < 4; i++) {
    const t = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.35, 8), trunkMat);
    tr.position.y = 0.17;
    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.55, 8), treeMat);
    crown.position.y = 0.55;
    t.add(tr, crown);
    t.position.set(-3.4 + i * 1.15, 0.95, (i % 2 === 0 ? 1 : -1) * 0.9);
    epiroLand.add(t);
  }
  epiroSub.add(epiroLand);

  const epiroSea = new THREE.Mesh(
    new THREE.BoxGeometry(9.8, 1.4, 4.36),
    new THREE.MeshPhysicalMaterial({
      map: textures.water,
      color: '#0284c7',
      transparent: true,
      opacity: 0.62,
      roughness: 0.15,
      depthWrite: false,
    }),
  );
  epiroSea.position.set(0.1, -0.25, 0);
  epiroSea.renderOrder = 2;
  epiroSub.add(epiroSea);

  // =========================================================================
  // 2. VULKANISME GROUP
  // =========================================================================
  const vulkanismeGroup = new THREE.Group();
  group.add(vulkanismeGroup);

  const volcBase = new THREE.Mesh(new THREE.BoxGeometry(9.6, 2.2, 4.6), strataBlockMat);
  volcBase.position.set(0, -1.1, 0);
  volcBase.receiveShadow = true;
  vulkanismeGroup.add(volcBase);

  // Volcano cone (morphed dynamically between Strato steep & Perisai wide shield)
  const coneGeo = new THREE.CylinderGeometry(0.38, 3.6, 3.2, 32, 12, false, 0, Math.PI * 1.35);
  coneGeo.rotateY(Math.PI * 0.82); // Cutaway facing front +Z
  const conePos = coneGeo.attributes.position;
  const coneBasePos = new Float32Array(conePos.array);
  const volcCone = new THREE.Mesh(
    coneGeo,
    new THREE.MeshStandardMaterial({
      color: '#4b5563',
      roughness: 0.88,
      side: THREE.DoubleSide,
    }),
  );
  volcCone.position.set(0, 1.6, 0);
  volcCone.castShadow = true;
  volcCone.receiveShadow = true;
  vulkanismeGroup.add(volcCone);

  // Magma Chamber, Conduit, Lakolit, Sill, Dike, Batolit
  const lavaMat = new THREE.MeshStandardMaterial({
    map: textures.magma,
    emissive: '#f97316',
    emissiveMap: textures.magma,
    emissiveIntensity: 1.5,
    roughness: 0.3,
  });

  const batolitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.45, 22, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    lavaMat,
  );
  batolitMesh.scale.set(1.5, 0.75, 0.85);
  batolitMesh.position.set(0, -2.18, 0.65);
  vulkanismeGroup.add(batolitMesh);

  const magmaConduit = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 4.5, 16), lavaMat);
  magmaConduit.position.set(0, 0.9, 0);
  vulkanismeGroup.add(magmaConduit);

  const lakolitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.85, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    lavaMat,
  );
  lakolitMesh.scale.set(1.35, 0.75, 0.7);
  lakolitMesh.position.set(2.35, -0.55, 1.65);
  vulkanismeGroup.add(lakolitMesh);

  // Overlying strata bulge lifted by Lakolit
  const lakolitCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.98, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    topGrassMat,
  );
  lakolitCap.scale.set(1.42, 0.65, 0.75);
  lakolitCap.position.set(2.35, -0.02, 1.65);
  vulkanismeGroup.add(lakolitCap);

  const sillMesh = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.18, 0.6), lavaMat);
  sillMesh.position.set(-2.25, -0.85, 2.02);
  vulkanismeGroup.add(sillMesh);

  const dikeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.45, 0.5), lavaMat);
  dikeMesh.position.set(-1.3, -1.2, 2.04);
  dikeMesh.rotation.z = -0.22;
  vulkanismeGroup.add(dikeMesh);

  // Lava flows for Perisai effusive eruption
  const lavaStreamMat = lavaMat.clone();
  const lavaFlowL = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 0.45), lavaStreamMat);
  lavaFlowL.position.set(-1.4, 0.45, 0.35);
  lavaFlowL.rotation.z = 0.35;
  const lavaFlowR = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 0.45), lavaStreamMat);
  lavaFlowR.position.set(1.4, 0.45, 0.35);
  lavaFlowR.rotation.z = -0.35;
  vulkanismeGroup.add(lavaFlowL, lavaFlowR);

  // Eruption Particle Pool (60 pyroclastic ash & ember particles)
  const eruptCount = 60;
  const eruptGeo = new THREE.DodecahedronGeometry(0.16, 0);
  const eruptMat = new THREE.MeshStandardMaterial({
    color: '#fb923c',
    emissive: '#ef4444',
    emissiveIntensity: 1.2,
    roughness: 0.6,
  });
  const eruptInst = new THREE.InstancedMesh(eruptGeo, eruptMat, eruptCount);
  eruptInst.frustumCulled = false;
  vulkanismeGroup.add(eruptInst);

  // =========================================================================
  // 3. SEISME GROUP
  // =========================================================================
  const seismeGroup = new THREE.Group();
  group.add(seismeGroup);

  const quakeCrust = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 3.6, 4.6),
    new THREE.MeshStandardMaterial({
      map: textures.strata,
      roughness: 0.85,
      transparent: true,
      opacity: 0.72,
    }),
  );
  quakeCrust.position.set(0, -0.4, 0);
  seismeGroup.add(quakeCrust);

  const quakeSurface = new THREE.Group();
  const surfaceSlab = new THREE.Mesh(new THREE.BoxGeometry(9.7, 0.25, 4.7), topGrassMat);
  surfaceSlab.position.set(0, 1.48, 0);
  surfaceSlab.receiveShadow = true;
  quakeSurface.add(surfaceSlab);

  // Surface city buildings + seismograph station near Episentrum
  const bldgMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.5, metalness: 0.2 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.6 });
  const buildingCoords = [
    [-2.4, -0.8, 0.8],
    [-1.2, 0.9, 1.15],
    [0.9, -0.7, 1.4],
    [2.1, 0.8, 0.95],
    [3.1, -0.4, 0.75],
  ];
  const buildings: THREE.Group[] = [];
  buildingCoords.forEach(([bx, bz, bh]) => {
    const b = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.55, bh, 0.55), bldgMat);
    box.position.y = bh / 2;
    box.castShadow = true;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.62), roofMat);
    roof.position.y = bh + 0.05;
    b.add(box, roof);
    b.position.set(bx, 1.6, bz);
    quakeSurface.add(b);
    buildings.push(b);
  });
  seismeGroup.add(quakeSurface);

  // Hiposentrum glowing core
  const hypoMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 20, 20),
    new THREE.MeshStandardMaterial({
      color: '#ef4444',
      emissive: '#ef4444',
      emissiveIntensity: 1.8,
    }),
  );
  seismeGroup.add(hypoMesh);

  // Vertical projection ray from Hiposentrum to Episentrum
  const rayLineGeo = new THREE.CylinderGeometry(0.03, 0.03, 1, 8);
  const rayLineMesh = new THREE.Mesh(
    rayLineGeo,
    new THREE.MeshBasicMaterial({ color: '#fbbf24', transparent: true, opacity: 0.8 }),
  );
  seismeGroup.add(rayLineMesh);

  // Episentrum surface target rings
  const epiTarget = new THREE.Mesh(
    new THREE.RingGeometry(0.25, 0.42, 32),
    new THREE.MeshBasicMaterial({ color: '#f59e0b', side: THREE.DoubleSide }),
  );
  epiTarget.rotation.x = -Math.PI / 2;
  epiTarget.position.set(0, 1.63, 0);
  seismeGroup.add(epiTarget);

  // Expanding P-wave & S-wave 3D rings
  const pWaveShell = new THREE.Mesh(
    new THREE.SphereGeometry(1, 24, 18),
    new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    }),
  );
  const sWaveShell = new THREE.Mesh(
    new THREE.SphereGeometry(1, 20, 14),
    new THREE.MeshBasicMaterial({
      color: '#fb7185',
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    }),
  );
  seismeGroup.add(pWaveShell, sWaveShell);

  // =========================================================================
  // 4. PELAPUKAN & EROSI GROUP
  // =========================================================================
  const erosionGroup = new THREE.Group();
  group.add(erosionGroup);

  // 4A. Ablasi (V-shaped river valley carving)
  const ablasiSub = new THREE.Group();
  erosionGroup.add(ablasiSub);
  const ablasiGeo = new THREE.PlaneGeometry(9.4, 5.2, 60, 36);
  ablasiGeo.rotateX(-Math.PI / 2);
  const ablasiMesh = new THREE.Mesh(
    ablasiGeo,
    new THREE.MeshStandardMaterial({ map: textures.terrain, roughness: 0.85, side: THREE.DoubleSide }),
  );
  ablasiMesh.position.y = 0.2;
  ablasiMesh.castShadow = true;
  ablasiMesh.receiveShadow = true;
  ablasiSub.add(ablasiMesh);

  const ablasiBase = new THREE.Mesh(new THREE.BoxGeometry(9.4, 1.2, 5.2), strataBlockMat);
  ablasiBase.position.y = -0.8;
  ablasiSub.add(ablasiBase);

  const ablasiRiver = new THREE.Mesh(
    new THREE.BoxGeometry(9.42, 0.18, 0.9),
    new THREE.MeshStandardMaterial({ color: '#0ea5e9', roughness: 0.15 }),
  );
  ablasiRiver.position.y = -0.1;
  ablasiSub.add(ablasiRiver);

  // 4B. Abrasi (Coastal sea cliff + undercut notch + animated ocean waves)
  const abrasiSub = new THREE.Group();
  erosionGroup.add(abrasiSub);
  const cliffUpper = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 1.4, 4.6),
    new THREE.MeshStandardMaterial({ map: textures.strata, roughness: 0.88 }),
  );
  cliffUpper.position.set(-2.2, 1.0, 0);
  cliffUpper.castShadow = true;
  const cliffLower = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 1.3, 4.55),
    new THREE.MeshStandardMaterial({ color: '#6b5b4b', roughness: 0.9 }),
  );
  cliffLower.position.set(-2.5, -0.35, 0);
  const cliffTop = new THREE.Mesh(new THREE.BoxGeometry(4.42, 0.2, 4.62), topGrassMat);
  cliffTop.position.set(-2.2, 1.75, 0);
  const seaStack = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.65, 1.6, 10),
    new THREE.MeshStandardMaterial({ color: '#786858', roughness: 0.9 }),
  );
  seaStack.position.set(1.6, 0.1, 0.5);
  const abrasiSea = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 1.1, 4.56),
    new THREE.MeshPhysicalMaterial({
      map: textures.water,
      color: '#0284c7',
      transparent: true,
      opacity: 0.62,
      roughness: 0.15,
      depthWrite: false,
    }),
  );
  abrasiSea.position.set(1.4, -0.55, 0);
  abrasiSub.add(cliffUpper, cliffLower, cliffTop, seaStack, abrasiSea);

  // 4C. Deflasi (Batu Jamur / Mushroom Rock + sand-blast particles)
  const deflasiSub = new THREE.Group();
  erosionGroup.add(deflasiSub);
  const desertFloor = new THREE.Mesh(
    new THREE.BoxGeometry(9.4, 0.6, 5.2),
    new THREE.MeshStandardMaterial({ map: textures.sand, roughness: 0.94 }),
  );
  desertFloor.position.y = -1.2;
  desertFloor.receiveShadow = true;
  deflasiSub.add(desertFloor);

  const mushroomRockMat = new THREE.MeshStandardMaterial({
    map: textures.strata,
    color: '#d4b483',
    roughness: 0.9,
  });
  const mBase = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.35, 0.45, 16), mushroomRockMat);
  mBase.position.y = -0.68;
  const mStem = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 1.35, 16), mushroomRockMat);
  mStem.position.y = 0.2;
  const mCap = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.45, 0.95, 16), mushroomRockMat);
  mCap.position.y = 1.35;
  mCap.castShadow = true;
  deflasiSub.add(mBase, mStem, mCap);

  // Sand particles
  const windCount = 48;
  const windInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.06, 6, 6),
    new THREE.MeshBasicMaterial({ color: '#fde68a', transparent: true, opacity: 0.75 }),
    windCount,
  );
  windInst.frustumCulled = false;
  deflasiSub.add(windInst);

  // 4D. Pelapukan (Physical fractures + chemical karst + moss)
  const pelapukanSub = new THREE.Group();
  erosionGroup.add(pelapukanSub);
  const graniteBase = new THREE.Mesh(
    new THREE.BoxGeometry(9.0, 0.6, 5.0),
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.9 }),
  );
  graniteBase.position.y = -1.2;
  pelapukanSub.add(graniteBase);

  const rockBlocks: THREE.Mesh[] = [];
  const blockOffsets = [
    [-1.4, -0.1, -0.7],
    [1.4, -0.1, -0.7],
    [-1.4, -0.1, 0.8],
    [1.4, -0.1, 0.8],
    [-1.3, 1.1, 0.0],
    [1.3, 1.1, 0.0],
  ];
  blockOffsets.forEach(([x, y, z], i) => {
    const b = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.25, 1),
      new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? '#94a3b8' : '#78716c',
        roughness: 0.92,
      }),
    );
    b.scale.set(1.2, 0.75, 1.0);
    b.position.set(x, y, z);
    b.castShadow = true;
    pelapukanSub.add(b);
    rockBlocks.push(b);
  });

  // =========================================================================
  // 5. SEDIMENTASI GROUP
  // =========================================================================
  const sedimentGroup = new THREE.Group();
  group.add(sedimentGroup);

  // 5A. Delta Fluvial
  const deltaSub = new THREE.Group();
  sedimentGroup.add(deltaSub);
  const deltaSea = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.8, 5.4),
    new THREE.MeshPhysicalMaterial({
      map: textures.water,
      color: '#0284c7',
      transparent: true,
      opacity: 0.65,
      roughness: 0.14,
      depthWrite: false,
    }),
  );
  deltaSea.position.set(0.8, -0.6, 0);
  deltaSub.add(deltaSea);

  const mainlandDelta = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.4, 5.4), topGrassMat);
  mainlandDelta.position.set(-3.2, -0.2, 0);
  deltaSub.add(mainlandDelta);

  const mainChannel = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 0.16, 0.65),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.15 }),
  );
  mainChannel.position.set(-3.1, 0.48, 0);
  deltaSub.add(mainChannel);

  const deltaLobes: THREE.Mesh[] = [];
  const lobeAngles = [-0.55, -0.18, 0.18, 0.55];
  lobeAngles.forEach((ang) => {
    const lobe = new THREE.Mesh(
      new THREE.ConeGeometry(1.5, 0.35, 12, 1, false, 0, Math.PI * 0.65),
      new THREE.MeshStandardMaterial({ map: textures.sand, roughness: 0.9 }),
    );
    lobe.rotation.y = Math.PI * 0.2 + ang;
    lobe.position.set(-1.3, -0.15, ang * 1.4);
    deltaSub.add(lobe);
    deltaLobes.push(lobe);
  });

  // 5B. Tombolo Marine
  const tomboloSub = new THREE.Group();
  sedimentGroup.add(tomboloSub);
  const tomboloSea = deltaSea.clone();
  tomboloSea.position.set(0, -0.6, 0);
  tomboloSub.add(tomboloSea);

  const tomboloCoast = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.3, 5.4), topGrassMat);
  tomboloCoast.position.set(-3.5, -0.2, 0);
  const offshoreIsland = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.25, 1.5, 14),
    topGrassMat,
  );
  offshoreIsland.position.set(2.9, -0.1, 0);
  const tomboloSpit = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, 0.35, 0.85),
    new THREE.MeshStandardMaterial({ map: textures.sand, roughness: 0.9 }),
  );
  tomboloSpit.position.set(-2.0, -0.18, 0);
  tomboloSub.add(tomboloCoast, offshoreIsland, tomboloSpit);

  // 5C. Gumuk Pasir Aeolis (Barchan Dunes)
  const gumukSub = new THREE.Group();
  sedimentGroup.add(gumukSub);
  const duneFloor = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.6, 5.4),
    new THREE.MeshStandardMaterial({ map: textures.sand, roughness: 0.95 }),
  );
  duneFloor.position.y = -1.2;
  gumukSub.add(duneFloor);

  const barchanDunes: THREE.Mesh[] = [];
  const duneOffsets = [
    [-2.4, -1.1],
    [0.2, 0.6],
    [2.3, -0.8],
  ];
  duneOffsets.forEach(([dx, dz]) => {
    const d = new THREE.Mesh(
      new THREE.SphereGeometry(1.35, 22, 14, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ map: textures.sand, roughness: 0.92 }),
    );
    d.position.set(dx, -0.92, dz);
    d.castShadow = true;
    d.receiveShadow = true;
    gumukSub.add(d);
    barchanDunes.push(d);
  });

  // State tracking for triggered eruptions & earthquakes
  let lastEruptionCount = 0;
  let eruptionTimer = 0;
  let lastQuakeCount = 0;
  let quakeTimer = 0;
  const dummy = new THREE.Object3D();

  return {
    group,
    update: (
      state: SimulationState,
      elapsed: number,
      dt: number,
      outCameraShake: THREE.Vector3,
    ) => {
      outCameraShake.set(0, 0, 0);

      // Toggle category groups
      tektonismeGroup.visible = state.category === 'tektonisme';
      vulkanismeGroup.visible = state.category === 'vulkanisme';
      seismeGroup.visible = state.category === 'seisme';
      erosionGroup.visible = state.category === 'pelapukan_erosi';
      sedimentGroup.visible = state.category === 'sedimentasi';

      // Trigger detection
      if (state.eruptionTriggerCount !== lastEruptionCount) {
        lastEruptionCount = state.eruptionTriggerCount;
        eruptionTimer = 2.6;
      }
      if (eruptionTimer > 0) eruptionTimer = Math.max(0, eruptionTimer - dt);

      if (state.quakeTriggerCount !== lastQuakeCount) {
        lastQuakeCount = state.quakeTriggerCount;
        quakeTimer = 2.8;
      }
      if (quakeTimer > 0) quakeTimer = Math.max(0, quakeTimer - dt);

      // ---------------------------------------------------------------------
      // 1. Update Tektonisme
      // ---------------------------------------------------------------------
      if (tektonismeGroup.visible) {
        lipatanSub.visible = state.tektonismeSubMode === 'lipatan';
        patahanSub.visible = state.tektonismeSubMode === 'patahan';
        epiroSub.visible = state.tektonismeSubMode === 'epirogenetik';

        if (lipatanSub.visible) {
          const forceNorm = state.tectonicForce / 100;
          const plastNorm = state.rockPlasticity / 100;
          const amp = forceNorm * (0.25 + plastNorm * 0.95);
          const compressX = 1 - forceNorm * 0.22;

          foldLayers.forEach((layer) => {
            const pos = layer.mesh.geometry.attributes.position;
            for (let i = 0; i < pos.count; i++) {
              const lx = pos.getX(i);
              const wave = Math.cos(lx * 1.15) * amp;
              pos.setY(i, layer.baseY[i] + wave);
            }
            pos.needsUpdate = true;
            layer.mesh.geometry.computeVertexNormals();
            layer.mesh.scale.x = compressX;
          });

          const pulse = Math.sin(elapsed * 3.5) * 0.12 * forceNorm;
          leftArrow.position.x = -5.7 * compressX + pulse;
          rightArrow.position.x = 5.7 * compressX - pulse;
        }

        if (patahanSub.visible) {
          const forceNorm = state.tectonicForce / 100;
          const brittleness = 1 - state.rockPlasticity / 150;
          const offset = forceNorm * brittleness * 1.1;

          horstLeft.position.y = THREE.MathUtils.damp(horstLeft.position.y, offset * 0.55, 6, dt);
          grabenCenter.position.y = THREE.MathUtils.damp(grabenCenter.position.y, -offset * 0.95, 6, dt);
          horstRight.position.y = THREE.MathUtils.damp(horstRight.position.y, offset * 0.55, 6, dt);
          faultGlowMat.opacity = 0.25 + forceNorm * 0.65;
        }

        if (epiroSub.visible) {
          const forceNorm = state.tectonicForce / 100;
          const targetY = state.epiroDirection === 'positif' ? forceNorm * 0.95 : -forceNorm * 0.95;
          epiroLand.position.y = THREE.MathUtils.damp(epiroLand.position.y, targetY, 5, dt);
        }
      }

      // ---------------------------------------------------------------------
      // 2. Update Vulkanisme
      // ---------------------------------------------------------------------
      if (vulkanismeGroup.visible) {
        const isShield = state.vulkanismeSubMode === 'perisai';
        const isIntrusion = state.vulkanismeSubMode === 'intrusi';

        // Morph volcano cone profile: Perisai = wide & gentle, Strato = tall & steep
        const targetWidthScale = isShield ? 1.48 : 0.92;
        const targetHeightScale = isShield ? 0.45 : 1.05;
        const targetSill = isIntrusion ? 1.25 : 0.85;

        for (let i = 0; i < conePos.count; i++) {
          const bx = coneBasePos[i * 3];
          const by = coneBasePos[i * 3 + 1];
          const bz = coneBasePos[i * 3 + 2];
          conePos.setXYZ(
            i,
            bx * targetWidthScale,
            by * targetHeightScale,
            bz * targetWidthScale,
          );
        }
        conePos.needsUpdate = true;
        coneGeo.computeVertexNormals();
        volcCone.position.y = 1.6 * targetHeightScale;

        // Pressure & Intrusion depth
        const pressNorm = state.magmaPressure / 100;
        const depthNorm = state.intrusionDepth / 100;
        batolitMesh.scale.set(1.2 + pressNorm * 0.6, 0.55 + pressNorm * 0.35, 0.85);
        lakolitMesh.position.y = -0.25 - depthNorm * 0.95;
        lakolitMesh.scale.set(1.1 + pressNorm * 0.55, 0.55 + pressNorm * 0.5, 0.75);
        lakolitCap.position.y = lakolitMesh.position.y + 0.52;
        lakolitCap.scale.set(1.18 + pressNorm * 0.55, 0.5 + pressNorm * 0.45, 0.8);
        sillMesh.scale.x = targetSill * (0.7 + pressNorm * 0.5);

        // Lava flow visibility during Perisai eruption
        const activeErupt = eruptionTimer > 0;
        const flowProgress = activeErupt && isShield ? Math.sin(((2.6 - eruptionTimer) / 2.6) * Math.PI) : 0;
        lavaFlowL.visible = isShield && activeErupt;
        lavaFlowR.visible = isShield && activeErupt;
        lavaFlowL.scale.x = 0.2 + flowProgress * 1.1;
        lavaFlowR.scale.x = 0.2 + flowProgress * 1.1;

        // Pyroclastic particles
        eruptInst.visible = activeErupt;
        if (activeErupt) {
          const viscFactor = state.silicaViscosity / 100;
          const explosivity = isShield ? 0.35 : 0.6 + viscFactor * 0.9 + pressNorm * 0.5;
          const crestY = 3.1 * targetHeightScale;

          for (let i = 0; i < eruptCount; i++) {
            const age = ((2.6 - eruptionTimer) * 1.3 + (i / eruptCount) * 1.6) % 1.6;
            const ang = i * 2.399;
            const spread = age * (isShield ? 1.8 : 1.15);
            const vy = explosivity * 3.8 * age - 2.6 * age * age;
            dummy.position.set(
              Math.cos(ang) * spread * 0.65,
              Math.max(0.2, crestY + vy),
              Math.sin(ang) * spread * 0.65,
            );
            const s = (1 - age / 1.7) * (isShield ? 0.5 : 1.0);
            dummy.scale.setScalar(Math.max(0.05, s));
            dummy.rotation.set(elapsed * 2 + i, elapsed + i, 0);
            dummy.updateMatrix();
            eruptInst.setMatrixAt(i, dummy.matrix);
          }
          eruptInst.instanceMatrix.needsUpdate = true;

          if (!isShield) {
            const shakeAmt = (eruptionTimer / 2.6) * 0.14 * pressNorm;
            outCameraShake.set(
              (Math.random() - 0.5) * shakeAmt,
              (Math.random() - 0.5) * shakeAmt,
              0,
            );
          }
        }
      }

      // ---------------------------------------------------------------------
      // 3. Update Seisme
      // ---------------------------------------------------------------------
      if (seismeGroup.visible) {
        // Map hypocenterDepth (10..300 km) -> Y (+1.05 shallow .. -1.85 deep)
        const depthNorm = (state.hypocenterDepth - 10) / 290;
        const hypoY = 1.05 - depthNorm * 2.9;
        hypoMesh.position.set(0, hypoY, 0);

        const rayHeight = Math.max(0.2, 1.55 - hypoY);
        rayLineMesh.scale.y = rayHeight;
        rayLineMesh.position.set(0, hypoY + rayHeight / 2, 0);

        const magNorm = (state.magnitudeMw - 4.0) / 4.5;
        const surfaceIntensity = magNorm * (1.15 - depthNorm * 0.65);

        if (quakeTimer > 0) {
          const progress = 2.8 - quakeTimer; // 0 -> 2.8s
          const pRadius = 0.3 + progress * 3.2;
          const sRadius = Math.max(0.1, 0.2 + (progress - 0.25) * 2.1);

          pWaveShell.visible = true;
          pWaveShell.position.copy(hypoMesh.position);
          pWaveShell.scale.setScalar(pRadius);
          (pWaveShell.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.75 - progress * 0.28);

          sWaveShell.visible = progress > 0.25;
          sWaveShell.position.copy(hypoMesh.position);
          sWaveShell.scale.setScalar(sRadius);
          (sWaveShell.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.85 - (progress - 0.25) * 0.32);

          // Tremor buildings & camera shake
          const decay = quakeTimer / 2.8;
          const shake = Math.sin(elapsed * 42) * 0.18 * surfaceIntensity * decay;
          quakeSurface.position.x = shake;
          buildings.forEach((b, idx) => {
            b.rotation.z = Math.sin(elapsed * 38 + idx) * 0.14 * surfaceIntensity * decay;
          });
          outCameraShake.set(shake * 0.45, Math.cos(elapsed * 48) * 0.08 * surfaceIntensity * decay, 0);
        } else {
          pWaveShell.visible = false;
          sWaveShell.visible = false;
          quakeSurface.position.x = 0;
          buildings.forEach((b) => {
            b.rotation.z = THREE.MathUtils.damp(b.rotation.z, 0, 8, dt);
          });
        }
      }

      // ---------------------------------------------------------------------
      // 4. Update Pelapukan & Erosi
      // ---------------------------------------------------------------------
      if (erosionGroup.visible) {
        ablasiSub.visible = state.erosionSubMode === 'ablasi';
        abrasiSub.visible = state.erosionSubMode === 'abrasi';
        deflasiSub.visible = state.erosionSubMode === 'deflasi';
        pelapukanSub.visible = state.erosionSubMode === 'pelapukan';

        const intNorm = state.agentIntensity / 100;
        const durNorm = state.erosionDuration / 100;
        const effect = intNorm * 0.55 + durNorm * 0.45;

        if (ablasiSub.visible) {
          const pos = ablasiGeo.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const z = pos.getZ(i);
            const meander = Math.sin(x * 0.65) * 0.55;
            const dist = Math.abs(z - meander);
            const width = 0.55 + effect * 1.1;
            const depth = dist < width ? (1 - dist / width) * (0.25 + effect * 1.45) : 0;
            const hill = Math.abs(z) * 0.32 + Math.cos(x * 0.45) * 0.18;
            pos.setY(i, 0.85 + hill - depth);
          }
          pos.needsUpdate = true;
          ablasiGeo.computeVertexNormals();
          ablasiRiver.scale.z = 0.6 + intNorm * 0.9;
          ablasiRiver.position.y = 0.72 - effect * 1.25;
        }

        if (abrasiSub.visible) {
          // Cliff retreat & undercut notch
          cliffUpper.position.x = -2.2 - effect * 0.75;
          cliffTop.position.x = cliffUpper.position.x;
          cliffLower.position.x = -2.5 - effect * 1.25; // Notch carves deeper under upper cliff!
          seaStack.scale.setScalar(Math.max(0.35, 1.15 - effect * 0.65));
          abrasiSea.position.x = 1.4 + Math.sin(elapsed * 3.2) * (0.12 + intNorm * 0.35);
        }

        if (deflasiSub.visible) {
          // Mushroom rock neck shrinks dramatically as wind abrasion & duration grow
          const neckRadius = Math.max(0.24, 1.0 - effect * 0.76);
          mStem.scale.set(neckRadius, 1, neckRadius);

          for (let i = 0; i < windCount; i++) {
            const px = ((elapsed * (1.5 + intNorm * 4.5) + i * 0.35) % 9.4) - 4.7;
            const py = -0.75 + ((i * 19) % 10) * 0.11; // Concentrated low near ground (korasi height!)
            const pz = Math.sin(i * 4.2) * 1.8;
            dummy.position.set(px, py, pz);
            dummy.scale.setScalar(0.5 + intNorm * 0.8);
            dummy.updateMatrix();
            windInst.setMatrixAt(i, dummy.matrix);
          }
          windInst.instanceMatrix.needsUpdate = true;
        }

        if (pelapukanSub.visible) {
          rockBlocks.forEach((b, idx) => {
            const base = blockOffsets[idx];
            const split = effect * 0.42;
            const sx = base[0] > 0 ? base[0] + split : base[0] - split;
            const sz = base[2] > 0 ? base[2] + split * 0.6 : base[2] - split * 0.6;
            b.position.set(sx, base[1] - (idx >= 4 ? effect * 0.2 : 0), sz);
            b.scale.setScalar(Math.max(0.55, 1.1 - effect * 0.38));
          });
        }
      }

      // ---------------------------------------------------------------------
      // 5. Update Sedimentasi
      // ---------------------------------------------------------------------
      if (sedimentGroup.visible) {
        deltaSub.visible = state.sedimentSubMode === 'delta';
        tomboloSub.visible = state.sedimentSubMode === 'tombolo';
        gumukSub.visible = state.sedimentSubMode === 'gumuk_pasir';

        const supply = state.sedimentSupply / 100;
        const energy = state.transportEnergy / 100;
        const timeNorm = state.depositionTime / 100;
        const growth = supply * 0.5 + timeNorm * 0.5;

        if (deltaSub.visible) {
          deltaLobes.forEach((lobe, idx) => {
            const s = 0.25 + growth * 1.35 * (1 - Math.abs(idx - 1.5) * 0.12);
            lobe.scale.set(s, 0.7 + supply * 0.5, s);
            lobe.position.x = -1.6 + growth * 1.35;
          });
        }

        if (tomboloSub.visible) {
          const bridgeLen = 0.15 + growth * 0.95 + energy * 0.15;
          const clampedLen = Math.min(1.08, bridgeLen);
          tomboloSpit.scale.x = clampedLen;
          tomboloSpit.position.x = -2.2 + clampedLen * 2.25;
        }

        if (gumukSub.visible) {
          barchanDunes.forEach((d, idx) => {
            const h = 0.25 + supply * 0.85;
            const drift = ((energy * 1.5 + timeNorm * 1.2) % 2.4) - 1.0;
            d.scale.set(0.8 + supply * 0.5, h, 0.9 + energy * 0.35);
            d.position.x = duneOffsets[idx][0] + drift * 0.65;
          });
        }
      }
    },
  };
}
