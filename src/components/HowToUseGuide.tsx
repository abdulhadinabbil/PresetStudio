import { Smartphone, Monitor, Lightbulb, Camera, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../theme';

interface Props {
  presetName: string;
  category: string;
}

const LIGHTING_MAP: Record<string, string> = {
  'Cinematic Film': 'Directional natural light, golden hour, or controlled studio lighting. Side lighting creates the most dramatic results.',
  'Moody Atmospheric': 'Overcast days, foggy mornings, and dusk/dawn. Backlit subjects with atmospheric haze work beautifully.',
  'Travel Landscape': 'Golden hour (1 hour after sunrise, before sunset). Blue hour for water and cityscapes.',
  'Portrait Wedding': 'Soft window light, open shade, or golden hour. Diffuse direct sun with a reflector.',
  'Seasonal': 'Match the season. Autumn: warm directional sun. Winter: cool overcast. Summer: golden hour or bright shade.',
  'Food Lifestyle': 'Side window light (north/south facing). Diffuse harsh sun. Avoid mixing warm and cool light sources.',
  'Street Urban': 'All conditions. Night with neon and street lights creates striking moods. Overcast adds documentary feel.',
  'Niche Lifestyle': 'Fitness: high-contrast light. Pets: soft window light. Wildlife: available natural light.',
  'Minimal Clean': 'Bright, even lighting. North-facing window or overcast daylight. Avoid strong shadows.',
  'Vintage Retro': 'Golden hour and backlit shots. Lens flare enhances the vintage character.',
};

const BEST_FOR_MAP: Record<string, string[]> = {
  'Cinematic Film': ['Film-inspired portraits', 'Documentary storytelling', 'Fashion editorial', 'Urban architecture'],
  'Moody Atmospheric': ['Landscape photography', 'Moody portraits', 'Fine art imagery', 'Low-key studio'],
  'Travel Landscape': ['Adventure travel blogs', 'Landscape photography', 'Nature imagery', 'Instagram content'],
  'Portrait Wedding': ['Wedding sessions', 'Portrait studio', 'Family photography', 'Beauty & fashion'],
  'Seasonal': ['Holiday photography', 'Seasonal campaigns', 'Editorial shoots', 'Social media'],
  'Food Lifestyle': ['Restaurant photography', 'Product shoots', 'Beverage content', 'Food blogging'],
  'Street Urban': ['Street photography', 'Urban lifestyle', 'Night photography', 'Architectural shots'],
  'Niche Lifestyle': ['Sports & fitness', 'Pet photography', 'Automotive', 'Wildlife'],
  'Minimal Clean': ['Product photography', 'Interior design', 'Fashion & beauty', 'Content creation'],
  'Vintage Retro': ['Lifestyle photography', 'Nostalgic editorial', 'Film-inspired portraits', 'Retro aesthetics'],
};

export default function HowToUseGuide({ presetName, category }: Props) {
  const [expanded, setExpanded] = useState(false);
  const { isDark } = useTheme();
  const lighting = LIGHTING_MAP[category] || 'Natural light and golden hour generally yield the best results.';
  const bestFor = BEST_FOR_MAP[category] || ['Portrait photography', 'Lifestyle photography', 'Editorial work'];

  return (
    <div className={`border rounded-xl overflow-hidden transition-colors ${isDark ? 'border-zinc-700/50' : 'border-zinc-200'}`}>
      <button
        onClick={() => setExpanded(v => !v)}
        className={`w-full flex items-center justify-between px-4 py-3 transition-colors text-left ${isDark ? 'bg-zinc-800/60 hover:bg-zinc-800' : 'bg-zinc-50 hover:bg-zinc-100'}`}
      >
        <div className="flex items-center gap-2">
          <Lightbulb size={14} className="text-amber-500" />
          <span className={`text-xs font-semibold ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>How to Use: {presetName}</span>
        </div>
        {expanded ? <ChevronUp size={13} className={isDark ? 'text-zinc-500' : 'text-zinc-400'} /> : <ChevronDown size={13} className={isDark ? 'text-zinc-500' : 'text-zinc-400'} />}
      </button>

      {expanded && (
        <div className={`px-4 py-4 space-y-4 transition-colors ${isDark ? 'bg-zinc-900/40' : 'bg-zinc-50/50'}`}>
          {/* Mobile Instructions */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Smartphone size={13} className="text-sky-500" />
              <span className="text-[11px] font-semibold text-sky-500 uppercase tracking-wider">Lightroom Mobile</span>
            </div>
            <ol className="space-y-1">
              {[
                'Download the preset ZIP and extract the mobile-dng folder',
                'Import the .dng.json file into Lightroom Mobile',
                'Open the file, tap the three-dot menu and Copy Settings',
                'Open your target photo and Paste Settings',
                'Adjust exposure and white balance to taste',
              ].map((step, i) => (
                <li key={i} className={`flex items-start gap-2 text-[11px] leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                  <span className={`font-mono mt-0.5 flex-shrink-0 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {/* Desktop Instructions */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Monitor size={13} className="text-emerald-500" />
              <span className="text-[11px] font-semibold text-emerald-500 uppercase tracking-wider">Lightroom Classic</span>
            </div>
            <ol className="space-y-1">
              {[
                'Extract the ZIP and find the desktop-xmp folder',
                'Copy .xmp files to: Documents/Adobe/Lightroom/Develop Presets/',
                'Or use File then Import Develop Profiles and Presets',
                'Find the preset in the Develop module left panel',
                'Click to apply, then fine-tune sliders as needed',
              ].map((step, i) => (
                <li key={i} className={`flex items-start gap-2 text-[11px] leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                  <span className={`font-mono mt-0.5 flex-shrink-0 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {/* Best For */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Camera size={13} className="text-amber-500" />
              <span className="text-[11px] font-semibold text-amber-500 uppercase tracking-wider">Best For</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {bestFor.map(tag => (
                <span key={tag} className={`text-[10px] px-2 py-0.5 rounded-full border ${isDark ? 'bg-zinc-800 text-zinc-400 border-zinc-700' : 'bg-zinc-100 text-zinc-500 border-zinc-200'}`}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Lighting */}
          <div className={`p-3 rounded-lg border ${isDark ? 'bg-amber-500/8 border-amber-500/20' : 'bg-amber-50 border-amber-200'}`}>
            <p className="text-[11px] font-semibold text-amber-600 mb-1">Lighting Tip</p>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{lighting}</p>
          </div>
        </div>
      )}
    </div>
  );
}
