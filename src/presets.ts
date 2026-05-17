import { Preset, PresetBundle } from './types';

export const PRESETS: Preset[] = [
  // ─── CINEMATIC / MOODY ────────────────────────────────────────────────────
  {
    id: 'cinema-noir',
    name: 'Cinema Noir',
    category: 'Cinematic',
    description: 'Deep shadows with cool blue-green highlights. Classic film noir.',
    tags: ['dark', 'moody', 'film'],
    adjustments: {
      exposure: -0.4, contrast: 45, highlights: -55, shadows: -30,
      whites: -20, blacks: -40, temperature: -18, tint: -5,
      vibrance: -15, saturation: -20, clarity: 25, sharpening: 30,
      noiseReduction: 20, vignette: -45, grain: 18, fadeFilm: 8,
    },
    toneCurve: { shadows: -25, midtones: -10, highlights: -15 },
    colorGrading: { shadowHue: 220, shadowSat: 30, midtoneHue: 200, midtoneSat: 10, highlightHue: 180, highlightSat: 15 },
  },
  {
    id: 'blade-runner',
    name: 'Blade Runner',
    category: 'Cinematic',
    description: 'Neon-tinted urban dystopia. Cyan shadows, warm highlights.',
    tags: ['cinematic', 'neon', 'urban'],
    adjustments: {
      exposure: -0.2, contrast: 55, highlights: -40, shadows: -25,
      whites: 10, blacks: -35, temperature: -8, tint: 8,
      vibrance: 25, saturation: 15, clarity: 35, sharpening: 40,
      noiseReduction: 15, vignette: -55, grain: 22, fadeFilm: 5,
    },
    toneCurve: { shadows: -20, midtones: -5, highlights: -10 },
    colorGrading: { shadowHue: 190, shadowSat: 40, midtoneHue: 35, midtoneSat: 15, highlightHue: 45, highlightSat: 20 },
  },
  {
    id: 'golden-hour-film',
    name: 'Golden Hour Film',
    category: 'Cinematic',
    description: 'Warm cinematic grade with lifted blacks and film-like tones.',
    tags: ['warm', 'cinematic', 'golden'],
    adjustments: {
      exposure: 0.2, contrast: 25, highlights: -35, shadows: 15,
      whites: -10, blacks: 15, temperature: 22, tint: 5,
      vibrance: 20, saturation: 10, clarity: 15, sharpening: 20,
      noiseReduction: 10, vignette: -25, grain: 12, fadeFilm: 15,
    },
    colorGrading: { shadowHue: 30, shadowSat: 25, midtoneHue: 40, midtoneSat: 10, highlightHue: 50, highlightSat: 20 },
  },
  {
    id: 'teal-orange',
    name: 'Teal & Orange',
    category: 'Cinematic',
    description: 'Hollywood blockbuster grade. Iconic teal shadows, orange highlights.',
    tags: ['cinematic', 'teal', 'orange', 'hollywood'],
    adjustments: {
      exposure: 0.1, contrast: 40, highlights: -20, shadows: -15,
      whites: 5, blacks: -20, temperature: 8, tint: 0,
      vibrance: 30, saturation: 20, clarity: 20, sharpening: 35,
      noiseReduction: 10, vignette: -30, grain: 8, fadeFilm: 3,
    },
    colorGrading: { shadowHue: 185, shadowSat: 45, midtoneHue: 30, midtoneSat: 10, highlightHue: 28, highlightSat: 35 },
  },
  {
    id: 'silver-fade',
    name: 'Silver Fade',
    category: 'Cinematic',
    description: 'Bleach bypass effect. Desaturated with heavy contrast.',
    tags: ['moody', 'silver', 'bleach'],
    adjustments: {
      exposure: -0.1, contrast: 60, highlights: -45, shadows: -20,
      whites: 15, blacks: -30, temperature: -5, tint: -3,
      vibrance: -30, saturation: -35, clarity: 40, sharpening: 45,
      noiseReduction: 5, vignette: -35, grain: 30, fadeFilm: 20,
    },
  },

  // ─── BRIGHT & AIRY ────────────────────────────────────────────────────────
  {
    id: 'soft-light',
    name: 'Soft Light',
    category: 'Bright & Airy',
    description: 'Dreamy, overexposed look. Perfect for lifestyle and portrait.',
    tags: ['bright', 'airy', 'soft', 'lifestyle'],
    adjustments: {
      exposure: 0.8, contrast: -20, highlights: -60, shadows: 40,
      whites: 30, blacks: 25, temperature: 8, tint: 3,
      vibrance: 15, saturation: 5, clarity: -15, sharpening: 10,
      noiseReduction: 25, vignette: 5, grain: 3, fadeFilm: 25,
    },
    colorGrading: { shadowHue: 40, shadowSat: 15, midtoneHue: 45, midtoneSat: 8, highlightHue: 50, highlightSat: 10 },
  },
  {
    id: 'morning-bliss',
    name: 'Morning Bliss',
    category: 'Bright & Airy',
    description: 'Fresh morning light with cool whites and airy feel.',
    tags: ['bright', 'morning', 'fresh'],
    adjustments: {
      exposure: 0.6, contrast: -15, highlights: -50, shadows: 35,
      whites: 40, blacks: 20, temperature: -5, tint: 5,
      vibrance: 20, saturation: 8, clarity: -10, sharpening: 15,
      noiseReduction: 20, vignette: 0, grain: 0, fadeFilm: 18,
    },
  },
  {
    id: 'cloud-nine',
    name: 'Cloud Nine',
    category: 'Bright & Airy',
    description: 'Ultra-bright pastel aesthetic for fashion and beauty.',
    tags: ['bright', 'pastel', 'fashion', 'beauty'],
    adjustments: {
      exposure: 1.0, contrast: -30, highlights: -70, shadows: 50,
      whites: 50, blacks: 30, temperature: 5, tint: 8,
      vibrance: 10, saturation: -5, clarity: -25, sharpening: 5,
      noiseReduction: 35, vignette: 10, grain: 0, fadeFilm: 35,
    },
  },

  // ─── WARM AESTHETIC ───────────────────────────────────────────────────────
  {
    id: 'golden-glow',
    name: 'Golden Glow',
    category: 'Warm Aesthetic',
    description: 'Rich amber warmth for sun-soaked photography.',
    tags: ['warm', 'golden', 'amber'],
    adjustments: {
      exposure: 0.3, contrast: 20, highlights: -25, shadows: 20,
      whites: 10, blacks: 5, temperature: 35, tint: 8,
      vibrance: 25, saturation: 20, clarity: 10, sharpening: 20,
      noiseReduction: 10, vignette: -20, grain: 8, fadeFilm: 10,
    },
    colorGrading: { shadowHue: 35, shadowSat: 30, midtoneHue: 42, midtoneSat: 20, highlightHue: 50, highlightSat: 25 },
  },
  {
    id: 'desert-dust',
    name: 'Desert Dust',
    category: 'Warm Aesthetic',
    description: 'Dry, earthy tones with muted highlights.',
    tags: ['warm', 'earthy', 'desert', 'muted'],
    adjustments: {
      exposure: 0.1, contrast: 15, highlights: -40, shadows: 10,
      whites: -15, blacks: 10, temperature: 28, tint: 10,
      vibrance: -10, saturation: 10, clarity: 20, sharpening: 25,
      noiseReduction: 15, vignette: -15, grain: 20, fadeFilm: 22,
    },
  },
  {
    id: 'summer-haze',
    name: 'Summer Haze',
    category: 'Warm Aesthetic',
    description: 'Dreamy summer warmth with soft haze effect.',
    tags: ['warm', 'summer', 'hazy'],
    adjustments: {
      exposure: 0.5, contrast: -10, highlights: -30, shadows: 30,
      whites: 20, blacks: 15, temperature: 30, tint: 5,
      vibrance: 20, saturation: 15, clarity: -20, sharpening: 10,
      noiseReduction: 20, vignette: -10, grain: 5, fadeFilm: 28,
    },
  },

  // ─── FILM / VINTAGE ───────────────────────────────────────────────────────
  {
    id: 'kodak-gold',
    name: 'Kodak Gold',
    category: 'Film & Vintage',
    description: 'Authentic Kodak Gold 200 film simulation with warm grain.',
    tags: ['film', 'kodak', 'vintage', 'grain'],
    adjustments: {
      exposure: 0.2, contrast: 15, highlights: -20, shadows: 15,
      whites: 5, blacks: 10, temperature: 20, tint: 8,
      vibrance: 15, saturation: 12, clarity: 5, sharpening: 15,
      noiseReduction: 0, vignette: -20, grain: 35, fadeFilm: 18,
    },
    colorGrading: { shadowHue: 35, shadowSat: 20, midtoneHue: 42, midtoneSat: 12, highlightHue: 52, highlightSat: 18 },
  },
  {
    id: 'fuji-provia',
    name: 'Fuji Provia',
    category: 'Film & Vintage',
    description: 'Slide film look. Vibrant, sharp with slight cool shift.',
    tags: ['film', 'fuji', 'slide', 'vibrant'],
    adjustments: {
      exposure: 0.1, contrast: 30, highlights: -15, shadows: 5,
      whites: 10, blacks: -5, temperature: -8, tint: 2,
      vibrance: 35, saturation: 25, clarity: 15, sharpening: 40,
      noiseReduction: 5, vignette: -15, grain: 15, fadeFilm: 5,
    },
    colorGrading: { shadowHue: 210, shadowSat: 20, midtoneHue: 0, midtoneSat: 0, highlightHue: 55, highlightSat: 15 },
  },
  {
    id: 'polaroid-fade',
    name: 'Polaroid Fade',
    category: 'Film & Vintage',
    description: 'Faded polaroid instant film aesthetic.',
    tags: ['vintage', 'polaroid', 'faded', 'retro'],
    adjustments: {
      exposure: 0.3, contrast: -25, highlights: -35, shadows: 40,
      whites: 20, blacks: 35, temperature: 15, tint: 12,
      vibrance: -20, saturation: -15, clarity: -15, sharpening: 5,
      noiseReduction: 15, vignette: -30, grain: 28, fadeFilm: 40,
    },
  },
  {
    id: 'grain-noir',
    name: 'Grain Noir',
    category: 'Film & Vintage',
    description: 'Heavy grain black and white film print.',
    tags: ['vintage', 'grain', 'noir', 'bw'],
    adjustments: {
      exposure: -0.2, contrast: 50, highlights: -40, shadows: -30,
      whites: -10, blacks: -45, temperature: -15, tint: -5,
      vibrance: -100, saturation: -100, clarity: 30, sharpening: 30,
      noiseReduction: 0, vignette: -50, grain: 55, fadeFilm: 12,
    },
  },

  // ─── STREET PHOTOGRAPHY ───────────────────────────────────────────────────
  {
    id: 'urban-steel',
    name: 'Urban Steel',
    category: 'Street Photography',
    description: 'High contrast steel-blue urban atmosphere.',
    tags: ['street', 'urban', 'blue', 'contrast'],
    adjustments: {
      exposure: -0.3, contrast: 55, highlights: -50, shadows: -20,
      whites: -15, blacks: -35, temperature: -20, tint: -8,
      vibrance: 10, saturation: -10, clarity: 40, sharpening: 50,
      noiseReduction: 10, vignette: -40, grain: 20, fadeFilm: 5,
    },
    colorGrading: { shadowHue: 215, shadowSat: 30, midtoneHue: 210, midtoneSat: 10, highlightHue: 200, highlightSat: 5 },
  },
  {
    id: 'tokyo-night',
    name: 'Tokyo Night',
    category: 'Street Photography',
    description: 'Night city street with neon color pops.',
    tags: ['street', 'night', 'neon', 'city'],
    adjustments: {
      exposure: -0.5, contrast: 65, highlights: -60, shadows: -15,
      whites: 20, blacks: -40, temperature: -10, tint: 5,
      vibrance: 40, saturation: 30, clarity: 45, sharpening: 55,
      noiseReduction: 30, vignette: -60, grain: 25, fadeFilm: 0,
    },
  },
  {
    id: 'concrete-jungle',
    name: 'Concrete Jungle',
    category: 'Street Photography',
    description: 'Desaturated with lifted blacks. Raw urban energy.',
    tags: ['street', 'urban', 'desaturated', 'raw'],
    adjustments: {
      exposure: -0.1, contrast: 45, highlights: -35, shadows: -10,
      whites: 5, blacks: -25, temperature: -10, tint: 0,
      vibrance: -25, saturation: -30, clarity: 35, sharpening: 40,
      noiseReduction: 10, vignette: -30, grain: 18, fadeFilm: 15,
    },
  },

  // ─── TRAVEL PHOTOGRAPHY ───────────────────────────────────────────────────
  {
    id: 'azure-coast',
    name: 'Azure Coast',
    category: 'Travel',
    description: 'Mediterranean blue enhancement for ocean and coastal shots.',
    tags: ['travel', 'ocean', 'blue', 'coastal'],
    adjustments: {
      exposure: 0.3, contrast: 20, highlights: -30, shadows: 20,
      whites: 15, blacks: 5, temperature: -12, tint: -3,
      vibrance: 35, saturation: 25, clarity: 15, sharpening: 25,
      noiseReduction: 10, vignette: -15, grain: 0, fadeFilm: 5,
    },
    colorGrading: { shadowHue: 210, shadowSat: 25, midtoneHue: 200, midtoneSat: 15, highlightHue: 190, highlightSat: 10 },
  },
  {
    id: 'jungle-lush',
    name: 'Jungle Lush',
    category: 'Travel',
    description: 'Vibrant greens and rich tropical tones for nature photography.',
    tags: ['travel', 'nature', 'green', 'tropical'],
    adjustments: {
      exposure: 0.2, contrast: 25, highlights: -25, shadows: 25,
      whites: 5, blacks: 5, temperature: 5, tint: -8,
      vibrance: 40, saturation: 30, clarity: 25, sharpening: 30,
      noiseReduction: 10, vignette: -20, grain: 3, fadeFilm: 3,
    },
  },
  {
    id: 'sahara-gold',
    name: 'Sahara Gold',
    category: 'Travel',
    description: 'Warm desert landscape enhancement with rich earth tones.',
    tags: ['travel', 'desert', 'warm', 'landscape'],
    adjustments: {
      exposure: 0.4, contrast: 30, highlights: -40, shadows: 20,
      whites: 10, blacks: 10, temperature: 30, tint: 8,
      vibrance: 25, saturation: 20, clarity: 20, sharpening: 20,
      noiseReduction: 5, vignette: -25, grain: 10, fadeFilm: 12,
    },
  },

  // ─── MINIMAL / CLEAN ──────────────────────────────────────────────────────
  {
    id: 'instagram-clean',
    name: 'Instagram Clean',
    category: 'Minimal',
    description: 'Modern minimal look optimized for social media.',
    tags: ['minimal', 'clean', 'instagram', 'social'],
    adjustments: {
      exposure: 0.4, contrast: 5, highlights: -20, shadows: 15,
      whites: 20, blacks: 10, temperature: 3, tint: 2,
      vibrance: 15, saturation: 8, clarity: 0, sharpening: 15,
      noiseReduction: 15, vignette: 0, grain: 0, fadeFilm: 8,
    },
  },
  {
    id: 'nordic-white',
    name: 'Nordic White',
    category: 'Minimal',
    description: 'Scandinavian minimalism. Clean whites with cool tones.',
    tags: ['minimal', 'clean', 'nordic', 'white'],
    adjustments: {
      exposure: 0.6, contrast: -10, highlights: -50, shadows: 30,
      whites: 45, blacks: 20, temperature: -8, tint: 3,
      vibrance: 5, saturation: -5, clarity: -5, sharpening: 10,
      noiseReduction: 20, vignette: 5, grain: 0, fadeFilm: 20,
    },
  },

  // ─── BLACK & WHITE ────────────────────────────────────────────────────────
  {
    id: 'silver-classic',
    name: 'Silver Classic',
    category: 'Black & White',
    description: 'Classic silver gelatin print with rich tonal range.',
    tags: ['bw', 'silver', 'classic', 'portrait'],
    adjustments: {
      exposure: 0.1, contrast: 35, highlights: -30, shadows: 10,
      whites: 10, blacks: -25, temperature: 0, tint: 0,
      vibrance: -100, saturation: -100, clarity: 20, sharpening: 35,
      noiseReduction: 15, vignette: -20, grain: 15, fadeFilm: 5,
    },
  },
  {
    id: 'high-key-bw',
    name: 'High Key B&W',
    category: 'Black & White',
    description: 'Bright, airy black and white for portraits.',
    tags: ['bw', 'high-key', 'portrait', 'bright'],
    adjustments: {
      exposure: 0.5, contrast: 20, highlights: -60, shadows: 40,
      whites: 30, blacks: 20, temperature: 0, tint: 0,
      vibrance: -100, saturation: -100, clarity: -10, sharpening: 15,
      noiseReduction: 25, vignette: 0, grain: 8, fadeFilm: 20,
    },
  },
  {
    id: 'dark-contrast-bw',
    name: 'Dark Contrast B&W',
    category: 'Black & White',
    description: 'Dramatic high-contrast black and white with deep blacks.',
    tags: ['bw', 'dark', 'dramatic', 'contrast'],
    adjustments: {
      exposure: -0.3, contrast: 70, highlights: -45, shadows: -35,
      whites: -5, blacks: -55, temperature: 0, tint: 0,
      vibrance: -100, saturation: -100, clarity: 45, sharpening: 50,
      noiseReduction: 5, vignette: -45, grain: 22, fadeFilm: 0,
    },
  },

  // ─── PORTRAIT / BEAUTY ────────────────────────────────────────────────────
  {
    id: 'skin-glow',
    name: 'Skin Glow',
    category: 'Portrait',
    description: 'Flattering skin tone enhancement with warm softness.',
    tags: ['portrait', 'beauty', 'skin', 'warm'],
    adjustments: {
      exposure: 0.4, contrast: -5, highlights: -35, shadows: 30,
      whites: 15, blacks: 15, temperature: 12, tint: 5,
      vibrance: 20, saturation: 10, clarity: -20, sharpening: 10,
      noiseReduction: 30, vignette: -10, grain: 0, fadeFilm: 10,
    },
    colorGrading: { shadowHue: 35, shadowSat: 15, midtoneHue: 30, midtoneSat: 10, highlightHue: 45, highlightSat: 8 },
  },
  {
    id: 'editorial-portrait',
    name: 'Editorial Portrait',
    category: 'Portrait',
    description: 'Clean editorial style with perfect skin rendering.',
    tags: ['portrait', 'editorial', 'clean', 'beauty'],
    adjustments: {
      exposure: 0.3, contrast: 15, highlights: -40, shadows: 25,
      whites: 10, blacks: 5, temperature: 5, tint: 3,
      vibrance: 12, saturation: 8, clarity: -10, sharpening: 20,
      noiseReduction: 20, vignette: -15, grain: 3, fadeFilm: 8,
    },
  },

  // ─── LUXURY EDITORIAL ─────────────────────────────────────────────────────
  {
    id: 'vogue-cover',
    name: 'Vogue Cover',
    category: 'Luxury Editorial',
    description: 'High-end fashion magazine grade. Cool precision and luxury.',
    tags: ['luxury', 'editorial', 'fashion', 'magazine'],
    adjustments: {
      exposure: 0.2, contrast: 30, highlights: -50, shadows: 15,
      whites: 15, blacks: -10, temperature: -10, tint: 0,
      vibrance: 15, saturation: 5, clarity: 10, sharpening: 35,
      noiseReduction: 20, vignette: -20, grain: 5, fadeFilm: 12,
    },
    colorGrading: { shadowHue: 215, shadowSat: 20, midtoneHue: 210, midtoneSat: 8, highlightHue: 55, highlightSat: 15 },
  },
  {
    id: 'champagne',
    name: 'Champagne',
    category: 'Luxury Editorial',
    description: 'Warm luxury champagne tones for high-end lifestyle.',
    tags: ['luxury', 'warm', 'editorial', 'lifestyle'],
    adjustments: {
      exposure: 0.3, contrast: 20, highlights: -35, shadows: 20,
      whites: 20, blacks: 10, temperature: 18, tint: 5,
      vibrance: 15, saturation: 10, clarity: 5, sharpening: 20,
      noiseReduction: 15, vignette: -20, grain: 8, fadeFilm: 20,
    },
    colorGrading: { shadowHue: 40, shadowSat: 20, midtoneHue: 45, midtoneSat: 15, highlightHue: 50, highlightSat: 20 },
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    category: 'Luxury Editorial',
    description: 'Dark, sleek luxury grade with absolute blacks and precision.',
    tags: ['luxury', 'dark', 'editorial', 'sleek'],
    adjustments: {
      exposure: -0.2, contrast: 50, highlights: -45, shadows: -20,
      whites: 10, blacks: -50, temperature: -5, tint: -3,
      vibrance: 10, saturation: 5, clarity: 30, sharpening: 45,
      noiseReduction: 15, vignette: -40, grain: 8, fadeFilm: 5,
    },
  },
];

export const PRESET_BUNDLES: PresetBundle[] = [
  {
    id: 'cinematic-pro',
    name: 'Cinematic Pro Pack',
    description: 'Hollywood-grade color grading for video-style photo edits. Used by pro filmmakers and commercial photographers.',
    category: 'Cinematic',
    presetIds: ['cinema-noir', 'blade-runner', 'golden-hour-film', 'teal-orange', 'silver-fade'],
    price: '$29',
    featured: true,
  },
  {
    id: 'instagram-influencer',
    name: 'Instagram Influencer Pack',
    description: 'Viral-worthy presets for lifestyle, fashion, and social media content creators.',
    category: 'Bright & Airy',
    presetIds: ['soft-light', 'morning-bliss', 'cloud-nine', 'instagram-clean', 'nordic-white'],
    price: '$19',
    featured: true,
  },
  {
    id: 'luxury-editorial',
    name: 'Luxury Editorial Collection',
    description: 'Magazine-quality grading used by fashion photographers for editorial shoots.',
    category: 'Luxury',
    presetIds: ['vogue-cover', 'champagne', 'obsidian', 'editorial-portrait', 'silver-classic'],
    price: '$39',
    featured: true,
  },
  {
    id: 'travel-creator',
    name: 'Travel Creator Bundle',
    description: 'Vibrant landscape and travel presets for adventurers and travel bloggers.',
    category: 'Travel',
    presetIds: ['azure-coast', 'jungle-lush', 'sahara-gold', 'golden-glow', 'summer-haze'],
    price: '$24',
    featured: false,
  },
  {
    id: 'dark-moody-film',
    name: 'Dark Moody Film Pack',
    description: 'Atmospheric film-inspired presets for moody, artistic photography.',
    category: 'Film',
    presetIds: ['kodak-gold', 'fuji-provia', 'polaroid-fade', 'grain-noir', 'urban-steel'],
    price: '$24',
    featured: false,
  },
  {
    id: 'portrait-beauty',
    name: 'Portrait & Beauty Studio',
    description: 'Professional skin-perfecting presets for portrait and beauty photographers.',
    category: 'Portrait',
    presetIds: ['skin-glow', 'editorial-portrait', 'soft-light', 'golden-glow', 'cloud-nine'],
    price: '$29',
    featured: false,
  },
  {
    id: 'street-urban',
    name: 'Street & Urban Pack',
    description: 'Gritty, cinematic presets for street and documentary photography.',
    category: 'Street',
    presetIds: ['urban-steel', 'tokyo-night', 'concrete-jungle', 'cinema-noir', 'dark-contrast-bw'],
    price: '$19',
    featured: false,
  },
  {
    id: 'film-vintage',
    name: 'Film Vintage Collection',
    description: 'Authentic analog film simulations for a timeless nostalgic feel.',
    category: 'Film',
    presetIds: ['kodak-gold', 'fuji-provia', 'polaroid-fade', 'grain-noir', 'desert-dust'],
    price: '$24',
    featured: false,
  },
];

export const CATEGORIES = [
  'All',
  'Cinematic',
  'Bright & Airy',
  'Warm Aesthetic',
  'Film & Vintage',
  'Street Photography',
  'Travel',
  'Minimal',
  'Black & White',
  'Portrait',
  'Luxury Editorial',
];

export function getPresetsByCategory(category: string): Preset[] {
  if (category === 'All') return PRESETS;
  return PRESETS.filter(p => p.category === category);
}

export function getPresetById(id: string): Preset | undefined {
  return PRESETS.find(p => p.id === id);
}

export function getBundlePresets(bundle: PresetBundle): Preset[] {
  return bundle.presetIds.map(id => PRESETS.find(p => p.id === id)).filter(Boolean) as Preset[];
}
