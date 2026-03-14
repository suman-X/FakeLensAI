import { useState, useCallback } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DropZone from '@/components/DropZone';
import ProcessingOverlay from '@/components/ProcessingOverlay';
import VideoResults from '@/components/VideoResults';
import { analyzeMedia, type AnalysisApiResult } from '@/lib/analyzeApi';
import { toast } from '@/hooks/use-toast';

type Phase = 'upload' | 'processing' | 'results';

const VideoAnalysis = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisApiResult | null>(null);

  const handleFileSelect = useCallback((f: File) => setFile(f), []);

  const handleAnalyze = () => {
    if (!file) return;
    setPhase('processing');

    analyzeMedia(file, 'video')
      .then((r) => {
        setResult(r);
        setPhase('results');
      })
      .catch((err) => {
        console.error('Analysis failed:', err);
        toast({
          title: 'ANALYSIS_FAILED',
          description: err.message || 'An error occurred during analysis.',
          variant: 'destructive',
        });
        setPhase('upload');
      });
  };

  const handleReset = () => {
    setFile(null);
    setResult(null);
    setPhase('upload');
  };

  const mappedResult = result ? {
    id: result.id || crypto.randomUUID(),
    type: 'video' as const,
    fileName: file?.name || 'unknown',
    fileSize: file ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` : '0',
    date: new Date().toISOString(),
    score: result.score,
    facesDetected: result.faces_detected,
    compressionLevel: result.compression_level,
    noiseConsistency: result.noise_consistency,
    lightingAnalysis: result.lighting_analysis,
    aiSummary: result.ai_summary,
    details: result.details.map(d => ({
      label: d.label,
      value: d.value,
      status: d.status,
    })),
    timeline: result.timeline || [],
    suspiciousFrames: result.suspicious_frames || [],
    totalFrames: result.total_frames || 0,
  } : null;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 grid-bg">
      {phase === 'processing' && (
        <ProcessingOverlay type="video" onComplete={() => {}} onCancel={handleReset} totalFrames={1200} />
      )}

      <div className="max-w-5xl mx-auto">
        {phase === 'upload' && (
          <div className="animate-fade-in">
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors mb-8 focus-protocol">
              <ArrowLeft className="w-4 h-4" /> BACK
            </button>
            <div className="mb-8">
              <p className="section-label mb-2">/// VIDEO_ANALYSIS</p>
              <h1 className="text-3xl font-extrabold text-foreground tracking-tight mb-2">UPLOAD_TARGET</h1>
              <p className="text-sm text-muted-foreground">Upload a video for AI-powered frame-by-frame deepfake detection</p>
            </div>
            <DropZone type="video" onFileSelect={handleFileSelect} file={file} onClear={() => setFile(null)} />
            <div className="flex justify-center mt-8">
              <button
                onClick={handleAnalyze}
                disabled={!file}
                className="px-8 py-3 border border-foreground text-foreground font-mono text-sm tracking-wider hover:bg-foreground hover:text-background disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150 active-press focus-protocol"
              >
                INITIATE_SCAN
              </button>
            </div>
          </div>
        )}

        {phase === 'results' && mappedResult && (
          <VideoResults result={mappedResult} onAnalyzeAnother={handleReset} />
        )}
      </div>
    </div>
  );
};

export default VideoAnalysis;
