import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield, Eye, Scan, AudioLines, FileText, Network, Radio,
  ChevronDown, Play, ArrowRight, Check, X,
  Github, Twitter, MessageCircle, Send, ChevronUp,
  Plus, Minus
} from 'lucide-react';
import { sampleImages } from '@/lib/mockData';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

/* ─── Animated Counter ─── */
const Counter = ({ end, suffix = '', duration = 2000 }: { end: number; suffix?: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          setCount(Math.floor(progress * end));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

/* ─── Features Data ─── */
const features = [
  { num: '01', icon: Eye, title: 'Facial Micro-Analysis', desc: 'Detects unnatural blinking patterns, inconsistent lighting on skin, and impossible facial geometry.' },
  { num: '02', icon: Scan, title: 'Temporal Consistency', desc: 'Frame-by-frame coherence analysis. Identifies spliced segments and frame interpolation artifacts.' },
  { num: '03', icon: AudioLines, title: 'Voice Print Verification', desc: 'Spectral analysis of voice patterns. Detects neural voice cloning and lip-sync mismatches.' },
  { num: '04', icon: FileText, title: 'Digital Provenance', desc: 'EXIF analysis, compression fingerprinting, and edit history reconstruction.' },
  { num: '05', icon: Network, title: 'Multi-Model Consensus', desc: 'Seven specialized neural networks vote on authenticity. No single point of failure.' },
  { num: '06', icon: Radio, title: 'Live Stream Analysis', desc: 'Real-time verification of video calls and broadcasts. 200ms latency detection.' },
];

const tiers = [
  {
    name: 'CIVILIAN', color: 'text-foreground', borderColor: 'border-foreground/20', price: 'FREE', 
    features: ['10 scans/day', 'Image analysis only', 'Standard models', 'Community support'],
    cta: 'REQUEST_ACCESS',
  },
  {
    name: 'OPERATIVE', color: 'text-primary', borderColor: 'border-primary', price: '$49/MO', featured: true,
    features: ['Unlimited scans', 'Video analysis', 'API access', 'Priority queue', 'Custom reports'],
    cta: 'UPGRADE_CLEARANCE',
  },
  {
    name: 'INTELLIGENCE', color: 'text-warning', borderColor: 'border-warning', price: 'CUSTOM',
    features: ['Enterprise SLA', 'Custom model training', 'On-premise deployment', '24/7 handler support', 'Dedicated infrastructure'],
    cta: 'CONTACT_HANDLER',
  },
];

const testimonials = [
  { quote: 'This tool exposed a coordinated disinformation campaign targeting our national election.', source: 'INTELLIGENCE OFFICER, EUROPEAN_AGENCY' },
  { quote: 'We integrated Veritas into our newsroom pipeline. It catches manipulated media before publication.', source: 'SENIOR EDITOR, GLOBAL_NEWS_NETWORK' },
  { quote: 'The multi-model consensus approach eliminated false positives entirely for our use case.', source: 'RESEARCH LEAD, DEFENSE_CONTRACTOR' },
  { quote: 'Real-time stream analysis is a game-changer for live broadcast verification.', source: 'CTO, MEDIA_VERIFICATION_STARTUP' },
];

const faqItems = [
  { q: 'HOW DOES THE DETECTION ALGORITHM WORK?', a: 'Veritas employs an ensemble of seven specialized neural networks including EfficientNet-B7, XceptionNet, and custom transformers. Each model analyzes different manipulation signatures—facial landmarks, frequency domain artifacts, temporal consistency, and compression fingerprints—then votes on authenticity through a weighted consensus mechanism.' },
  { q: 'WHAT IS THE FALSE POSITIVE RATE?', a: 'Our current false positive rate is 0.03% across all media types. The multi-model consensus approach ensures that no single model\'s uncertainty can trigger an incorrect classification. Each result includes confidence intervals and model-by-model breakdown.' },
  { q: 'IS MY DATA STORED OR SHARED?', a: 'No. All analysis is performed in ephemeral compute instances that are destroyed after processing. No media files, results, or metadata are retained. We operate under a zero-knowledge architecture—we cannot access your data even if compelled.' },
  { q: 'CAN IT DETECT AI-GENERATED IMAGES?', a: 'Yes. Beyond deepfake face-swaps, Veritas detects fully synthetic images from DALL-E, Midjourney, Stable Diffusion, and other generative models through frequency analysis, noise pattern detection, and GAN fingerprint identification.' },
  { q: 'WHAT ABOUT REAL-TIME VIDEO?', a: 'The OPERATIVE tier and above includes real-time stream analysis with ~200ms latency. It can be integrated into video conferencing platforms, broadcast systems, and content moderation pipelines via our WebSocket API.' },
];

const threatFeed = [
  'DEEPFAKE_CAMPAIGN: #ELECTION_2026 // SECTOR: POLITICAL // VELOCITY: 12,400_SHARES/HOUR // STATUS: CONTAINED',
  'SYNTHETIC_MEDIA_CLUSTER: FINANCIAL_FRAUD // TARGET: BANKING_SECTOR // CONFIDENCE: 99.2% // STATUS: MONITORING',
  'AI_VOICE_CLONE: PUBLIC_FIGURE_IMPERSONATION // PLATFORM: SOCIAL_MEDIA // SEVERITY: CRITICAL // STATUS: FLAGGED',
  'MANIPULATED_FOOTAGE: NEWS_BROADCAST // REGION: ASIA_PACIFIC // FRAMES_AFFECTED: 847 // STATUS: VERIFIED',
];

const Index = () => {
  const navigate = useNavigate();
  const [activeSample, setActiveSample] = useState<number | null>(null);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [analysisActive, setAnalysisActive] = useState(false);

  const analysisSteps = [
    'INGESTING_MEDIA...',
    'DECODING_STREAM...',
    'EXTRACTING_FEATURES...',
    'RUNNING_ENSEMBLE...',
    'GENERATING_REPORT...',
  ];

  useEffect(() => {
    if (!analysisActive) return;
    if (analysisStep >= analysisSteps.length) {
      setTimeout(() => { setAnalysisActive(false); setAnalysisStep(0); }, 3000);
      return;
    }
    const timer = setTimeout(() => setAnalysisStep(s => s + 1), 1200);
    return () => clearTimeout(timer);
  }, [analysisActive, analysisStep, analysisSteps.length]);

  const startDemo = (id: number) => {
    setActiveSample(id);
    setAnalysisStep(0);
    setAnalysisActive(true);
  };

  return (
    <div className="min-h-screen grain-overlay">
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden grid-bg">
        {/* Wireframe sphere */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
          <div className="w-[600px] h-[600px] rounded-full border border-foreground/30 animate-rotate-sphere"
            style={{ transformStyle: 'preserve-3d' }}>
            <div className="absolute inset-[15%] rounded-full border border-foreground/20" />
            <div className="absolute inset-[30%] rounded-full border border-foreground/15" />
            <div className="absolute inset-0 rounded-full border-t border-foreground/10" style={{ transform: 'rotateX(60deg)' }} />
            <div className="absolute inset-0 rounded-full border-t border-foreground/10" style={{ transform: 'rotateX(-60deg)' }} />
          </div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto pt-20">
          {/* Eyebrow */}
          <p className="section-label mb-8 animate-fade-in">/// TRUTH_VERIFICATION_SYSTEM</p>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6 animate-fade-in"
            style={{ animationDelay: '0.1s' }}>
            <span className="text-foreground/90">REALITY IS OPTIONAL.</span>
            <br />
            <span className="text-foreground/90">
              <span className="text-glow" style={{ textShadow: '0 0 40px rgba(0,240,255,0.4)' }}>TRUTH</span> IS NOT.
            </span>
          </h1>

          {/* Subhead */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto mb-12 animate-fade-in"
            style={{ animationDelay: '0.3s' }}>
            Military-grade deep fake detection for the disinformation age.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <button
              onClick={() => navigate('/image')}
              className="px-8 py-4 border border-foreground text-foreground font-mono text-sm font-medium tracking-wider transition-all duration-150 hover:bg-foreground hover:text-background active-press focus-protocol glow-cyan"
              style={{ minWidth: 200 }}
            >
              INITIATE_SCAN
            </button>
            <button
              onClick={() => {
                document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-2 text-sm text-muted-foreground font-mono hover:text-foreground transition-colors link-underline"
            >
              <Play className="w-4 h-4" /> VIEW_DEMO_DATA
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="relative z-10 w-full max-w-4xl mx-auto mt-20 grid grid-cols-2 sm:grid-cols-4 gap-px bg-border animate-fade-in" style={{ animationDelay: '0.7s' }}>
          {[
            { value: 2400000, suffix: '+', label: 'ANALYSES_COMPLETED' },
            { value: 99.7, suffix: '%', label: 'DETECTION_ACCURACY' },
            { value: 3, suffix: 's', label: 'AVG_PROCESSING_TIME', prefix: '<' },
            { value: 0, suffix: '', label: 'FALSE_POSITIVES_TODAY' },
          ].map((stat) => (
            <div key={stat.label} className="bg-background px-4 py-6 text-center">
              <p className="font-mono text-2xl sm:text-3xl font-bold text-foreground">
                {stat.prefix || ''}<Counter end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="font-mono text-[10px] text-muted-foreground mt-1 tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1s' }}>
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-muted-foreground animate-scroll-bounce" />
          <span className="font-mono text-[10px] text-muted-foreground tracking-widest">SCROLL_TO_ACCESS</span>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section className="py-20 px-4 border-t border-border">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-12">
            <p className="section-label mb-3">/// CAPABILITIES</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-3">WEAPONIZED_VERIFICATION</h2>
            <p className="text-muted-foreground max-w-xl">Every pixel interrogated. Every frame analyzed. Every manipulation exposed.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {features.map((f) => (
              <div key={f.num} className="relative bg-background p-8 sm:p-10 group hover:bg-secondary/30 transition-all duration-150 overflow-hidden">
                {/* Scan line on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" style={{ animation: 'scan-card 2s ease-in-out infinite' }} />
                </div>

                <span className="absolute top-4 right-4 font-mono text-xs text-muted-foreground">{f.num}</span>
                <f.icon className="w-10 h-10 text-primary mb-6 transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(0,240,255,0.5)]" strokeWidth={1.5} />
                <h3 className="text-lg font-semibold text-foreground mb-3">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{f.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  ACTIVATE_FEATURE <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DEMO (War Room) ═══ */}
      <section id="demo" className="py-20 px-4 border-t border-b border-border">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-12">
            <p className="section-label mb-3">/// LIVE_DEMONSTRATION</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">SEE_THE_INVISIBLE</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-px bg-border">
            {/* Left: Samples */}
            <div className="bg-background p-8">
              <p className="font-mono text-xs text-muted-foreground mb-6 tracking-wider">DROP_SAMPLE_OR_SELECT_BELOW</p>
              <div className="grid grid-cols-2 gap-3">
                {sampleImages.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => startDemo(s.id)}
                    className={`surface-1 rounded-sm p-4 text-left transition-all duration-150 hover-glow active-press group ${
                      activeSample === s.id ? 'border-primary glow-cyan' : ''
                    }`}
                  >
                    <div className="aspect-video bg-secondary/50 rounded-sm flex items-center justify-center mb-3 relative overflow-hidden">
                      <Play className="w-6 h-6 text-muted-foreground/30 group-hover:text-primary/60 transition-colors" />
                      <div className="absolute top-1 right-1 font-mono text-[9px] text-muted-foreground px-1 py-0.5 surface-2 rounded-sm">
                        {s.score}%
                      </div>
                    </div>
                    <p className="font-mono text-xs text-foreground">{s.label.toUpperCase().replace(' ', '_')}</p>
                    <p className="font-mono text-[10px] text-muted-foreground">{s.type === 'Authentic' ? 'AUTHENTIC' : 'SYNTHETIC'}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Visualization */}
            <div className="bg-background p-8 flex flex-col">
              {!activeSample ? (
                <div className="flex-1 flex items-center justify-center">
                  <p className="font-mono text-sm text-muted-foreground tracking-wider">SELECT_SAMPLE_TO_INITIATE_ANALYSIS</p>
                </div>
              ) : (
                <div className="flex-1 flex flex-col gap-4">
                  {/* Video area placeholder */}
                  <div className="aspect-video bg-secondary/20 rounded-sm flex items-center justify-center relative overflow-hidden">
                    <div className="scan-line" />
                    <Shield className="w-12 h-12 text-muted-foreground/10" />
                  </div>

                  {/* Analysis steps */}
                  <div className="flex flex-col gap-2">
                    {analysisSteps.map((step, i) => (
                      <div key={step} className="flex items-center gap-3 font-mono text-xs">
                        <span className={`w-4 h-4 flex items-center justify-center rounded-sm transition-all duration-300 ${
                          i < analysisStep ? 'bg-success text-success-foreground' :
                          i === analysisStep && analysisActive ? 'bg-warning/20 text-warning animate-pulse-dot' :
                          'bg-secondary text-muted-foreground'
                        }`}>
                          {i < analysisStep ? <Check className="w-2.5 h-2.5" /> : <span className="w-1 h-1 rounded-full bg-current" />}
                        </span>
                        <span className={i <= analysisStep ? 'text-foreground' : 'text-muted-foreground'}>{step}</span>
                      </div>
                    ))}
                  </div>

                  {/* Result stamp */}
                  {analysisStep >= analysisSteps.length && (
                    <div className="mt-4 p-4 surface-1 rounded-sm animate-scale-in">
                      {sampleImages.find(s => s.id === activeSample)?.type === 'Authentic' ? (
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-success" />
                          <span className="font-mono text-sm font-bold text-success tracking-wider">AUTHENTIC — VERIFIED</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-destructive" />
                          <span className="font-mono text-sm font-bold text-destructive tracking-wider">SYNTHETIC — FLAGGED</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-2 mt-auto">
                    {[
                      { label: 'FRAME_INTEGRITY', value: '94.2%' },
                      { label: 'AUDIO_SYNC', value: 'NOMINAL' },
                      { label: 'LANDMARKS', value: '847_PTS' },
                    ].map(m => (
                      <div key={m.label} className="surface-1 rounded-sm p-3">
                        <p className="font-mono text-[9px] text-muted-foreground mb-1">{m.label}</p>
                        <p className="font-mono text-xs text-foreground font-medium">{m.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ PRICING ═══ */}
      <section className="py-20 px-4">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-12">
            <p className="section-label mb-3">/// ACCESS_LEVELS</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">CLEARANCE_TIERS</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-px bg-border">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`bg-background p-8 flex flex-col ${tier.featured ? '-translate-y-0 sm:-translate-y-4 relative z-10' : ''}`}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-8 font-mono text-[10px] bg-primary text-primary-foreground px-2 py-0.5 tracking-wider">RECOMMENDED</span>
                )}
                <p className={`font-mono text-xs ${tier.color} tracking-widest mb-4`}>{tier.name}</p>
                <p className="font-mono text-4xl font-bold text-foreground mb-6">{tier.price}</p>
                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className={`w-3.5 h-3.5 ${tier.color}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-sm font-mono text-xs tracking-wider border ${tier.borderColor} ${tier.color} hover:bg-secondary/30 transition-all duration-150 active-press focus-protocol`}>
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ THREAT INTEL ═══ */}
      <section className="py-20 px-4 border-t border-b border-border overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-8">
            <p className="section-label mb-3">/// GLOBAL_THREAT_LANDSCAPE</p>
            <h2 className="text-2xl font-extrabold text-foreground tracking-tight">LIVE_INTELLIGENCE_FEED</h2>
          </div>

          <div className="surface-1 rounded-sm p-6 h-48 overflow-hidden relative">
            <div className="animate-ticker flex flex-col gap-4" style={{ willChange: 'transform' }}>
              {[...threatFeed, ...threatFeed].map((item, i) => (
                <div key={i} className="flex items-start gap-3 font-mono text-xs">
                  <span className={`w-2 h-2 mt-1 rounded-full flex-shrink-0 ${
                    item.includes('CONTAINED') || item.includes('VERIFIED') ? 'bg-success' :
                    item.includes('CRITICAL') ? 'bg-destructive' : 'bg-warning'
                  } animate-pulse-dot`} />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-20 px-4">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-12">
            <p className="section-label mb-3">/// FIELD_REPORTS</p>
            <h2 className="text-3xl font-extrabold text-foreground tracking-tight">VERIFIED_TESTIMONIALS</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {testimonials.map((t, i) => (
              <div key={i} className="surface-1 rounded-sm p-6 border-l-2 border-primary flex flex-col">
                <p className="text-sm text-foreground/80 leading-relaxed mb-4 flex-1">"{t.quote}"</p>
                <div>
                  <p className="font-mono text-[10px] text-muted-foreground">— {t.source}</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <Check className="w-3 h-3 text-primary" />
                    <span className="font-mono text-[9px] text-primary tracking-wider">IDENTITY_VERIFIED</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="py-20 px-4 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <p className="section-label mb-3">/// KNOWLEDGE_BASE</p>
            <h2 className="text-3xl font-extrabold text-foreground tracking-tight">TECHNICAL_DOCUMENTATION</h2>
          </div>

          <Accordion type="single" collapsible className="flex flex-col gap-px">
            {faqItems.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="surface-1 border-none rounded-sm px-6">
                <AccordionTrigger className="font-mono text-sm text-foreground hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="border-t border-border py-16 px-4">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-8 h-8 text-primary" />
                <span className="font-extrabold text-xl tracking-tight text-foreground">VERITAS</span>
              </div>
              <p className="font-mono text-[10px] text-muted-foreground tracking-wider mb-4">EST. 2024 // TRUST_NO_PIXEL</p>
              <div className="flex items-center gap-3">
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Github className="w-4 h-4" /></a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Twitter className="w-4 h-4" /></a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><MessageCircle className="w-4 h-4" /></a>
              </div>
            </div>

            {/* System */}
            <div>
              <p className="font-mono text-[10px] text-muted-foreground tracking-widest mb-4">SYSTEM</p>
              <div className="flex flex-col gap-2">
                {['DOCUMENTATION', 'API_REFERENCE', 'MODEL_CARD', 'STATUS_PAGE'].map(l => (
                  <a key={l} href="#" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors link-underline">{l}</a>
                ))}
              </div>
            </div>

            {/* Legal */}
            <div>
              <p className="font-mono text-[10px] text-muted-foreground tracking-widest mb-4">LEGAL</p>
              <div className="flex flex-col gap-2">
                {['PRIVACY_PROTOCOL', 'TERMS_OF_SERVICE', 'SECURITY_WHITE_PAPER', 'COMPLIANCE'].map(l => (
                  <a key={l} href="#" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors link-underline">{l}</a>
                ))}
              </div>
            </div>

            {/* Connect */}
            <div>
              <p className="font-mono text-[10px] text-muted-foreground tracking-widest mb-4">SUBSCRIBE_TO_INTEL</p>
              <div className="flex gap-0">
                <input
                  type="email"
                  placeholder="EMAIL_ADDRESS"
                  className="flex-1 bg-background border border-border px-3 py-2 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                />
                <button className="px-4 py-2 bg-foreground text-background font-mono text-xs hover:bg-primary hover:text-primary-foreground transition-all active-press">
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-mono text-[10px] text-muted-foreground">© 2024 VERITAS LABS. ALL_RIGHTS_RESERVED</p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse-dot" />
              <span className="font-mono text-[10px] text-muted-foreground">SYSTEM_STATUS: OPERATIONAL</span>
            </div>
            <p className="font-mono text-[10px] text-muted-foreground">BUILD: 2.4.1-ALPHA</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
