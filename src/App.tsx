import { useState, useCallback, useRef } from 'react';
import { Camera, Package, SlidersHorizontal, Layers, Moon, Sun, Menu, X as CloseIcon, Sparkles } from 'lucide-react';
import { Adjustments, DEFAULT_ADJUSTMENTS, Preset } from './types';
import { ThemeContext } from './theme';
import { loadImageToCanvas } from './imageProcessor';
import UploadZone from './components/UploadZone';
import PresetPanel from './components/PresetPanel';
import AdjustmentPanel from './components/AdjustmentPanel';
import EditorCanvas from './components/EditorCanvas';
import BundlesModal from './components/BundlesModal';
import PremiumLibraryModal from './components/PremiumLibraryModal';

type ActivePanel = 'presets' | 'adjustments';
type Theme = 'dark' | 'light';

export default function App() {
  const [originalCanvas, setOriginalCanvas] = useState<HTMLCanvasElement | null>(null);
  const [adjustments, setAdjustments] = useState<Adjustments>(DEFAULT_ADJUSTMENTS);
  const [activePreset, setActivePreset] = useState<Preset | null>(null);
  const [showBundles, setShowBundles] = useState(false);
  const [showPremiumLibrary, setShowPremiumLibrary] = useState(false);
  const [activePanel, setActivePanel] = useState<ActivePanel>('presets');
  const [theme, setTheme] = useState<Theme>('dark');
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isDark = theme === 'dark';

  const handleFileSelected = useCallback(async (file: File) => {
    setLoading(true);
    try {
      const canvas = await loadImageToCanvas(file);
      setOriginalCanvas(canvas);
      setAdjustments(DEFAULT_ADJUSTMENTS);
      setActivePreset(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const handlePresetSelect = useCallback((preset: Preset) => {
    setActivePreset(preset);
    setAdjustments({ ...DEFAULT_ADJUSTMENTS, ...preset.adjustments });
  }, []);

  const handleReset = useCallback(() => {
    setAdjustments(DEFAULT_ADJUSTMENTS);
    setActivePreset(null);
  }, []);

  const handleNewImage = useCallback(() => {
    setOriginalCanvas(null);
    setAdjustments(DEFAULT_ADJUSTMENTS);
    setActivePreset(null);
  }, []);

  return (
    <ThemeContext.Provider value={{ isDark, theme }}>
      <div className={`h-screen flex flex-col overflow-hidden transition-colors duration-300 ${isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-50 text-zinc-900'}`}>
        {/* Top Nav */}
        <header className={`flex-shrink-0 flex items-center justify-between px-4 md:px-6 py-3 border-b backdrop-blur-md z-20 transition-colors duration-300 ${isDark ? 'border-zinc-800 bg-zinc-900/80' : 'border-zinc-200 bg-white/80'}`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-500 flex items-center justify-center shadow-sm shadow-amber-500/20">
              <Camera size={16} className="text-zinc-900" />
            </div>
            <div>
              <span className="font-bold text-sm tracking-tight">PresetStudio</span>
              <span className={`hidden md:block text-[10px] -mt-0.5 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>Professional Photo Presets</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowPremiumLibrary(true)}
              className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all border shadow-sm ${
                isDark
                  ? 'bg-gradient-to-r from-amber-500/25 to-amber-600/15 hover:from-amber-500/35 hover:to-amber-600/25 text-amber-400 border-amber-500/40 hover:border-amber-500/60'
                  : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white border-amber-500/60 hover:border-amber-500/80'
              }`}
            >
              <Sparkles size={14} />
              Premium Library
            </button>

            <button
              onClick={() => setShowBundles(true)}
              className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                isDark
                  ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border-amber-500/30 hover:border-amber-500/50'
                  : 'bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200 hover:border-amber-300'
              }`}
            >
              <Package size={14} />
              Preset Bundles
            </button>

            <button
              onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isDark ? 'bg-zinc-800 text-zinc-400 hover:text-zinc-200' : 'bg-zinc-100 text-zinc-500 hover:text-zinc-700'}`}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              className={`md:hidden w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isDark ? 'bg-zinc-800 text-zinc-400' : 'bg-zinc-100 text-zinc-500'}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <CloseIcon size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className={`md:hidden absolute top-[57px] left-0 right-0 z-30 shadow-xl transition-colors ${isDark ? 'bg-zinc-900 border-b border-zinc-800' : 'bg-white border-b border-zinc-200'}`}>
            <div className="p-4 space-y-2">
              <button
                onClick={() => { setShowPremiumLibrary(true); setMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold border transition-colors ${
                  isDark
                    ? 'bg-gradient-to-r from-amber-500/25 to-amber-600/15 text-amber-400 border-amber-500/40'
                    : 'bg-gradient-to-r from-amber-500 to-amber-600 text-white border-amber-500/60'
                }`}
              >
                <Sparkles size={16} />
                Premium Preset Library
              </button>
              <button
                onClick={() => { setShowBundles(true); setMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium border transition-colors ${
                  isDark
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}
              >
                <Package size={16} />
                Browse Preset Bundles
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
              <p className={`text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>Loading image...</p>
            </div>
          </div>
        ) : !originalCanvas ? (
          <div className="flex-1 overflow-y-auto">
            <UploadZone onFileSelected={handleFileSelected} />
          </div>
        ) : (
          <div className="flex-1 flex overflow-hidden">
            {/* Desktop Left Panel */}
            <aside className={`hidden md:flex flex-col w-64 flex-shrink-0 border-r transition-colors duration-300 ${isDark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-white'}`}>
              <PresetPanel
                activePresetId={activePreset?.id ?? null}
                onPresetSelect={handlePresetSelect}
                onBundlesClick={() => setShowBundles(true)}
                originalCanvas={originalCanvas}
              />
            </aside>

            <main className="flex-1 flex flex-col overflow-hidden min-w-0">
              <EditorCanvas
                originalCanvas={originalCanvas}
                adjustments={adjustments}
                toneCurve={activePreset?.toneCurve}
                colorGrading={activePreset?.colorGrading}
                presetName={activePreset?.name ?? null}
                onNewImage={handleNewImage}
              />
            </main>

            {/* Desktop Right Panel */}
            <aside className={`hidden md:flex flex-col w-64 flex-shrink-0 border-l transition-colors duration-300 ${isDark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-white'}`}>
              <AdjustmentPanel
                adjustments={adjustments}
                onChange={setAdjustments}
                onReset={handleReset}
              />
            </aside>

            {/* Mobile Bottom Panels */}
            <div className={`md:hidden fixed bottom-0 left-0 right-0 z-20 transition-colors duration-300 ${isDark ? 'bg-zinc-900 border-t border-zinc-800' : 'bg-white border-t border-zinc-200'}`}>
              <div className={`flex border-b ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
                {([
                  { id: 'presets' as ActivePanel, label: 'Presets', icon: <Layers size={15} /> },
                  { id: 'adjustments' as ActivePanel, label: 'Adjust', icon: <SlidersHorizontal size={15} /> },
                ]).map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActivePanel(tab.id)}
                    className={`
                      flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-medium transition-colors
                      ${activePanel === tab.id
                        ? 'text-amber-500 border-b-2 border-amber-500'
                        : isDark ? 'text-zinc-500' : 'text-zinc-400'
                      }
                    `}
                  >
                      {tab.icon}
                      {tab.label}
                    </button>
                ))}
              </div>
              <div className="h-56 overflow-y-auto">
                {activePanel === 'presets' ? (
                  <PresetPanel
                    activePresetId={activePreset?.id ?? null}
                    onPresetSelect={handlePresetSelect}
                    onBundlesClick={() => setShowBundles(true)}
                    originalCanvas={originalCanvas}
                  />
                ) : (
                  <AdjustmentPanel
                    adjustments={adjustments}
                    onChange={setAdjustments}
                    onReset={handleReset}
                  />
                )}
              </div>
            </div>
          </div>
        )}

        {showBundles && (
          <BundlesModal
            onClose={() => setShowBundles(false)}
            onApplyPreset={preset => {
              handlePresetSelect(preset);
              setShowBundles(false);
            }}
          />
        )}

        {showPremiumLibrary && (
          <PremiumLibraryModal
            onClose={() => setShowPremiumLibrary(false)}
            onApplyPreset={preset => {
              handlePresetSelect(preset);
              setShowPremiumLibrary(false);
            }}
          />
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={e => { const f = e.target.files?.[0]; if (f) handleFileSelected(f); }}
        />
      </div>
    </ThemeContext.Provider>
  );
}
