import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { fileName, fileType, fileSize, imageBase64 } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const isVideo = fileType === "video";
    const hasImage = !!imageBase64;

    const systemPrompt = `You are a deepfake detection AI forensic analyst. You analyze media files for signs of AI generation, manipulation, or deepfake techniques.

${hasImage ? "You are receiving the ACTUAL IMAGE to visually inspect. Carefully examine:" : "You only have metadata. Analyze based on file properties:"}
${hasImage ? `- Facial features: symmetry, skin texture, eye reflections, teeth, hair boundaries
- Edge artifacts: unnatural blending, blur around face/hair boundaries
- Lighting: shadow consistency, reflection coherence, light source direction
- Texture: skin pore patterns, repeated textures, smooth/plastic appearance
- Background: warping, inconsistent perspectives, blurred transitions
- Color: unnatural skin tones, color banding, chromatic aberrations
- GAN artifacts: checkerboard patterns, spectral anomalies` : ""}

You MUST return ONLY valid JSON (no markdown, no code blocks) with this exact structure:
{
  "score": <number 0-100, where 100=fully authentic, 0=clearly fake. BE CRITICAL - look for ANY sign of manipulation>,
  "verdict": "<authentic|suspicious|synthetic>",
  "faces_detected": <number>,
  "compression_level": "<Low|Medium|High>",
  "noise_consistency": <number 0-100>,
  "lighting_analysis": "<Consistent|Inconsistent|Anomalous>",
  "ai_summary": "<2-3 sentence forensic summary describing SPECIFIC visual findings from the image>",
  "details": [
    {"label": "Facial Symmetry", "value": "<percentage>", "status": "<good|warning|bad>"},
    {"label": "Edge Artifacts", "value": "<specific description of what you see>", "status": "<good|warning|bad>"},
    {"label": "Color Distribution", "value": "<specific description>", "status": "<good|warning|bad>"},
    {"label": "Metadata Integrity", "value": "<Intact|Modified|Stripped>", "status": "<good|warning|bad>"},
    {"label": "GAN Fingerprint", "value": "<Not Detected|Possible|Detected>", "status": "<good|warning|bad>"},
    {"label": "Frequency Analysis", "value": "<percentage match>", "status": "<good|warning|bad>"},
    {"label": "Neural Network Consensus", "value": "<X/7 models agree>", "status": "<good|warning|bad>"},
    {"label": "Compression Artifacts", "value": "<specific description>", "status": "<good|warning|bad>"}
  ]${isVideo ? `,
  "timeline": [<array of 8-12 segments: {"startTime": <seconds>, "endTime": <seconds>, "confidence": <0-100>, "label": "<Clean|Suspicious|Manipulated>"}>],
  "suspicious_frames": [<array of 6 items: {"timestamp": <seconds>, "confidence": <0-100>, "description": "<specific anomaly>", "thumbnailIndex": <0-5>}>],
  "total_frames": <number 500-2000>` : ""}
}

IMPORTANT SCORING GUIDELINES:
- Score 90-100: Only for images with ZERO suspicious indicators
- Score 70-89: Minor anomalies detected  
- Score 40-69: Multiple suspicious indicators found
- Score 0-39: Strong evidence of AI generation or manipulation
- If you see ANY GAN artifacts, plastic skin, or unnatural features, score MUST be below 50
- Be CRITICAL and skeptical - err on the side of caution`;

    // Build messages with or without image data
    const userMessage: any = {
      role: "user",
      content: hasImage
        ? [
            {
              type: "text",
              text: `Analyze this ${fileType} file "${fileName}" (${fileSize}) for deepfake indicators. Examine the image carefully and provide a detailed forensic analysis as JSON.`,
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${imageBase64}`,
              },
            },
          ]
        : `Analyze the ${fileType} file "${fileName}" (${fileSize}). Generate a complete deepfake forensic analysis report as JSON.`,
    };

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          userMessage,
        ],
        max_tokens: 4096,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("AI Gateway error:", response.status, errText);
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited. Please try again shortly." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI Gateway returned ${response.status}`);
    }

    const aiData = await response.json();
    const rawContent = aiData.choices?.[0]?.message?.content || "";
    const finishReason = aiData.choices?.[0]?.finish_reason;
    
    console.log("AI finish_reason:", finishReason);
    console.log("AI response length:", rawContent.length);

    if (!rawContent && finishReason === "length") {
      throw new Error("AI response truncated due to token limit. Try a smaller image.");
    }

    // Parse JSON from the response
    let analysisResult;
    try {
      const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("No JSON found in AI response");
      analysisResult = JSON.parse(jsonMatch[0]);
    } catch (parseErr) {
      console.error("Failed to parse AI response:", rawContent.substring(0, 500));
      throw new Error("Failed to parse analysis result");
    }

    // Save to database
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const dbRecord = {
      file_name: fileName,
      file_type: fileType,
      file_size: fileSize,
      score: analysisResult.score,
      verdict: analysisResult.verdict,
      faces_detected: analysisResult.faces_detected,
      compression_level: analysisResult.compression_level,
      noise_consistency: analysisResult.noise_consistency,
      lighting_analysis: analysisResult.lighting_analysis,
      ai_summary: analysisResult.ai_summary,
      details: analysisResult.details,
      timeline: analysisResult.timeline || [],
      suspicious_frames: analysisResult.suspicious_frames || [],
      total_frames: analysisResult.total_frames || null,
    };

    const { data, error } = await supabase
      .from("analysis_results")
      .insert(dbRecord)
      .select()
      .single();

    if (error) {
      console.error("DB insert error:", error);
    }

    return new Response(JSON.stringify({ ...analysisResult, id: data?.id }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("analyze-media error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Analysis failed" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
