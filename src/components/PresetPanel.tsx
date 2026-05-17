import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Search, Package } from 'lucide-react';
import { PRESETS, CATEGORIES } from '../presets';
import { Preset } from '../types';
import { useTheme } from '../theme';

interface Props {
  activePresetId: string | null;
  onPresetSelect: (preset: Preset) => void;
  onBundlesClick: () => void;
  originalCanvas: HTMLCanvasElement | null;
}

export default function PresetPanel({ activePresetId, onPresetSelect, onBundlesClick, originalCanvas }: Props) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const categoryRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  const filtered = PRESETS.filter(p => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.tags.some(t => t.includes(search.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const scrollCategories = (dir: 'left' | 'right') => {
    if (categoryRef.current) {
      categoryRef.current.scrollBy({ left: dir === 'left' ? -120 : 120, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className={`p-4 border-b ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
        <div className="relative">
          <Search size={14} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`} />
          <input
            type="text"
            placeholder="Search presets..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={`w-full text-sm pl-9 pr-3 py-2 rounded-lg border focus:border-amber-500 focus:outline-none transition-colors ${
              isDark
                ? 'bg-zinc-800 text-zinc-300 border-zinc-700 placeholder-zinc-600'
                : 'bg-zinc-100 text-zinc-800 border-zinc-200 placeholder-zinc-400'
            }`}
          />
        </div>
      </div>

      {/* Categories */}
      <div className={`relative border-b px-1 ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
        <button
          onClick={() => scrollCategories('left')}
          className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-1 ${isDark ? 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-200' : 'bg-white/80 text-zinc-400 hover:text-zinc-600'}`}
        >
          <ChevronLeft size={14} />
        </button>
        <div
          ref={categoryRef}
          className="flex gap-1 overflow-x-auto scrollbar-hide py-3 px-5 scroll-smooth"
          style={{ scrollbarWidth: 'none' }}
        >
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`
                flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all whitespace-nowrap
                ${activeCategory === cat
                  ? 'bg-amber-500 text-zinc-900'
                  : isDark
                    ? 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200'
                    : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-700'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
        <button
          onClick={() => scrollCategories('right')}
          className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-1 ${isDark ? 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-200' : 'bg-white/80 text-zinc-400 hover:text-zinc-600'}`}
        >
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Preset Grid */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="grid grid-cols-2 gap-2">
          {filtered.map(preset => (
            <PresetThumbnail
              key={preset.id}
              preset={preset}
              isActive={preset.id === activePresetId}
              onClick={() => onPresetSelect(preset)}
              sourceCanvas={originalCanvas}
            />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className={`text-center py-12 text-sm ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>
            No presets found
          </div>
        )}
      </div>

      {/* Bundles CTA */}
      <div className={`p-4 border-t ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
        <button
          onClick={onBundlesClick}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-900 font-semibold py-2.5 rounded-xl transition-all duration-200 text-sm"
        >
          <Package size={16} />
          Browse Preset Bundles
        </button>
      </div>
    </div>
  );
}

interface ThumbnailProps {
  preset: Preset;
  isActive: boolean;
  onClick: () => void;
  sourceCanvas: HTMLCanvasElement | null;
}

function PresetThumbnail({ preset, isActive, onClick }: ThumbnailProps) {
  const { isDark } = useTheme();

  const categoryColors: Record<string, string> = {
    'Cinematic': isDark ? 'from-zinc-800 to-zinc-700' : 'from-zinc-200 to-zinc-300',
    'Bright & Airy': isDark ? 'from-sky-900/40 to-sky-800/30' : 'from-sky-100 to-sky-200',
    'Warm Aesthetic': isDark ? 'from-amber-900/40 to-amber-800/30' : 'from-amber-100 to-amber-200',
    'Film & Vintage': isDark ? 'from-stone-800/60 to-stone-700/40' : 'from-stone-200 to-stone-300',
    'Street Photography': isDark ? 'from-slate-800/60 to-slate-700/40' : 'from-slate-200 to-slate-300',
    'Travel': isDark ? 'from-teal-900/40 to-teal-800/30' : 'from-teal-100 to-teal-200',
    'Minimal': isDark ? 'from-zinc-800/40 to-zinc-700/30' : 'from-zinc-100 to-zinc-200',
    'Black & White': isDark ? 'from-zinc-900 to-zinc-700' : 'from-zinc-300 to-zinc-400',
    'Portrait': isDark ? 'from-rose-900/30 to-rose-800/20' : 'from-rose-100 to-rose-200',
    'Luxury Editorial': isDark ? 'from-yellow-900/30 to-yellow-800/20' : 'from-yellow-100 to-yellow-200',
  };

  const bg = categoryColors[preset.category] || (isDark ? 'from-zinc-800 to-zinc-700' : 'from-zinc-200 to-zinc-300');

  return (
    <button
      onClick={onClick}
      className={`
        relative rounded-xl overflow-hidden transition-all duration-200 group
        ${isActive
          ? 'ring-2 ring-amber-400 ring-offset-1 ' + (isDark ? 'ring-offset-zinc-900' : 'ring-offset-white')
          : 'hover:ring-1 hover:ring-zinc-400 hover:ring-offset-1 ' + (isDark ? 'hover:ring-offset-zinc-900' : 'hover:ring-offset-white')
        }
      `}
    >
      <div className={`aspect-[4/3] bg-gradient-to-br ${bg} flex items-end p-2`}>
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <div className={`w-16 h-16 rounded-full blur-xl ${isDark ? 'bg-white/10' : 'bg-white/30'}`} />
        </div>
        {isActive && (
          <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-amber-400 border-2 border-zinc-900" />
        )}
        <div className="relative z-10">
          <p className={`text-xs font-semibold leading-tight ${isDark ? 'text-zinc-100' : 'text-zinc-800'}`}>{preset.name}</p>
          <p className={`text-[10px] mt-0.5 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{preset.category}</p>
        </div>
      </div>
    </button>
  );
}
