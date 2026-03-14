import { useState } from 'react';
import { Download, RefreshCw, AlertTriangle } from 'lucide-react';
import ScoreCircle from './ScoreCircle';
import VideoTimeline from './VideoTimeline';

interface VideoResultData {
  id: string;
  type: string;
  fileName: string;
  fileSize: string;
  date: string;
  score: number;
  facesDetected: number;
  compressionLevel: string;
  noiseConsistency: number;
  lightingAnalysis: string;
  aiSummary?: string;
  details: { label: string; value: string; status: 'good' | 'warning' | 'bad' }[];
  timeline: { startTime: number; endTime: number; confidence: number; label: string }[];
  suspiciousFrames: { timestamp: number; confidence: number; description: string; thumbnailIndex: number }[];
  totalFrames: number;
}

interface VideoResultsProps {
  result: VideoResultData;
  onAnalyzeAnother: () => void;
}

const VideoResults = ({ result, onAnalyzeAnother }: VideoResultsProps) => {
  const [currentTime, setCurrentTime] = useState(0);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <p className="section-label mb-2">/// ANALYSIS_COMPLETE</p>
        <h1 className="text-3xl font-extrabold text-foreground tracking-tight">SCAN_RESULTS</h1>
      </div>

      <div className="flex flex-col gap-px bg-border">
        {/* Top: Score + Player */}
        <div className="bg-background p-8">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <ScoreCircle score={result.score} size={160} />
            <div className="flex-1 w-full">
              <div className="aspect-video surface-1 rounded-sm flex items-center justify-center mb-4 relative overflow-hidden">
                <div className="scan-line" />
                <span className="font-mono text-xs text-muted-foreground">VIDEO_PLAYER</span>
                <div className="absolute bottom-3 left-3 surface-2 px-2 py-1 rounded-sm font-mono text-[10px] text-foreground">
                  {formatTime(currentTime)} / 2:00
                </div>
              </div>
              <VideoTimeline
                segments={result.timeline}
                duration={120}
                currentTime={currentTime}
                onSeek={setCurrentTime}
              />
            </div>
          </div>
        </div>

        {/* Frame grid */}
        <div className="bg-background p-8">
          <p className="font-mono text-[10px] text-muted-foreground tracking-widest mb-4">SUSPICIOUS_FRAMES</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {result.suspiciousFrames.map((frame, i) => (
              <button
                key={i}
                onClick={() => setCurrentTime(frame.timestamp)}
                className="surface-1 rounded-sm p-3 text-left hover-glow transition-all duration-150 active-press"
              >
                <div className="aspect-video surface-2 rounded-sm flex items-center justify-center mb-2">
                  <AlertTriangle className="w-4 h-4 text-destructive/40" />
                </div>
                <p className="font-mono text-[10px] text-foreground">{formatTime(frame.timestamp)}</p>
                <p className="font-mono text-[9px] text-muted-foreground truncate">{frame.description.toUpperCase().replace(/ /g, '_')}</p>
                <p className="font-mono text-[9px] text-destructive">{frame.confidence}%</p>
              </button>
            ))}
          </div>
        </div>

        {/* Details + Actions */}
        <div className="bg-background p-8">
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            {result.details.map((d) => (
              <div key={d.label} className="flex items-center justify-between py-2 border-b border-border">
                <span className="font-mono text-xs text-muted-foreground">{d.label.toUpperCase().replace(/ /g, '_')}</span>
                <span className={`font-mono text-xs font-medium ${
                  d.status === 'good' ? 'text-success' : d.status === 'warning' ? 'text-warning' : 'text-destructive'
                }`}>{d.value.toUpperCase()}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button className="flex items-center gap-2 px-4 py-2 surface-1 rounded-sm font-mono text-xs text-foreground hover:bg-secondary/30 transition-colors active-press focus-protocol">
              <Download className="w-3.5 h-3.5" /> FULL_REPORT_PDF
            </button>
            <button className="flex items-center gap-2 px-4 py-2 surface-1 rounded-sm font-mono text-xs text-foreground hover:bg-secondary/30 transition-colors active-press focus-protocol">
              <Download className="w-3.5 h-3.5" /> JSON_DATA
            </button>
            <button
              onClick={onAnalyzeAnother}
              className="flex items-center gap-2 px-4 py-2 surface-1 rounded-sm font-mono text-xs text-foreground hover:bg-secondary/30 transition-colors active-press focus-protocol"
            >
              <RefreshCw className="w-3.5 h-3.5" /> ANALYZE_ANOTHER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoResults;
