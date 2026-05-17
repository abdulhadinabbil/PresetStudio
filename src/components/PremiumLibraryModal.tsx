import { useState, useRef } from 'react';
import {
  X, Search, Download, Loader2, Check, Package, Star,
  Smartphone, Monitor, ChevronLeft, ChevronRight, Sparkles, FileDown, Grid3X3, List
} from 'lucide-react';
import { Preset, PresetBundle } from '../types';
import {
  PREMIUM_PRESETS, PREMIUM_CATEGORIES, PREMIUM_BUNDLES, getPremiumBundlePresets
} from '../premiumPresets';
import { downloadPreset, downloadBundle } from '../presetDownloader';
import HowToUseGuide from './HowToUseGuide';
import { useTheme } from '../theme';

interface Props {
  onClose: () => void;
  onApplyPreset: (preset: Preset) => void;
}

type Tab = 'presets' | 'bundles';
type ViewMode = 'grid' | 'list';

const CATEGORY_COLORS_DARK: Record<string, string> = {
  'Cinematic Film': 'from-zinc-700 to-zinc-600',
  'Moody Atmospheric': 'from-slate-800 to-slate-700',
  'Travel Landscape': 'from-teal-900/60 to-teal-800/40',
  'Portrait Wedding': 'from-rose-900/50 to-rose-800/30',
  'Seasonal': 'from-amber-900/50 to-amber-800/30',
  'Food Lifestyle': 'from-orange-900/40 to-orange-800/20',
  'Street Urban': 'from-zinc-800 to-zinc-700',
  'Niche Lifestyle': 'from-sky-900/50 to-sky-800/30',
  'Minimal Clean': 'from-zinc-700/60 to-zinc-600/40',
  'Vintage Retro': 'from-stone-800/70 to-stone-700/50',
};

const CATEGORY_COLORS_LIGHT: Record<string, string> = {
  'Cinematic Film': 'from-zinc-300 to-zinc-400',
  'Moody Atmospheric': 'from-slate-300 to-slate-400',
  'Travel Landscape': 'from-teal-200 to-teal-300',
  'Portrait Wedding': 'from-rose-200 to-rose-300',
  'Seasonal': 'from-amber-200 to-amber-300',
  'Food Lifestyle': 'from-orange-200 to-orange-300',
  'Street Urban': 'from-zinc-300 to-zinc-400',
  'Niche Lifestyle': 'from-sky-200 to-sky-300',
  'Minimal Clean': 'from-zinc-200 to-zinc-300',
  'Vintage Retro': 'from-stone-300 to-stone-400',
};

const BUNDLE_COLORS_DARK: Record<string, string> = {
  'Cinematic Film': 'from-zinc-700 to-zinc-600',
  'Moody Atmospheric': 'from-slate-800 to-slate-700',
  'Travel Landscape': 'from-teal-900/60 to-teal-800/40',
  'Portrait Wedding': 'from-rose-900/50 to-rose-800/30',
  'Seasonal': 'from-amber-900/40 to-amber-800/20',
  'Street Urban': 'from-zinc-800 to-zinc-700',
  'Vintage Retro': 'from-stone-800 to-stone-700',
  'Niche Lifestyle': 'from-sky-900/40 to-sky-800/20',
};

const BUNDLE_COLORS_LIGHT: Record<string, string> = {
  'Cinematic Film': 'from-zinc-300 to-zinc-400',
  'Moody Atmospheric': 'from-slate-300 to-slate-400',
  'Travel Landscape': 'from-teal-200 to-teal-300',
  'Portrait Wedding': 'from-rose-200 to-rose-300',
  'Seasonal': 'from-amber-200 to-amber-300',
  'Street Urban': 'from-zinc-300 to-zinc-400',
  'Vintage Retro': 'from-stone-300 to-stone-400',
  'Niche Lifestyle': 'from-sky-200 to-sky-300',
};

export default function PremiumLibraryModal({ onClose, onApplyPreset }: Props) {
  const [tab, setTab] = useState<Tab>('presets');
  const [activeCategory, setActiveCategory] = useState('All Premium');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedPreset, setSelectedPreset] = useState<Preset | null>(null);
  const [selectedBundle, setSelectedBundle] = useState<PresetBundle | null>(null);
  const [downloadingPreset, setDownloadingPreset] = useState<string | null>(null);
  const [downloadingBundle, setDownloadingBundle] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState<Set<string>>(new Set());
  const categoryRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  const catColors = isDark ? CATEGORY_COLORS_DARK : CATEGORY_COLORS_LIGHT;
  const bunColors = isDark ? BUNDLE_COLORS_DARK : BUNDLE_COLORS_LIGHT;

  const filteredPresets = PREMIUM_PRESETS.filter(p => {
    const matchCat = activeCategory === 'All Premium' || p.category === activeCategory;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.tags.some(t => t.includes(search.toLowerCase())) || p.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const filteredBundles = PREMIUM_BUNDLES.filter(b => {
    if (!search) return true;
    return b.name.toLowerCase().includes(search.toLowerCase()) || b.category.toLowerCase().includes(search.toLowerCase()) || b.description.toLowerCase().includes(search.toLowerCase());
  });

  const handleDownloadPreset = async (preset: Preset, e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloadingPreset(preset.id);
    try {
      await downloadPreset(preset);
      setDownloaded(prev => new Set([...prev, preset.id]));
    } finally {
      setDownloadingPreset(null);
    }
  };

  const handleDownloadBundle = async (bundle: PresetBundle, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setDownloadingBundle(bundle.id);
    try {
      const presets = getPremiumBundlePresets(bundle);
      await downloadBundle(bundle, presets);
      setDownloaded(prev => new Set([...prev, `bundle-${bundle.id}`]));
    } finally {
      setDownloadingBundle(null);
    }
  };

  const scrollCats = (dir: 'left' | 'right') => {
    categoryRef.current?.scrollBy({ left: dir === 'left' ? -150 : 150, behavior: 'smooth' });
  };

  const featured = PREMIUM_BUNDLES.filter(b => b.featured);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className={`relative rounded-2xl w-full max-w-6xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl transition-colors duration-300 ${isDark ? 'bg-zinc-900 border border-zinc-800' : 'bg-white border border-zinc-200'}`}>

        {/* Header */}
        <div className={`flex items-center justify-between px-6 py-4 border-b flex-shrink-0 transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Sparkles size={17} className="text-white" />
            </div>
            <div>
              <h2 className={`text-base font-bold ${isDark ? 'text-zinc-100' : 'text-zinc-800'}`}>Premium Preset Library</h2>
              <p className={`text-[11px] mt-0.5 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                {PREMIUM_PRESETS.length} professional presets &bull; {PREMIUM_BUNDLES.length} bundles &bull; XMP + DNG + JSON formats
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1.5">
              {[
                { icon: <Monitor size={10} />, label: 'XMP', color: isDark ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-emerald-600 bg-emerald-50 border-emerald-200' },
                { icon: <Smartphone size={10} />, label: 'DNG', color: isDark ? 'text-sky-400 bg-sky-500/10 border-sky-500/20' : 'text-sky-600 bg-sky-50 border-sky-200' },
                { icon: <FileDown size={10} />, label: 'JSON', color: isDark ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' : 'text-amber-600 bg-amber-50 border-amber-200' },
              ].map(f => (
                <span key={f.label} className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${f.color}`}>
                  {f.icon}{f.label}
                </span>
              ))}
            </div>
            <button
              onClick={onClose}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isDark ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-500 hover:text-zinc-700'}`}
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className={`flex items-center gap-1 px-6 py-3 border-b flex-shrink-0 transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
          {(['presets', 'bundles'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                tab === t
                  ? 'bg-amber-500 text-zinc-900'
                  : isDark
                    ? 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
                    : 'text-zinc-500 hover:text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              {t === 'presets' ? `Presets (${PREMIUM_PRESETS.length})` : `Bundles (${PREMIUM_BUNDLES.length})`}
            </button>
          ))}

          <div className="flex-1" />

          <div className="relative hidden md:block">
            <Search size={13} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`} />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={`text-xs pl-8 pr-3 py-2 rounded-lg border focus:border-amber-500 focus:outline-none w-44 transition-colors ${
                isDark
                  ? 'bg-zinc-800 text-zinc-300 border-zinc-700 placeholder-zinc-600'
                  : 'bg-zinc-50 text-zinc-800 border-zinc-200 placeholder-zinc-400'
              }`}
            />
          </div>

          {tab === 'presets' && (
            <div className={`flex items-center gap-1 rounded-lg p-1 ${isDark ? 'bg-zinc-800' : 'bg-zinc-100'}`}>
              {([['grid', <Grid3X3 size={13} />], ['list', <List size={13} />]] as [ViewMode, React.ReactNode][]).map(([mode, icon]) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`p-1.5 rounded-md transition-colors ${viewMode === mode ? (isDark ? 'bg-zinc-700 text-zinc-100' : 'bg-white text-zinc-800 shadow-sm') : (isDark ? 'text-zinc-500 hover:text-zinc-300' : 'text-zinc-400 hover:text-zinc-600')}`}
                >
                  {icon}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Mobile search */}
        <div className={`md:hidden px-4 py-2 border-b flex-shrink-0 transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
          <div className="relative">
            <Search size={13} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`} />
            <input
              type="text"
              placeholder="Search presets..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={`w-full text-xs pl-8 pr-3 py-2 rounded-lg border focus:border-amber-500 focus:outline-none transition-colors ${
                isDark
                  ? 'bg-zinc-800 text-zinc-300 border-zinc-700 placeholder-zinc-600'
                  : 'bg-zinc-50 text-zinc-800 border-zinc-200 placeholder-zinc-400'
              }`}
            />
          </div>
        </div>

        {/* Category strip */}
        {tab === 'presets' && (
          <div className={`relative border-b px-1 flex-shrink-0 transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
            <button
              onClick={() => scrollCats('left')}
              className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-1 ${isDark ? 'bg-zinc-900/90 text-zinc-400 hover:text-zinc-200' : 'bg-white/90 text-zinc-400 hover:text-zinc-600'}`}
            >
              <ChevronLeft size={13} />
            </button>
            <div
              ref={categoryRef}
              className="flex gap-1.5 overflow-x-auto py-3 px-6 scroll-smooth"
              style={{ scrollbarWidth: 'none' }}
            >
              {PREMIUM_CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                    activeCategory === cat
                      ? 'bg-amber-500 text-zinc-900'
                      : isDark
                        ? 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200'
                        : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-700'
                  }`}
                >
                  {cat === 'All Premium' ? `All (${PREMIUM_PRESETS.length})` : cat}
                </button>
              ))}
            </div>
            <button
              onClick={() => scrollCats('right')}
              className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-1 ${isDark ? 'bg-zinc-900/90 text-zinc-400 hover:text-zinc-200' : 'bg-white/90 text-zinc-400 hover:text-zinc-600'}`}
            >
              <ChevronRight size={13} />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Main content */}
          <div className="flex-1 overflow-y-auto">
            {tab === 'presets' ? (
              <div className="p-4">
                {filteredPresets.length === 0 ? (
                  <div className={`text-center py-16 text-sm ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>No presets found</div>
                ) : viewMode === 'grid' ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {filteredPresets.map(preset => (
                      <PresetCard
                        key={preset.id}
                        preset={preset}
                        isSelected={selectedPreset?.id === preset.id}
                        isDownloading={downloadingPreset === preset.id}
                        isDownloaded={downloaded.has(preset.id)}
                        onSelect={() => setSelectedPreset(selectedPreset?.id === preset.id ? null : preset)}
                        onDownload={e => handleDownloadPreset(preset, e)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredPresets.map(preset => (
                      <PresetListItem
                        key={preset.id}
                        preset={preset}
                        isSelected={selectedPreset?.id === preset.id}
                        isDownloading={downloadingPreset === preset.id}
                        isDownloaded={downloaded.has(preset.id)}
                        onSelect={() => setSelectedPreset(selectedPreset?.id === preset.id ? null : preset)}
                        onDownload={e => handleDownloadPreset(preset, e)}
                        onApply={() => { onApplyPreset(preset); onClose(); }}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-6 space-y-8">
                {featured.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Star size={14} className="text-amber-500" />
                      <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Featured Bundles</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {featured.map(bundle => (
                        <BundleCard
                          key={bundle.id}
                          bundle={bundle}
                          isSelected={selectedBundle?.id === bundle.id}
                          isDownloading={downloadingBundle === bundle.id}
                          isDownloaded={downloaded.has(`bundle-${bundle.id}`)}
                          onSelect={() => setSelectedBundle(selectedBundle?.id === bundle.id ? null : bundle)}
                          onDownload={e => handleDownloadBundle(bundle, e)}
                          featured
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Package size={14} className={isDark ? 'text-zinc-500' : 'text-zinc-400'} />
                    <span className={`text-xs font-bold uppercase tracking-widest ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>All Bundles</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {(search ? filteredBundles : PREMIUM_BUNDLES.filter(b => !b.featured)).map(bundle => (
                      <BundleCard
                        key={bundle.id}
                        bundle={bundle}
                        isSelected={selectedBundle?.id === bundle.id}
                        isDownloading={downloadingBundle === bundle.id}
                        isDownloaded={downloaded.has(`bundle-${bundle.id}`)}
                        onSelect={() => setSelectedBundle(selectedBundle?.id === bundle.id ? null : bundle)}
                        onDownload={e => handleDownloadBundle(bundle, e)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Detail panel */}
          {(selectedPreset || selectedBundle) && (
            <div className={`w-72 border-l flex flex-col flex-shrink-0 overflow-hidden transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
              {selectedPreset ? (
                <PresetDetailPanel
                  preset={selectedPreset}
                  isDownloading={downloadingPreset === selectedPreset.id}
                  isDownloaded={downloaded.has(selectedPreset.id)}
                  onApply={() => { onApplyPreset(selectedPreset); onClose(); }}
                  onDownload={e => handleDownloadPreset(selectedPreset, e)}
                />
              ) : selectedBundle ? (
                <BundleDetailPanel
                  bundle={selectedBundle}
                  isDownloading={downloadingBundle === selectedBundle.id}
                  isDownloaded={downloaded.has(`bundle-${selectedBundle.id}`)}
                  onApplyPreset={p => { onApplyPreset(p); onClose(); }}
                  onDownload={() => handleDownloadBundle(selectedBundle)}
                />
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // ─── Inner components using closure isDark ────────────────────────────────

  function PresetCard({ preset, isSelected, isDownloading, isDownloaded, onSelect, onDownload }: {
    preset: Preset; isSelected: boolean; isDownloading: boolean; isDownloaded: boolean;
    onSelect: () => void; onDownload: (e: React.MouseEvent) => void;
  }) {
    const bg = catColors[preset.category] || (isDark ? 'from-zinc-700 to-zinc-600' : 'from-zinc-200 to-zinc-300');
    return (
      <button
        onClick={onSelect}
        className={`relative rounded-xl overflow-hidden transition-all duration-200 group text-left w-full ${
          isSelected
            ? 'ring-2 ring-amber-400 ring-offset-1 ' + (isDark ? 'ring-offset-zinc-900' : 'ring-offset-white')
            : 'hover:ring-1 hover:ring-zinc-400 hover:ring-offset-1 ' + (isDark ? 'hover:ring-offset-zinc-900' : 'hover:ring-offset-white')
        }`}
      >
        <div className={`aspect-[4/3] bg-gradient-to-br ${bg} relative flex items-end p-2`}>
          <div className="absolute inset-0 flex items-center justify-center opacity-15">
            <div className="w-20 h-20 rounded-full bg-white/10 blur-2xl" />
          </div>
          {isDownloaded && (
            <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
              <Check size={9} className="text-white" />
            </div>
          )}
          <div className="absolute top-2 left-2">
            <span className="text-[9px] font-semibold text-white/50 bg-black/20 px-1.5 py-0.5 rounded-full uppercase tracking-wide">
              {preset.category.split(' ')[0]}
            </span>
          </div>
          <button
            onClick={onDownload}
            className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity hover:bg-amber-500"
          >
            {isDownloading
              ? <Loader2 size={10} className="animate-spin text-white" />
              : <Download size={10} className="text-white" />
            }
          </button>
          <div className="relative z-10">
            <p className={`text-[11px] font-semibold leading-tight ${isDark ? 'text-zinc-100' : 'text-zinc-800'}`}>{preset.name}</p>
          </div>
        </div>
      </button>
    );
  }

  function PresetListItem({ preset, isSelected, isDownloading, isDownloaded, onSelect, onDownload, onApply }: {
    preset: Preset; isSelected: boolean; isDownloading: boolean; isDownloaded: boolean;
    onSelect: () => void; onDownload: (e: React.MouseEvent) => void; onApply: () => void;
  }) {
    const bg = catColors[preset.category] || (isDark ? 'from-zinc-700 to-zinc-600' : 'from-zinc-200 to-zinc-300');
    return (
      <div
        onClick={onSelect}
        className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
          isSelected
            ? isDark ? 'bg-zinc-800 ring-1 ring-amber-500/50' : 'bg-zinc-100 ring-1 ring-amber-400/50'
            : isDark ? 'bg-zinc-800/40 hover:bg-zinc-800' : 'bg-zinc-50 hover:bg-zinc-100'
        }`}
      >
        <div className={`w-12 h-9 rounded-lg bg-gradient-to-br ${bg} flex-shrink-0`} />
        <div className="flex-1 min-w-0">
          <p className={`text-xs font-semibold truncate ${isDark ? 'text-zinc-200' : 'text-zinc-700'}`}>{preset.name}</p>
          <p className={`text-[10px] truncate ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>{preset.category}</p>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={e => { e.stopPropagation(); onApply(); }}
            className={`text-[10px] px-2.5 py-1 rounded-lg font-medium transition-colors ${
              isDark
                ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/30'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200'
            }`}
          >
            Apply
          </button>
          <button
            onClick={onDownload}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${isDark ? 'bg-zinc-700 hover:bg-zinc-600' : 'bg-zinc-200 hover:bg-zinc-300'}`}
          >
            {isDownloading
              ? <Loader2 size={11} className="animate-spin text-zinc-400" />
              : isDownloaded
              ? <Check size={11} className="text-green-500" />
              : <Download size={11} className={isDark ? 'text-zinc-400' : 'text-zinc-500'} />
            }
          </button>
        </div>
      </div>
    );
  }

  function PresetDetailPanel({ preset, isDownloading, isDownloaded, onApply, onDownload }: {
    preset: Preset; isDownloading: boolean; isDownloaded: boolean;
    onApply: () => void; onDownload: (e: React.MouseEvent) => void;
  }) {
    const adj = preset.adjustments;
    const bg = catColors[preset.category] || (isDark ? 'from-zinc-700 to-zinc-600' : 'from-zinc-200 to-zinc-300');

    const sliderGroups = [
      { label: 'Light', keys: [['Exposure', adj.exposure.toFixed(2)], ['Contrast', adj.contrast], ['Highlights', adj.highlights], ['Shadows', adj.shadows]] },
      { label: 'Color', keys: [['Temperature', adj.temperature], ['Vibrance', adj.vibrance], ['Saturation', adj.saturation]] },
      { label: 'Detail', keys: [['Clarity', adj.clarity], ['Sharpening', adj.sharpening]] },
      { label: 'Effects', keys: [['Vignette', adj.vignette], ['Grain', adj.grain], ['Film Fade', adj.fadeFilm]] },
    ];

    return (
      <div className="flex flex-col h-full">
        <div className={`h-32 bg-gradient-to-br ${bg} relative flex-shrink-0`}>
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <div className="w-32 h-32 rounded-full bg-white/10 blur-3xl" />
          </div>
          <div className="absolute bottom-3 left-4">
            <p className={`text-sm font-bold ${isDark ? 'text-zinc-100' : 'text-zinc-800'}`}>{preset.name}</p>
            <p className={`text-[11px] ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{preset.category}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className={`p-4 border-b transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{preset.description}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {preset.tags.map(tag => (
                <span key={tag} className={`text-[10px] px-1.5 py-0.5 rounded-full ${isDark ? 'bg-zinc-800 text-zinc-500' : 'bg-zinc-100 text-zinc-400'}`}>#{tag}</span>
              ))}
            </div>
          </div>

          <div className={`p-4 border-b transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
            <p className={`text-[10px] font-semibold uppercase tracking-widest mb-3 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>Adjustments</p>
            <div className="space-y-2">
              {sliderGroups.map(group => (
                <div key={group.label}>
                  <p className={`text-[10px] font-semibold mb-1 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>{group.label}</p>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                    {group.keys.map(([label, val]) => {
                      const numVal = Number(val);
                      const isChanged = numVal !== 0;
                      return (
                        <div key={label as string} className="flex items-center justify-between">
                          <span className={`text-[10px] ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>{label}</span>
                          <span className={`text-[10px] font-mono ${isChanged ? 'text-amber-500' : (isDark ? 'text-zinc-700' : 'text-zinc-300')}`}>
                            {numVal > 0 ? `+${val}` : val}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`p-4 border-b transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
            <HowToUseGuide presetName={preset.name} category={preset.category} />
          </div>

          <div className="p-4">
            <p className={`text-[10px] font-semibold uppercase tracking-widest mb-2 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>Download Formats</p>
            <div className="space-y-1.5">
              {[
                { icon: <Monitor size={10} />, label: 'Lightroom Classic', format: '.XMP', color: isDark ? 'text-emerald-400' : 'text-emerald-600' },
                { icon: <Smartphone size={10} />, label: 'Lightroom Mobile', format: '.DNG', color: isDark ? 'text-sky-400' : 'text-sky-600' },
                { icon: <FileDown size={10} />, label: 'PresetStudio App', format: '.JSON', color: isDark ? 'text-amber-400' : 'text-amber-600' },
              ].map(f => (
                <div key={f.format} className="flex items-center justify-between">
                  <div className={`flex items-center gap-1.5 ${f.color}`}>
                    {f.icon}
                    <span className="text-[10px]">{f.label}</span>
                  </div>
                  <span className={`text-[10px] font-mono ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>{f.format}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={`p-4 border-t space-y-2 flex-shrink-0 transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
          <button
            onClick={onApply}
            className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-semibold rounded-xl text-sm transition-all"
          >
            Apply to Photo
          </button>
          <button
            onClick={e => onDownload(e as React.MouseEvent)}
            disabled={isDownloading}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${
              isDownloaded
                ? isDark
                  ? 'bg-green-500/15 text-green-400 border border-green-500/25'
                  : 'bg-green-50 text-green-600 border border-green-200'
                : isDark
                  ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700'
                  : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-600 border border-zinc-200'
            }`}
          >
            {isDownloading
              ? <><Loader2 size={13} className="animate-spin" /> Preparing...</>
              : isDownloaded
              ? <><Check size={13} /> Downloaded</>
              : <><Download size={13} /> Download Preset</>
            }
          </button>
        </div>
      </div>
    );
  }

  function BundleCard({ bundle, isSelected, isDownloading, isDownloaded, featured, onSelect, onDownload }: {
    bundle: PresetBundle; isSelected: boolean; isDownloading: boolean; isDownloaded: boolean;
    featured?: boolean; onSelect: () => void; onDownload: (e: React.MouseEvent) => void;
  }) {
    const bg = bunColors[bundle.category] || (isDark ? 'from-zinc-700 to-zinc-600' : 'from-zinc-200 to-zinc-300');
    return (
      <div
        onClick={onSelect}
        className={`rounded-xl overflow-hidden border transition-all duration-200 cursor-pointer ${
          isSelected
            ? 'border-amber-500/60 shadow-lg shadow-amber-500/10'
            : isDark ? 'border-zinc-800 hover:border-zinc-600' : 'border-zinc-200 hover:border-zinc-300'
        } ${featured ? (isDark ? 'bg-zinc-800/80' : 'bg-zinc-50') : (isDark ? 'bg-zinc-800/40' : 'bg-white')}`}
      >
        <div className={`bg-gradient-to-br ${bg} relative overflow-hidden ${featured ? 'h-28' : 'h-20'}`}>
          <div className="absolute inset-0 flex items-center justify-center opacity-15">
            <div className="w-28 h-28 rounded-full bg-white/10 blur-2xl" />
          </div>
          <div className="absolute top-3 left-3">
            <span className="text-[10px] font-semibold text-white/60 bg-black/20 px-2 py-0.5 rounded-full uppercase tracking-wide">
              {bundle.category}
            </span>
          </div>
          {isDownloaded && (
            <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
              <Check size={10} className="text-white" />
            </div>
          )}
          <div className="absolute bottom-2 right-3">
            <span className="text-xl font-bold text-white/15">{bundle.price}</span>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className={`font-semibold text-sm leading-tight ${isDark ? 'text-zinc-100' : 'text-zinc-800'}`}>{bundle.name}</h3>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full flex-shrink-0 ${isDark ? 'text-zinc-500 bg-zinc-900' : 'text-zinc-400 bg-zinc-100'}`}>
              {bundle.presetIds.length} presets
            </span>
          </div>
          <p className={`text-xs leading-relaxed line-clamp-2 mb-3 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{bundle.description}</p>
          <button
            onClick={onDownload}
            disabled={isDownloading}
            className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
              isDownloaded
                ? isDark
                  ? 'bg-green-500/15 text-green-400 border border-green-500/25'
                  : 'bg-green-50 text-green-600 border border-green-200'
                : isDark
                  ? 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 border border-amber-500/25 hover:border-amber-500/45'
                  : 'bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 hover:border-amber-300'
            }`}
          >
            {isDownloading
              ? <><Loader2 size={11} className="animate-spin" /> Preparing...</>
              : isDownloaded
              ? <><Check size={11} /> Downloaded</>
              : <><Download size={11} /> Download Bundle</>
            }
          </button>
        </div>
      </div>
    );
  }

  function BundleDetailPanel({ bundle, isDownloading, isDownloaded, onApplyPreset, onDownload }: {
    bundle: PresetBundle; isDownloading: boolean; isDownloaded: boolean;
    onApplyPreset: (preset: Preset) => void; onDownload: () => void;
  }) {
    const presets = getPremiumBundlePresets(bundle);
    const bg = bunColors[bundle.category] || (isDark ? 'from-zinc-700 to-zinc-600' : 'from-zinc-200 to-zinc-300');

    return (
      <div className="flex flex-col h-full">
        <div className={`h-28 bg-gradient-to-br ${bg} relative flex-shrink-0`}>
          <div className="absolute inset-0 flex items-center justify-center opacity-15">
            <div className="w-32 h-32 rounded-full bg-white/10 blur-3xl" />
          </div>
          <div className="absolute bottom-3 left-4 right-4">
            <p className={`text-sm font-bold leading-tight ${isDark ? 'text-zinc-100' : 'text-zinc-800'}`}>{bundle.name}</p>
            <p className={`text-[11px] mt-0.5 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{presets.length} presets included</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className={`p-4 border-b transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{bundle.description}</p>
          </div>

          <div className={`px-4 py-3 border-b transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
            <p className={`text-[10px] font-semibold uppercase tracking-widest mb-2 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>Included Formats</p>
            <div className="flex gap-2">
              {[
                { label: 'XMP', color: isDark ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-emerald-600 bg-emerald-50 border-emerald-200' },
                { label: 'DNG', color: isDark ? 'text-sky-400 bg-sky-500/10 border-sky-500/20' : 'text-sky-600 bg-sky-50 border-sky-200' },
                { label: 'JSON', color: isDark ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' : 'text-amber-600 bg-amber-50 border-amber-200' },
                { label: 'README', color: isDark ? 'text-zinc-400 bg-zinc-700 border-zinc-600' : 'text-zinc-500 bg-zinc-100 border-zinc-200' },
              ].map(f => (
                <span key={f.label} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${f.color}`}>{f.label}</span>
              ))}
            </div>
          </div>

          <div className="p-4">
            <p className={`text-[10px] font-semibold uppercase tracking-widest mb-3 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>Included Presets</p>
            <div className="space-y-1.5">
              {presets.map(preset => {
                const pbg = catColors[preset.category] || (isDark ? 'from-zinc-700 to-zinc-600' : 'from-zinc-200 to-zinc-300');
                return (
                  <button
                    key={preset.id}
                    onClick={() => onApplyPreset(preset)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-lg transition-colors text-left group ${isDark ? 'bg-zinc-800/60 hover:bg-zinc-800' : 'bg-zinc-50 hover:bg-zinc-100'}`}
                  >
                    <div className={`w-8 h-6 rounded bg-gradient-to-br ${pbg} flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-medium truncate ${isDark ? 'text-zinc-200' : 'text-zinc-700'}`}>{preset.name}</p>
                      <p className={`text-[10px] truncate ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>{preset.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className={`p-4 border-t flex-shrink-0 transition-colors ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
          <button
            onClick={onDownload}
            disabled={isDownloading}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all ${
              isDownloaded
                ? isDark
                  ? 'bg-green-500/15 text-green-400 border border-green-500/25'
                  : 'bg-green-50 text-green-600 border border-green-200'
                : 'bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-zinc-900'
            }`}
          >
            {isDownloading
              ? <><Loader2 size={14} className="animate-spin" /> Preparing...</>
              : isDownloaded
              ? <><Check size={14} /> Downloaded</>
              : <><Download size={14} /> Download Bundle</>
            }
          </button>
          <p className={`text-center text-[10px] mt-2 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>Includes XMP + DNG + JSON + README</p>
        </div>
      </div>
    );
  }
}
