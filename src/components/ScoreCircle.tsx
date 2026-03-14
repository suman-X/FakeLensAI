import { useEffect, useState } from 'react';

interface ScoreCircleProps {
  score: number;
  size?: number;
  label?: string;
}

const ScoreCircle = ({ score, size = 160, label = 'AUTHENTIC' }: ScoreCircleProps) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const strokeWidth = 3;
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 200);
    return () => clearTimeout(timer);
  }, [score]);

  const getColor = (s: number) => {
    if (s < 30) return '#FF0040';
    if (s < 70) return '#FFB800';
    return '#00FF88';
  };

  const getLabel = (s: number) => {
    if (s < 30) return 'LIKELY_SYNTHETIC';
    if (s < 70) return 'UNCERTAIN';
    return 'LIKELY_AUTHENTIC';
  };

  const color = getColor(animatedScore);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 100 100" className="-rotate-90">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
          <circle
            cx="50" cy="50" r={radius} fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s',
              filter: `drop-shadow(0 0 8px ${color}80)`,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-3xl font-bold text-foreground">{Math.round(animatedScore)}</span>
          <span className="font-mono text-[10px] text-muted-foreground tracking-widest">{label}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full" style={{ background: color }} />
        <span className="font-mono text-xs font-medium" style={{ color }}>{getLabel(animatedScore)}</span>
      </div>
    </div>
  );
};

export default ScoreCircle;
