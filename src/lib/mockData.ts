export interface AnalysisResult {
  id: string;
  type: 'image' | 'video';
  fileName: string;
  fileSize: string;
  date: string;
  score: number;
  facesDetected: number;
  compressionLevel: string;
  noiseConsistency: number;
  lightingAnalysis: string;
  details: DetailItem[];
}

export interface DetailItem {
  label: string;
  value: string;
  status: 'good' | 'warning' | 'bad';
}

export interface TimelineSegment {
  startTime: number;
  endTime: number;
  confidence: number;
  label: string;
}

export interface SuspiciousFrame {
  timestamp: number;
  confidence: number;
  description: string;
  thumbnailIndex: number;
}

export const generateImageResult = (): AnalysisResult => {
  const score = Math.floor(Math.random() * 60) + 30;
  return {
    id: crypto.randomUUID(),
    type: 'image',
    fileName: 'uploaded_image.jpg',
    fileSize: `${(Math.random() * 8 + 1).toFixed(1)} MB`,
    date: new Date().toISOString(),
    score,
    facesDetected: Math.floor(Math.random() * 4) + 1,
    compressionLevel: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
    noiseConsistency: Math.floor(Math.random() * 20) + 80,
    lightingAnalysis: Math.random() > 0.3 ? 'Consistent' : 'Inconsistent',
    details: [
      { label: 'Facial Symmetry', value: `${(Math.random() * 10 + 90).toFixed(1)}%`, status: score > 60 ? 'good' : 'warning' },
      { label: 'Edge Artifacts', value: score > 50 ? 'Minimal' : 'Detected', status: score > 50 ? 'good' : 'bad' },
      { label: 'Color Distribution', value: 'Normal', status: 'good' },
      { label: 'Metadata Integrity', value: Math.random() > 0.5 ? 'Intact' : 'Modified', status: Math.random() > 0.5 ? 'good' : 'warning' },
      { label: 'GAN Fingerprint', value: score > 60 ? 'Not Detected' : 'Possible', status: score > 60 ? 'good' : 'bad' },
      { label: 'Frequency Analysis', value: `${(Math.random() * 5 + 95).toFixed(1)}% match`, status: 'good' },
    ],
  };
};

export const generateVideoResult = (): AnalysisResult & { timeline: TimelineSegment[]; suspiciousFrames: SuspiciousFrame[]; totalFrames: number } => {
  const base = generateImageResult();
  base.type = 'video';
  base.fileName = 'uploaded_video.mp4';
  const totalFrames = Math.floor(Math.random() * 1000) + 500;

  const timeline: TimelineSegment[] = [];
  let t = 0;
  while (t < 120) {
    const dur = Math.random() * 20 + 5;
    timeline.push({
      startTime: t,
      endTime: Math.min(t + dur, 120),
      confidence: Math.floor(Math.random() * 100),
      label: Math.random() > 0.7 ? 'Suspicious' : 'Clean',
    });
    t += dur;
  }

  const suspiciousFrames: SuspiciousFrame[] = Array.from({ length: 6 }, (_, i) => ({
    timestamp: Math.floor(Math.random() * 120),
    confidence: Math.floor(Math.random() * 40) + 60,
    description: ['Face swap detected', 'Lip sync mismatch', 'Lighting anomaly', 'Blur artifact', 'Texture inconsistency', 'Motion irregularity'][i],
    thumbnailIndex: i,
  }));

  return { ...base, timeline, suspiciousFrames, totalFrames };
};

export const processingSteps = {
  image: ['Uploading...', 'Detecting faces...', 'Analyzing artifacts...', 'Checking metadata...', 'Finalizing...'],
  video: ['Uploading...', 'Extracting frames...', 'Detecting faces...', 'Analyzing temporal consistency...', 'Checking artifacts...', 'Finalizing...'],
};

export const sampleImages = [
  { id: 1, label: 'Portrait A', score: 87, type: 'Authentic' as const },
  { id: 2, label: 'Portrait B', score: 23, type: 'Deepfake' as const },
  { id: 3, label: 'Group Photo', score: 92, type: 'Authentic' as const },
  { id: 4, label: 'Interview', score: 34, type: 'Deepfake' as const },
];

export const saveToHistory = (result: AnalysisResult) => {
  const history = JSON.parse(localStorage.getItem('veritas-history') || '[]');
  history.unshift(result);
  localStorage.setItem('veritas-history', JSON.stringify(history.slice(0, 20)));
};

export const getHistory = (): AnalysisResult[] => {
  return JSON.parse(localStorage.getItem('veritas-history') || '[]');
};
