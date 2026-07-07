import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Search, X, Volume2 } from 'lucide-react';
import { TranscriptLine } from '../types';

interface TranscriptProps {
  transcript: TranscriptLine[];
  currentTime: number;
  onSeek: (time: number) => void;
}

export function Transcript({ transcript, currentTime, onSeek }: TranscriptProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeLineRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const activeIndex = transcript.findIndex(line => currentTime >= line.start && currentTime < line.end);
  const lastIndexRef = useRef<number>(-1);

  useEffect(() => {
    if (activeIndex !== lastIndexRef.current && activeIndex !== -1) {
      const isJump = Math.abs(activeIndex - lastIndexRef.current) > 1;
      lastIndexRef.current = activeIndex;
      
      const container = containerRef.current;
      const element = document.getElementById(`transcript-line-${activeIndex}`);
      
      if (container && element) {
        let targetScrollTop = 0;
        const prevElement = document.getElementById(`transcript-line-${activeIndex - 1}`);
        
        if (prevElement) {
          // Align the previous element to the top, accounting for sticky search bar
          targetScrollTop = prevElement.offsetTop - 140;
        }
        
        container.scrollTo({
          top: Math.max(0, targetScrollTop),
          behavior: isJump ? 'auto' : 'smooth'
        });
      }
    }
  }, [activeIndex]);

  const totalMatches = searchQuery.trim() 
    ? transcript.filter(line => line.text.toLowerCase().includes(searchQuery.toLowerCase())).length
    : 0;

  // Helper to highlight search keywords in text safely
  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return <span>{text}</span>;
    
    const regex = new RegExp(`(${query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    
    return (
      <span>
        {parts.map((part, i) => 
          regex.test(part) ? (
            <mark key={i} className="bg-io-yellow/30 text-io-yellow rounded px-1 py-0.5 border border-io-yellow/20 font-semibold">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  return (
    <div 
      ref={containerRef}
      className="relative h-full overflow-y-auto scrollbar-hide px-8 pb-80 flex flex-col"
    >
      {/* Sticky Search Bar */}
      <div className="sticky top-0 z-30 bg-[#000]/60 backdrop-blur-xl pt-6 pb-4 border-b border-white/5 mb-6 flex flex-col gap-2 shrink-0">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-4 h-4 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search words, topics, or speakers in transcript..."
            className="w-full bg-white/[0.04] border border-white/10 rounded-2xl pl-11 pr-10 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-io-blue focus:border-transparent transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 p-1 rounded-full hover:bg-white/10 text-white/40 hover:text-white/80 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        {searchQuery.trim() && (
          <div className="flex justify-between items-center px-2 text-xs">
            <span className="text-white/50 font-medium">
              Found <span className="text-io-yellow font-bold">{totalMatches}</span> {totalMatches === 1 ? 'match' : 'matches'}
            </span>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-io-blue hover:underline font-semibold cursor-pointer"
            >
              Clear search
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-10">
        {transcript.map((line, index) => {
          const isActive = currentTime >= line.start && currentTime < line.end;
          const isMatch = searchQuery.trim() && line.text.toLowerCase().includes(searchQuery.toLowerCase());
          
          return (
            <motion.div
              key={`${line.start}-${index}`}
              id={`transcript-line-${index}`}
              ref={isActive ? activeLineRef : null}
              initial={{ opacity: 0.1 }}
              animate={{ 
                opacity: isMatch ? 1 : (searchQuery.trim() ? 0.35 : 1),
              }}
              onClick={() => onSeek(line.start)}
              className={`relative cursor-pointer transition-all duration-300 group pl-12 rounded-2xl p-3 -mx-3 hover:bg-white/[0.02] ${isActive ? 'bg-white/[0.01]' : ''}`}
            >
              {isActive && (
                <motion.div 
                  layoutId="activeBar"
                  className="absolute left-0 top-3 bottom-3 w-1 bg-gradient-to-b from-io-blue to-io-green rounded-full shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                />
              )}
              
              <div className="flex gap-14 items-start">
                <span className={`font-mono text-xs pt-0.5 tracking-wider w-12 shrink-0 ${isActive ? 'text-io-blue font-bold' : 'text-neutral-500 font-semibold'} group-hover:text-white/80 transition-colors`}>
                  {formatTime(line.start)}
                </span>
                <div className="flex flex-col gap-2 flex-1">
                  {line.speaker && (
                    <span className={`text-[10px] uppercase tracking-[0.25em] font-extrabold mt-0.5 flex items-center gap-1.5 ${isActive ? 'text-io-green' : 'text-neutral-500'}`}>
                      {line.speaker}
                      {isActive && <Volume2 className="w-3 h-3 text-io-green animate-pulse" />}
                    </span>
                  )}
                  <p className={`leading-snug transition-all duration-300 text-lg font-medium tracking-tight ${
                    isActive 
                      ? 'text-white' 
                      : 'text-neutral-400 group-hover:text-neutral-200'
                  }`}>
                    {searchQuery.trim() ? highlightText(line.text, searchQuery) : line.text}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
