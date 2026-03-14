import { Download, RefreshCw, Share2, ToggleLeft, ToggleRight } from 'lucide-react';
import { useState } from 'react';
import ScoreCircle from './ScoreCircle';
import { generatePdfReport } from '@/lib/reportGenerator';

interface ResultData {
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
}

interface ImageResultsProps {
  result: ResultData;
  imageUrl: string | null;
  onAnalyzeAnother: () => void;
}

const ImageResults = ({ result, imageUrl, onAnalyzeAnother }: ImageResultsProps) => {
  const [heatmap, setHeatmap] = useState(false);

  const getStatusColor = (status: string) => {
    if (status === 'good') return 'text-success';
    if (status === 'warning') return 'text-warning';
    return 'text-destructive';
  };

  const handleDownload = () => {
    generatePdfReport(result, imageUrl);
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <p className="section-label mb-2">/// ANALYSIS_COMPLETE</p>
        <h1 className="text-3xl font-extrabold text-foreground tracking-tight">SCAN_RESULTS</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-px bg-border">
        {/* Left: Score + Image */}
        <div className="bg-background p-8 flex flex-col items-center gap-6">
          <ScoreCircle score={result.score} size={180} />

          {imageUrl && (
            <div className="relative w-full aspect-video surface-1 rounded-sm overflow-hidden">
              <img src={imageUrl} alt="Analyzed" className="w-full h-full object-cover" />
              {heatmap && (
                <div className="absolute inset-0 bg-gradient-to-br from-destructive/30 via-warning/20 to-success/10 animate-fade-in" />
              )}
            </div>
          )}

          <button
            onClick={() => setHeatmap(!heatmap)}
            className="flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors active-press"
          >
            {heatmap ? <ToggleRight className="w-4 h-4 text-primary" /> : <ToggleLeft className="w-4 h-4" />}
            HEATMAP_OVERLAY
          </button>
        </div>

        {/* Right: Details */}
        <div className="bg-background p-8">
          <p className="font-mono text-[10px] text-muted-foreground tracking-widest mb-6">FORENSIC_DETAILS</p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { label: 'FACES_DETECTED', value: String(result.facesDetected) },
              { label: 'COMPRESSION', value: result.compressionLevel.toUpperCase() },
              { label: 'NOISE_CONSISTENCY', value: `${result.noiseConsistency}%` },
              { label: 'LIGHTING', value: result.lightingAnalysis.toUpperCase() },
            ].map(item => (
              <div key={item.label} className="surface-1 rounded-sm p-4">
                <p className="font-mono text-[9px] text-muted-foreground mb-1">{item.label}</p>
                <p className="font-mono text-sm text-foreground font-medium">{item.value}</p>
              </div>
            ))}
          </div>

          {result.aiSummary && (
            <div className="surface-1 rounded-sm p-4 mb-6 border-l-2 border-primary">
              <p className="font-mono text-[9px] text-muted-foreground mb-2">AI_FORENSIC_SUMMARY</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{result.aiSummary}</p>
            </div>
          )}

          <div className="flex flex-col gap-2">
            {result.details.map((d) => (
              <div key={d.label} className="flex items-center justify-between py-2 border-b border-border">
                <span className="font-mono text-xs text-muted-foreground">{d.label.toUpperCase().replace(/ /g, '_')}</span>
                <span className={`font-mono text-xs font-medium ${getStatusColor(d.status)}`}>{d.value.toUpperCase()}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mt-8">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 surface-1 rounded-sm font-mono text-xs text-foreground hover:bg-secondary/30 transition-colors active-press focus-protocol"
            >
              <Download className="w-3.5 h-3.5" /> DOWNLOAD_REPORT
            </button>
            <button
              onClick={onAnalyzeAnother}
              className="flex items-center gap-2 px-4 py-2 surface-1 rounded-sm font-mono text-xs text-foreground hover:bg-secondary/30 transition-colors active-press focus-protocol"
            >
              <RefreshCw className="w-3.5 h-3.5" /> ANALYZE_ANOTHER
            </button>
            <button className="flex items-center gap-2 px-4 py-2 surface-1 rounded-sm font-mono text-xs text-foreground hover:bg-secondary/30 transition-colors active-press focus-protocol">
              <Share2 className="w-3.5 h-3.5" /> SHARE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageResults;
