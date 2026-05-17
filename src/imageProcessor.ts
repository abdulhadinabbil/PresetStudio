import { Adjustments, ToneCurve, ColorGrading } from './types';

function clamp(val: number, min = 0, max = 255): number {
  return Math.max(min, Math.min(max, val));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// Apply tone curve as simple 3-point curve (shadows/mids/highlights)
function applyToneCurve(v: number, curve: ToneCurve): number {
  const t = v / 255;
  // Map to shadow/mid/highlight zones
  let adjusted = v;
  if (t < 0.33) {
    adjusted = v + (curve.shadows / 100) * 25 * (1 - t / 0.33);
  } else if (t < 0.66) {
    const mt = (t - 0.33) / 0.33;
    adjusted = v + (curve.midtones / 100) * 20 * Math.sin(Math.PI * mt);
  } else {
    adjusted = v + (curve.highlights / 100) * 25 * ((t - 0.66) / 0.34);
  }
  return clamp(adjusted);
}

// RGB to HSL
function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return [h * 360, s * 100, l * 100];
}

// HSL to RGB
function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  h /= 360; s /= 100; l /= 100;
  let r: number, g: number, b: number;
  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

// Apply color grading (split toning)
function applyColorGrading(r: number, g: number, b: number, cg: ColorGrading): [number, number, number] {
  const [, , l] = rgbToHsl(r, g, b);

  let blendR = r, blendG = g, blendB = b;

  if (l < 40 && cg.shadowSat > 0) {
    const t = (40 - l) / 40 * (cg.shadowSat / 100) * 0.3;
    const [sr, sg, sb] = hslToRgb(cg.shadowHue, 80, 50);
    blendR = lerp(blendR, sr, t);
    blendG = lerp(blendG, sg, t);
    blendB = lerp(blendB, sb, t);
  }
  if (l >= 40 && l <= 60 && cg.midtoneSat > 0) {
    const t = (1 - Math.abs(l - 50) / 10) * (cg.midtoneSat / 100) * 0.15;
    const [mr, mg, mb] = hslToRgb(cg.midtoneHue, 70, 50);
    blendR = lerp(blendR, mr, t);
    blendG = lerp(blendG, mg, t);
    blendB = lerp(blendB, mb, t);
  }
  if (l > 60 && cg.highlightSat > 0) {
    const t = (l - 60) / 40 * (cg.highlightSat / 100) * 0.25;
    const [hr, hg, hbv] = hslToRgb(cg.highlightHue, 70, 50);
    blendR = lerp(blendR, hr, t);
    blendG = lerp(blendG, hg, t);
    blendB = lerp(blendB, hbv, t);
  }

  return [clamp(blendR), clamp(blendG), clamp(blendB)];
}

// Build a LUT (look-up table) for performance
function buildLUT(adj: Adjustments): Uint8Array {
  const lut = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    let v = i;

    // Exposure: stops * multiplier
    v *= Math.pow(2, adj.exposure);

    // Contrast: S-curve approximation
    if (adj.contrast !== 0) {
      const t = v / 255;
      const c = adj.contrast / 100;
      const contrasted = (t - 0.5) * (1 + c * 1.5) + 0.5;
      v = contrasted * 255;
    }

    // Highlights: affect bright values
    if (adj.highlights !== 0) {
      const t = v / 255;
      const h = adj.highlights / 100;
      const mask = Math.pow(Math.max(0, (t - 0.5) * 2), 0.8);
      v = v + h * 60 * mask;
    }

    // Shadows: affect dark values
    if (adj.shadows !== 0) {
      const t = v / 255;
      const s = adj.shadows / 100;
      const mask = Math.pow(Math.max(0, (0.5 - t) * 2), 0.8);
      v = v + s * 60 * mask;
    }

    // Whites: soft clip top range
    if (adj.whites !== 0) {
      const t = v / 255;
      const w = adj.whites / 100;
      const mask = Math.pow(Math.max(0, t - 0.7) / 0.3, 1.5);
      v = v + w * 40 * mask;
    }

    // Blacks: affect darkest range
    if (adj.blacks !== 0) {
      const t = v / 255;
      const bk = adj.blacks / 100;
      const mask = Math.pow(Math.max(0, 0.3 - t) / 0.3, 1.5);
      v = v + bk * 40 * mask;
    }

    // Film fade: lift blacks
    if (adj.fadeFilm > 0) {
      const fade = adj.fadeFilm / 100;
      v = lerp(v, 255, fade * 0.18);
      v = lerp(v, 25, fade * 0.12 * (1 - v / 255));
    }

    lut[i] = clamp(Math.round(v));
  }
  return lut;
}

export function processImage(
  sourceCanvas: HTMLCanvasElement,
  adj: Adjustments,
  toneCurve?: ToneCurve,
  colorGrading?: ColorGrading,
): HTMLCanvasElement {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;

  const output = document.createElement('canvas');
  output.width = w;
  output.height = h;

  const srcCtx = sourceCanvas.getContext('2d')!;
  const dstCtx = output.getContext('2d')!;

  const imageData = srcCtx.getImageData(0, 0, w, h);
  const data = imageData.data;
  const out = dstCtx.createImageData(w, h);
  const od = out.data;

  const lut = buildLUT(adj);

  // Temperature/tint channel adjustments
  const tempR = adj.temperature > 0 ? 1 + adj.temperature / 100 * 0.35 : 1 + adj.temperature / 100 * 0.25;
  const tempB = adj.temperature > 0 ? 1 - adj.temperature / 100 * 0.28 : 1 - adj.temperature / 100 * 0.38;
  const tintG = adj.tint > 0 ? 1 + adj.tint / 100 * 0.15 : 1 + adj.tint / 100 * 0.18;

  // Clarity uses unsharp masking simulation (simplified as contrast bump)
  const clarityFactor = adj.clarity / 100 * 0.4;

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];
    const a = data[i + 3];

    // Apply per-channel base LUT
    r = lut[r];
    g = lut[g];
    b = lut[b];

    // Temperature / Tint channel shift
    r = clamp(r * tempR);
    b = clamp(b * tempB);
    g = clamp(g * tintG);

    // Saturation + Vibrance
    const [hue, sat, lum] = rgbToHsl(r, g, b);
    let newSat = sat;

    if (adj.saturation !== 0) {
      newSat = clamp(sat + adj.saturation * 0.8, 0, 100);
    }

    if (adj.vibrance !== 0) {
      // Vibrance: boost low-saturation colors more
      const boost = (1 - sat / 100) * adj.vibrance * 0.6;
      newSat = clamp(newSat + boost, 0, 100);
    }

    if (newSat !== sat) {
      [r, g, b] = hslToRgb(hue, newSat, lum);
    }

    // Clarity: local contrast enhancement (simplified)
    if (clarityFactor !== 0) {
      const gray = 0.299 * r + 0.587 * g + 0.114 * b;
      r = clamp(r + (r - gray) * clarityFactor * 1.5);
      g = clamp(g + (g - gray) * clarityFactor * 1.5);
      b = clamp(b + (b - gray) * clarityFactor * 1.5);
    }

    // Tone curve
    if (toneCurve) {
      r = applyToneCurve(r, toneCurve);
      g = applyToneCurve(g, toneCurve);
      b = applyToneCurve(b, toneCurve);
    }

    // Color grading (split toning)
    if (colorGrading) {
      [r, g, b] = applyColorGrading(r, g, b, colorGrading);
    }

    od[i] = clamp(r);
    od[i + 1] = clamp(g);
    od[i + 2] = clamp(b);
    od[i + 3] = a;
  }

  dstCtx.putImageData(out, 0, 0);

  // Post-processing: vignette
  if (adj.vignette !== 0) {
    applyVignette(dstCtx, w, h, adj.vignette);
  }

  // Post-processing: grain
  if (adj.grain > 0) {
    applyGrain(dstCtx, w, h, adj.grain);
  }

  return output;
}

function applyVignette(ctx: CanvasRenderingContext2D, w: number, h: number, amount: number) {
  const cx = w / 2, cy = h / 2;
  const r = Math.sqrt(cx * cx + cy * cy);
  const grad = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, r);

  if (amount < 0) {
    // Dark vignette
    const alpha = Math.abs(amount) / 100 * 0.75;
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, `rgba(0,0,0,${alpha})`);
  } else {
    // Bright vignette (rare, but supported)
    const alpha = amount / 100 * 0.5;
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, `rgba(255,255,255,${alpha})`);
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

function applyGrain(ctx: CanvasRenderingContext2D, w: number, h: number, amount: number) {
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;
  const strength = amount / 100 * 35;

  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * strength;
    data[i] = clamp(data[i] + noise);
    data[i + 1] = clamp(data[i + 1] + noise);
    data[i + 2] = clamp(data[i + 2] + noise);
  }

  ctx.putImageData(imageData, 0, 0);
}

export function loadImageToCanvas(file: File): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      // Cap max dimension for performance
      const MAX = 3000;
      let { width, height } = img;
      if (width > MAX || height > MAX) {
        const ratio = Math.min(MAX / width, MAX / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);
      resolve(canvas);
    };
    img.onerror = reject;
    img.src = url;
  });
}

export function canvasToBlob(canvas: HTMLCanvasElement, quality = 0.95): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      blob => blob ? resolve(blob) : reject(new Error('Failed to create blob')),
      'image/jpeg',
      quality,
    );
  });
}
