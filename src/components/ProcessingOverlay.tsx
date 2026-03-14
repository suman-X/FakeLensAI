import { useEffect, useState } from 'react';
import { X, Check } from 'lucide-react';
import { processingSteps } from '@/lib/mockData';

interface ProcessingOverlayProps {
  type: 'image' | 'video';
  onComplete: () => void;
  onCancel: () => void;
  totalFrames?: number;
}

const ProcessingOverlay = ({ type, onComplete, onCancel, totalFrames = 1200 }: ProcessingOverlayProps) => {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const steps = processingSteps[type];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        const newP = p + (Math.random() * 3 + 0.5);
        setStepIndex(Math.min(Math.floor((newP / 100) * steps.length), steps.length - 1));
        return Math.min(newP, 100);
      });
    }, 150);
    return () => clearInterval(interval);
  }, [onComplete, steps.length]);

  const currentFrame = Math.floor((progress / 100) * totalFrames);

  return (
    <div className="fixed inset-0 z-50 bg-background/98 backdrop-blur-xl flex items-center justify-center animate-fade-in grid-bg">
      <div className="flex flex-col items-center gap-8 max-w-md w-full px-6">
        {/* Pulsing circles */}
        <div className="relative w-32 h-32">
          <div className="absolute inset-0 rounded-full border border-primary/30 animate-pulse-ring" />
          <div className="absolute inset-3 rounded-full border border-primary/50 animate-pulse-ring" style={{ animationDelay: '0.3s' }} />
          <div className="absolute inset-6 rounded-full border border-primary/70 animate-pulse-ring" style={{ animationDelay: '0.6s' }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full surface-1 flex items-center justify-center glow-cyan">
              <span className="text-primary text-sm font-mono font-bold">{Math.round(progress)}%</span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="font-mono text-sm font-medium text-foreground tracking-wider">{steps[stepIndex]?.toUpperCase().replace(/\.\.\./g, '...').replace(/ /g, '_')}</p>
          {type === 'video' && (
            <p className="font-mono text-xs text-muted-foreground mt-2">
              FRAME_{currentFrame.toLocaleString()}_OF_{totalFrames.toLocaleString()}
            </p>
          )}
        </div>

        {/* Progress bar */}
        <div className="w-full">
          <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%`, boxShadow: '0 0 10px rgba(0,240,255,0.5)' }}
            />
          </div>
          <p className="font-mono text-[10px] text-muted-foreground mt-2 text-center tracking-wider">
            {progress < 100 ? `${Math.round(progress)}%_COMPLETE` : 'ANALYSIS_COMPLETE'}
          </p>
        </div>

        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-mono text-muted-foreground hover:text-foreground transition-colors surface-1 active-press focus-protocol"
        >
          <X className="w-3.5 h-3.5" />
          CANCEL
        </button>
      </div>
    </div>
  );
};

export default ProcessingOverlay;
