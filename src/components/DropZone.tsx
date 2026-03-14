import { useRef, useState, DragEvent } from 'react';
import { Upload, X, FileImage, FileVideo } from 'lucide-react';

interface DropZoneProps {
  type: 'image' | 'video';
  onFileSelect: (file: File) => void;
  file: File | null;
  onClear: () => void;
}

const DropZone = ({ type, onFileSelect, file, onClear }: DropZoneProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const accept = type === 'image' ? 'image/jpeg,image/png,image/webp' : 'video/mp4,video/quicktime,video/x-msvideo';
  const maxSize = type === 'image' ? 10 : 100;
  const formats = type === 'image' ? 'JPG, PNG, WEBP' : 'MP4, MOV, AVI';

  const handleFile = (f: File) => {
    if (f.size > maxSize * 1024 * 1024) {
      setError(`FILE_TOO_LARGE. MAX_${maxSize}MB.`);
      return;
    }
    setError(null);
    onFileSelect(f);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const Icon = type === 'image' ? FileImage : FileVideo;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className={`relative rounded-sm transition-all duration-300 ${
          file ? 'surface-1' : dragOver ? 'dropzone-border active' : 'dropzone-border'
        }`}
        style={{ minHeight: file ? 'auto' : 300 }}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !file && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        aria-label={`Drop ${type} or click to browse`}
        onKeyDown={(e) => { if (e.key === 'Enter') inputRef.current?.click(); }}
      >
        <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={handleChange} aria-hidden="true" />

        {!file ? (
          <div className="flex flex-col items-center justify-center h-full min-h-[300px] cursor-pointer">
            <div className={`w-16 h-16 rounded-sm flex items-center justify-center mb-4 transition-colors ${dragOver ? 'surface-2' : 'surface-1'}`}>
              <Upload className={`w-7 h-7 transition-colors ${dragOver ? 'text-primary' : 'text-muted-foreground'}`} strokeWidth={1.5} />
            </div>
            <p className="font-mono text-sm text-foreground mb-2">DROP_{type.toUpperCase()}_OR_CLICK_TO_BROWSE</p>
            <p className="font-mono text-[10px] text-muted-foreground tracking-wider">
              {formats} // MAX_{maxSize}MB
              {type === 'video' && ' // 2_MIN_LIMIT'}
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-4 p-6 animate-scale-in">
            <div className="w-12 h-12 rounded-sm surface-2 flex items-center justify-center flex-shrink-0">
              <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-mono text-sm text-foreground truncate">{file.name.toUpperCase()}</p>
              <p className="font-mono text-[10px] text-muted-foreground">{(file.size / (1024 * 1024)).toFixed(1)}_MB</p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onClear(); }}
              className="w-8 h-8 rounded-sm surface-2 flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors active-press focus-protocol"
              aria-label="Remove file"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
      {error && (
        <p className="font-mono text-xs text-destructive mt-3 text-center animate-fade-in">{error}</p>
      )}
    </div>
  );
};

export default DropZone;
