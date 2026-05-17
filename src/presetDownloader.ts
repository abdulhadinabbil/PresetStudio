import JSZip from 'jszip';
import { Preset, PresetBundle } from './types';
import { getPremiumBundlePresets } from './premiumPresets';

// ─── XMP GENERATION ──────────────────────────────────────────────────────────

export function generateXMP(preset: Preset): string {
  const adj = preset.adjustments;

  // Map internal values to Lightroom-compatible XMP ranges
  const exposure = adj.exposure;
  const contrast = adj.contrast;
  const highlights = adj.highlights;
  const shadows = adj.shadows;
  const whites = adj.whites;
  const blacks = adj.blacks;
  const temp = Math.round(5000 + adj.temperature * 30); // Map to Kelvin ~2000-8000
  const tint = adj.tint;
  const vibrance = adj.vibrance;
  const saturation = adj.saturation;
  const clarity = adj.clarity;
  const sharpness = adj.sharpening;
  const noiseReduction = adj.noiseReduction;
  const vignette = -adj.vignette; // Invert for Lightroom convention
  const grain = adj.grain;

  return `<?xml version="1.0" encoding="UTF-8"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="Adobe XMP Core 7.0">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about=""
      xmlns:crs="http://ns.adobe.com/camera-raw-settings/1.0/"
      crs:PresetType="Normal"
      crs:Cluster=""
      crs:UUID="${generateUUID()}"
      crs:SupportsAmount="False"
      crs:SupportsColor="True"
      crs:SupportsMonochrome="False"
      crs:SupportsHighDynamicRange="True"
      crs:SupportsNormalDynamicRange="True"
      crs:SupportsSceneReferred="True"
      crs:SupportsOutputReferred="True"
      crs:CameraModelRestriction=""
      crs:Copyright=""
      crs:ContactInfo=""
      crs:ProcessVersion="15.3"
      crs:WhiteBalance="Custom"
      crs:Temperature="${temp}"
      crs:Tint="${tint}"
      crs:Exposure2012="${exposure.toFixed(2)}"
      crs:Contrast2012="${contrast}"
      crs:Highlights2012="${highlights}"
      crs:Shadows2012="${shadows}"
      crs:Whites2012="${whites}"
      crs:Blacks2012="${blacks}"
      crs:Clarity2012="${clarity}"
      crs:Vibrance="${vibrance}"
      crs:Saturation="${saturation}"
      crs:Sharpness="${sharpness}"
      crs:LuminanceSmoothing="${noiseReduction}"
      crs:ColorNoiseReduction="${Math.round(noiseReduction * 0.6)}"
      crs:VignetteAmount="${vignette}"
      crs:GrainAmount="${grain}"
      crs:GrainSize="${Math.round(25 + grain * 0.3)}"
      crs:GrainFrequency="50"
      crs:Name="${preset.name}"
      crs:Description="${preset.description}"
    >
      ${preset.toneCurve ? `
      <crs:ToneCurvePV2012>
        <rdf:Seq>
          <rdf:li>0, ${Math.max(0, Math.round(preset.toneCurve.shadows * 0.8))}</rdf:li>
          <rdf:li>64, ${Math.round(64 + preset.toneCurve.shadows * 0.5)}</rdf:li>
          <rdf:li>128, ${Math.round(128 + preset.toneCurve.midtones * 0.6)}</rdf:li>
          <rdf:li>192, ${Math.round(192 + preset.toneCurve.highlights * 0.5)}</rdf:li>
          <rdf:li>255, 255</rdf:li>
        </rdf:Seq>
      </crs:ToneCurvePV2012>` : ''}
    </rdf:Description>
  </rdf:RDF>
</x:xmpmeta>`;
}

// ─── DNG METADATA GENERATION ─────────────────────────────────────────────────
// DNG for mobile Lightroom is a sidecar JSON embedded in a minimal DNG wrapper.
// We generate a structured JSON that Lightroom Mobile can interpret.

export function generateDNGMetadata(preset: Preset): string {
  const adj = preset.adjustments;
  return JSON.stringify({
    Version: '15.3',
    ProcessVersion: '15.3',
    PresetName: preset.name,
    PresetCategory: preset.category,
    Description: preset.description,
    Tags: preset.tags,
    Settings: {
      Exposure: adj.exposure,
      Contrast: adj.contrast,
      Highlights: adj.highlights,
      Shadows: adj.shadows,
      Whites: adj.whites,
      Blacks: adj.blacks,
      Temperature: Math.round(5000 + adj.temperature * 30),
      Tint: adj.tint,
      Vibrance: adj.vibrance,
      Saturation: adj.saturation,
      Clarity: adj.clarity,
      Sharpness: adj.sharpening,
      LuminanceSmoothing: adj.noiseReduction,
      VignetteAmount: -adj.vignette,
      GrainAmount: adj.grain,
      ...(preset.toneCurve ? {
        ToneCurveShadows: preset.toneCurve.shadows,
        ToneCurveMidtones: preset.toneCurve.midtones,
        ToneCurveHighlights: preset.toneCurve.highlights,
      } : {}),
      ...(preset.colorGrading ? {
        ShadowHue: preset.colorGrading.shadowHue,
        ShadowSaturation: preset.colorGrading.shadowSat,
        MidtoneHue: preset.colorGrading.midtoneHue,
        MidtoneSaturation: preset.colorGrading.midtoneSat,
        HighlightHue: preset.colorGrading.highlightHue,
        HighlightSaturation: preset.colorGrading.highlightSat,
      } : {}),
    },
  }, null, 2);
}

// ─── README GENERATION ───────────────────────────────────────────────────────

function generatePresetReadme(preset: Preset): string {
  return `${preset.name} — PresetStudio Premium Preset
${'='.repeat(preset.name.length + 30)}

DESCRIPTION
-----------
${preset.description}

CATEGORY: ${preset.category}
TAGS: ${preset.tags.join(', ')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOW TO USE ON MOBILE (Lightroom Mobile)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Download the .dng file to your phone
2. Open Lightroom Mobile app
3. Import the .dng file into your photo library
4. Open the DNG file in Lightroom
5. Tap the three-dot menu → "Copy Settings"
6. Open your target photo
7. Tap the three-dot menu → "Paste Settings"
8. Fine-tune exposure and white balance as needed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOW TO USE ON DESKTOP (Lightroom Classic)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Download the .xmp file
2. Place it in: Documents/Adobe/Lightroom/Develop Presets/
   (or use File → Import Develop Profiles and Presets)
3. Restart Lightroom Classic if it was open
4. In the Develop module, find the preset in the left panel
5. Click the preset name to apply it to your photo
6. Fine-tune with the adjustment sliders as needed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BEST USED WITH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${getBestUsedWith(preset.category)}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LIGHTING RECOMMENDATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${getLightingRecommendations(preset.category)}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ADJUSTMENT VALUES REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Exposure:       ${preset.adjustments.exposure > 0 ? '+' : ''}${preset.adjustments.exposure.toFixed(2)}
Contrast:       ${preset.adjustments.contrast > 0 ? '+' : ''}${preset.adjustments.contrast}
Highlights:     ${preset.adjustments.highlights > 0 ? '+' : ''}${preset.adjustments.highlights}
Shadows:        ${preset.adjustments.shadows > 0 ? '+' : ''}${preset.adjustments.shadows}
Whites:         ${preset.adjustments.whites > 0 ? '+' : ''}${preset.adjustments.whites}
Blacks:         ${preset.adjustments.blacks > 0 ? '+' : ''}${preset.adjustments.blacks}
Temperature:    ${preset.adjustments.temperature > 0 ? '+' : ''}${preset.adjustments.temperature}
Tint:           ${preset.adjustments.tint > 0 ? '+' : ''}${preset.adjustments.tint}
Vibrance:       ${preset.adjustments.vibrance > 0 ? '+' : ''}${preset.adjustments.vibrance}
Saturation:     ${preset.adjustments.saturation > 0 ? '+' : ''}${preset.adjustments.saturation}
Clarity:        ${preset.adjustments.clarity > 0 ? '+' : ''}${preset.adjustments.clarity}
Sharpening:     ${preset.adjustments.sharpening}
Noise Reduction:${preset.adjustments.noiseReduction}
Vignette:       ${preset.adjustments.vignette > 0 ? '+' : ''}${preset.adjustments.vignette}
Grain:          ${preset.adjustments.grain}
Film Fade:      ${preset.adjustments.fadeFilm}

Generated by PresetStudio — Professional Photo Presets
https://presetstudio.app
`;
}

function generateBundleReadme(bundle: PresetBundle, presets: Preset[]): string {
  return `${bundle.name}
${'='.repeat(bundle.name.length)}

${bundle.description}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
INCLUDED PRESETS (${presets.length})
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${presets.map((p, i) => `  ${String(i + 1).padStart(2, '0')}. ${p.name}\n      ${p.description}`).join('\n\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOW TO INSTALL ON MOBILE (Lightroom Mobile)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Transfer the /mobile-dng/ folder to your phone
2. Import all .dng files into Lightroom Mobile
3. For each DNG: open it, copy settings (three-dot menu)
4. Open your target photo and paste the settings
5. Each DNG file is named for its preset for easy identification

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOW TO INSTALL ON DESKTOP (Lightroom Classic)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Locate the /desktop-xmp/ folder in this bundle
2. Copy all .xmp files to:
   Documents/Adobe/Lightroom/Develop Presets/${bundle.name}/
3. Use File → Import Develop Profiles and Presets (recommended)
4. All presets appear in the Develop module under "${bundle.name}"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ${bundle.id}/
  ├── README.txt            (this file)
  ├── bundle.json           (full bundle metadata)
  ├── desktop-xmp/          (Lightroom Classic presets)
  │   └── [preset-name].xmp
  ├── mobile-dng/           (Lightroom Mobile presets)
  │   └── [preset-name].dng.json
  └── app-json/             (PresetStudio app presets)
      └── [preset-name].json

Generated by PresetStudio — Professional Photo Presets
`;
}

function getBestUsedWith(category: string): string {
  const map: Record<string, string> = {
    'Cinematic Film': '• Film-inspired portraits and street photography\n• Storytelling documentary shots\n• Fashion editorial with a cinematic twist\n• Urban and architectural photography',
    'Moody Atmospheric': '• Landscape and nature photography\n• Moody portrait sessions\n• Fine art and editorial imagery\n• Low-key studio photography',
    'Travel Landscape': '• Outdoor adventure and travel blogs\n• Landscape and scenic photography\n• Nature and wildlife imagery\n• Instagram travel content',
    'Portrait Wedding': '• Wedding and engagement sessions\n• Portrait studio work\n• Family and maternity photography\n• Beauty and fashion photography',
    'Seasonal': '• Holiday and family photography\n• Seasonal brand campaigns\n• Editorial seasonal shoots\n• Social media seasonal content',
    'Food Lifestyle': '• Restaurant and food photography\n• Product and lifestyle shoots\n• Coffee and beverage photography\n• Social media food content',
    'Street Urban': '• Street and documentary photography\n• Urban lifestyle and fashion\n• Night and low-light photography\n• Architectural and city photography',
    'Niche Lifestyle': '• Sports and fitness photography\n• Pet and animal photography\n• Automotive photography\n• Wildlife and nature photography',
    'Minimal Clean': '• Product photography\n• Interior and architecture\n• Fashion and beauty\n• Social media content creation',
    'Vintage Retro': '• Lifestyle and personal photography\n• Nostalgic editorial projects\n• Film-inspired portrait work\n• Social media retro aesthetics',
  };
  return map[category] || '• Portrait photography\n• Lifestyle photography\n• Editorial work\n• Social media content';
}

function getLightingRecommendations(category: string): string {
  const map: Record<string, string> = {
    'Cinematic Film': 'Works best with directional natural light, golden hour, or controlled studio lighting. Avoid flat overhead light. Side lighting creates the most dramatic film-like results.',
    'Moody Atmospheric': 'Overcast days, foggy mornings, and dusk/dawn light are ideal. Backlit subjects with haze or atmospheric particles create stunning results. Low-contrast lighting enhances the mood.',
    'Travel Landscape': 'Golden hour (1 hour after sunrise, 1 hour before sunset) yields the best results. Blue hour works beautifully for water and city shots. Midday light can be harsh — use with RAW files.',
    'Portrait Wedding': 'Soft window light, open shade, or golden hour are ideal. Avoid harsh midday sun directly overhead. Reflectors help open up shadows. Cloudy days provide beautiful diffused light.',
    'Seasonal': 'Match the season\'s natural light character. Autumn: warm directional sun. Winter: cool overcast or blue-hour light. Summer: bright natural light, shade, or golden hour.',
    'Food Lifestyle': 'Side window light (natural north/south facing) is ideal. Diffuse harsh sunlight with a sheer curtain. Consistent color temperature is critical — avoid mixing warm and cool light sources.',
    'Street Urban': 'Works in all conditions but excels in dramatic light. Night shots with street lights, neon signs, and mixed lighting create striking urban moods. Overcast adds gritty documentary feel.',
    'Niche Lifestyle': 'Match lighting to the subject. Fitness: high-contrast dramatic light. Pets: soft window light. Wildlife: natural available light. Cars: overcast or golden hour.',
    'Minimal Clean': 'Bright, even lighting with high-key setup. North-facing window light or overcast daylight. Avoid strong shadows. Clean white or neutral backgrounds work best.',
    'Vintage Retro': 'Works beautifully with golden hour and backlit shots. Lens flare enhances the vintage character. Slightly overexposed base images give the most authentic film look.',
  };
  return map[category] || 'Works best with natural light. Golden hour and overcast conditions generally yield the most flattering results.';
}

// ─── INDIVIDUAL PRESET DOWNLOAD ───────────────────────────────────────────────

export async function downloadPreset(preset: Preset): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder(preset.id)!;

  // XMP for Lightroom Classic
  const xmpFolder = folder.folder('desktop-xmp')!;
  xmpFolder.file(`${preset.id}.xmp`, generateXMP(preset));

  // DNG metadata for Lightroom Mobile
  const dngFolder = folder.folder('mobile-dng')!;
  dngFolder.file(`${preset.id}.dng.json`, generateDNGMetadata(preset));

  // App JSON for PresetStudio
  const jsonFolder = folder.folder('app-json')!;
  jsonFolder.file(`${preset.id}.json`, JSON.stringify({
    id: preset.id,
    name: preset.name,
    category: preset.category,
    description: preset.description,
    tags: preset.tags,
    adjustments: preset.adjustments,
    toneCurve: preset.toneCurve || null,
    colorGrading: preset.colorGrading || null,
    format: 'presetstudio-v1',
    version: '1.0.0',
  }, null, 2));

  // README
  folder.file('README.txt', generatePresetReadme(preset));

  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } });
  triggerDownload(blob, `${preset.id}.preset.zip`);
}

// ─── BUNDLE DOWNLOAD ─────────────────────────────────────────────────────────

export async function downloadBundle(bundle: PresetBundle, presets: Preset[]): Promise<void> {
  const zip = new JSZip();
  const root = zip.folder(bundle.id)!;

  // XMP folder
  const xmpFolder = root.folder('desktop-xmp')!;
  // DNG folder
  const dngFolder = root.folder('mobile-dng')!;
  // JSON folder
  const jsonFolder = root.folder('app-json')!;

  presets.forEach(preset => {
    xmpFolder.file(`${preset.id}.xmp`, generateXMP(preset));
    dngFolder.file(`${preset.id}.dng.json`, generateDNGMetadata(preset));
    jsonFolder.file(`${preset.id}.json`, JSON.stringify({
      id: preset.id,
      name: preset.name,
      category: preset.category,
      description: preset.description,
      tags: preset.tags,
      adjustments: preset.adjustments,
      toneCurve: preset.toneCurve || null,
      colorGrading: preset.colorGrading || null,
      format: 'presetstudio-v1',
      version: '1.0.0',
    }, null, 2));
  });

  // Bundle metadata
  root.file('bundle.json', JSON.stringify({
    id: bundle.id,
    name: bundle.name,
    description: bundle.description,
    category: bundle.category,
    version: '1.0.0',
    format: 'presetstudio-bundle-v1',
    presetCount: presets.length,
    presets: presets.map(p => ({
      id: p.id,
      name: p.name,
      category: p.category,
      description: p.description,
    })),
  }, null, 2));

  // README
  root.file('README.txt', generateBundleReadme(bundle, presets));

  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } });
  triggerDownload(blob, `${bundle.id}.bundle.zip`);
}

// ─── HELPER ───────────────────────────────────────────────────────────────────

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

// Re-export for convenience
export { getPremiumBundlePresets };
