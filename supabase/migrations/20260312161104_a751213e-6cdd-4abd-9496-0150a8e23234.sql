
-- Create analysis_results table for storing scan history
CREATE TABLE public.analysis_results (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  file_name TEXT NOT NULL,
  file_type TEXT NOT NULL CHECK (file_type IN ('image', 'video')),
  file_size TEXT,
  score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
  verdict TEXT NOT NULL CHECK (verdict IN ('authentic', 'suspicious', 'synthetic')),
  faces_detected INTEGER DEFAULT 0,
  compression_level TEXT,
  noise_consistency NUMERIC,
  lighting_analysis TEXT,
  details JSONB DEFAULT '[]'::jsonb,
  timeline JSONB DEFAULT '[]'::jsonb,
  suspicious_frames JSONB DEFAULT '[]'::jsonb,
  total_frames INTEGER,
  ai_summary TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.analysis_results ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (no auth required for demo)
CREATE POLICY "Anyone can insert analysis results"
  ON public.analysis_results FOR INSERT
  WITH CHECK (true);

-- Allow anyone to read analysis results
CREATE POLICY "Anyone can read analysis results"
  ON public.analysis_results FOR SELECT
  USING (true);
