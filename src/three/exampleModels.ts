import * as THREE from 'three';
import { ProceduralTextureSet } from './proceduralTextures';

export interface ExampleModelController {
  group: THREE.Group;
  update: (phenomenonId: string, elapsed: number) => void;
}

export function createExampleModels(
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean,
): ExampleModelController {
  const group = new THREE.Group();

  const strataMat = new THREE.MeshStandardMaterial({ map: textures.strata, roughness: 0.86 });
  const grassMat = new THREE.MeshStandardMaterial({ map: textures.terrain, roughness: 0.82 });
  const sandMat = new THREE.MeshStandardMaterial({ map: textures.sand, roughness: 0.9 });
  const karstMat = new THREE.MeshStandardMaterial({
    map: textures.strata,
    color: '#cbd5e1',
    roughness: 0.84,
  });
  const magmaMat = new THREE.MeshStandardMaterial({
    map: textures.magma,
    emissive: '#f97316',
    emissiveMap: textures.magma,
    emissiveIntensity: 1.4,
    roughness: 0.35,
  });
  const waterMat = new THREE.MeshPhysicalMaterial({
    map: textures.water,
    color: '#0284c7',
    transparent: true,
    opacity: isSoftwareGl ? 0.58 : 0.7,
    roughness: 0.14,
    depthWrite: false,
  });

  // Grounding contact shadow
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

  const makeArrow = (color: string, dirX: number, dirY: number, dirZ = 0) => {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.55,
      roughness: 0.3,
    });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.9, 10), mat);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.4, 12), mat);
    head.position.y = 0.6;
    g.add(shaft, head);
    const v = new THREE.Vector3(dirX, dirY, dirZ).normalize();
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
    return g;
  };

  // =========================================================================
  // 0. CONTOH LAPISAN BUMI: PERTEMUAN 3 LEMPENG DI KERAK NUSANTARA
  // =========================================================================
  const e0 = new THREE.Group();
  group.add(e0);

  const astheno0 = new THREE.Mesh(new THREE.BoxGeometry(10.2, 1.3, 6.2), magmaMat);
  astheno0.position.y = -1.6;
  e0.add(astheno0);

  // 3 tectonic plates meeting at Nusantara junction
  const indoPlate = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.65, 5.8),
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.8 }),
  );
  indoPlate.position.set(-2.9, -0.45, 0.2);
  indoPlate.rotation.z = -0.14;
  const eurasiaPlate = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.85, 5.8), grassMat);
  eurasiaPlate.position.set(0.3, -0.15, 0.2);
  const pacificPlate = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.65, 5.8),
    new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.82 }),
  );
  pacificPlate.position.set(3.6, -0.4, 0.2);
  pacificPlate.rotation.z = 0.16;

  // Stylized Indonesian volcanic islands along Eurasia rim
  [
    [-1.4, 0.45, 1.5, 0.7],
    [-0.5, 0.5, 0.6, 0.85],
    [0.6, 0.48, -0.4, 0.75],
    [1.6, 0.45, -1.2, 0.65],
  ].forEach(([ix, iy, iz, r]) => {
    const island = new THREE.Mesh(new THREE.ConeGeometry(r, 1.1, 10), grassMat);
    island.position.set(ix, iy, iz);
    e0.add(island);
  });

  const sea0 = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.45, 5.75), waterMat);
  sea0.position.set(0, 0.1, 0.2);
  const arrIndo = makeArrow('#fbbf24', 1, 0, 0);
  arrIndo.position.set(-3.8, 0.8, 2.2);
  const arrPac = makeArrow('#38bdf8', -1, 0, 0);
  arrPac.position.set(3.8, 0.8, 2.2);
  e0.add(indoPlate, eurasiaPlate, pacificPlate, sea0, arrIndo, arrPac);

  // =========================================================================
  // 1. CONTOH 1: PEGUNUNGAN BUKIT BARISAN & PALUNG JAWA (SUMATRA)
  // =========================================================================
  const e1 = new THREE.Group();
  group.add(e1);

  const barisanGeo = new THREE.PlaneGeometry(7.2, 5.4, 36, 26);
  barisanGeo.rotateX(-Math.PI / 2);
  const bPos = barisanGeo.attributes.position;
  for (let i = 0; i < bPos.count; i++) {
    const x = bPos.getX(i);
    const z = bPos.getZ(i);
    const wave = Math.sin(x * 1.3 + z * 0.35) * 0.68 + Math.cos(x * 2.1) * 0.28;
    const ridgeMask = x > -1.4 ? 1 : Math.max(0.15, (x + 3.6) / 2.2);
    bPos.setY(i, Math.max(-1.1, wave * ridgeMask + (x < -1.5 ? -0.9 : 0.6)));
  }
  barisanGeo.computeVertexNormals();
  const barisanMesh = new THREE.Mesh(barisanGeo, grassMat);
  barisanMesh.position.set(1.0, 0.25, 0);
  barisanMesh.castShadow = true;

  const base1 = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.35, 5.4), strataMat);
  base1.position.set(1.0, -0.95, 0);
  const trenchWater1 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.05, 5.38), waterMat);
  trenchWater1.position.set(-2.9, -0.05, 0);
  e1.add(barisanMesh, base1, trenchWater1);

  // =========================================================================
  // 2. CONTOH 2: NGARAI SIANOK & LEMBAH SEMANGKO (SUMATRA BARAT)
  // =========================================================================
  const e2 = new THREE.Group();
  group.add(e2);

  const cliff2L = new THREE.Mesh(new THREE.BoxGeometry(3.3, 2.3, 5.2), strataMat);
  cliff2L.position.set(-3.1, -0.1, 0);
  const top2L = new THREE.Mesh(new THREE.BoxGeometry(3.35, 0.28, 5.22), grassMat);
  top2L.position.set(-3.1, 1.15, 0);

  const cliff2R = new THREE.Mesh(new THREE.BoxGeometry(3.3, 2.3, 5.2), strataMat);
  cliff2R.position.set(3.1, -0.1, 0);
  const top2R = new THREE.Mesh(new THREE.BoxGeometry(3.35, 0.28, 5.22), grassMat);
  top2R.position.set(3.1, 1.15, 0);

  const grabenFloor2 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 5.2), grassMat);
  grabenFloor2.position.set(0, -0.8, 0);
  const sianokRiver = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.14, 5.22),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.12 }),
  );
  sianokRiver.position.set(0.15, -0.32, 0);
  e2.add(cliff2L, top2L, cliff2R, top2R, grabenFloor2, sianokRiver);

  // =========================================================================
  // 3. CONTOH 3: GUNUNG MERAPI (STRATO AKTIF + KUBAH LAVA)
  // =========================================================================
  const e3 = new THREE.Group();
  group.add(e3);

  const merapiBase = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.1, 5.6), grassMat);
  merapiBase.position.y = -1.35;
  const merapiCone = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 3.3, 3.2, 28, 8),
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.88 }),
  );
  merapiCone.position.y = 0.75;
  const merapiSkirt = new THREE.Mesh(new THREE.ConeGeometry(3.45, 1.4, 24), grassMat);
  merapiSkirt.position.y = -0.3;
  const lavaDome3 = new THREE.Mesh(new THREE.SphereGeometry(0.44, 16, 12), magmaMat);
  lavaDome3.position.set(0, 2.35, 0);
  const lavaFlow3 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.4, 0.18), magmaMat);
  lavaFlow3.position.set(0.55, 1.25, 0.92);
  lavaFlow3.rotation.z = -0.62;
  lavaFlow3.rotation.x = 0.48;

  const plumeInst3 = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.24, 8, 8),
    new THREE.MeshStandardMaterial({ color: '#e2e8f0', transparent: true, opacity: 0.75 }),
    20,
  );
  plumeInst3.frustumCulled = false;
  e3.add(merapiBase, merapiSkirt, merapiCone, lavaDome3, lavaFlow3, plumeInst3);

  // =========================================================================
  // 4. CONTOH 4: ZONA MEGATHRUST ACEH & SELATAN JAWA (TSUNAMI)
  // =========================================================================
  const e4 = new THREE.Group();
  group.add(e4);

  const seabed4 = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.9, 5.0),
    new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.85 }),
  );
  seabed4.position.set(-2.0, -1.25, 0);
  const shore4 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.35, 5.0), grassMat);
  shore4.position.set(2.8, -0.8, 0);
  const ocean4 = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.85, 4.96), waterMat);
  ocean4.position.set(-1.9, -0.4, 0);

  // Advancing 3D tsunami wave crest
  const waveCrest4 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.9, 4.95, 16),
    new THREE.MeshPhysicalMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.85,
      roughness: 0.1,
    }),
  );
  waveCrest4.rotation.x = Math.PI / 2;
  waveCrest4.position.set(-1.2, 0.25, 0);

  // Miniature coastal houses + warning tower
  const houseMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.7 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.7 });
  [
    [1.8, 0.1, -1.1],
    [2.5, 0.1, 0.9],
    [3.3, 0.1, -0.3],
  ].forEach(([hx, hy, hz]) => {
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.45), houseMat);
    h.position.set(hx, hy, hz);
    const r = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.26, 4), roofMat);
    r.rotation.y = Math.PI / 4;
    r.position.set(hx, hy + 0.3, hz);
    e4.add(h, r);
  });
  e4.add(seabed4, shore4, ocean4, waveCrest4);

  // =========================================================================
  // 5. CONTOH 5: KARST GUNUNGSEWU & TEBING LAUT TANAH LOT
  // =========================================================================
  const e5 = new THREE.Group();
  group.add(e5);

  const land5 = new THREE.Mesh(new THREE.BoxGeometry(5.0, 1.3, 5.0), karstMat);
  land5.position.set(-2.2, -0.8, 0);
  // Karst mogote cone hills (Gunungsewu)
  [
    [-3.4, 0.35, -1.2, 0.85, 1.2],
    [-2.2, 0.5, 0.6, 0.95, 1.5],
    [-1.1, 0.35, -0.9, 0.75, 1.15],
  ].forEach(([kx, ky, kz, kr, kh]) => {
    const hill = new THREE.Mesh(new THREE.ConeGeometry(kr, kh, 12), grassMat);
    hill.position.set(kx, ky, kz);
    e5.add(hill);
  });

  const sea5 = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.9, 4.98), waterMat);
  sea5.position.set(2.5, -0.85, 0);
  // Tanah Lot offshore sea-stack rock + miniature temple silhouette
  const seaStack5 = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.15, 1.55, 12), karstMat);
  seaStack5.position.set(2.4, -0.15, 0);
  const puraBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.35, 0.65),
    new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.8 }),
  );
  puraBase.position.set(2.4, 0.8, 0);
  const puraRoof = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 0.65, 4),
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.7 }),
  );
  puraRoof.rotation.y = Math.PI / 4;
  puraRoof.position.set(2.4, 1.3, 0);
  e5.add(land5, sea5, seaStack5, puraBase, puraRoof);

  // =========================================================================
  // 6. CONTOH 6: BUKIT JAMUR BUNGAH GRESIK & LEMBAH SUNGAI
  // =========================================================================
  const e6 = new THREE.Group();
  group.add(e6);

  const ground6 = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.8, 5.2), sandMat);
  ground6.position.y = -1.3;
  // Iconic Bukit Jamur Bungah mushroom rock
  const jamurStem = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.78, 1.65, 16), strataMat);
  jamurStem.position.set(1.6, -0.1, 0);
  const jamurCap = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.45, 0.95, 16), strataMat);
  jamurCap.position.set(1.6, 1.1, 0);
  // Secondary small mushroom rock
  const jamurSmallStem = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 1.0, 14), strataMat);
  jamurSmallStem.position.set(-1.6, -0.45, -1.0);
  const jamurSmallCap = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.85, 0.6, 14), strataMat);
  jamurSmallCap.position.set(-1.6, 0.3, -1.0);
  // River channel on left side
  const river6 = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.14, 5.18),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.14 }),
  );
  river6.position.set(-3.2, -0.88, 0);
  e6.add(ground6, jamurStem, jamurCap, jamurSmallStem, jamurSmallCap, river6);

  // =========================================================================
  // 7. CONTOH 7: DELTA MAHAKAM & GUMUK PASIR PARANGKUSUMO
  // =========================================================================
  const e7 = new THREE.Group();
  group.add(e7);

  const sea7 = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.75, 5.2), waterMat);
  sea7.position.set(0.6, -0.95, 0);
  const mainland7 = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.15, 5.2), grassMat);
  mainland7.position.set(-3.2, -0.65, 0);

  // Mahakam fan-shaped delta lobes + green mangrove tops
  [-0.85, -0.3, 0.3, 0.85].forEach((ang, idx) => {
    const lobe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.25, 0.32, 12),
      idx % 2 === 0 ? grassMat : sandMat,
    );
    lobe.scale.set(1.4, 1, 0.75);
    lobe.rotation.y = ang * 0.7;
    lobe.position.set(-0.6 + Math.cos(ang) * 1.1, -0.55, Math.sin(ang) * 1.45);
    e7.add(lobe);
  });

  // Parangkusumo crescent Barchan sand dune on shoreline
  const barchan7 = new THREE.Mesh(
    new THREE.SphereGeometry(1.15, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    sandMat,
  );
  barchan7.scale.set(1.2, 0.72, 0.9);
  barchan7.position.set(-2.9, -0.05, 1.35);
  e7.add(sea7, mainland7, barchan7);

  const mapById: Record<string, THREE.Group> = {
    'lapisan-bumi': e0,
    'subduksi-lipatan': e1,
    'patahan-horst-graben': e2,
    'vulkanisme-intrusi': e3,
    'seisme-megathrust': e4,
    'pelapukan-abrasi': e5,
    'ablasi-deflasi': e6,
    'sedimentasi-delta': e7,
  };

  const dummy = new THREE.Object3D();

  return {
    group,
    update: (phenomenonId: string, elapsed: number) => {
      Object.entries(mapById).forEach(([id, grp]) => {
        grp.visible = id === phenomenonId;
      });

      if (e0.visible) {
        arrIndo.position.x = -3.8 + ((elapsed * 0.5) % 0.5);
        arrPac.position.x = 3.8 - ((elapsed * 0.5) % 0.5);
      }
      if (e3.visible) {
        for (let i = 0; i < 20; i++) {
          const age = (elapsed * 0.75 + i / 20) % 1.4;
          dummy.position.set(
            Math.sin(i * 1.7 + elapsed) * age * 0.35,
            2.45 + age * 1.85,
            Math.cos(i * 2.1 + elapsed) * age * 0.35,
          );
          dummy.scale.setScalar(0.55 + age * 0.9);
          dummy.updateMatrix();
          plumeInst3.setMatrixAt(i, dummy.matrix);
        }
        plumeInst3.instanceMatrix.needsUpdate = true;
      }
      if (e4.visible) {
        const cycle = (elapsed * 0.45) % 1;
        waveCrest4.position.x = -3.4 + cycle * 4.5;
        waveCrest4.scale.y = 0.75 + cycle * 0.65;
      }
    },
  };
}
