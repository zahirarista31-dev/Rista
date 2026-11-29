import * as THREE from 'three';
import { ProceduralTextureSet } from './proceduralTextures';

export interface FieldSpecimenController {
  group: THREE.Group;
  update: (specimenId: string, elapsed: number) => void;
}

export function createFieldSpecimens(textures: ProceduralTextureSet): FieldSpecimenController {
  const group = new THREE.Group();

  // Museum survey pedestal (3-part composite)
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(11, 11),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.95;
  group.add(shadow);

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(4.2, 4.6, 0.45, 36),
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.4, metalness: 0.55 }),
  );
  plinth.position.y = -1.72;
  plinth.receiveShadow = true;
  group.add(plinth);

  const trimRing = new THREE.Mesh(
    new THREE.TorusGeometry(4.25, 0.05, 10, 48),
    new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.25, metalness: 0.8 }),
  );
  trimRing.rotation.x = Math.PI / 2;
  trimRing.position.y = -1.49;
  group.add(trimRing);

  const specimenGroups = new Map<string, THREE.Group>();

  const strataMat = new THREE.MeshStandardMaterial({ map: textures.strata, roughness: 0.88 });
  const grassMat = new THREE.MeshStandardMaterial({ map: textures.terrain, roughness: 0.82 });
  const sandMat = new THREE.MeshStandardMaterial({ map: textures.sand, roughness: 0.92 });
  const waterMat = new THREE.MeshPhysicalMaterial({
    map: textures.water,
    color: '#0284c7',
    transparent: true,
    opacity: 0.65,
    roughness: 0.14,
    depthWrite: false,
  });
  const magmaMat = new THREE.MeshStandardMaterial({
    map: textures.magma,
    emissive: '#f97316',
    emissiveMap: textures.magma,
    emissiveIntensity: 1.35,
    roughness: 0.35,
  });

  // 1. Batu Jamur (Deflasi)
  const g1 = new THREE.Group();
  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 0.5, 28), sandMat);
  base1.position.y = -1.24;
  const plinthRock = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.45, 0.5, 16), strataMat);
  plinthRock.position.y = -0.75;
  const narrowStem = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 1.45, 16), strataMat);
  narrowStem.position.y = 0.2;
  narrowStem.castShadow = true;
  const wideCap = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.35, 0.9, 18), strataMat);
  wideCap.position.y = 1.35;
  wideCap.castShadow = true;
  const capRidge = new THREE.Mesh(
    new THREE.DodecahedronGeometry(1.45, 1),
    new THREE.MeshStandardMaterial({ color: '#b89b72', roughness: 0.92 }),
  );
  capRidge.scale.set(1.15, 0.38, 1.05);
  capRidge.position.y = 1.85;
  g1.add(base1, plinthRock, narrowStem, wideCap, capRidge);
  specimenGroups.set('spec-batu-jamur', g1);
  group.add(g1);

  // 2. Delta Sungai Mahakam
  const g2 = new THREE.Group();
  const sea2 = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.55, 32), waterMat);
  sea2.position.y = -1.2;
  const land2 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 4.4), grassMat);
  land2.position.set(-1.6, -0.9, 0);
  const riverMain = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.14, 0.55),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.15 }),
  );
  riverMain.position.set(-1.5, -0.42, 0);
  g2.add(sea2, land2, riverMain);
  [-0.55, -0.15, 0.22, 0.6].forEach((ang, idx) => {
    const lobe = new THREE.Mesh(
      new THREE.ConeGeometry(1.45, 0.32, 12, 1, false, 0, Math.PI * 0.55),
      sandMat,
    );
    lobe.rotation.y = Math.PI * 0.22 + ang;
    lobe.position.set(0.35 + (idx % 2) * 0.3, -0.78, ang * 1.6);
    g2.add(lobe);
  });
  specimenGroups.set('spec-delta-mahakam', g2);
  group.add(g2);

  // 3. Lipatan Antiklinal-Sinklinal
  const g3 = new THREE.Group();
  const foldColors = ['#3b6f38', '#c29b61', '#785e47', '#475569'];
  foldColors.forEach((c, idx) => {
    const geo = new THREE.BoxGeometry(6.2, 0.45, 3.6, 40, 2, 10);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      pos.setY(i, pos.getY(i) + Math.cos(lx * 1.45) * 0.85);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: c, roughness: 0.88 }));
    m.position.y = 0.25 - idx * 0.45;
    m.castShadow = true;
    g3.add(m);
  });
  specimenGroups.set('spec-lipatan-antiklinal', g3);
  group.add(g3);

  // 4. Graben & Horst Sesar Semangko
  const g4 = new THREE.Group();
  const makeHBlock = (w: number, y: number, x: number) => {
    const grp = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, 1.8, 3.8), strataMat);
    const t = new THREE.Mesh(new THREE.BoxGeometry(w, 0.22, 3.82), grassMat);
    t.position.y = 0.95;
    grp.add(b, t);
    grp.position.set(x, y, 0);
    grp.castShadow = true;
    return grp;
  };
  g4.add(makeHBlock(1.9, 0.25, -2.0));
  g4.add(makeHBlock(2.2, -0.65, 0));
  g4.add(makeHBlock(1.9, 0.25, 2.0));
  const faultPlaneL = new THREE.Mesh(
    new THREE.PlaneGeometry(0.12, 2.3),
    new THREE.MeshBasicMaterial({ color: '#fb923c', side: THREE.DoubleSide }),
  );
  faultPlaneL.position.set(-1.05, -0.1, 1.92);
  const faultPlaneR = faultPlaneL.clone();
  faultPlaneR.position.x = 1.05;
  g4.add(faultPlaneL, faultPlaneR);
  specimenGroups.set('spec-graben-semangko', g4);
  group.add(g4);

  // 5. Tebing Abrasi & Tombolo
  const g5 = new THREE.Group();
  const sea5 = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.65, 32), waterMat);
  sea5.position.y = -1.1;
  const cliffTop5 = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.2, 3.4), strataMat);
  cliffTop5.position.set(-2.0, 0.2, 0);
  const cliffNotch5 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.85, 3.35), strataMat);
  cliffNotch5.position.set(-2.3, -0.7, 0);
  const island5 = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.95, 1.4, 14), grassMat);
  island5.position.set(2.1, -0.35, 0);
  const bridge5 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.28, 0.68), sandMat);
  bridge5.position.set(0.1, -0.78, 0);
  g5.add(sea5, cliffTop5, cliffNotch5, island5, bridge5);
  specimenGroups.set('spec-tombolo-abrasi', g5);
  group.add(g5);

  // 6. Intrusi Lakolit & Gunung Strato
  const g6 = new THREE.Group();
  const base6 = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.6, 3.6), strataMat);
  base6.position.y = -0.65;
  const cone6 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 2.3, 2.4, 28, 8, false, 0, Math.PI * 1.3),
    new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.88, side: THREE.DoubleSide }),
  );
  cone6.rotation.y = Math.PI * 0.85;
  cone6.position.set(-0.4, 1.25, 0);
  const pipe6 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 3.2, 12), magmaMat);
  pipe6.position.set(-0.4, 0.85, 0);
  const lakolit6 = new THREE.Mesh(
    new THREE.SphereGeometry(0.75, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    magmaMat,
  );
  lakolit6.scale.set(1.25, 0.75, 0.75);
  lakolit6.position.set(1.7, -0.15, 1.2);
  const lakCap6 = new THREE.Mesh(
    new THREE.SphereGeometry(0.88, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    grassMat,
  );
  lakCap6.scale.set(1.3, 0.62, 0.8);
  lakCap6.position.set(1.7, 0.22, 1.2);
  const sill6 = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.14, 0.45), magmaMat);
  sill6.position.set(-1.9, -0.55, 1.6);
  g6.add(base6, cone6, pipe6, lakolit6, lakCap6, sill6);
  specimenGroups.set('spec-lakolit-strato', g6);
  group.add(g6);

  return {
    group,
    update: (specimenId: string, elapsed: number) => {
      specimenGroups.forEach((grp, id) => {
        grp.visible = id === specimenId;
        if (grp.visible) {
          grp.rotation.y = Math.sin(elapsed * 0.35) * 0.18;
        }
      });
    },
  };
}
