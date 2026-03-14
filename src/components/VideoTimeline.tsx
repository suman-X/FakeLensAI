import { useState } from 'react';
import type { TimelineSegment } from '@/lib/mockData';

interface VideoTimelineProps {
  segments: TimelineSegment[];
  duration: number;
  currentTime: number;
  onSeek: (time: number) => void;
}

const VideoTimeline = ({ segments, duration, currentTime, onSeek }: VideoTimelineProps) => {
  const [hoveredSegment, setHoveredSegment] = useState<TimelineSegment | null>(null);
  const [hoverX, setHoverX] = useState(0);

  const getColor = (confidence: number) => {
    if (confidence < 30) return '#00FF88';
    if (confidence < 70) return '#FFB800';
    return '#FF0040';
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full">
      <div
        className="relative h-8 rounded-sm overflow-hidden cursor-pointer surface-1"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          setHoverX(x);
          const time = (x / rect.width) * duration;
          const seg = segments.find(s => time >= s.startTime && time < s.endTime);
          setHoveredSegment(seg || null);
        }}
        onMouseLeave={() => setHoveredSegment(null)}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          onSeek((x / rect.width) * duration);
        }}
      >
        <div className="absolute inset-0 flex">
          {segments.map((seg, i) => (
            <div
              key={i}
              style={{
                width: `${((seg.endTime - seg.startTime) / duration) * 100}%`,
                background: getColor(seg.confidence),
                opacity: 0.6,
              }}
              className="h-full transition-opacity hover:opacity-100"
            />
          ))}
        </div>
        {/* Playhead */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-foreground z-10"
          style={{ left: `${(currentTime / duration) * 100}%`, boxShadow: '0 0 8px rgba(255,255,255,0.5)' }}
        />
        {/* Tooltip */}
        {hoveredSegment && (
          <div
            className="absolute -top-10 surface-1 px-3 py-1.5 rounded-sm font-mono text-[10px] pointer-events-none z-20"
            style={{ left: hoverX, transform: 'translateX(-50%)' }}
          >
            <span className="text-foreground">{formatTime(hoveredSegment.startTime)}</span>
            <span className="text-muted-foreground mx-1">|</span>
            <span style={{ color: getColor(hoveredSegment.confidence) }}>
              {hoveredSegment.confidence}%
            </span>
          </div>
        )}
      </div>
      <div className="flex justify-between mt-1">
        <span className="font-mono text-[9px] text-muted-foreground">0:00</span>
        <span className="font-mono text-[9px] text-muted-foreground">{formatTime(duration)}</span>
      </div>
    </div>
  );
};

export default VideoTimeline;
