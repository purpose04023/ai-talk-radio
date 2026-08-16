import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Radio, Sparkles, Play, Shield, Terminal, ArrowRight, User, Key, Globe, FileText, 
  Layers, Volume2, Music, Cpu, MessageSquare, Download, Share2, HelpCircle, Lock, BookOpen,
  Scale, ShieldAlert, CheckCircle2, AlertCircle, Mail, MapPin, ExternalLink
} from 'lucide-react';
import NanoBananaLogo from './NanoBananaLogo';

interface LandingPageProps {
  onStart: () => void;
  onOpenPrivacyNotice?: () => void;
  onOpenTerms?: () => void;
  onOpenDataRights?: () => void;
}

export default function LandingPage({ onStart, onOpenPrivacyNotice, onOpenTerms, onOpenDataRights }: LandingPageProps) {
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

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 py-20 overflow-hidden">
        {/* Background glow elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-zinc-300 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Autonomous AI Radio Network</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] text-emerald-400 font-mono">DPDP Act (India) Compliant</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.08] uppercase"
          >
            Curate Autonomous <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              AI Radio Stations
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Transform raw ideas, code repos, and articles into studio-grade voice-acted radio broadcasts. Powered by Gemini agents, neural speech, and live ambient mixing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={onStart}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm flex items-center gap-3 shadow-[0_0_40px_rgba(37,99,235,0.4)] hover:shadow-[0_0_60px_rgba(37,99,235,0.6)] transition-all cursor-pointer group"
            >
              <span>Launch Studio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onOpenPrivacyNotice ? onOpenPrivacyNotice() : setActiveDoc('privacy')}
              className="px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white font-semibold text-sm border border-white/10 transition-all cursor-pointer flex items-center gap-2"
            >
              <Scale className="w-4 h-4 text-blue-400" />
              <span>DPDP Privacy Notice</span>
            </button>
          </motion.div>
        </div>

        {/* 3D Interactive Card Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="w-full max-w-3xl mt-16 z-10"
        >
          <div
            ref={tiltCardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              boxShadow: `${shadowX}px ${shadowY}px 50px rgba(0, 0, 0, 0.6)`
            }}
            className="p-6 md:p-8 rounded-[2.5rem] bg-zinc-950/80 border border-white/15 backdrop-blur-2xl transition-all duration-150 ease-out"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight text-white">Live Broadcast Synthesizer</h3>
                  <p className="text-[11px] text-zinc-400 font-mono">STATION // AI-RADIO-01</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[11px] font-mono uppercase text-emerald-400 font-bold">Online</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase font-mono tracking-wider">Research Pipeline</span>
                <p className="text-xs font-bold text-zinc-200">Autonomous Web Scraping</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase font-mono tracking-wider">Acoustic Engine</span>
                <p className="text-xs font-bold text-zinc-200">Neural TTS & Dynamic Beds</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase font-mono tracking-wider">Data Governance</span>
                <p className="text-xs font-bold text-emerald-400">DPDP Act (India) 2023</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="relative z-10 py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white">
            How radio.agent Works
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            From initial research scraping to synthesized audio streaming in four streamlined steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-3xl bg-zinc-950/60 border border-white/10 hover:border-white/20 transition-all space-y-4 text-left"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">{step.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-medium">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer / Ownership / DPDP Compliance & Grievance Contact */}
      <footer className="relative z-10 border-t border-white/10 bg-black/90 py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: Branding & Creator */}
            <div className="space-y-3 text-left">
              <div className="flex items-center gap-2 text-white">
                <Radio className="w-5 h-5 text-blue-400" />
                <span className="text-sm font-black tracking-widest uppercase">radio.agent</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                Autonomous AI radio broadcast network. Designed & developed by <strong className="text-white">Sudheendra Sripada</strong>.
              </p>
              <div className="pt-2">
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full inline-block">
                  DPDP Act (India) 2023 Compliant
                </span>
              </div>
            </div>

            {/* Column 2: Data Principal Rights & Privacy Notice */}
            <div className="space-y-3 text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-blue-400" />
                <span>Privacy & Data Governance</span>
              </h4>
              <ul className="space-y-2 text-xs text-zinc-400 font-medium">
                <li>
                  <button
                    onClick={() => onOpenPrivacyNotice ? onOpenPrivacyNotice() : setActiveDoc('privacy')}
                    className="hover:text-blue-400 transition-colors text-left flex items-center gap-1.5 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5 text-blue-400" />
                    <span>Privacy Notice (Section 5 DPDP Act)</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenTerms ? onOpenTerms() : setActiveDoc('privacy')}
                    className="hover:text-blue-400 transition-colors text-left flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-purple-400" />
                    <span>Terms of Service & Data Duties (Sec 15)</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenDataRights ? onOpenDataRights() : setActiveDoc('privacy')}
                    className="hover:text-emerald-400 transition-colors text-left flex items-center gap-1.5 cursor-pointer text-emerald-300 font-semibold"
                  >
                    <ShieldAlert className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Data Principal Rights Portal (DSR/DPR)</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveDoc('security')}
                    className="hover:text-white transition-colors text-left flex items-center gap-1.5 cursor-pointer"
                  >
                    <Shield className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Security Architecture & Breach Policy</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Grievance Redressal Contact (Statutory DPDP Requirement) */}
            <div className="space-y-3 text-left bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>Grievance Redressal Officer</span>
              </h4>
              <div className="space-y-1.5 text-[11px] text-zinc-300 font-mono">
                <div><strong>Officer:</strong> Sudheendra Sripada</div>
                <div><strong>Designation:</strong> Grievance Redressal & DPO</div>
                <div><strong>Email:</strong> <a href="mailto:privacy@radio.agent" className="text-blue-400 hover:underline">privacy@radio.agent</a></div>
                <div><strong>Address:</strong> Bangalore, Karnataka, India</div>
                <div><strong>SLA:</strong> 30-day statutory response window</div>
              </div>
              <p className="text-[10px] text-zinc-500">
                Data Principals may escalate unresolved grievances to the Data Protection Board of India.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500 font-mono">
            <span>© 2026 AI Talk Radio. Owned by Sudheendra Sripada. All rights reserved.</span>
            <span>GOVERNED UNDER DPDP ACT (INDIA) 2023 // NOTICE VERSION: 2026.1</span>
          </div>
        </div>
      </footer>

      {/* Fullscreen Documentation Modal Drawers */}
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
                    {activeDoc === 'privacy' && 'Privacy Policy & DPDP Notice'}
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
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
                      <span><strong>[PENDING LEGAL REVIEW]:</strong> Compliant with Section 5 of DPDP Act 2023.</span>
                    </div>

                    <p>
                      This Privacy Notice outlines how <strong>radio.agent</strong> collects, handles, stores, and protects personal data in compliance with the <strong>Digital Personal Data Protection Act, 2023 (DPDP Act, India)</strong>.
                    </p>

                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">1. Google Identity Integration</h4>
                      <p>
                        We use Google OAuth (Firebase Authentication) to provision accounts and enforce daily quotas (3 shows/day). We fetch your verified email, full name, profile picture, and UID. This data is never sold or rented.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">2. Storage & Cloud Sharing</h4>
                      <p>
                        Broadcast configurations and audio outputs reside in client-side IndexedDB databases. Shared broadcasts are hosted on encrypted Google Cloud Storage buckets upon explicit user action.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">3. Grievance Redressal</h4>
                      <p>
                        Contact our Grievance Officer at <strong>privacy@radio.agent</strong> (Sudheendra Sripada). Maximum turnaround: 30 days.
                      </p>
                    </div>
                  </div>
                )}

                {activeDoc === 'security' && (
                  <div className="space-y-4">
                    <p>
                      The <strong>radio.agent</strong> ecosystem implements defense-in-depth protection standards in accordance with Section 8(5) of the DPDP Act 2023.
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">1. Server-Side Secret Isolation</h4>
                      <p>
                        Google Gemini API keys and cloud storage secrets reside exclusively in server environment variables and are never exposed to client browsers.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">2. Signed URL & Storage Security</h4>
                      <p>
                        Direct browser access to raw GCS asset containers is restricted. Single-use, timed PUT signed URLs are used for secure uploads.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-sm">3. Breach Incident Response</h4>
                      <p>
                        Our response protocol mandates statutory notification to the Data Protection Board of India within 72 hours under Section 8(6).
                      </p>
                    </div>
                  </div>
                )}

                {activeDoc === 'developer' && (
                  <div className="space-y-4">
                    <p>
                      Full-stack Node.js Express server integrated with React 19 single-page application and Antigravity Agent skills.
                    </p>
                  </div>
                )}

                {activeDoc === 'user' && (
                  <div className="space-y-4">
                    <p>
                      Authenticate with Google, input your broadcast prompt, review per-purpose consent, and synthesize voice broadcasts in real-time.
                    </p>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] text-zinc-500 font-mono shrink-0">
                <span>STATION ID: {activeDoc?.toUpperCase()}</span>
                <span>GRIEVANCE OFFICER: SUDHEENDRA SRIPADA</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
