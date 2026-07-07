import React, { useEffect, useRef, useState } from 'react';

interface WaveformAnalyzerProps {
  isPlaying: boolean;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  playbackSpeed?: number;
}

export default function WaveformAnalyzer({ isPlaying, audioRef, playbackSpeed = 1 }: WaveformAnalyzerProps) {
  const [bars, setBars] = useState<number[]>(new Array(24).fill(4));
  const animationRef = useRef<number | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const isWebAudioActive = useRef(false);

  useEffect(() => {
    // Attempt Web Audio API connection on first play
    if (isPlaying && audioRef.current && !isWebAudioActive.current) {
      try {
        const audioEl = audioRef.current;
        // Check if element is ready and not already connected
        if (!audioContextRef.current) {
          const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
          const ctx = new AudioContextClass();
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64; // Small fft for 32 bars
          
          // Connect element to analyser
          const source = ctx.createMediaElementSource(audioEl);
          source.connect(analyser);
          analyser.connect(ctx.destination);
          
          audioContextRef.current = ctx;
          analyserRef.current = analyser;
          sourceNodeRef.current = source;
          
          const bufferLength = analyser.frequencyBinCount;
          dataArrayRef.current = new Uint8Array(bufferLength);
          isWebAudioActive.current = true;
          console.log("[Visualizer] Successfully bound Web Audio API to audio element.");
        } else if (audioContextRef.current.state === 'suspended') {
          audioContextRef.current.resume();
        }
      } catch (err) {
        // Safe failover to procedural animation due to iframe / CORS constraints
        console.warn("[Visualizer] Safe failover to procedural visualizer. Reason:", err);
        isWebAudioActive.current = false;
      }
    }
  }, [isPlaying, audioRef]);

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
        if (isWebAudioActive.current && analyserRef.current && dataArrayRef.current) {
          // Mode 1: Real frequency data
          analyserRef.current.getByteFrequencyData(dataArrayRef.current);
          const newBars: number[] = [];
          // Map frequency bins to our 24 bars
          for (let i = 0; i < 24; i++) {
            const rawVal = dataArrayRef.current[i % dataArrayRef.current.length];
            // Normalize to a percentage/height (between 4px and 36px)
            const height = Math.max(4, (rawVal / 255) * 36);
            newBars.push(height);
          }
          setBars(newBars);
        } else {
          // Mode 2: Gorgeous procedural fallback
          const newBars = bars.map((prevHeight, i) => {
            // Generate nested sine waves to simulate a realistic audio spectrum
            const speedFactor = 0.005 * playbackSpeed;
            const wave1 = Math.sin(timestamp * speedFactor + i * 0.4) * 12;
            const wave2 = Math.cos(timestamp * speedFactor * 1.5 - i * 0.8) * 8;
            const noise = Math.sin(timestamp * speedFactor * 4 + i) * 4;
            
            // Compose wave height with a base amplitude
            const amplitude = 18 + wave1 + wave2 + noise;
            
            // Interleave low-mid-high feel
            const multiplier = i % 3 === 0 ? 0.9 : i % 2 === 0 ? 0.75 : 0.6;
            const height = Math.max(4, Math.min(36, amplitude * multiplier));
            
            // Dampen transitions for organic fluid inertia
            return prevHeight + (height - prevHeight) * 0.25;
          });
          setBars(newBars);
        }
      } else {
        // Resting ambient wave state when paused
        const newBars = bars.map((prevHeight, i) => {
          const restHeight = 4 + Math.sin(timestamp * 0.001 + i * 0.5) * 2;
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
    <div className="flex items-end gap-[2px] h-9 px-2 shrink-0 select-none pointer-events-none" id="audio-waveform-analyzer">
      {bars.map((height, i) => {
        // Generate beautiful gradient/color rhythm mapping across our station identity
        const barColor = isPlaying
          ? i < 8 
            ? 'bg-gradient-to-t from-blue-600 via-indigo-500 to-indigo-400' 
            : i < 16 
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
