import React, { useEffect, useRef, useState } from 'react';

interface WaveformAnalyzerProps {
  isPlaying: boolean;
  audioRef?: React.RefObject<HTMLAudioElement | null>;
  playbackSpeed?: number;
}

export default function WaveformAnalyzer({ isPlaying, playbackSpeed = 1 }: WaveformAnalyzerProps) {
  const [bars, setBars] = useState<number[]>(new Array(16).fill(4));
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    let lastTime = 0;
    const animate = (timestamp: number) => {
      // Limit updates to ~60fps for battery efficiency
      if (timestamp - lastTime < 16) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }
      lastTime = timestamp;

      if (isPlaying) {
        // High-fidelity procedural audio spectrum analyzer
        const newBars = bars.map((prevHeight, i) => {
          const speedFactor = 0.006 * playbackSpeed;
          const wave1 = Math.sin(timestamp * speedFactor + i * 0.5) * 10;
          const wave2 = Math.cos(timestamp * speedFactor * 1.6 - i * 0.9) * 6;
          const noise = Math.sin(timestamp * speedFactor * 3.5 + i * 1.2) * 4;
          
          const amplitude = 14 + wave1 + wave2 + noise;
          const multiplier = i % 3 === 0 ? 0.95 : i % 2 === 0 ? 0.8 : 0.65;
          const height = Math.max(3, Math.min(26, amplitude * multiplier));
          
          return prevHeight + (height - prevHeight) * 0.28;
        });
        setBars(newBars);
      } else {
        // Ambient resting wave state when paused
        const newBars = bars.map((prevHeight, i) => {
          const restHeight = 3 + Math.sin(timestamp * 0.001 + i * 0.5) * 1.5;
          return prevHeight + (restHeight - prevHeight) * 0.1;
        });
        setBars(newBars);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, bars, playbackSpeed]);

  return (
    <div className="flex items-end gap-[2px] h-7 px-1 shrink-0 select-none pointer-events-none overflow-hidden" id="audio-waveform-analyzer">
      {bars.map((height, i) => {
        const barColor = isPlaying
          ? i < 5 
            ? 'bg-gradient-to-t from-blue-600 via-indigo-500 to-indigo-400' 
            : i < 11 
              ? 'bg-gradient-to-t from-indigo-600 via-purple-500 to-pink-500' 
              : 'bg-gradient-to-t from-pink-600 via-rose-500 to-amber-400'
          : 'bg-zinc-700/60';

        return (
          <div
            key={i}
            className={`w-[2px] rounded-full transition-all duration-75 ${barColor}`}
            style={{ 
              height: `${height}px`,
              opacity: isPlaying ? 0.85 + (i % 3) * 0.05 : 0.4
            }}
          />
        );
      })}
    </div>
  );
}
