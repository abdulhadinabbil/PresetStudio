import { Preset, PresetBundle } from './types';

// ─── CINEMATIC / FILM ────────────────────────────────────────────────────────

const cinematicFilmPresets: Preset[] = [
  {
    id: 'film-pro',
    name: 'Film Pro',
    category: 'Cinematic Film',
    description: 'Professional cinema film grade with rich midtones and controlled highlights.',
    tags: ['film', 'cinematic', 'pro', 'rich'],
    adjustments: {
      exposure: 0.1, contrast: 35, highlights: -45, shadows: 10,
      whites: -10, blacks: -15, temperature: 8, tint: 3,
      vibrance: 15, saturation: 10, clarity: 20, sharpening: 30,
      noiseReduction: 10, vignette: -30, grain: 20, fadeFilm: 10,
    },
    toneCurve: { shadows: -15, midtones: 5, highlights: -20 },
    colorGrading: { shadowHue: 210, shadowSat: 20, midtoneHue: 35, midtoneSat: 8, highlightHue: 45, highlightSat: 15 },
  },
  {
    id: 'film-grade',
    name: 'Film Grade',
    category: 'Cinematic Film',
    description: 'Neutral film grade base with lifted shadows and muted saturation.',
    tags: ['film', 'grade', 'neutral', 'muted'],
    adjustments: {
      exposure: 0.0, contrast: 25, highlights: -35, shadows: 20,
      whites: -5, blacks: 10, temperature: 5, tint: 2,
      vibrance: 5, saturation: -8, clarity: 10, sharpening: 20,
      noiseReduction: 15, vignette: -20, grain: 18, fadeFilm: 20,
    },
    colorGrading: { shadowHue: 220, shadowSat: 15, midtoneHue: 30, midtoneSat: 5, highlightHue: 50, highlightSat: 10 },
  },
  {
    id: 'dream-film',
    name: 'Dream Film',
    category: 'Cinematic Film',
    description: 'Ethereal cinematic look with soft halation and dreamy color shifts.',
    tags: ['film', 'dream', 'soft', 'ethereal'],
    adjustments: {
      exposure: 0.3, contrast: 10, highlights: -55, shadows: 30,
      whites: 15, blacks: 20, temperature: 12, tint: 5,
      vibrance: 18, saturation: 8, clarity: -20, sharpening: 8,
      noiseReduction: 25, vignette: -15, grain: 14, fadeFilm: 28,
    },
    toneCurve: { shadows: 10, midtones: 8, highlights: -10 },
    colorGrading: { shadowHue: 200, shadowSat: 18, midtoneHue: 38, midtoneSat: 12, highlightHue: 52, highlightSat: 18 },
  },
  {
    id: 'kodak-ektar',
    name: 'Kodak Ektar',
    category: 'Cinematic Film',
    description: 'Ektar 100 simulation. Ultra-vivid saturation with sharp fine grain.',
    tags: ['film', 'kodak', 'ektar', 'vivid'],
    adjustments: {
      exposure: 0.1, contrast: 30, highlights: -20, shadows: 5,
      whites: 10, blacks: -5, temperature: 5, tint: -3,
      vibrance: 40, saturation: 30, clarity: 15, sharpening: 45,
      noiseReduction: 5, vignette: -15, grain: 10, fadeFilm: 5,
    },
    colorGrading: { shadowHue: 205, shadowSat: 25, midtoneHue: 0, midtoneSat: 0, highlightHue: 30, highlightSat: 20 },
  },
  {
    id: 'kodak-portra',
    name: 'Kodak Portra',
    category: 'Cinematic Film',
    description: 'Portra 400 style. Warm natural skin tones with silky highlights.',
    tags: ['film', 'kodak', 'portra', 'portrait', 'warm'],
    adjustments: {
      exposure: 0.2, contrast: 12, highlights: -30, shadows: 18,
      whites: 5, blacks: 8, temperature: 15, tint: 6,
      vibrance: 12, saturation: 8, clarity: 0, sharpening: 20,
      noiseReduction: 15, vignette: -12, grain: 22, fadeFilm: 15,
    },
    colorGrading: { shadowHue: 28, shadowSat: 18, midtoneHue: 35, midtoneSat: 10, highlightHue: 48, highlightSat: 15 },
  },
  {
    id: 'fuji-superia',
    name: 'Fuji Superia',
    category: 'Cinematic Film',
    description: 'Superia 400 simulation. Cool greens and slightly desaturated reds.',
    tags: ['film', 'fuji', 'superia', 'cool'],
    adjustments: {
      exposure: 0.1, contrast: 20, highlights: -25, shadows: 10,
      whites: 5, blacks: 0, temperature: -10, tint: -5,
      vibrance: 18, saturation: 10, clarity: 8, sharpening: 28,
      noiseReduction: 12, vignette: -18, grain: 20, fadeFilm: 8,
    },
    colorGrading: { shadowHue: 175, shadowSat: 20, midtoneHue: 160, midtoneSat: 8, highlightHue: 55, highlightSat: 10 },
  },
  {
    id: 'ektachrome',
    name: 'Ektachrome',
    category: 'Cinematic Film',
    description: 'Ektachrome E100 slide film. Vivid blues, punchy contrast, fine grain.',
    tags: ['film', 'ektachrome', 'slide', 'vivid', 'blue'],
    adjustments: {
      exposure: 0.0, contrast: 40, highlights: -30, shadows: 5,
      whites: 15, blacks: -10, temperature: -15, tint: -2,
      vibrance: 35, saturation: 28, clarity: 20, sharpening: 40,
      noiseReduction: 5, vignette: -20, grain: 8, fadeFilm: 0,
    },
    colorGrading: { shadowHue: 215, shadowSat: 30, midtoneHue: 210, midtoneSat: 10, highlightHue: 55, highlightSat: 12 },
  },
  {
    id: 'agfa-vista',
    name: 'Agfa Vista',
    category: 'Cinematic Film',
    description: 'Agfa Vista 200 look. Punchy reds and warm mid-range with grain.',
    tags: ['film', 'agfa', 'vista', 'warm', 'punchy'],
    adjustments: {
      exposure: 0.2, contrast: 28, highlights: -22, shadows: 12,
      whites: 8, blacks: 5, temperature: 18, tint: 8,
      vibrance: 25, saturation: 22, clarity: 12, sharpening: 25,
      noiseReduction: 8, vignette: -20, grain: 28, fadeFilm: 12,
    },
    colorGrading: { shadowHue: 20, shadowSat: 22, midtoneHue: 30, midtoneSat: 12, highlightHue: 50, highlightSat: 18 },
  },
  {
    id: 'rollei-retro',
    name: 'Rollei Retro',
    category: 'Cinematic Film',
    description: 'Rollei Retro 80S orthochromatic rendering. High contrast B&W mood.',
    tags: ['film', 'rollei', 'retro', 'bw', 'orthochromatic'],
    adjustments: {
      exposure: -0.1, contrast: 55, highlights: -40, shadows: -20,
      whites: 5, blacks: -35, temperature: 0, tint: 0,
      vibrance: -100, saturation: -100, clarity: 35, sharpening: 40,
      noiseReduction: 0, vignette: -35, grain: 38, fadeFilm: 5,
    },
  },
  {
    id: 'faded-film',
    name: 'Faded Film',
    category: 'Cinematic Film',
    description: 'Heavily faded vintage film stock. Washed-out colors with lifted blacks.',
    tags: ['film', 'faded', 'vintage', 'washed'],
    adjustments: {
      exposure: 0.3, contrast: -20, highlights: -40, shadows: 45,
      whites: 25, blacks: 40, temperature: 12, tint: 8,
      vibrance: -25, saturation: -20, clarity: -10, sharpening: 8,
      noiseReduction: 20, vignette: -25, grain: 35, fadeFilm: 45,
    },
  },
  {
    id: 'instant-film',
    name: 'Instant Film',
    category: 'Cinematic Film',
    description: 'Lomography-style instant film with color shifts and dreamy vignette.',
    tags: ['film', 'instant', 'lomo', 'vignette'],
    adjustments: {
      exposure: 0.2, contrast: -15, highlights: -30, shadows: 35,
      whites: 20, blacks: 30, temperature: 20, tint: 10,
      vibrance: -10, saturation: -5, clarity: -20, sharpening: 5,
      noiseReduction: 15, vignette: -50, grain: 30, fadeFilm: 38,
    },
    colorGrading: { shadowHue: 30, shadowSat: 20, midtoneHue: 40, midtoneSat: 10, highlightHue: 60, highlightSat: 15 },
  },
];

// ─── MOODY / ATMOSPHERIC ─────────────────────────────────────────────────────

const moodyAtmosphericPresets: Preset[] = [
  {
    id: 'misty-landscape',
    name: 'Misty Landscape',
    category: 'Moody Atmospheric',
    description: 'Soft fog and haze over landscapes. Cool, desaturated, serene.',
    tags: ['moody', 'misty', 'landscape', 'fog', 'serene'],
    adjustments: {
      exposure: 0.2, contrast: -15, highlights: -50, shadows: 35,
      whites: 20, blacks: 25, temperature: -15, tint: -5,
      vibrance: -20, saturation: -15, clarity: -30, sharpening: 5,
      noiseReduction: 30, vignette: -10, grain: 5, fadeFilm: 30,
    },
    colorGrading: { shadowHue: 200, shadowSat: 20, midtoneHue: 195, midtoneSat: 8, highlightHue: 190, highlightSat: 5 },
  },
  {
    id: 'misty-adventure',
    name: 'Misty Adventure',
    category: 'Moody Atmospheric',
    description: 'Moody mountain mist for adventure and outdoors photography.',
    tags: ['moody', 'adventure', 'mountain', 'mist'],
    adjustments: {
      exposure: -0.1, contrast: 20, highlights: -55, shadows: 25,
      whites: -5, blacks: 15, temperature: -12, tint: -3,
      vibrance: 10, saturation: -5, clarity: 15, sharpening: 20,
      noiseReduction: 20, vignette: -30, grain: 12, fadeFilm: 18,
    },
    colorGrading: { shadowHue: 205, shadowSat: 25, midtoneHue: 200, midtoneSat: 10, highlightHue: 185, highlightSat: 8 },
  },
  {
    id: 'moody-film',
    name: 'Moody Film',
    category: 'Moody Atmospheric',
    description: 'Dark atmospheric film look with cool shadows and crushed blacks.',
    tags: ['moody', 'film', 'dark', 'atmospheric'],
    adjustments: {
      exposure: -0.3, contrast: 45, highlights: -50, shadows: -20,
      whites: -15, blacks: -40, temperature: -10, tint: -3,
      vibrance: 5, saturation: -10, clarity: 25, sharpening: 30,
      noiseReduction: 15, vignette: -40, grain: 22, fadeFilm: 10,
    },
    toneCurve: { shadows: -20, midtones: -8, highlights: -15 },
  },
  {
    id: 'moody-rich',
    name: 'Moody Rich',
    category: 'Moody Atmospheric',
    description: 'Rich, saturated moody tones. Deep colors with dramatic shadows.',
    tags: ['moody', 'rich', 'saturated', 'dramatic'],
    adjustments: {
      exposure: -0.2, contrast: 50, highlights: -40, shadows: -15,
      whites: 5, blacks: -30, temperature: 5, tint: 5,
      vibrance: 25, saturation: 20, clarity: 30, sharpening: 35,
      noiseReduction: 10, vignette: -35, grain: 15, fadeFilm: 5,
    },
    colorGrading: { shadowHue: 220, shadowSat: 25, midtoneHue: 25, midtoneSat: 12, highlightHue: 40, highlightSat: 15 },
  },
  {
    id: 'moody-blue',
    name: 'Moody Blue',
    category: 'Moody Atmospheric',
    description: 'Cold, melancholic blue-tinted atmosphere for emotive photography.',
    tags: ['moody', 'blue', 'cold', 'melancholic'],
    adjustments: {
      exposure: -0.2, contrast: 35, highlights: -45, shadows: -10,
      whites: -10, blacks: -25, temperature: -25, tint: -8,
      vibrance: 10, saturation: 5, clarity: 20, sharpening: 25,
      noiseReduction: 20, vignette: -45, grain: 18, fadeFilm: 8,
    },
    colorGrading: { shadowHue: 220, shadowSat: 35, midtoneHue: 215, midtoneSat: 15, highlightHue: 205, highlightSat: 10 },
  },
  {
    id: 'dark-pumpkin',
    name: 'Dark Pumpkin',
    category: 'Moody Atmospheric',
    description: 'Autumnal dark mood with deep amber and brown undertones.',
    tags: ['moody', 'autumn', 'dark', 'amber', 'pumpkin'],
    adjustments: {
      exposure: -0.3, contrast: 45, highlights: -40, shadows: -15,
      whites: -10, blacks: -30, temperature: 22, tint: 8,
      vibrance: 20, saturation: 15, clarity: 28, sharpening: 30,
      noiseReduction: 10, vignette: -40, grain: 18, fadeFilm: 8,
    },
    colorGrading: { shadowHue: 25, shadowSat: 30, midtoneHue: 30, midtoneSat: 15, highlightHue: 45, highlightSat: 12 },
  },
  {
    id: 'gothic-dark',
    name: 'Gothic Dark',
    category: 'Moody Atmospheric',
    description: 'Gothic atmospheric with near-crushed blacks and cool purple undertones.',
    tags: ['gothic', 'dark', 'moody', 'atmospheric'],
    adjustments: {
      exposure: -0.5, contrast: 60, highlights: -55, shadows: -35,
      whites: -20, blacks: -55, temperature: -15, tint: 5,
      vibrance: -10, saturation: -5, clarity: 35, sharpening: 40,
      noiseReduction: 15, vignette: -55, grain: 25, fadeFilm: 5,
    },
    toneCurve: { shadows: -30, midtones: -15, highlights: -20 },
  },
  {
    id: 'rich-tone',
    name: 'Rich Tone',
    category: 'Moody Atmospheric',
    description: 'Luxurious tonal range with deep shadows and glowing highlights.',
    tags: ['rich', 'tonal', 'luxury', 'deep'],
    adjustments: {
      exposure: 0.0, contrast: 40, highlights: -35, shadows: -10,
      whites: 10, blacks: -25, temperature: 8, tint: 3,
      vibrance: 20, saturation: 15, clarity: 25, sharpening: 35,
      noiseReduction: 12, vignette: -25, grain: 12, fadeFilm: 8,
    },
    colorGrading: { shadowHue: 218, shadowSat: 20, midtoneHue: 32, midtoneSat: 10, highlightHue: 48, highlightSat: 15 },
  },
  {
    id: 'fog-layer',
    name: 'Fog Layer',
    category: 'Moody Atmospheric',
    description: 'Thick fog effect with heavy diffusion and atmospheric depth.',
    tags: ['fog', 'atmospheric', 'diffuse', 'depth'],
    adjustments: {
      exposure: 0.3, contrast: -25, highlights: -60, shadows: 45,
      whites: 35, blacks: 35, temperature: -8, tint: 0,
      vibrance: -15, saturation: -12, clarity: -35, sharpening: 0,
      noiseReduction: 35, vignette: -5, grain: 3, fadeFilm: 35,
    },
  },
  {
    id: 'smoke-screen',
    name: 'Smoke Screen',
    category: 'Moody Atmospheric',
    description: 'Cinematic smoke-filled atmosphere. Mid-tones lifted, contrast compressed.',
    tags: ['smoke', 'atmospheric', 'cinematic', 'haze'],
    adjustments: {
      exposure: 0.1, contrast: -10, highlights: -45, shadows: 40,
      whites: 15, blacks: 30, temperature: 5, tint: 3,
      vibrance: -5, saturation: -8, clarity: -15, sharpening: 10,
      noiseReduction: 25, vignette: -20, grain: 8, fadeFilm: 25,
    },
  },
];

// ─── TRAVEL / LANDSCAPE ──────────────────────────────────────────────────────

const travelLandscapePresets: Preset[] = [
  {
    id: 'cinematic-landscape',
    name: 'Cinematic Landscape',
    category: 'Travel Landscape',
    description: 'Wide panoramic look with enhanced depth and cinematic color grade.',
    tags: ['travel', 'landscape', 'cinematic', 'wide'],
    adjustments: {
      exposure: 0.1, contrast: 35, highlights: -40, shadows: 15,
      whites: 5, blacks: -15, temperature: 3, tint: -2,
      vibrance: 25, saturation: 15, clarity: 30, sharpening: 35,
      noiseReduction: 10, vignette: -30, grain: 8, fadeFilm: 5,
    },
    toneCurve: { shadows: -10, midtones: 5, highlights: -15 },
    colorGrading: { shadowHue: 210, shadowSat: 20, midtoneHue: 35, midtoneSat: 8, highlightHue: 50, highlightSat: 12 },
  },
  {
    id: 'hiking-adventure',
    name: 'Hiking Adventure',
    category: 'Travel Landscape',
    description: 'Natural outdoor look with enhanced greens and sky clarity.',
    tags: ['travel', 'hiking', 'adventure', 'outdoor', 'green'],
    adjustments: {
      exposure: 0.2, contrast: 25, highlights: -30, shadows: 20,
      whites: 10, blacks: 0, temperature: 0, tint: -8,
      vibrance: 35, saturation: 20, clarity: 25, sharpening: 30,
      noiseReduction: 8, vignette: -20, grain: 5, fadeFilm: 3,
    },
    colorGrading: { shadowHue: 160, shadowSat: 20, midtoneHue: 155, midtoneSat: 10, highlightHue: 55, highlightSat: 10 },
  },
  {
    id: 'iceland-nordic',
    name: 'Iceland Nordic',
    category: 'Travel Landscape',
    description: 'Cool arctic tones with enhanced blue sky and glacial whites.',
    tags: ['travel', 'iceland', 'nordic', 'arctic', 'cool'],
    adjustments: {
      exposure: 0.3, contrast: 20, highlights: -45, shadows: 25,
      whites: 30, blacks: 5, temperature: -20, tint: -5,
      vibrance: 30, saturation: 15, clarity: 25, sharpening: 30,
      noiseReduction: 12, vignette: -15, grain: 3, fadeFilm: 8,
    },
    colorGrading: { shadowHue: 210, shadowSat: 30, midtoneHue: 205, midtoneSat: 15, highlightHue: 195, highlightSat: 8 },
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    category: 'Travel Landscape',
    description: 'Coastal blues and aquas with fresh, breezy atmosphere.',
    tags: ['travel', 'ocean', 'coastal', 'aqua', 'fresh'],
    adjustments: {
      exposure: 0.3, contrast: 18, highlights: -35, shadows: 22,
      whites: 15, blacks: 8, temperature: -18, tint: -5,
      vibrance: 38, saturation: 22, clarity: 18, sharpening: 25,
      noiseReduction: 8, vignette: -12, grain: 0, fadeFilm: 5,
    },
    colorGrading: { shadowHue: 200, shadowSat: 30, midtoneHue: 195, midtoneSat: 18, highlightHue: 190, highlightSat: 8 },
  },
  {
    id: 'desert-sunrise',
    name: 'Desert Sunrise',
    category: 'Travel Landscape',
    description: 'Warm desert sunrise with glowing oranges and long morning shadows.',
    tags: ['travel', 'desert', 'sunrise', 'warm', 'orange'],
    adjustments: {
      exposure: 0.4, contrast: 28, highlights: -35, shadows: 18,
      whites: 8, blacks: 5, temperature: 32, tint: 10,
      vibrance: 28, saturation: 22, clarity: 20, sharpening: 25,
      noiseReduction: 5, vignette: -22, grain: 8, fadeFilm: 10,
    },
    colorGrading: { shadowHue: 28, shadowSat: 28, midtoneHue: 38, midtoneSat: 18, highlightHue: 50, highlightSat: 22 },
  },
  {
    id: 'golden-sunset',
    name: 'Golden Sunset',
    category: 'Travel Landscape',
    description: 'Spectacular sunset enhancement with radiant golds and deep magentas.',
    tags: ['travel', 'sunset', 'golden', 'glow', 'warm'],
    adjustments: {
      exposure: 0.2, contrast: 30, highlights: -30, shadows: 20,
      whites: 10, blacks: 5, temperature: 28, tint: 8,
      vibrance: 35, saturation: 28, clarity: 22, sharpening: 20,
      noiseReduction: 8, vignette: -25, grain: 5, fadeFilm: 8,
    },
    colorGrading: { shadowHue: 20, shadowSat: 25, midtoneHue: 35, midtoneSat: 20, highlightHue: 52, highlightSat: 28 },
  },
  {
    id: 'forest-deep',
    name: 'Forest Deep',
    category: 'Travel Landscape',
    description: 'Rich forest greens with dappled light simulation and organic tones.',
    tags: ['travel', 'forest', 'nature', 'green', 'organic'],
    adjustments: {
      exposure: 0.1, contrast: 25, highlights: -35, shadows: 20,
      whites: 0, blacks: -5, temperature: 5, tint: -12,
      vibrance: 35, saturation: 25, clarity: 22, sharpening: 28,
      noiseReduction: 10, vignette: -25, grain: 5, fadeFilm: 5,
    },
    colorGrading: { shadowHue: 155, shadowSat: 25, midtoneHue: 145, midtoneSat: 15, highlightHue: 55, highlightSat: 8 },
  },
  {
    id: 'mountain-high',
    name: 'Mountain High',
    category: 'Travel Landscape',
    description: 'High altitude clarity with crisp air and majestic tonal range.',
    tags: ['travel', 'mountain', 'high', 'crisp', 'altitude'],
    adjustments: {
      exposure: 0.2, contrast: 30, highlights: -40, shadows: 15,
      whites: 20, blacks: -5, temperature: -8, tint: -3,
      vibrance: 30, saturation: 18, clarity: 35, sharpening: 40,
      noiseReduction: 5, vignette: -20, grain: 3, fadeFilm: 3,
    },
    colorGrading: { shadowHue: 210, shadowSat: 20, midtoneHue: 0, midtoneSat: 0, highlightHue: 50, highlightSat: 8 },
  },
];

// ─── PORTRAIT / WEDDING / LIFESTYLE ─────────────────────────────────────────

const portraitWeddingPresets: Preset[] = [
  {
    id: 'dramatic-portrait',
    name: 'Dramatic Portrait',
    category: 'Portrait Wedding',
    description: 'Bold, high-contrast portrait with moody shadows and sharp focus.',
    tags: ['portrait', 'dramatic', 'contrast', 'bold'],
    adjustments: {
      exposure: -0.1, contrast: 50, highlights: -45, shadows: -20,
      whites: 5, blacks: -35, temperature: 3, tint: 2,
      vibrance: 15, saturation: 8, clarity: 30, sharpening: 40,
      noiseReduction: 12, vignette: -40, grain: 10, fadeFilm: 3,
    },
    toneCurve: { shadows: -20, midtones: 0, highlights: -15 },
  },
  {
    id: 'vibrant-portrait',
    name: 'Vibrant Portrait',
    category: 'Portrait Wedding',
    description: 'Lively, punchy portrait with boosted colors and bright skin tones.',
    tags: ['portrait', 'vibrant', 'colorful', 'lively'],
    adjustments: {
      exposure: 0.3, contrast: 20, highlights: -30, shadows: 25,
      whites: 15, blacks: 10, temperature: 10, tint: 4,
      vibrance: 38, saturation: 22, clarity: 8, sharpening: 25,
      noiseReduction: 15, vignette: -12, grain: 3, fadeFilm: 5,
    },
    colorGrading: { shadowHue: 25, shadowSat: 12, midtoneHue: 35, midtoneSat: 8, highlightHue: 50, highlightSat: 12 },
  },
  {
    id: 'family-portrait',
    name: 'Family Portrait',
    category: 'Portrait Wedding',
    description: 'Natural, warm family moments with balanced skin and clean whites.',
    tags: ['portrait', 'family', 'natural', 'warm'],
    adjustments: {
      exposure: 0.3, contrast: 8, highlights: -35, shadows: 28,
      whites: 12, blacks: 10, temperature: 12, tint: 4,
      vibrance: 15, saturation: 8, clarity: -5, sharpening: 18,
      noiseReduction: 20, vignette: -8, grain: 0, fadeFilm: 12,
    },
    colorGrading: { shadowHue: 30, shadowSat: 12, midtoneHue: 38, midtoneSat: 6, highlightHue: 50, highlightSat: 8 },
  },
  {
    id: 'maternity-glow',
    name: 'Maternity Glow',
    category: 'Portrait Wedding',
    description: 'Soft, ethereal glow for maternity portraits. Gentle warmth and softness.',
    tags: ['portrait', 'maternity', 'glow', 'soft', 'warm'],
    adjustments: {
      exposure: 0.5, contrast: -15, highlights: -55, shadows: 40,
      whites: 25, blacks: 22, temperature: 15, tint: 5,
      vibrance: 12, saturation: 5, clarity: -25, sharpening: 5,
      noiseReduction: 35, vignette: -5, grain: 0, fadeFilm: 22,
    },
    colorGrading: { shadowHue: 38, shadowSat: 15, midtoneHue: 42, midtoneSat: 8, highlightHue: 55, highlightSat: 10 },
  },
  {
    id: 'wedding-day',
    name: 'Wedding Day',
    category: 'Portrait Wedding',
    description: 'Clean, romantic wedding light with soft whites and glowing skin.',
    tags: ['wedding', 'romantic', 'clean', 'white', 'soft'],
    adjustments: {
      exposure: 0.4, contrast: 5, highlights: -50, shadows: 35,
      whites: 30, blacks: 18, temperature: 8, tint: 4,
      vibrance: 10, saturation: 5, clarity: -15, sharpening: 12,
      noiseReduction: 25, vignette: -5, grain: 2, fadeFilm: 18,
    },
    colorGrading: { shadowHue: 40, shadowSat: 10, midtoneHue: 45, midtoneSat: 5, highlightHue: 55, highlightSat: 8 },
  },
  {
    id: 'romantic-light',
    name: 'Romantic Light',
    category: 'Portrait Wedding',
    description: 'Warm, golden romantic light. Perfect for couples and engagement sessions.',
    tags: ['portrait', 'romantic', 'golden', 'couples', 'warm'],
    adjustments: {
      exposure: 0.4, contrast: 10, highlights: -40, shadows: 30,
      whites: 20, blacks: 15, temperature: 20, tint: 5,
      vibrance: 18, saturation: 12, clarity: -10, sharpening: 15,
      noiseReduction: 22, vignette: -12, grain: 5, fadeFilm: 15,
    },
    colorGrading: { shadowHue: 35, shadowSat: 18, midtoneHue: 42, midtoneSat: 10, highlightHue: 52, highlightSat: 15 },
  },
  {
    id: 'studio-clean',
    name: 'Studio Clean',
    category: 'Portrait Wedding',
    description: 'Professional studio lighting look with perfect neutrals and clarity.',
    tags: ['portrait', 'studio', 'clean', 'professional', 'neutral'],
    adjustments: {
      exposure: 0.2, contrast: 15, highlights: -25, shadows: 15,
      whites: 15, blacks: 5, temperature: 0, tint: 0,
      vibrance: 8, saturation: 5, clarity: 5, sharpening: 30,
      noiseReduction: 18, vignette: 0, grain: 0, fadeFilm: 5,
    },
  },
  {
    id: 'beauty-skin',
    name: 'Beauty Skin',
    category: 'Portrait Wedding',
    description: 'Advanced skin retouching look with luminous glow and smooth tones.',
    tags: ['beauty', 'skin', 'glow', 'smooth', 'luminous'],
    adjustments: {
      exposure: 0.4, contrast: -10, highlights: -40, shadows: 38,
      whites: 18, blacks: 18, temperature: 10, tint: 4,
      vibrance: 15, saturation: 8, clarity: -30, sharpening: 8,
      noiseReduction: 40, vignette: -8, grain: 0, fadeFilm: 12,
    },
    colorGrading: { shadowHue: 32, shadowSat: 12, midtoneHue: 38, midtoneSat: 8, highlightHue: 48, highlightSat: 8 },
  },
];

// ─── SEASONAL ────────────────────────────────────────────────────────────────

const seasonalPresets: Preset[] = [
  {
    id: 'autumn-cozy',
    name: 'Autumn Cozy',
    category: 'Seasonal',
    description: 'Cozy autumn atmosphere with rich orange leaves and warm undertones.',
    tags: ['autumn', 'fall', 'cozy', 'orange', 'warm'],
    adjustments: {
      exposure: 0.1, contrast: 25, highlights: -30, shadows: 15,
      whites: 5, blacks: 5, temperature: 25, tint: 8,
      vibrance: 30, saturation: 25, clarity: 18, sharpening: 22,
      noiseReduction: 10, vignette: -22, grain: 12, fadeFilm: 12,
    },
    colorGrading: { shadowHue: 28, shadowSat: 28, midtoneHue: 35, midtoneSat: 18, highlightHue: 48, highlightSat: 20 },
  },
  {
    id: 'fall-harvest',
    name: 'Fall Harvest',
    category: 'Seasonal',
    description: 'Deep harvest tones with golden amber fields and rustic warmth.',
    tags: ['autumn', 'harvest', 'golden', 'rustic'],
    adjustments: {
      exposure: 0.0, contrast: 30, highlights: -35, shadows: 18,
      whites: -5, blacks: 8, temperature: 30, tint: 10,
      vibrance: 25, saturation: 20, clarity: 20, sharpening: 25,
      noiseReduction: 10, vignette: -25, grain: 15, fadeFilm: 15,
    },
    colorGrading: { shadowHue: 22, shadowSat: 25, midtoneHue: 32, midtoneSat: 20, highlightHue: 45, highlightSat: 18 },
  },
  {
    id: 'winter-glow',
    name: 'Winter Glow',
    category: 'Seasonal',
    description: 'Cold winter light with a subtle warm glow on skin and highlights.',
    tags: ['winter', 'cold', 'glow', 'warm'],
    adjustments: {
      exposure: 0.3, contrast: 15, highlights: -45, shadows: 30,
      whites: 25, blacks: 15, temperature: -10, tint: 2,
      vibrance: 8, saturation: 3, clarity: 5, sharpening: 18,
      noiseReduction: 22, vignette: -10, grain: 5, fadeFilm: 20,
    },
    colorGrading: { shadowHue: 215, shadowSat: 15, midtoneHue: 200, midtoneSat: 5, highlightHue: 48, highlightSat: 12 },
  },
  {
    id: 'frosty-morning',
    name: 'Frosty Morning',
    category: 'Seasonal',
    description: 'Crisp winter morning with ice-blue tones and frozen clarity.',
    tags: ['winter', 'frost', 'ice', 'morning', 'crisp'],
    adjustments: {
      exposure: 0.2, contrast: 22, highlights: -40, shadows: 20,
      whites: 30, blacks: 5, temperature: -22, tint: -5,
      vibrance: 15, saturation: 5, clarity: 20, sharpening: 30,
      noiseReduction: 15, vignette: -15, grain: 3, fadeFilm: 8,
    },
    colorGrading: { shadowHue: 215, shadowSat: 28, midtoneHue: 208, midtoneSat: 12, highlightHue: 195, highlightSat: 5 },
  },
  {
    id: 'christmas-warmth',
    name: 'Christmas Warmth',
    category: 'Seasonal',
    description: 'Festive holiday glow with warm amber and bokeh-friendly tones.',
    tags: ['winter', 'christmas', 'holiday', 'warm', 'festive'],
    adjustments: {
      exposure: 0.3, contrast: 15, highlights: -35, shadows: 28,
      whites: 18, blacks: 12, temperature: 28, tint: 8,
      vibrance: 20, saturation: 15, clarity: -8, sharpening: 12,
      noiseReduction: 20, vignette: -18, grain: 8, fadeFilm: 18,
    },
    colorGrading: { shadowHue: 30, shadowSat: 22, midtoneHue: 40, midtoneSat: 14, highlightHue: 52, highlightSat: 18 },
  },
  {
    id: 'summer-vacation',
    name: 'Summer Vacation',
    category: 'Seasonal',
    description: 'Vibrant summer vibes with bright blues and warm sunkissed tones.',
    tags: ['summer', 'vacation', 'vibrant', 'bright', 'warm'],
    adjustments: {
      exposure: 0.4, contrast: 15, highlights: -30, shadows: 22,
      whites: 20, blacks: 8, temperature: 12, tint: -2,
      vibrance: 35, saturation: 22, clarity: 10, sharpening: 22,
      noiseReduction: 10, vignette: -8, grain: 0, fadeFilm: 5,
    },
    colorGrading: { shadowHue: 195, shadowSat: 18, midtoneHue: 35, midtoneSat: 12, highlightHue: 52, highlightSat: 18 },
  },
];

// ─── FOOD / LIFESTYLE ─────────────────────────────────────────────────────────

const foodLifestylePresets: Preset[] = [
  {
    id: 'creamy-food',
    name: 'Creamy Food',
    category: 'Food Lifestyle',
    description: 'Rich, creamy aesthetic for food photography. Lifted shadows, warm highlights.',
    tags: ['food', 'creamy', 'warm', 'lifestyle'],
    adjustments: {
      exposure: 0.3, contrast: 8, highlights: -30, shadows: 32,
      whites: 15, blacks: 18, temperature: 15, tint: 5,
      vibrance: 18, saturation: 10, clarity: 5, sharpening: 20,
      noiseReduction: 20, vignette: -8, grain: 3, fadeFilm: 15,
    },
    colorGrading: { shadowHue: 38, shadowSat: 15, midtoneHue: 45, midtoneSat: 8, highlightHue: 55, highlightSat: 10 },
  },
  {
    id: 'foodie-fresh',
    name: 'Foodie Fresh',
    category: 'Food Lifestyle',
    description: 'Fresh, clean food aesthetic with bright whites and natural color.',
    tags: ['food', 'fresh', 'clean', 'bright', 'natural'],
    adjustments: {
      exposure: 0.4, contrast: 5, highlights: -40, shadows: 30,
      whites: 25, blacks: 15, temperature: 5, tint: 2,
      vibrance: 22, saturation: 12, clarity: 8, sharpening: 18,
      noiseReduction: 18, vignette: 0, grain: 0, fadeFilm: 10,
    },
  },
  {
    id: 'latte-art',
    name: 'Latte Art',
    category: 'Food Lifestyle',
    description: 'Warm coffee-shop aesthetic for beverage and cafe photography.',
    tags: ['food', 'coffee', 'latte', 'cafe', 'warm'],
    adjustments: {
      exposure: 0.2, contrast: 18, highlights: -28, shadows: 25,
      whites: 12, blacks: 12, temperature: 22, tint: 6,
      vibrance: 15, saturation: 10, clarity: 10, sharpening: 15,
      noiseReduction: 15, vignette: -15, grain: 8, fadeFilm: 18,
    },
    colorGrading: { shadowHue: 35, shadowSat: 18, midtoneHue: 42, midtoneSat: 10, highlightHue: 55, highlightSat: 12 },
  },
  {
    id: 'restaurant-chic',
    name: 'Restaurant Chic',
    category: 'Food Lifestyle',
    description: 'Elegant restaurant aesthetic with cool whites and precise tones.',
    tags: ['food', 'restaurant', 'elegant', 'chic', 'clean'],
    adjustments: {
      exposure: 0.2, contrast: 15, highlights: -35, shadows: 20,
      whites: 20, blacks: 8, temperature: -3, tint: 2,
      vibrance: 15, saturation: 8, clarity: 10, sharpening: 25,
      noiseReduction: 15, vignette: -10, grain: 0, fadeFilm: 8,
    },
  },
];

// ─── STREET / URBAN ───────────────────────────────────────────────────────────

const streetUrbanPresets: Preset[] = [
  {
    id: 'street-mood',
    name: 'Street Mood',
    category: 'Street Urban',
    description: 'Gritty urban mood with desaturated mid-tones and punchy shadows.',
    tags: ['street', 'urban', 'moody', 'gritty'],
    adjustments: {
      exposure: -0.2, contrast: 50, highlights: -40, shadows: -15,
      whites: -5, blacks: -30, temperature: -8, tint: -3,
      vibrance: -20, saturation: -15, clarity: 35, sharpening: 45,
      noiseReduction: 10, vignette: -35, grain: 22, fadeFilm: 10,
    },
  },
  {
    id: 'city-night',
    name: 'City Night',
    category: 'Street Urban',
    description: 'Dark city night with punchy neons and crushed blacks.',
    tags: ['street', 'night', 'city', 'dark', 'neon'],
    adjustments: {
      exposure: -0.4, contrast: 60, highlights: -55, shadows: -10,
      whites: 25, blacks: -45, temperature: -8, tint: 5,
      vibrance: 35, saturation: 25, clarity: 40, sharpening: 50,
      noiseReduction: 25, vignette: -55, grain: 28, fadeFilm: 0,
    },
  },
  {
    id: 'neon-glow',
    name: 'Neon Glow',
    category: 'Street Urban',
    description: 'Cyberpunk neon saturation with dramatic lighting and vivid hues.',
    tags: ['street', 'neon', 'cyberpunk', 'vivid', 'dramatic'],
    adjustments: {
      exposure: -0.3, contrast: 55, highlights: -50, shadows: -5,
      whites: 30, blacks: -40, temperature: -5, tint: 8,
      vibrance: 50, saturation: 40, clarity: 45, sharpening: 55,
      noiseReduction: 20, vignette: -50, grain: 20, fadeFilm: 0,
    },
    colorGrading: { shadowHue: 200, shadowSat: 40, midtoneHue: 280, midtoneSat: 15, highlightHue: 35, highlightSat: 30 },
  },
  {
    id: 'shadow-street',
    name: 'Shadow Street',
    category: 'Street Urban',
    description: 'Deep shadows and rim lighting for dramatic street portraiture.',
    tags: ['street', 'shadow', 'dramatic', 'portrait'],
    adjustments: {
      exposure: -0.4, contrast: 65, highlights: -50, shadows: -30,
      whites: -10, blacks: -50, temperature: -5, tint: 0,
      vibrance: 5, saturation: 0, clarity: 40, sharpening: 50,
      noiseReduction: 10, vignette: -45, grain: 25, fadeFilm: 3,
    },
    toneCurve: { shadows: -30, midtones: -10, highlights: -15 },
  },
];

// ─── NICHE LIFESTYLE ──────────────────────────────────────────────────────────

const nicheLifestylePresets: Preset[] = [
  {
    id: 'pet-portrait',
    name: 'Pet Portrait',
    category: 'Niche Lifestyle',
    description: 'Warm, charming look that enhances fur texture and natural pet colors.',
    tags: ['pet', 'animal', 'portrait', 'warm', 'natural'],
    adjustments: {
      exposure: 0.3, contrast: 18, highlights: -30, shadows: 22,
      whites: 12, blacks: 8, temperature: 10, tint: 3,
      vibrance: 20, saturation: 12, clarity: 15, sharpening: 35,
      noiseReduction: 18, vignette: -15, grain: 5, fadeFilm: 8,
    },
  },
  {
    id: 'fitness-gym',
    name: 'Fitness Gym',
    category: 'Niche Lifestyle',
    description: 'High-energy gym look with boosted contrast and powerful tones.',
    tags: ['fitness', 'gym', 'sport', 'energy', 'powerful'],
    adjustments: {
      exposure: 0.0, contrast: 55, highlights: -35, shadows: -10,
      whites: 10, blacks: -25, temperature: 8, tint: 2,
      vibrance: 30, saturation: 20, clarity: 45, sharpening: 55,
      noiseReduction: 5, vignette: -30, grain: 10, fadeFilm: 0,
    },
  },
  {
    id: 'car-chrome',
    name: 'Car Chrome',
    category: 'Niche Lifestyle',
    description: 'Chrome and steel aesthetic for automotive photography.',
    tags: ['car', 'automotive', 'chrome', 'steel', 'metallic'],
    adjustments: {
      exposure: 0.0, contrast: 45, highlights: -35, shadows: -5,
      whites: 15, blacks: -20, temperature: -5, tint: 0,
      vibrance: 15, saturation: 10, clarity: 40, sharpening: 55,
      noiseReduction: 5, vignette: -25, grain: 5, fadeFilm: 3,
    },
    colorGrading: { shadowHue: 210, shadowSat: 15, midtoneHue: 0, midtoneSat: 0, highlightHue: 55, highlightSat: 8 },
  },
  {
    id: 'wildlife-safari',
    name: 'Wildlife Safari',
    category: 'Niche Lifestyle',
    description: 'Natural savanna tones for wildlife photography. Warm earthy palette.',
    tags: ['wildlife', 'safari', 'nature', 'earthy', 'warm'],
    adjustments: {
      exposure: 0.2, contrast: 25, highlights: -30, shadows: 15,
      whites: 5, blacks: 5, temperature: 18, tint: 5,
      vibrance: 25, saturation: 18, clarity: 25, sharpening: 35,
      noiseReduction: 8, vignette: -20, grain: 8, fadeFilm: 8,
    },
    colorGrading: { shadowHue: 32, shadowSat: 20, midtoneHue: 40, midtoneSat: 12, highlightHue: 52, highlightSat: 10 },
  },
  {
    id: 'sports-action',
    name: 'Sports Action',
    category: 'Niche Lifestyle',
    description: 'Fast action sports look with razor sharpness and vibrant energy.',
    tags: ['sports', 'action', 'sharp', 'vibrant', 'energy'],
    adjustments: {
      exposure: 0.2, contrast: 40, highlights: -25, shadows: 5,
      whites: 15, blacks: -15, temperature: 5, tint: 0,
      vibrance: 35, saturation: 22, clarity: 38, sharpening: 60,
      noiseReduction: 5, vignette: -20, grain: 5, fadeFilm: 0,
    },
  },
];

// ─── MINIMAL / CLEAN ──────────────────────────────────────────────────────────

const minimalCleanPresets: Preset[] = [
  {
    id: 'minimal-clean-pro',
    name: 'Minimal Clean Pro',
    category: 'Minimal Clean',
    description: 'Pristine minimal aesthetic with perfect neutral tones and airy feel.',
    tags: ['minimal', 'clean', 'neutral', 'airy', 'pro'],
    adjustments: {
      exposure: 0.4, contrast: 3, highlights: -25, shadows: 20,
      whites: 22, blacks: 12, temperature: 2, tint: 1,
      vibrance: 8, saturation: 3, clarity: -2, sharpening: 12,
      noiseReduction: 18, vignette: 0, grain: 0, fadeFilm: 8,
    },
  },
  {
    id: 'neutral-tone',
    name: 'Neutral Tone',
    category: 'Minimal Clean',
    description: 'Perfectly balanced neutral grade. No tint bias, pure tonal control.',
    tags: ['minimal', 'neutral', 'balanced', 'pure'],
    adjustments: {
      exposure: 0.2, contrast: 10, highlights: -20, shadows: 18,
      whites: 12, blacks: 8, temperature: 0, tint: 0,
      vibrance: 5, saturation: 0, clarity: 3, sharpening: 15,
      noiseReduction: 15, vignette: 0, grain: 0, fadeFilm: 5,
    },
  },
  {
    id: 'airy-pastel',
    name: 'Airy Pastel',
    category: 'Minimal Clean',
    description: 'Light pastel aesthetic with soft washed tones and elegant simplicity.',
    tags: ['minimal', 'pastel', 'airy', 'soft', 'elegant'],
    adjustments: {
      exposure: 0.6, contrast: -18, highlights: -55, shadows: 42,
      whites: 35, blacks: 28, temperature: 5, tint: 4,
      vibrance: 8, saturation: -8, clarity: -18, sharpening: 8,
      noiseReduction: 28, vignette: 5, grain: 2, fadeFilm: 28,
    },
    colorGrading: { shadowHue: 45, shadowSat: 10, midtoneHue: 40, midtoneSat: 6, highlightHue: 50, highlightSat: 8 },
  },
  {
    id: 'pure-color',
    name: 'Pure Color',
    category: 'Minimal Clean',
    description: 'Enhanced color purity with clean whites and natural saturation.',
    tags: ['minimal', 'color', 'pure', 'clean', 'natural'],
    adjustments: {
      exposure: 0.3, contrast: 8, highlights: -22, shadows: 18,
      whites: 18, blacks: 8, temperature: 2, tint: 0,
      vibrance: 22, saturation: 12, clarity: 5, sharpening: 18,
      noiseReduction: 12, vignette: 0, grain: 0, fadeFilm: 5,
    },
  },
];

// ─── VINTAGE / RETRO ──────────────────────────────────────────────────────────

const vintageRetroPresets: Preset[] = [
  {
    id: 'retro-classic',
    name: 'Retro Classic',
    category: 'Vintage Retro',
    description: '1970s retro film look with warm faded tones and characteristic grain.',
    tags: ['vintage', 'retro', 'seventies', 'warm', 'faded'],
    adjustments: {
      exposure: 0.2, contrast: -10, highlights: -30, shadows: 30,
      whites: 15, blacks: 30, temperature: 20, tint: 10,
      vibrance: -15, saturation: -10, clarity: -5, sharpening: 10,
      noiseReduction: 10, vignette: -25, grain: 40, fadeFilm: 35,
    },
    colorGrading: { shadowHue: 32, shadowSat: 20, midtoneHue: 40, midtoneSat: 10, highlightHue: 52, highlightSat: 15 },
  },
  {
    id: 'nostalgia-filter',
    name: 'Nostalgia',
    category: 'Vintage Retro',
    description: 'Bittersweet nostalgia effect with warm amber cast and dreamy softness.',
    tags: ['vintage', 'nostalgia', 'dreamy', 'amber', 'soft'],
    adjustments: {
      exposure: 0.2, contrast: -15, highlights: -35, shadows: 35,
      whites: 20, blacks: 28, temperature: 22, tint: 10,
      vibrance: -20, saturation: -12, clarity: -20, sharpening: 5,
      noiseReduction: 20, vignette: -20, grain: 32, fadeFilm: 38,
    },
    colorGrading: { shadowHue: 30, shadowSat: 22, midtoneHue: 38, midtoneSat: 12, highlightHue: 50, highlightSat: 15 },
  },
  {
    id: 'vsco-matte',
    name: 'VSCO Matte',
    category: 'Vintage Retro',
    description: 'Signature matte look with lifted shadows and desaturated cool tones.',
    tags: ['vintage', 'vsco', 'matte', 'cool', 'desaturated'],
    adjustments: {
      exposure: 0.2, contrast: -8, highlights: -30, shadows: 38,
      whites: 10, blacks: 32, temperature: -8, tint: 3,
      vibrance: -10, saturation: -15, clarity: -10, sharpening: 8,
      noiseReduction: 18, vignette: -12, grain: 20, fadeFilm: 30,
    },
    colorGrading: { shadowHue: 200, shadowSat: 15, midtoneHue: 0, midtoneSat: 0, highlightHue: 50, highlightSat: 8 },
  },
  {
    id: 'warm-grain',
    name: 'Warm Grain',
    category: 'Vintage Retro',
    description: 'Heavy film grain with warm color cast for an authentic vintage feel.',
    tags: ['vintage', 'grain', 'warm', 'film', 'authentic'],
    adjustments: {
      exposure: 0.1, contrast: 15, highlights: -25, shadows: 20,
      whites: 8, blacks: 15, temperature: 18, tint: 6,
      vibrance: 5, saturation: 5, clarity: 5, sharpening: 15,
      noiseReduction: 0, vignette: -22, grain: 50, fadeFilm: 22,
    },
    colorGrading: { shadowHue: 30, shadowSat: 15, midtoneHue: 38, midtoneSat: 8, highlightHue: 50, highlightSat: 12 },
  },
];

// ─── EXPORT COMBINED ─────────────────────────────────────────────────────────

export const PREMIUM_PRESETS: Preset[] = [
  ...cinematicFilmPresets,
  ...moodyAtmosphericPresets,
  ...travelLandscapePresets,
  ...portraitWeddingPresets,
  ...seasonalPresets,
  ...foodLifestylePresets,
  ...streetUrbanPresets,
  ...nicheLifestylePresets,
  ...minimalCleanPresets,
  ...vintageRetroPresets,
];

export const PREMIUM_CATEGORIES = [
  'All Premium',
  'Cinematic Film',
  'Moody Atmospheric',
  'Travel Landscape',
  'Portrait Wedding',
  'Seasonal',
  'Food Lifestyle',
  'Street Urban',
  'Niche Lifestyle',
  'Minimal Clean',
  'Vintage Retro',
];

export const PREMIUM_BUNDLES: PresetBundle[] = [
  {
    id: 'cinematic-film-master',
    name: 'Cinematic Film Master Pack',
    description: 'Complete film simulation bundle spanning Kodak, Fuji, Ektachrome and more. 11 premium analog film presets for authentic photographic results.',
    category: 'Cinematic Film',
    presetIds: ['film-pro', 'film-grade', 'dream-film', 'kodak-ektar', 'kodak-portra', 'fuji-superia', 'ektachrome', 'agfa-vista', 'rollei-retro', 'faded-film', 'instant-film'],
    price: '$49',
    featured: true,
  },
  {
    id: 'moody-atmosphere-pack',
    name: 'Moody Atmosphere Pack',
    description: 'Dark, atmospheric presets for emotive storytelling. Fog, mist, and dramatic cinematic moods for editorial and fine-art photography.',
    category: 'Moody Atmospheric',
    presetIds: ['misty-landscape', 'misty-adventure', 'moody-film', 'moody-rich', 'moody-blue', 'dark-pumpkin', 'gothic-dark', 'rich-tone', 'fog-layer', 'smoke-screen'],
    price: '$39',
    featured: true,
  },
  {
    id: 'travel-creator-pro',
    name: 'Travel Creator Pro Bundle',
    description: 'Comprehensive travel photography toolkit. From Arctic landscapes to tropical jungles, deserts to coastlines — 8 cinematic location-specific presets.',
    category: 'Travel Landscape',
    presetIds: ['cinematic-landscape', 'hiking-adventure', 'iceland-nordic', 'ocean-breeze', 'desert-sunrise', 'golden-sunset', 'forest-deep', 'mountain-high'],
    price: '$44',
    featured: true,
  },
  {
    id: 'portrait-wedding-pro',
    name: 'Portrait & Wedding Pro Pack',
    description: 'Studio-tested preset collection for portrait and wedding photographers. 8 premium presets covering dramatic, romantic, beauty, and natural looks.',
    category: 'Portrait Wedding',
    presetIds: ['dramatic-portrait', 'vibrant-portrait', 'family-portrait', 'maternity-glow', 'wedding-day', 'romantic-light', 'studio-clean', 'beauty-skin'],
    price: '$49',
    featured: false,
  },
  {
    id: 'seasonal-collection',
    name: 'Seasonal Collection Pack',
    description: 'All-year preset collection for seasonal photography. Autumn warmth, winter frost, summer vibes, and festive holiday looks in 6 curated presets.',
    category: 'Seasonal',
    presetIds: ['autumn-cozy', 'fall-harvest', 'winter-glow', 'frosty-morning', 'christmas-warmth', 'summer-vacation'],
    price: '$29',
    featured: false,
  },
  {
    id: 'street-photography-bundle',
    name: 'Street Photography Bundle',
    description: 'Urban cinematic presets for documentary and street photographers. Moody, gritty, and atmospheric city looks spanning day to night.',
    category: 'Street Urban',
    presetIds: ['street-mood', 'city-night', 'neon-glow', 'shadow-street'],
    price: '$24',
    featured: false,
  },
  {
    id: 'vintage-film-collection',
    name: 'Vintage Film Collection',
    description: 'Timeless analog nostalgia presets. VSCO-style matte, heavy grain, retro warmth, and classic faded film looks in 4 premium presets.',
    category: 'Vintage Retro',
    presetIds: ['retro-classic', 'nostalgia-filter', 'vsco-matte', 'warm-grain'],
    price: '$24',
    featured: false,
  },
  {
    id: 'lifestyle-creator-pack',
    name: 'Lifestyle Creator Pack',
    description: 'Versatile lifestyle bundle for content creators. Food, fitness, pets, and sports — 5 premium presets for niche lifestyle content.',
    category: 'Niche Lifestyle',
    presetIds: ['pet-portrait', 'fitness-gym', 'car-chrome', 'wildlife-safari', 'sports-action'],
    price: '$29',
    featured: false,
  },
];

export function getPremiumPresetsByCategory(category: string): Preset[] {
  if (category === 'All Premium') return PREMIUM_PRESETS;
  return PREMIUM_PRESETS.filter(p => p.category === category);
}

export function getPremiumPresetById(id: string): Preset | undefined {
  return PREMIUM_PRESETS.find(p => p.id === id);
}

export function getPremiumBundlePresets(bundle: PresetBundle): Preset[] {
  return bundle.presetIds.map(id => PREMIUM_PRESETS.find(p => p.id === id)).filter(Boolean) as Preset[];
}
