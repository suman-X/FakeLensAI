import { supabase } from '@/integrations/supabase/client';
import { resizeAndEncodeImage } from './imageUtils';

export interface AnalysisApiResult {
  id?: string;
  score: number;
  verdict: 'authentic' | 'suspicious' | 'synthetic';
  faces_detected: number;
  compression_level: string;
  noise_consistency: number;
  lighting_analysis: string;
  ai_summary: string;
  details: { label: string; value: string; status: 'good' | 'warning' | 'bad' }[];
  timeline?: { startTime: number; endTime: number; confidence: number; label: string }[];
  suspicious_frames?: { timestamp: number; confidence: number; description: string; thumbnailIndex: number }[];
  total_frames?: number;
  error?: string;
}

export const analyzeMedia = async (
  file: File,
  type: 'image' | 'video'
): Promise<AnalysisApiResult> => {
  const fileSize = file.size > 1024 * 1024
    ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
    : `${(file.size / 1024).toFixed(0)} KB`;

  // For images, resize and encode to base64 for real visual analysis
  let imageBase64: string | undefined;
  if (type === 'image') {
    imageBase64 = await resizeAndEncodeImage(file, 1024, 0.8);
  }

  const { data, error } = await supabase.functions.invoke('analyze-media', {
    body: {
      fileName: file.name,
      fileType: type,
      fileSize,
      imageBase64,
    },
  });

  if (error) throw new Error(error.message || 'Analysis failed');
  if (data?.error) throw new Error(data.error);

  return data as AnalysisApiResult;
};

export const getAnalysisHistory = async () => {
  const { data, error } = await supabase
    .from('analysis_results')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);

  if (error) throw error;
  return data;
};
