import * as THREE from 'three';
import { DIORAMA_PHENOMENA } from '../data/geologyData';
import { ProceduralTextureSet } from './proceduralTextures';

export interface DioramaController {
  group: THREE.Group;
  pinTargets: THREE.Mesh[];
  update: (elapsed: number, dt: number, selectedId: string | null, hoveredId: string | null) => void;
  getPinWorldPosition: (id: string, out: THREE.Vector3) => boolean;
}

const _tmpScaleVec3 = new THREE.Vector3();

export function createGeologyDiorama(
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean,
): DioramaController {
  const group = new THREE.Group();

  // Contact shadow grounding beneath diorama
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 12),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    }),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -3.45;
  group.add(shadowPlane);

  // 1. Asthenosphere (Upper Mantle convective magma base)
  const asthenoMat = new THREE.MeshStandardMaterial({
    map: textures.magma,
    emissive: new THREE.Color('#ea580c'),
    emissiveMap: textures.magma,
    emissiveIntensity: 0.95,
    roughness: 0.45,
    metalness: 0.05,
  });
  const asthenoGeo = new THREE.BoxGeometry(18.6, 1.35, 6.8);
  const asthenoMesh = new THREE.Mesh(asthenoGeo, asthenoMat);
  asthenoMesh.position.set(0, -2.7, 0);
  asthenoMesh.receiveShadow = true;
  group.add(asthenoMesh);

  // 2. Subducting Oceanic Plate (Indo-Australian Plate plunging under Eurasia)
  const oceanicMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    roughness: 0.85,
    metalness: 0.1,
  });
  const flatOceanPlate = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.75, 6.6), oceanicMat);
  flatOceanPlate.position.set(-7.2, -1.35, 0);
  flatOceanPlate.castShadow = true;
  flatOceanPlate.receiveShadow = true;
  group.add(flatOceanPlate);

  const subductSlab = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.78, 6.5), oceanicMat);
  subductSlab.position.set(-3.1, -2.1, 0);
  subductSlab.rotation.z = -0.38;
  subductSlab.castShadow = true;
  group.add(subductSlab);

  // 3. Continental Crust Base Block (Eurasian Plate)
  const crustMat = new THREE.MeshStandardMaterial({
    map: textures.strata,
    roughness: 0.88,
    metalness: 0.02,
  });
  const crustBase = new THREE.Mesh(new THREE.BoxGeometry(14.2, 2.25, 6.6), crustMat);
  crustBase.position.set(2.1, -0.95, 0);
  crustBase.castShadow = true;
  crustBase.receiveShadow = true;
  group.add(crustBase);

  // 4. Sculpted Surface Terrain Mesh across the Archipelago (from x=-5.6 to x=+8.8)
  const terrainGeo = new THREE.PlaneGeometry(14.6, 6.6, 96, 42);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;

  function sampleDioramaHeight(wx: number, wz: number): number {
    // wx relative to terrain center at x=1.7 => world x = wx + 1.7
    const x = wx + 1.7;
    const z = wz;

    // Base coastal slope
    let h = 0.25;

    // Folded mountains (Bukit Barisan) around x = -6.4 (actually extends crust westward)
    const foldDist = Math.abs(x - -4.5);
    if (foldDist < 2.2) {
      const env = Math.cos((foldDist / 2.2) * (Math.PI / 2));
      h += Math.max(0, env) * (0.95 + 0.35 * Math.sin(x * 3.1 + z * 0.4));
    }

    // Horst-Graben fault block valley around x = -2.7
    if (x > -3.5 && x < -1.9) {
      if (x > -3.0 && x < -2.4) {
        h -= 0.42; // Graben valley
      } else {
        h += 0.65; // Horst shoulders
      }
    }

    // Stratovolcano flanks around x = 0.2, z = -0.3
    const vd = Math.hypot(x - 0.2, z + 0.3);
    if (vd < 2.6) {
      const cone = Math.max(0, 1 - vd / 2.6);
      h += Math.pow(cone, 1.55) * 3.15;
      // Crater depression at tip
      if (vd < 0.38) {
        h -= (0.38 - vd) * 1.3;
      }
    }

    // Karst limestone hills & sea cliff around x = 3.3, z = 1.7
    const kd = Math.hypot(x - 3.3, z - 1.5);
    if (kd < 1.5) {
      h += Math.max(0, 1 - kd / 1.5) * 0.85;
    }

    // River canyon / Ngarai ablasi valley around x = 3.9, z = -1.4
    const canyonDist = Math.abs(z + 1.4 - Math.sin(x * 0.8) * 0.35);
    if (x > 2.2 && x < 6.0 && canyonDist < 0.65) {
      h -= (0.65 - canyonDist) * 0.65;
    }

    // Slope down into shallow sea on the east (x > 5.8)
    if (x > 5.6) {
      h -= (x - 5.6) * 0.42;
    }
    // Slope down steeply on the west trench (x < -4.8)
    if (x < -4.8) {
      h -= (-4.8 - x) * 0.9;
    }

    // Subtle organic relief
    h += Math.sin(x * 1.4) * Math.cos(z * 1.7) * 0.08;
    return h;
  }

  for (let i = 0; i < tPos.count; i++) {
    const lx = tPos.getX(i);
    const lz = tPos.getZ(i);
    tPos.setY(i, sampleDioramaHeight(lx, lz));
  }
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    map: textures.terrain,
    roughness: 0.82,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.position.set(1.7, 0.22, 0);
  terrainMesh.castShadow = true;
  terrainMesh.receiveShadow = true;
  group.add(terrainMesh);

  // 5. Folded Mountain Extension (Bukit Barisan West Wing, x ≈ -6.4)
  const foldGroup = new THREE.Group();
  const foldShape = new THREE.Shape();
  foldShape.moveTo(-2.2, 0);
  foldShape.quadraticCurveTo(-1.3, 1.85, -0.5, 0.85);
  foldShape.quadraticCurveTo(0.2, 2.25, 1.0, 0.95);
  foldShape.quadraticCurveTo(1.6, 1.65, 2.2, 0);
  foldShape.lineTo(-2.2, 0);
  const foldGeo = new THREE.ExtrudeGeometry(foldShape, {
    depth: 6.2,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.1,
    bevelSegments: 2,
  });
  foldGeo.translate(0, 0, -3.1);
  const foldMesh = new THREE.Mesh(
    foldGeo,
    new THREE.MeshStandardMaterial({
      map: textures.strata,
      roughness: 0.84,
      metalness: 0.04,
    }),
  );
  foldMesh.position.set(-5.8, -0.1, 0);
  foldMesh.castShadow = true;
  foldMesh.receiveShadow = true;
  foldGroup.add(foldMesh);
  group.add(foldGroup);

  // 6. Stratovolcano Internal Magma Chamber, Pipe, Laccolith & Sill (Cutaway visible on front +Z)
  const magmaGlowMat = new THREE.MeshStandardMaterial({
    map: textures.magma,
    emissive: new THREE.Color('#f97316'),
    emissiveMap: textures.magma,
    emissiveIntensity: 1.45,
    roughness: 0.35,
  });
  const magmaChamber = new THREE.Mesh(new THREE.SphereGeometry(0.95, 24, 16), magmaGlowMat);
  magmaChamber.scale.set(1.4, 0.65, 0.8);
  magmaChamber.position.set(0.2, -1.1, 0.9);
  group.add(magmaChamber);

  const magmaPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 4.4, 16), magmaGlowMat);
  magmaPipe.position.set(0.2, 1.15, -0.15);
  group.add(magmaPipe);

  // Laccolith dome intrusion
  const laccolith = new THREE.Mesh(
    new THREE.SphereGeometry(0.65, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    magmaGlowMat,
  );
  laccolith.scale.set(1.3, 0.75, 0.9);
  laccolith.position.set(1.55, -0.35, 2.85);
  group.add(laccolith);

  // Sill horizontal intrusion
  const sill = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, 0.55), magmaGlowMat);
  sill.position.set(-1.1, -0.55, 3.08);
  group.add(sill);

  // Crater lava pool
  const craterLava = new THREE.Mesh(new THREE.CircleGeometry(0.26, 20), magmaGlowMat);
  craterLava.rotation.x = -Math.PI / 2;
  craterLava.position.set(0.2, 3.22, -0.3);
  group.add(craterLava);

  // Volcanic Steam / Ash Plume Particles (InstancedMesh)
  const plumeCount = 28;
  const plumeGeo = new THREE.IcosahedronGeometry(0.18, 1);
  const plumeMat = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.95,
    transparent: true,
    opacity: 0.68,
  });
  const plumeInst = new THREE.InstancedMesh(plumeGeo, plumeMat, plumeCount);
  plumeInst.frustumCulled = false;
  group.add(plumeInst);

  // 7. Horst & Graben Highlighted Fault Blocks (x ≈ -2.7)
  const faultPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.12, 2.6),
    new THREE.MeshBasicMaterial({
      color: '#fb923c',
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
    }),
  );
  faultPlane.position.set(-2.3, 0.35, 3.32);
  faultPlane.rotation.z = 0.22;
  group.add(faultPlane);

  // 8. Coastal Karst / Mushroom Rock & River Delta + Sand Dunes (Eksogen East Wing)
  const sandMat = new THREE.MeshStandardMaterial({
    map: textures.sand,
    roughness: 0.92,
    metalness: 0.0,
  });

  // Alluvial Delta Fan extending into the eastern sea (x ≈ 6.8)
  const deltaFan = new THREE.Mesh(
    new THREE.ConeGeometry(1.75, 0.38, 18, 1, false, 0, Math.PI * 1.15),
    sandMat,
  );
  deltaFan.rotation.y = Math.PI * 0.45;
  deltaFan.position.set(6.8, -0.05, 0.85);
  deltaFan.receiveShadow = true;
  group.add(deltaFan);

  // River ribbon feeding the delta
  const riverCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.5, 1.05, -1.1),
    new THREE.Vector3(3.2, 0.55, -1.45),
    new THREE.Vector3(5.0, 0.32, -0.7),
    new THREE.Vector3(6.4, 0.12, 0.65),
  ]);
  const riverMesh = new THREE.Mesh(
    new THREE.TubeGeometry(riverCurve, 28, 0.16, 8, false),
    new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      roughness: 0.18,
      metalness: 0.15,
    }),
  );
  riverMesh.scale.set(1, 0.35, 1);
  group.add(riverMesh);

  // Miniature Batu Jamur (Mushroom Rock) at x ≈ 3.9, z ≈ -2.1
  const mushroomGroup = new THREE.Group();
  const rockMat = new THREE.MeshStandardMaterial({
    color: '#a89074',
    roughness: 0.9,
  });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.55, 12), rockMat);
  stem.position.y = 0.27;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.28, 0.25, 12), rockMat);
  cap.position.y = 0.62;
  mushroomGroup.add(stem, cap);
  mushroomGroup.position.set(4.1, 0.42, -2.05);
  mushroomGroup.castShadow = true;
  group.add(mushroomGroup);

  // Barchan Sand Dune at x ≈ 7.1, z ≈ -1.7
  const dune = new THREE.Mesh(new THREE.SphereGeometry(0.75, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), sandMat);
  dune.scale.set(1.2, 0.45, 0.85);
  dune.position.set(6.9, 0.08, -1.65);
  group.add(dune);

  // 9. Ocean Water Volume (West trench sea + East coastal sea)
  const oceanMat = new THREE.MeshPhysicalMaterial({
    map: textures.water,
    color: '#0284c7',
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: isSoftwareGl ? 0.52 : 0.62,
    depthWrite: false,
  });
  const westOcean = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.55, 6.55), oceanMat);
  westOcean.position.set(-6.75, -0.35, 0);
  westOcean.renderOrder = 2;
  group.add(westOcean);

  const eastOcean = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.95, 6.55), oceanMat);
  eastOcean.position.set(7.45, -0.32, 0);
  eastOcean.renderOrder = 2;
  group.add(eastOcean);

  // 10. Seismic Megathrust Ring on West Subduction Zone (x ≈ -8.3, y ≈ -1.55)
  const quakeRing = new THREE.Mesh(
    new THREE.RingGeometry(0.25, 0.36, 32),
    new THREE.MeshBasicMaterial({
      color: '#fb7185',
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
    }),
  );
  quakeRing.position.set(-8.1, -1.45, 3.33);
  group.add(quakeRing);

  // 11. 7 Interactive Phenomenon Pins (3-part composite survey markers)
  const pinTargets: THREE.Mesh[] = [];
  const pinGroups: Map<
    string,
    {
      root: THREE.Group;
      beacon: THREE.Mesh;
      halo: THREE.Mesh;
      basePos: THREE.Vector3;
      color: THREE.Color;
    }
  > = new Map();

  DIORAMA_PHENOMENA.forEach((p) => {
    const pinRoot = new THREE.Group();
    const basePos = new THREE.Vector3(...p.pinPosition);
    pinRoot.position.copy(basePos);

    const accent = new THREE.Color(p.accentHex);

    // Stem
    const pinStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.72, 10),
      new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.8, roughness: 0.25 }),
    );
    pinStem.position.y = 0.36;
    pinRoot.add(pinStem);

    // Base ring
    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.16, 0.025, 8, 24),
      new THREE.MeshStandardMaterial({ color: accent, roughness: 0.35, metalness: 0.4 }),
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.04;
    pinRoot.add(baseRing);

    // Beacon head
    const beacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.2, 1),
      new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.45,
        roughness: 0.2,
        metalness: 0.3,
      }),
    );
    beacon.position.y = 0.82;
    pinRoot.add(beacon);

    // Halo ring
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.022, 8, 28),
      new THREE.MeshBasicMaterial({
        color: accent,
        transparent: true,
        opacity: 0.55,
      }),
    );
    halo.position.y = 0.82;
    pinRoot.add(halo);

    // Invisible collision proxy on layer 1 for reliable click/hover raycasting
    const hitbox = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 12, 12),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    hitbox.position.y = 0.72;
    hitbox.layers.set(1);
    hitbox.userData.phenomenonId = p.id;
    pinRoot.add(hitbox);
    pinTargets.push(hitbox);

    group.add(pinRoot);
    pinGroups.set(p.id, { root: pinRoot, beacon, halo, basePos, color: accent });
  });

  // Reusable math objects (zero GC in loop)
  const dummy = new THREE.Object3D();

  return {
    group,
    pinTargets,
    getPinWorldPosition: (id: string, out: THREE.Vector3) => {
      const entry = pinGroups.get(id);
      if (!entry) return false;
      out.copy(entry.basePos);
      out.y += 1.15;
      return true;
    },
    update: (elapsed: number, _dt: number, selectedId: string | null, hoveredId: string | null) => {
      // Animate magma convection UV offset
      textures.magma.offset.x = (elapsed * 0.025) % 1;
      textures.water.offset.x = (elapsed * 0.03) % 1;
      textures.water.offset.y = Math.sin(elapsed * 0.4) * 0.03;

      // Animate volcano plume particles
      for (let i = 0; i < plumeCount; i++) {
        const phase = ((elapsed * 0.35 + i / plumeCount) % 1);
        const angle = i * 2.1 + elapsed * 0.4;
        const spread = phase * 0.65;
        dummy.position.set(
          0.2 + Math.cos(angle) * spread * 0.45,
          3.35 + phase * 2.1,
          -0.3 + Math.sin(angle) * spread * 0.45,
        );
        const s = (0.45 + phase * 1.45) * (1 - phase * 0.35);
        dummy.scale.setScalar(s);
        dummy.rotation.set(elapsed * 0.4 + i, elapsed * 0.3, 0);
        dummy.updateMatrix();
        plumeInst.setMatrixAt(i, dummy.matrix);
      }
      plumeInst.instanceMatrix.needsUpdate = true;

      // Animate seismic ring wave
      const qPhase = (elapsed * 0.65) % 1;
      quakeRing.scale.setScalar(0.5 + qPhase * 2.8);
      (quakeRing.material as THREE.MeshBasicMaterial).opacity = (1 - qPhase) * 0.85;

      // Animate 7 pins
      pinGroups.forEach((entry, id) => {
        const isSelected = id === selectedId;
        const isHovered = id === hoveredId;
        const bob = Math.sin(elapsed * 2.4 + entry.basePos.x) * 0.06;
        entry.beacon.position.y = 0.82 + bob;
        entry.beacon.rotation.y = elapsed * (isSelected ? 2.2 : 1.0);
        entry.halo.position.y = 0.82 + bob;
        entry.halo.rotation.x = Math.sin(elapsed * 1.3 + entry.basePos.x) * 0.45;
        entry.halo.rotation.y = elapsed * 1.2;

        const targetScale = isSelected ? 1.38 : isHovered ? 1.22 : 1.0;
        entry.root.scale.lerp(_tmpScaleVec3.set(targetScale, targetScale, targetScale), 0.14);

        const beaconMat = entry.beacon.material as THREE.MeshStandardMaterial;
        beaconMat.emissiveIntensity = isSelected ? 1.3 : isHovered ? 0.95 : 0.45;
      });
    },
  };
}
