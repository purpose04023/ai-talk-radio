import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Radio, Sparkles, Play, Shield, Terminal, ArrowRight, User, Key, Globe, FileText, 
  Layers, Volume2, Music, Cpu, MessageSquare, Download, Share2, HelpCircle, Lock, BookOpen
} from 'lucide-react';
import NanoBananaLogo from './NanoBananaLogo';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const [activeDoc, setActiveDoc] = useState<'privacy' | 'security' | 'developer' | 'user' | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const tiltCardRef = useRef<HTMLDivElement>(null);

  // Mouse hover 3D tilt state
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [shadowX, setShadowX] = useState(0);
  const [shadowY, setShadowY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltCardRef.current) return;
    const card = tiltCardRef.current;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    
    // Rotate values - max 15 degrees
    const rX = ((centerY - y) / centerY) * 15;
    const rY = ((x - centerX) / centerX) * 15;
    
    setRotateX(rX);
    setRotateY(rY);
    setShadowX(-rY * 2);
    setShadowY(rX * 2);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setShadowX(0);
    setShadowY(0);
  };

  // Scroll links for progress indicator
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const progressBarWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // How-to steps
  const steps = [
    {
      icon: MessageSquare,
      title: "1. Define Your Broadcast Concept",
      desc: "Input a dynamic prompt or click one of our optimized curated templates. Describe the topic, specific articles, research angles, or concepts you want the AI hosts to investigate.",
      color: "from-blue-500 to-indigo-600",
      accent: "text-blue-400"
    },
    {
      icon: Cpu,
      title: "2. Real-time Autonomous Agent Research",
      desc: "Our Gemini-powered AI agent immediately crawls the web, scraping sources like Hacker News, GitHub, or direct URLs. It plans sections, drafts realistic scripts, and creates a timecoded outline.",
      color: "from-purple-500 to-pink-600",
      accent: "text-purple-400"
    },
    {
      icon: Music,
      title: "3. Synthetic Voice & Soundscape Mix",
      desc: "The script is sent to our real-time neural TTS engine, mixing premium voice actors over dynamic background musical beds. All stereo elements are baked into a single high-fidelity MP3 in real-time.",
      color: "from-pink-500 to-rose-600",
      accent: "text-pink-400"
    },
    {
      icon: Share2,
      title: "4. Stream, Download, & Go Viral",
      desc: "Listen to your broadcast instantly with a scrolling interactive transcript. Package and download the complete audio-and-cover ZIP bundle or publish the radio station directly to Google Cloud Storage to share globally.",
      color: "from-emerald-500 to-teal-600",
      accent: "text-emerald-400"
    }
  ];

  return (
    <div 
      ref={containerRef}
      className="relative w-full min-h-screen bg-[#000000] text-white font-sans overflow-x-hidden selection:bg-blue-500/30 selection:text-white"
    >
      {/* 3D Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-white/5 z-50">
        <motion.div 
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]"
          style={{ width: progressBarWidth }}
        />
      </div>

      {/* Decorative ambient glowing meshes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-20%] w-[80vw] h-[80vh] rounded-full bg-[#143dff]/15 mix-blend-screen filter blur-[150px] animate-pulse" />
        <div className="absolute top-[30%] right-[-10%] w-[60vw] h-[60vh] rounded-full bg-[#ff00a2]/10 mix-blend-screen filter blur-[150px]" />
        <div className="absolute bottom-[10%] left-[10%] w-[70vw] h-[70vh] rounded-full bg-[#43ff0d]/5 mix-blend-screen filter blur-[150px]" />
      </div>

      {/* Persistent Sticky Header */}
      <header className="sticky top-0 w-full z-40 bg-black/45 backdrop-blur-md border-b border-white/5 transition-colors">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            {/* Aesthetic Logo and branding */}
            <div className="flex items-center gap-3.5 group">
              <NanoBananaLogo className="w-7 h-7 text-white" />
              <div className="flex flex-col">
                <span className="text-sm font-black tracking-widest uppercase font-sans bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent group-hover:text-white transition-colors">radio.agent</span>
                <span className="text-[9px] font-mono font-bold text-neutral-400 tracking-wider">AI BROADCAST STATION</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onStart}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-extrabold text-xs tracking-wider uppercase rounded-full shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all cursor-pointer active:scale-95 inline-flex items-center gap-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5 text-white/90" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-12 md:pt-24 pb-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 min-h-[calc(100vh-80px)]">
        {/* Left Column: Premium Pitch */}
        <div className="flex-1 space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2.5 bg-white/[0.03] border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Introducing Next-Gen Autonomous AI Radio Host
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-[1.05] font-sans">
              Curate Complete <br className="hidden md:inline" />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-pink-500 bg-clip-text text-transparent">
                Radio Shows
              </span> <br className="hidden md:inline" />
              From Simple Prompts.
            </h1>
            <p className="text-white/60 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
              Transform simple textual topics or repository links into fully structured, voice-acted radio stations. Complete with live web intelligence, dynamic soundscapes, authentic scripts, and custom high-resolution cover canvases.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
            <button
              onClick={onStart}
              className="px-8 py-4 bg-white text-black hover:bg-neutral-100 font-black tracking-wider uppercase text-xs rounded-2xl transition-all shadow-xl shadow-white/5 active:scale-95 cursor-pointer flex items-center justify-center gap-3"
            >
              <span>Let's Get Started</span>
              <Play className="w-4 h-4 fill-current text-black" />
            </button>
            <a
              href="#how-it-works"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-bold tracking-wider uppercase text-xs rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Learn How It Works</span>
              <ArrowRight className="w-4 h-4 rotate-90 text-zinc-400" />
            </a>
          </div>

          {/* Key Stat Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 max-w-md mx-auto lg:mx-0">
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 text-center">
              <div className="text-xl md:text-2xl font-black text-blue-400">100%</div>
              <div className="text-[9px] font-bold text-white/40 tracking-wider uppercase mt-1">AI Generated</div>
            </div>
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 text-center">
              <div className="text-xl md:text-2xl font-black text-purple-400">~5 Min</div>
              <div className="text-[9px] font-bold text-white/40 tracking-wider uppercase mt-1">Generation Time</div>
            </div>
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 text-center">
              <div className="text-xl md:text-2xl font-black text-pink-400">Stereo</div>
              <div className="text-[9px] font-bold text-white/40 tracking-wider uppercase mt-1">Soundscapes</div>
            </div>
          </div>
        </div>

        {/* Right Column: Premium 3D Hover Interactive Radio Deck Visualizer */}
        <div className="flex-1 flex justify-center w-full">
          <div 
            className="relative w-full max-w-md group"
            style={{ perspective: 1000 }}
          >
            <div
              ref={tiltCardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                transition: "transform 0.1s ease-out, box-shadow 0.1s ease-out",
                boxShadow: `${shadowX}px ${shadowY}px 50px rgba(66, 133, 244, 0.15)`
              }}
              className="relative w-full aspect-[4/5] rounded-[2.5rem] bg-gradient-to-b from-[#121214] to-[#08080a] border border-white/10 p-8 flex flex-col justify-between overflow-hidden shadow-2xl"
            >
              {/* Internal neon glows */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

              {/* Deck Header */}
              <div className="flex justify-between items-center z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono font-bold text-emerald-400 tracking-widest uppercase">STATION LIVE</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400">
                  <Volume2 className="w-4 h-4" />
                </div>
              </div>

              {/* Dynamic 3D Waveform Graphic */}
              <div className="my-auto py-6 space-y-6 z-10">
                {/* Simulated cover art floating */}
                <div className="w-44 h-44 rounded-2xl overflow-hidden mx-auto shadow-2xl border border-white/10 transform translate-z-10 transition-transform duration-500 group-hover:scale-105">
                  <img 
                    src="https://www.gstatic.com/aistudio/starter-apps/assets/ai_radio/cover.jpg" 
                    alt="AI Radio Cover"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="text-center space-y-1.5">
                  <h3 className="text-lg font-black text-white/90">Daily Tech Digest</h3>
                  <p className="text-xs text-white/40 font-semibold uppercase tracking-wider">With Hosts Alice & Bob</p>
                </div>

                {/* Animated visual equalizer bars */}
                <div className="flex justify-center items-end gap-1.5 h-10 px-4">
                  {[1.6, 2.5, 1.2, 3.2, 2.1, 1.5, 2.8, 1.9, 3.5, 2.4, 1.7, 3.1, 1.3, 2.6].map((multiplier, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: ["20%", "90%", "20%"] }}
                      transition={{
                        duration: 1 + multiplier * 0.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.1
                      }}
                      className="w-1.5 bg-gradient-to-t from-blue-500 via-indigo-500 to-purple-500 rounded-full"
                    />
                  ))}
                </div>
              </div>

              {/* Deck Footer Controls */}
              <div className="flex items-center justify-between z-10 pt-2 border-t border-white/5">
                <span className="text-[10px] font-mono text-white/30">STEREO BROADCAST</span>
                <button 
                  onClick={onStart}
                  className="px-4 py-1.5 bg-white/10 hover:bg-white text-white hover:text-black rounded-full text-[10px] font-bold tracking-wider uppercase transition-colors"
                >
                  Listen Live
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            How to craft your <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">broadcasting experience</span>
          </h2>
          <p className="text-white/45 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed">
            From prompting to compiling and sharing, our autonomous AI agent automates the entire end-to-end media engineering pipeline under 5 minutes.
          </p>
        </div>

        {/* Scroll-guided Step Path */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, rotateY: -5 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", duration: 0.8, delay: i * 0.15 }}
                className="group relative bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-3xl p-6 flex flex-col justify-between transition-all hover:bg-white/[0.04] shadow-lg hover:shadow-2xl overflow-hidden"
              >
                {/* Corner light shine */}
                <div className={`absolute -top-12 -right-12 w-24 h-24 rounded-full bg-gradient-to-br ${step.color} opacity-5 group-hover:opacity-10 blur-xl transition-opacity`} />

                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${step.accent} border border-white/5`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white/90">{step.title}</h3>
                  <p className="text-xs text-white/50 leading-relaxed font-medium font-sans">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-6 font-mono text-[9px] text-white/20 uppercase tracking-widest font-bold border-t border-white/5 mt-6">
                  STAGE 0{i + 1}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Feature Showcase Grid (Bento Style) */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Advanced Research Agent */}
          <div className="md:col-span-2 bg-[#0a0a0c] border border-white/5 rounded-3xl p-8 relative overflow-hidden group shadow-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-3xl rounded-full" />
            <div className="flex flex-col md:flex-row gap-8 items-start h-full justify-between">
              <div className="space-y-4 max-w-md">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Deep Web Research Automation</h3>
                <p className="text-xs text-white/50 leading-relaxed font-sans font-medium">
                  We don't rely on static training datasets. When you prompt the agent, it dynamically spawns sub-agents to scour HN, repositories, or documentation links. Generating real up-to-date scripts loaded with deep tech arguments, exact dates, and contextual precision.
                </p>
              </div>
              <div className="w-full md:w-48 aspect-square rounded-2xl border border-white/5 bg-black/40 p-4 font-mono text-[10px] text-zinc-500 flex flex-col justify-between overflow-hidden">
                <div className="space-y-1">
                  <div className="text-indigo-400 font-bold">&gt; SPAWNING RESEARCHER</div>
                  <div>- Fetching HN top list...</div>
                  <div>- Parsing markdown files...</div>
                  <div className="text-white/30">- Found 3 references.</div>
                </div>
                <div className="text-[9px] text-emerald-400 animate-pulse font-extrabold">&gt; AGENT ONLINE</div>
              </div>
            </div>
          </div>

          {/* Card 2: Interactive Player Console */}
          <div className="bg-[#0a0a0c] border border-white/5 rounded-3xl p-8 relative overflow-hidden group shadow-xl">
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/5 blur-3xl rounded-full" />
            <div className="space-y-4 flex flex-col justify-between h-full">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Scrolling Interactive Transcripts</h3>
                <p className="text-xs text-white/50 leading-relaxed font-sans font-medium">
                  Track every sentence in real-time. Click any word or line to instantly seek and skip to that exact moment in the audio broadcast, syncing text-to-speech tracking flawlessly.
                </p>
              </div>
              <div className="pt-4 flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-ping" />
                <span className="text-[10px] font-mono tracking-wider font-extrabold text-white/30 uppercase">SEEK ENGAGED</span>
              </div>
            </div>
          </div>

          {/* Card 3: Stereo Production Quality */}
          <div className="bg-[#0a0a0c] border border-white/5 rounded-3xl p-8 relative overflow-hidden group shadow-xl">
            <div className="absolute top-0 left-0 w-48 h-48 bg-blue-500/5 blur-3xl rounded-full" />
            <div className="space-y-4 flex flex-col justify-between h-full">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Volume2 className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Dynamic Soundscapes</h3>
                <p className="text-xs text-white/50 leading-relaxed font-sans font-medium">
                  Hosts speak over atmospheric, procedural synth pads. Sound effects, crossfades, and stereo mixing are integrated natively into the generated radio streams.
                </p>
              </div>
              <div className="pt-4 flex items-center gap-2">
                <span className="text-[10px] font-mono text-zinc-500">MIXER STATE: OK</span>
              </div>
            </div>
          </div>

          {/* Card 4: One-Click Portability & Distribution */}
          <div className="md:col-span-2 bg-[#0a0a0c] border border-white/5 rounded-3xl p-8 relative overflow-hidden group shadow-xl">
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/5 blur-3xl rounded-full" />
            <div className="flex flex-col md:flex-row gap-8 items-start h-full justify-between">
              <div className="space-y-4 max-w-md">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Download className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Instant ZIP Portability & Cloud Sharing</h3>
                <p className="text-xs text-white/50 leading-relaxed font-sans font-medium">
                  Export your complete show as a bundle! Instantly package the stereo audio, high-resolution custom cover art, and timecoded show notes JSON. Or host the station directly using signed GCS storage URLs to share with friends.
                </p>
              </div>
              <div className="flex gap-2 self-center shrink-0">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col items-center gap-1.5 text-center">
                  <FileText className="w-6 h-6 text-emerald-400" />
                  <span className="text-[8px] font-bold text-white/40 font-mono">NOTES.JSON</span>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col items-center gap-1.5 text-center">
                  <Music className="w-6 h-6 text-blue-400" />
                  <span className="text-[8px] font-bold text-white/40 font-mono">SHOW.MP3</span>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col items-center gap-1.5 text-center">
                  <Layers className="w-6 h-6 text-pink-400" />
                  <span className="text-[8px] font-bold text-white/40 font-mono">COVER.PNG</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Direct Let's Get Started Callout Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="relative bg-gradient-to-tr from-blue-500/10 to-purple-500/10 border border-white/10 rounded-[3rem] p-12 md:p-20 overflow-hidden shadow-2xl space-y-8">
          {/* Inner mesh glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-4 relative z-10">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
              Ready to launch your <br className="hidden md:inline" />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-pink-500 bg-clip-text text-transparent">own talk radio station?</span>
            </h2>
            <p className="text-white/50 text-sm md:text-base max-w-xl mx-auto font-medium font-sans">
              Spawn autonomous agents to fetch data, write custom scripts, and mix atmospheric broadcasts instantly. Connect with Google Sign In to preserve your personal quota.
            </p>
          </div>

          <div className="flex justify-center relative z-10">
            <button
              onClick={onStart}
              className="px-10 py-5 bg-white text-black hover:bg-neutral-100 font-black tracking-wider uppercase text-sm rounded-2xl transition-all shadow-2xl hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-3"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer / Ownership / Docs */}
      <footer className="relative z-10 border-t border-white/5 bg-black py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Left Column: Creator and Branding */}
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2 text-white/90">
              <Radio className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-black tracking-widest uppercase">radio.agent</span>
            </div>
            <p className="text-xs text-white/40 leading-relaxed font-sans font-semibold">
              Designed & developed by <strong className="text-white/80 font-bold hover:text-white transition-colors">Sudheendra Sripada</strong>.
            </p>
            <p className="text-[10px] text-white/30 font-sans font-medium">
              © 2026 AI Talk Radio. Created and owned by Sudheendra Sripada. All rights reserved.
            </p>
          </div>

          {/* Right Column: Interactive Documentation Links */}
          <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-3">
            <button
              onClick={() => setActiveDoc('privacy')}
              className="text-xs text-white/50 hover:text-white font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-blue-400" />
              <span>Privacy Policy</span>
            </button>
            <button
              onClick={() => setActiveDoc('security')}
              className="text-xs text-white/50 hover:text-white font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Shield className="w-3.5 h-3.5 text-purple-400" />
              <span>Security Docs</span>
            </button>
            <button
              onClick={() => setActiveDoc('developer')}
              className="text-xs text-white/50 hover:text-white font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Terminal className="w-3.5 h-3.5 text-pink-400" />
              <span>Developer Docs</span>
            </button>
            <button
              onClick={() => setActiveDoc('user')}
              className="text-xs text-white/50 hover:text-white font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span>User Docs</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Premium Fullscreen Documentation Modal Drawers */}
      <AnimatePresence>
        {activeDoc && (
          <div 
            onClick={() => setActiveDoc(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 z-50 overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-zinc-950/90 border border-white/10 rounded-[2.5rem] p-8 md:p-10 space-y-6 shadow-[0_0_80px_rgba(0,0,0,0.9)] relative overflow-y-auto max-h-[85vh] text-left"
            >
              {/* Top Row with Header and Close */}
              <div className="flex justify-between items-center border-b border-white/5 pb-4 shrink-0">
                <div className="flex items-center gap-3">
                  {activeDoc === 'privacy' && <Lock className="w-6 h-6 text-blue-400" />}
                  {activeDoc === 'security' && <Shield className="w-6 h-6 text-purple-400" />}
                  {activeDoc === 'developer' && <Terminal className="w-6 h-6 text-pink-400" />}
                  {activeDoc === 'user' && <BookOpen className="w-6 h-6 text-emerald-400" />}
                  
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                    {activeDoc === 'privacy' && 'Privacy Policy & Data Security'}
                    {activeDoc === 'security' && 'Security & Trust Architecture'}
                    {activeDoc === 'developer' && 'Developer & Codebase Documentation'}
                    {activeDoc === 'user' && 'User Operation & Prompting Manual'}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveDoc(null)}
                  className="text-white/40 hover:text-white hover:bg-white/5 transition-all text-xs font-bold px-3 py-1.5 rounded-lg border border-white/5 cursor-pointer"
                >
                  Close
                </button>
              </div>

              {/* Document Contents */}
              <div className="space-y-6 overflow-y-auto pr-2 text-zinc-300 text-xs md:text-sm leading-relaxed font-sans font-medium">
                {activeDoc === 'privacy' && (
                  <div className="space-y-4">
                    <p>
                      This Privacy Policy outlines how the <strong>radio.agent</strong> platform collects, handles, stores, and protects user-authored parameters and metadata.
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">1. Google Identity Integration</h4>
                      <p>
                        We use Google OAuth (Firebase Authentication) to provision and enforce secure user accounts and manage daily quota thresholds. When you authenticate:
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-zinc-400">
                        <li>We fetch your verified email address, full name, and profile icon URL securely.</li>
                        <li>This data is processed locally and used exclusively inside authorized app views. It is never sold, shared, or compiled for targeted marketing purposes.</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">2. Transient Audio & Document Storage</h4>
                      <p>
                        When creating and publishing custom radio broadcasts:
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-zinc-400">
                        <li>Your prompt configurations and resulting structural outputs are cached in client-side IndexedDB databases (using LocalForage and ClientDb utilities) to preserve offline access.</li>
                        <li>Stereo MP3 feeds and high-resolution covers uploaded via signed URLs reside securely inside our Google Cloud Storage bucket. GCS objects are mapped via cryptographically signable, temporary sharing IDs.</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">3. Local Cookie Policy</h4>
                      <p>
                        Our platform uses standard client-side state markers and session parameters to bypass repeating welcome modals and manage transient user interactions. No persistent third-party advertiser trackers or cross-site tracking pixels are injected into your container.
                      </p>
                    </div>
                  </div>
                )}

                {activeDoc === 'security' && (
                  <div className="space-y-4">
                    <p>
                      The <strong>radio.agent</strong> ecosystem implements stringent, defense-in-depth protection standards to safeguard our infrastructure, secrets, and API scopes.
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">1. Server-Side Secret Isolation</h4>
                      <p>
                        To ensure zero exposure of private access tokens to end-user clients, all core AI operations, GCS interactions, and transcription pipelines are handled server-side.
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-zinc-400">
                        <li>Your private Google Gemini API key resides inside server environment files and is never exposed in client browser DevTools.</li>
                        <li>To verify key containment, all backend and client logs undergo automated regex scrubbing before compilation to strip keywords like <code>GEMINI_API_KEY</code>, <code>AIza</code> pattern signatures, or other system secrets.</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">2. Signed URL & Storage Security</h4>
                      <p>
                        Direct browser access to our raw GCS asset container is blocked by default. Instead, write-authorization occurs server-side, returning single-use, timed PUT signed URLs to let clients upload large binary streams safely.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">3. Sandbox Execution Isolation</h4>
                      <p>
                        Our background code interpreter and task managers execute exclusively inside transient container sandboxes. This prevents malicious prompts from compromising server-level host configurations or persistent databases.
                      </p>
                    </div>
                  </div>
                )}

                {activeDoc === 'developer' && (
                  <div className="space-y-4">
                    <p>
                      Our codebase is structured as a full-stack Node.js Express server integrated with a client-side React 19 single-page application powered by Vite.
                    </p>
                    <div className="space-y-3">
                      <h4 className="font-bold text-white text-sm">Core Engineering Pillars:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1.5">
                        <div className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-1">
                          <h5 className="font-bold text-blue-400 text-xs">Vite-Express Middleware</h5>
                          <p className="text-[11px] text-zinc-400">
                            Our server (<code>server.ts</code>) routes client API endpoints, then mounts Vite dev middleware in development, and serves compiled production files in production.
                          </p>
                        </div>
                        <div className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-1">
                          <h5 className="font-bold text-purple-400 text-xs">Antigravity Agent Pipelines</h5>
                          <p className="text-[11px] text-zinc-400">
                            Python sub-scripts (located in <code>/agent/skills</code>) execute sequential modules for web crawling, script writing, cover-art styling, and voice synthesis.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">Data Persistence and Syncing</h4>
                      <p>
                        Client metadata maps through IndexedDB interfaces (<code>/src/lib/clientDb.ts</code>), allowing rapid lookups of local user archives. If published globally, indices sync metadata fields directly with cloud-hosted backends.
                      </p>
                    </div>
                  </div>
                )}

                {activeDoc === 'user' && (
                  <div className="space-y-4">
                    <p>
                      Curating and broadcasting customized high-fidelity radio stations is extremely straightforward on the <strong>radio.agent</strong> console.
                    </p>
                    <div className="space-y-3">
                      <h4 className="font-bold text-white text-sm">How to operate the console:</h4>
                      <ol className="list-decimal pl-5 space-y-2 text-zinc-400 font-sans">
                        <li>
                          <strong className="text-white">Authenticate First:</strong> Log in using your Google account to authorize your daily allowance quota (default limit is 3 custom shows per day).
                        </li>
                        <li>
                          <strong className="text-white">Input Prompt Parameters:</strong> Write a custom topic. Be specific! If you want an HN roundup, specify "Daily Hacker Bites". If you want research, add direct URLs.
                        </li>
                        <li>
                          <strong className="text-white">Configure Length and Mood:</strong> Select target broadcast durations (3, 5, 10, or 15 minutes) and choose specific mood presets.
                        </li>
                        <li>
                          <strong className="text-white">Review real-time steps:</strong> Track agent-logs inside our custom console as it completes script-writing, cover design, and vocal mixes.
                        </li>
                        <li>
                          <strong className="text-white">Interact with Playback:</strong> In player mode, tap any transcript line to jump to that timestamp instantly, download files as a portable ZIP, or share links globally.
                        </li>
                      </ol>
                    </div>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] text-zinc-500 font-mono shrink-0">
                <span>STATION ID: {activeDoc?.toUpperCase()}</span>
                <span>OWNER: SUDHEENDRA SRIPADA</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
