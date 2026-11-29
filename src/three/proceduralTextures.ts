import * as THREE from 'three';

export interface ProceduralTextureSet {
  strata: THREE.CanvasTexture;
  terrain: THREE.CanvasTexture;
  magma: THREE.CanvasTexture;
  sand: THREE.CanvasTexture;
  water: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  dispose: () => void;
}

function configureColorTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextureSet {
  // 1. Sedimentary Strata Cross-Section Texture
  const strataCanvas = document.createElement('canvas');
  strataCanvas.width = 512;
  strataCanvas.height = 512;
  const sCtx = strataCanvas.getContext('2d')!;
  const bands = [
    { y: 0, h: 55, c: '#3f6212' },
    { y: 55, h: 75, c: '#927452' },
    { y: 130, h: 70, c: '#b89b72' },
    { y: 200, h: 85, c: '#6e5c4f' },
    { y: 285, h: 90, c: '#4b5563' },
    { y: 375, h: 137, c: '#2d333d' },
  ];
  bands.forEach((b) => {
    sCtx.fillStyle = b.c;
    sCtx.fillRect(0, b.y, 512, b.h);
    // Fine geological bedding lines
    for (let i = 0; i < 14; i++) {
      const ly = b.y + (i / 14) * b.h;
      sCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.08)';
      sCtx.fillRect(0, ly, 512, 2);
    }
  });
  // Subtle grain noise
  for (let i = 0; i < 3500; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const y = (Math.sin(i * 78.233) * 19341.123) % 1;
    const px = Math.abs(x) * 512;
    const py = Math.abs(y) * 512;
    sCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)';
    sCtx.fillRect(px, py, 2, 2);
  }
  const strata = configureColorTexture(strataCanvas, maxAnisotropy, 1, 1);

  // 2. Tropical Archipelago Terrain Texture
  const terrainCanvas = document.createElement('canvas');
  terrainCanvas.width = 512;
  terrainCanvas.height = 512;
  const tCtx = terrainCanvas.getContext('2d')!;
  const tGrad = tCtx.createLinearGradient(0, 0, 512, 512);
  tGrad.addColorStop(0, '#2e5e32');
  tGrad.addColorStop(0.5, '#3b6f38');
  tGrad.addColorStop(1, '#4c7538');
  tCtx.fillStyle = tGrad;
  tCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2400; i++) {
    const rx = Math.abs((Math.sin(i * 41.3) * 9123.4) % 1) * 512;
    const ry = Math.abs((Math.cos(i * 19.7) * 5321.8) % 1) * 512;
    tCtx.fillStyle = i % 3 === 0 ? 'rgba(134, 189, 85, 0.14)' : 'rgba(20, 48, 22, 0.15)';
    tCtx.beginPath();
    tCtx.arc(rx, ry, 2 + (i % 5), 0, Math.PI * 2);
    tCtx.fill();
  }
  const terrain = configureColorTexture(terrainCanvas, maxAnisotropy, 2, 2);

  // 3. Glowing Convective Magma Texture
  const magmaCanvas = document.createElement('canvas');
  magmaCanvas.width = 512;
  magmaCanvas.height = 512;
  const mCtx = magmaCanvas.getContext('2d')!;
  mCtx.fillStyle = '#7f1d1d';
  mCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) {
    const cx = Math.abs((Math.sin(i * 17.1) * 4123.7) % 1) * 512;
    const cy = Math.abs((Math.cos(i * 29.4) * 7621.2) % 1) * 512;
    const r = 24 + (i % 40);
    const g = mCtx.createRadialGradient(cx, cy, 2, cx, cy, r);
    g.addColorStop(0, '#fef08a');
    g.addColorStop(0.35, '#f97316');
    g.addColorStop(0.75, '#dc2626');
    g.addColorStop(1, 'rgba(127,29,29,0)');
    mCtx.fillStyle = g;
    mCtx.beginPath();
    mCtx.arc(cx, cy, r, 0, Math.PI * 2);
    mCtx.fill();
  }
  const magma = configureColorTexture(magmaCanvas, maxAnisotropy, 2, 1);

  // 4. Wind-Rippled Sand / Dune Texture
  const sandCanvas = document.createElement('canvas');
  sandCanvas.width = 512;
  sandCanvas.height = 512;
  const sdCtx = sandCanvas.getContext('2d')!;
  sdCtx.fillStyle = '#d6b47c';
  sdCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 8) {
    sdCtx.strokeStyle = y % 16 === 0 ? 'rgba(255,244,214,0.22)' : 'rgba(120,83,42,0.16)';
    sdCtx.lineWidth = 3;
    sdCtx.beginPath();
    for (let x = 0; x <= 512; x += 16) {
      const wave = Math.sin((x / 512) * Math.PI * 4 + y * 0.12) * 3;
      if (x === 0) sdCtx.moveTo(x, y + wave);
      else sdCtx.lineTo(x, y + wave);
    }
    sdCtx.stroke();
  }
  const sand = configureColorTexture(sandCanvas, maxAnisotropy, 2, 2);

  // 5. Ocean Water Surface Texture
  const waterCanvas = document.createElement('canvas');
  waterCanvas.width = 512;
  waterCanvas.height = 512;
  const wCtx = waterCanvas.getContext('2d')!;
  const wGrad = wCtx.createLinearGradient(0, 0, 512, 512);
  wGrad.addColorStop(0, '#0369a1');
  wGrad.addColorStop(0.5, '#0284c7');
  wGrad.addColorStop(1, '#075985');
  wCtx.fillStyle = wGrad;
  wCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 160; i++) {
    const wx = Math.abs((Math.sin(i * 13.7) * 5123.1) % 1) * 512;
    const wy = Math.abs((Math.cos(i * 31.2) * 8192.4) % 1) * 512;
    wCtx.strokeStyle = 'rgba(186, 230, 253, 0.18)';
    wCtx.lineWidth = 2;
    wCtx.beginPath();
    wCtx.ellipse(wx, wy, 18 + (i % 18), 5 + (i % 6), 0.2, 0, Math.PI * 2);
    wCtx.stroke();
  }
  const water = configureColorTexture(waterCanvas, maxAnisotropy, 3, 2);

  // 6. Grounded Radial Contact Shadow Texture
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const shCtx = shadowCanvas.getContext('2d')!;
  const shGrad = shCtx.createRadialGradient(128, 128, 16, 128, 128, 124);
  shGrad.addColorStop(0, 'rgba(3, 7, 18, 0.65)');
  shGrad.addColorStop(0.55, 'rgba(3, 7, 18, 0.28)');
  shGrad.addColorStop(1, 'rgba(3, 7, 18, 0)');
  shCtx.fillStyle = shGrad;
  shCtx.fillRect(0, 0, 256, 256);
  const contactShadow = new THREE.CanvasTexture(shadowCanvas);
  contactShadow.colorSpace = THREE.SRGBColorSpace;
  contactShadow.needsUpdate = true;

  return {
    strata,
    terrain,
    magma,
    sand,
    water,
    contactShadow,
    dispose: () => {
      strata.dispose();
      terrain.dispose();
      magma.dispose();
      sand.dispose();
      water.dispose();
      contactShadow.dispose();
    },
  };
}
