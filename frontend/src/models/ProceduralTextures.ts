import * as THREE from 'three';

const textureCache = new Map<string, THREE.CanvasTexture>();

function makeCanvas(width = 512, height = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

export function getWoodTexture(variant: 'teak' | 'walnut' = 'teak'): THREE.CanvasTexture {
  const key = `wood-${variant}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const canvas = makeCanvas(512, 512);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = variant === 'teak' ? '#B98756' : '#583721';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle horizontal plank seams & organic grain lines
  const plankCount = 8;
  const plankH = 512 / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const y0 = p * plankH;
    ctx.fillStyle = p % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(0, y0, 512, plankH);

    for (let i = 0; i < 28; i++) {
      const y = y0 + (i / 28) * plankH;
      ctx.strokeStyle =
        variant === 'teak' ? 'rgba(85, 48, 22, 0.14)' : 'rgba(25, 12, 6, 0.22)';
      ctx.lineWidth = 1 + (i % 2);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(170, y + ((i % 3) - 1) * 3, 340, y - ((i % 3) - 1) * 3, 512, y);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, y0 + plankH - 1.5, 512, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(2, 2);
  textureCache.set(key, tex);
  return tex;
}

export function getConcreteTexture(tone: 'light' | 'dark' = 'light'): THREE.CanvasTexture {
  const key = `concrete-${tone}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const canvas = makeCanvas(512, 512);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = tone === 'light' ? '#D6D6D3' : '#85888B';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 4200; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    const alpha = (i % 5) * 0.014;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle architectural formwork panel lines
  ctx.strokeStyle = 'rgba(0,0,0,0.08)';
  ctx.lineWidth = 1;
  for (let x = 128; x < 512; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 128; y < 512; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(2, 2);
  textureCache.set(key, tex);
  return tex;
}

export function getMarbleTexture(): THREE.CanvasTexture {
  const key = 'marble-white';
  const cached = textureCache.get(key);
  if (cached) return cached;

  const canvas = makeCanvas(512, 512);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#F3F2EE';
  ctx.fillRect(0, 0, 512, 512);

  // Soft natural mineral veining
  for (let v = 0; v < 14; v++) {
    ctx.strokeStyle = v % 3 === 0 ? 'rgba(155, 150, 144, 0.22)' : 'rgba(195, 190, 184, 0.18)';
    ctx.lineWidth = 1 + (v % 3) * 0.8;
    ctx.beginPath();
    let x = (v * 47) % 512;
    let y = 0;
    ctx.moveTo(x, y);
    for (let s = 1; s <= 8; s++) {
      y = s * 64;
      x += Math.sin(v + s * 0.9) * 36;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Tile grout lines
  ctx.strokeStyle = 'rgba(0,0,0,0.06)';
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, 256, 256);
  ctx.strokeRect(256, 256, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(3, 3);
  textureCache.set(key, tex);
  return tex;
}

export function getGrassGroundTexture(): THREE.CanvasTexture {
  const key = 'lawn-ground';
  const cached = textureCache.get(key);
  if (cached) return cached;

  const canvas = makeCanvas(512, 512);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#5B7449';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 6000; i++) {
    const x = (i * 97) % 512;
    const y = (i * 193) % 512;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(130,158,96,0.22)' : 'rgba(54,74,40,0.2)';
    ctx.fillRect(x, y, 2, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(5, 5);
  textureCache.set(key, tex);
  return tex;
}

export function getArchitecturalLabelTexture(
  text: string,
  accent: 'red' | 'dark' = 'dark'
): THREE.CanvasTexture {
  const key = `label-${accent}-${text}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const canvas = makeCanvas(512, 96);
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.fillRect(0, 0, 512, 96);

  ctx.strokeStyle = accent === 'red' ? '#AC1A2D' : '#171717';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 92);

  ctx.fillStyle = accent === 'red' ? '#AC1A2D' : '#171717';
  ctx.font = '700 26px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 48);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  textureCache.set(key, tex);
  return tex;
}
