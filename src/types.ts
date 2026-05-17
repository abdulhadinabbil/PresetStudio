export interface Adjustments {
  exposure: number;       // -5 to +5
  contrast: number;       // -100 to +100
  highlights: number;     // -100 to +100
  shadows: number;        // -100 to +100
  whites: number;         // -100 to +100
  blacks: number;         // -100 to +100
  temperature: number;    // -100 to +100
  tint: number;           // -100 to +100
  vibrance: number;       // -100 to +100
  saturation: number;     // -100 to +100
  clarity: number;        // -100 to +100
  sharpening: number;     // 0 to 150
  noiseReduction: number; // 0 to 100
  vignette: number;       // -100 to +100
  grain: number;          // 0 to 100
  fadeFilm: number;       // 0 to 100
}

export interface ToneCurve {
  shadows: number;
  midtones: number;
  highlights: number;
}

export interface ColorGrading {
  shadowHue: number;
  shadowSat: number;
  midtoneHue: number;
  midtoneSat: number;
  highlightHue: number;
  highlightSat: number;
}

export interface Preset {
  id: string;
  name: string;
  category: string;
  description: string;
  adjustments: Adjustments;
  toneCurve?: ToneCurve;
  colorGrading?: ColorGrading;
  tags: string[];
}

export interface PresetBundle {
  id: string;
  name: string;
  description: string;
  category: string;
  presetIds: string[];
  price: string;
  thumbnail?: string;
  featured?: boolean;
}

export const DEFAULT_ADJUSTMENTS: Adjustments = {
  exposure: 0,
  contrast: 0,
  highlights: 0,
  shadows: 0,
  whites: 0,
  blacks: 0,
  temperature: 0,
  tint: 0,
  vibrance: 0,
  saturation: 0,
  clarity: 0,
  sharpening: 0,
  noiseReduction: 0,
  vignette: 0,
  grain: 0,
  fadeFilm: 0,
};
