import { Sliders, RotateCcw } from 'lucide-react';
import { Adjustments, DEFAULT_ADJUSTMENTS } from '../types';
import { useTheme } from '../theme';

interface Props {
  adjustments: Adjustments;
  onChange: (adj: Adjustments) => void;
  onReset: () => void;
}

interface SliderConfig {
  key: keyof Adjustments;
  label: string;
  min: number;
  max: number;
  step: number;
  group: string;
}

const SLIDERS: SliderConfig[] = [
  { key: 'exposure', label: 'Exposure', min: -5, max: 5, step: 0.05, group: 'Light' },
  { key: 'contrast', label: 'Contrast', min: -100, max: 100, step: 1, group: 'Light' },
  { key: 'highlights', label: 'Highlights', min: -100, max: 100, step: 1, group: 'Light' },
  { key: 'shadows', label: 'Shadows', min: -100, max: 100, step: 1, group: 'Light' },
  { key: 'whites', label: 'Whites', min: -100, max: 100, step: 1, group: 'Light' },
  { key: 'blacks', label: 'Blacks', min: -100, max: 100, step: 1, group: 'Light' },
  { key: 'temperature', label: 'Temperature', min: -100, max: 100, step: 1, group: 'Color' },
  { key: 'tint', label: 'Tint', min: -100, max: 100, step: 1, group: 'Color' },
  { key: 'vibrance', label: 'Vibrance', min: -100, max: 100, step: 1, group: 'Color' },
  { key: 'saturation', label: 'Saturation', min: -100, max: 100, step: 1, group: 'Color' },
  { key: 'clarity', label: 'Clarity', min: -100, max: 100, step: 1, group: 'Detail' },
  { key: 'sharpening', label: 'Sharpening', min: 0, max: 150, step: 1, group: 'Detail' },
  { key: 'noiseReduction', label: 'Noise Reduction', min: 0, max: 100, step: 1, group: 'Detail' },
  { key: 'vignette', label: 'Vignette', min: -100, max: 100, step: 1, group: 'Effects' },
  { key: 'grain', label: 'Grain', min: 0, max: 100, step: 1, group: 'Effects' },
  { key: 'fadeFilm', label: 'Film Fade', min: 0, max: 100, step: 1, group: 'Effects' },
];

const GROUPS = ['Light', 'Color', 'Detail', 'Effects'];

export default function AdjustmentPanel({ adjustments, onChange, onReset }: Props) {
  const { isDark } = useTheme();
  const update = (key: keyof Adjustments, value: number) => {
    onChange({ ...adjustments, [key]: value });
  };

  const isModified = JSON.stringify(adjustments) !== JSON.stringify(DEFAULT_ADJUSTMENTS);

  return (
    <div className="flex flex-col h-full">
      <div className={`flex items-center justify-between px-4 py-3 border-b ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
        <div className="flex items-center gap-2">
          <Sliders size={15} className="text-amber-500" />
          <span className={`text-sm font-semibold ${isDark ? 'text-zinc-200' : 'text-zinc-800'}`}>Adjustments</span>
        </div>
        {isModified && (
          <button
            onClick={onReset}
            className={`flex items-center gap-1.5 text-xs transition-colors ${isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-zinc-500 hover:text-zinc-700'}`}
          >
            <RotateCcw size={12} />
            Reset
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        {GROUPS.map(group => {
          const groupSliders = SLIDERS.filter(s => s.group === group);
          return (
            <div key={group} className={`border-b ${isDark ? 'border-zinc-800/60' : 'border-zinc-100'}`}>
              <div className="px-4 pt-4 pb-1">
                <p className={`text-[11px] font-semibold uppercase tracking-widest ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>{group}</p>
              </div>
              <div className="px-4 pb-3 space-y-3">
                {groupSliders.map(slider => {
                  const val = adjustments[slider.key];
                  const def = DEFAULT_ADJUSTMENTS[slider.key];
                  const isChanged = val !== def;
                  const pct = ((val - slider.min) / (slider.max - slider.min)) * 100;

                  return (
                    <div key={slider.key}>
                      <div className="flex items-center justify-between mb-1">
                        <label className={`text-xs font-medium ${isChanged ? 'text-amber-500' : isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                          {slider.label}
                        </label>
                        <div className="flex items-center gap-1">
                          <span className={`text-xs font-mono tabular-nums ${isChanged ? 'text-amber-500' : isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                            {slider.key === 'exposure' ? val.toFixed(2) : Math.round(val)}
                          </span>
                          {isChanged && (
                            <button
                              onClick={() => update(slider.key, def)}
                              className={`transition-colors ml-1 ${isDark ? 'text-zinc-600 hover:text-zinc-400' : 'text-zinc-300 hover:text-zinc-500'}`}
                            >
                              <RotateCcw size={10} />
                            </button>
                          )}
                        </div>
                      </div>
                      <div className={`relative h-1.5 rounded-full cursor-pointer group ${isDark ? 'bg-zinc-800' : 'bg-zinc-200'}`}>
                        <div
                          className={`absolute h-full rounded-full transition-all ${isChanged ? 'bg-amber-500' : isDark ? 'bg-zinc-600' : 'bg-zinc-300'}`}
                          style={{ width: `${pct}%` }}
                        />
                        <input
                          type="range"
                          min={slider.min}
                          max={slider.max}
                          step={slider.step}
                          value={val}
                          onChange={e => update(slider.key, parseFloat(e.target.value))}
                          className="absolute inset-0 w-full opacity-0 cursor-pointer h-full"
                        />
                        <div
                          className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 transition-all pointer-events-none
                            ${isChanged
                              ? 'bg-amber-400 border-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.5)]'
                              : isDark ? 'bg-zinc-400 border-zinc-400' : 'bg-zinc-400 border-zinc-400'
                            }
                          `}
                          style={{ left: `calc(${pct}% - 6px)` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
