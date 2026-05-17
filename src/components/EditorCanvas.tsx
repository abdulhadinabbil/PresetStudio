import { useEffect, useRef, useState, useCallback } from 'react';
import { SplitSquareHorizontal, Eye, Loader2, Download, Upload as UploadIcon } from 'lucide-react';
import { Adjustments, DEFAULT_ADJUSTMENTS, ToneCurve, ColorGrading } from '../types';
import { processImage, canvasToBlob } from '../imageProcessor';
import { useTheme } from '../theme';

interface Props {
  originalCanvas: HTMLCanvasElement | null;
  adjustments: Adjustments;
  toneCurve?: ToneCurve;
  colorGrading?: ColorGrading;
  presetName: string | null;
  onNewImage: () => void;
}

type ViewMode = 'edited' | 'original' | 'split';

export default function EditorCanvas({
  originalCanvas,
  adjustments,
  toneCurve,
  colorGrading,
  presetName,
  onNewImage,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('edited');
  const [processing, setProcessing] = useState(false);
  const [splitPos, setSplitPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const processedRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark } = useTheme();

  const render = useCallback(async () => {
    if (!originalCanvas || !canvasRef.current) return;
    setProcessing(true);

    const processed = processImage(originalCanvas, adjustments, toneCurve, colorGrading);
    processedRef.current = processed;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!container) { setProcessing(false); return; }

    const maxW = container.clientWidth;
    const maxH = container.clientHeight - 4;
    const ratio = Math.min(maxW / originalCanvas.width, maxH / originalCanvas.height, 1);
    canvas.width = Math.round(originalCanvas.width * ratio);
    canvas.height = Math.round(originalCanvas.height * ratio);

    const ctx = canvas.getContext('2d')!;

    if (viewMode === 'original') {
      ctx.drawImage(originalCanvas, 0, 0, canvas.width, canvas.height);
    } else if (viewMode === 'edited') {
      ctx.drawImage(processed, 0, 0, canvas.width, canvas.height);
    } else {
      const splitX = Math.round(canvas.width * (splitPos / 100));
      ctx.drawImage(originalCanvas, 0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.beginPath();
      ctx.rect(splitX, 0, canvas.width, canvas.height);
      ctx.clip();
      ctx.drawImage(processed, 0, 0, canvas.width, canvas.height);
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(splitX, 0);
      ctx.lineTo(splitX, canvas.height);
      ctx.stroke();
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(splitX, canvas.height / 2, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#1a1a1a';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('\u21d4', splitX, canvas.height / 2);
    }

    setProcessing(false);
  }, [originalCanvas, adjustments, toneCurve, colorGrading, viewMode, splitPos]);

  useEffect(() => {
    render();
  }, [render]);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!dragging || viewMode !== 'split' || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setSplitPos(Math.min(Math.max(pct, 5), 95));
  }, [dragging, viewMode]);

  const onTouchMove = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!dragging || viewMode !== 'split' || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const pct = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
    setSplitPos(Math.min(Math.max(pct, 5), 95));
  }, [dragging, viewMode]);

  const isDefault = JSON.stringify(adjustments) === JSON.stringify(DEFAULT_ADJUSTMENTS);

  const handleDownload = async () => {
    if (!processedRef.current) return;
    setDownloading(true);
    try {
      const blob = await canvasToBlob(processedRef.current, 0.95);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `edited-${presetName ? presetName.toLowerCase().replace(/\s+/g, '-') : 'photo'}.jpg`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className={`flex items-center justify-between px-4 py-3 border-b gap-3 flex-wrap ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
        <div className={`flex items-center gap-1 rounded-lg p-1 ${isDark ? 'bg-zinc-800' : 'bg-zinc-100'}`}>
          {([
            { id: 'edited', label: 'Edited', icon: null },
            { id: 'original', label: 'Original', icon: <Eye size={13} /> },
            { id: 'split', label: 'Compare', icon: <SplitSquareHorizontal size={13} /> },
          ] as { id: ViewMode; label: string; icon: React.ReactNode }[]).map(btn => (
            <button
              key={btn.id}
              onClick={() => setViewMode(btn.id)}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all
                ${viewMode === btn.id
                  ? isDark
                    ? 'bg-zinc-700 text-zinc-100'
                    : 'bg-white text-zinc-800 shadow-sm'
                  : isDark ? 'text-zinc-500 hover:text-zinc-300' : 'text-zinc-400 hover:text-zinc-600'
                }
              `}
            >
              {btn.icon}
              {btn.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {presetName && (
            <span className="px-2.5 py-1 bg-amber-500/20 text-amber-600 text-xs font-medium rounded-full border border-amber-500/30">
              {presetName}
            </span>
          )}

          <button
            onClick={onNewImage}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              isDark ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-600'
            }`}
          >
            <UploadIcon size={12} />
            New
          </button>

          <button
            onClick={handleDownload}
            disabled={downloading || isDefault}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-900 rounded-lg text-xs font-semibold transition-all"
          >
            {downloading ? <Loader2 size={12} className="animate-spin" /> : <Download size={12} />}
            {downloading ? 'Saving...' : 'Download'}
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div
        ref={containerRef}
        className={`flex-1 flex items-center justify-center relative overflow-hidden ${isDark ? 'bg-zinc-950' : 'bg-zinc-200'}`}
      >
        {processing && (
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <div className={`backdrop-blur-sm rounded-xl px-4 py-2 flex items-center gap-2 ${isDark ? 'bg-zinc-900/80' : 'bg-white/80'}`}>
              <Loader2 size={14} className="text-amber-500 animate-spin" />
              <span className={`text-xs ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>Processing...</span>
            </div>
          </div>
        )}
        <canvas
          ref={canvasRef}
          onMouseDown={() => setDragging(true)}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          onMouseMove={onMouseMove}
          onTouchStart={() => setDragging(true)}
          onTouchEnd={() => setDragging(false)}
          onTouchMove={onTouchMove}
          className={`max-w-full max-h-full rounded-lg shadow-2xl ${viewMode === 'split' ? 'cursor-ew-resize' : ''}`}
        />
      </div>

      {/* Status bar */}
      <div className={`flex items-center justify-between px-4 py-2 border-t ${isDark ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-200 bg-zinc-50'}`}>
        <div className="flex items-center gap-3">
          {originalCanvas && (
            <span className={`text-xs font-mono ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>
              {originalCanvas.width} x {originalCanvas.height}px
            </span>
          )}
          {!isDefault && (
            <span className="text-xs text-amber-500/80">Modified</span>
          )}
        </div>
        {viewMode === 'split' && (
          <span className={`text-xs ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>Drag to compare</span>
        )}
      </div>
    </div>
  );
}
