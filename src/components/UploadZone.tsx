import { useCallback, useState } from 'react';
import { Upload, ImageIcon } from 'lucide-react';
import { useTheme } from '../theme';

interface Props {
  onFileSelected: (file: File) => void;
}

const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp'];

export default function UploadZone({ onFileSelected }: Props) {
  const [dragging, setDragging] = useState(false);
  const { isDark } = useTheme();

  const handleFile = useCallback((file: File) => {
    if (!ACCEPTED.includes(file.type)) return;
    onFileSelected(file);
  }, [onFileSelected]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const onDragOver = (e: React.DragEvent) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        className={`
          relative w-full max-w-2xl aspect-video rounded-2xl border-2 border-dashed
          flex flex-col items-center justify-center gap-6 cursor-pointer transition-all duration-300
          ${dragging
            ? 'border-amber-400 bg-amber-400/10 scale-[1.01]'
            : isDark
              ? 'border-zinc-600 bg-zinc-900/60 hover:border-zinc-400 hover:bg-zinc-900'
              : 'border-zinc-300 bg-white hover:border-zinc-400 hover:bg-zinc-50'
          }
        `}
        onClick={() => document.getElementById('file-input')?.click()}
      >
        <div className={`
          w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300
          ${dragging ? 'bg-amber-400/20' : isDark ? 'bg-zinc-800' : 'bg-zinc-100'}
        `}>
          {dragging
            ? <ImageIcon size={36} className="text-amber-400" />
            : <Upload size={36} className={isDark ? 'text-zinc-400' : 'text-zinc-500'} />
          }
        </div>

        <div className="text-center">
          <p className={`text-xl font-semibold mb-2 ${isDark ? 'text-zinc-200' : 'text-zinc-800'}`}>
            {dragging ? 'Drop to upload' : 'Drop your image here'}
          </p>
          <p className={`text-sm ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
            or click to browse — JPG, PNG, WebP supported
          </p>
        </div>

        <div className="flex gap-3 mt-2">
          {['JPG', 'JPEG', 'PNG', 'WebP'].map(fmt => (
            <span key={fmt} className={`px-3 py-1 rounded-full text-xs font-mono ${isDark ? 'bg-zinc-800 text-zinc-400' : 'bg-zinc-100 text-zinc-500'}`}>
              {fmt}
            </span>
          ))}
        </div>

        <input
          id="file-input"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={onInputChange}
        />
      </div>

      <div className="mt-12 grid grid-cols-3 gap-6 max-w-2xl w-full">
        {[
          { label: '70+ Presets', sub: 'Professional grade' },
          { label: '10 Categories', sub: 'Every aesthetic' },
          { label: '8 Bundles', sub: 'Downloadable packs' },
        ].map(item => (
          <div key={item.label} className="text-center">
            <p className={`text-2xl font-bold ${isDark ? 'text-zinc-100' : 'text-zinc-800'}`}>{item.label}</p>
            <p className={`text-sm mt-1 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>{item.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
