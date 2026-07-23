import { motion } from 'motion/react';
import { ArrowRight, Compass, Globe, Orbit, ShieldCheck, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CelestialTarget } from '../types';
import { cosmicAudio } from '../utils/audioSynthesizer';

interface HeroProps {
  activeTarget: CelestialTarget;
  onSelectTarget: (target: CelestialTarget) => void;
  onOpenPortal: () => void;
}

export function Hero({ activeTarget, onSelectTarget, onOpenPortal }: HeroProps) {
  const triggerCosmicBurst = () => {
    cosmicAudio.playPulse();
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#a855f7', '#ec4899', '#38bdf8'],
      ticks: 200,
      gravity: 0.8,
      scalar: 1.1,
    });
    onOpenPortal();
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-4 sm:px-8 flex flex-col justify-between max-w-7xl mx-auto z-10 pointer-events-auto">
      {/* Top Main Hero Text Block */}
      <div className="flex flex-col items-center text-center max-w-4xl mx-auto my-auto pt-8">
        {/* Status Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 mb-8 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[11px] font-mono-tech tracking-[0.25em] uppercase backdrop-blur-sm shadow-[0_0_20px_rgba(59,130,246,0.2)]"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
          </span>
          <span>NEXT GENERATION SPACE INTELLIGENCE</span>
          <ShieldCheck className="w-3.5 h-3.5 text-blue-400 ml-1" />
        </motion.div>

        {/* Large Cinematic Display Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-display text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] uppercase mb-6"
        >
          <span className="block bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/30">
            ARCHITECT THE
          </span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40 text-glow-purple">
            COSMIC FRONTIER
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-sans text-base sm:text-xl text-white/60 max-w-2xl font-light leading-relaxed mb-10"
        >
          Unified operating system for deep-space infrastructure. Autonomous navigation, quantum-synced telemetry, and neural cluster management at your fingertips.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto mb-16"
        >
          <button
            onClick={triggerCosmicBurst}
            className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-full shadow-[0_0_30px_rgba(255,255,255,0.35)] hover:scale-105 active:scale-95 transition-all duration-300 font-mono-tech text-xs tracking-wider flex items-center justify-center gap-2.5"
          >
            <Zap className="w-4 h-4 text-black" />
            <span>INITIALIZE CORE</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>

          <a
            href="#features"
            className="w-full sm:w-auto px-8 py-4 border border-white/20 rounded-full font-bold backdrop-blur-md hover:bg-white/10 transition-all duration-300 font-mono-tech text-xs tracking-wider text-white flex items-center justify-center gap-2"
          >
            <Compass className="w-4 h-4 text-blue-400" />
            <span>VIEW SPECS</span>
          </a>
        </motion.div>
      </div>

      {/* Bottom Interactive 3D Camera Inspector Controls Bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
        className="w-full max-w-3xl mx-auto glass-card rounded-2xl p-2 sm:p-3 border border-white/10 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-2 px-3 text-[11px] font-mono-tech text-cyan-300/80 uppercase tracking-widest">
          <span>3D TELEMETRY FOCUS:</span>
          <span className="text-purple-400 animate-pulse">ACTIVE CAMERA RIG</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono-tech text-xs">
          <button
            onClick={() => onSelectTarget('galaxy')}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl transition-all duration-300 ${
              activeTarget === 'galaxy'
                ? 'bg-gradient-to-r from-cyan-500/30 to-purple-600/40 border border-cyan-400/60 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                : 'bg-slate-900/50 border border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Orbit className="w-3.5 h-3.5 text-cyan-400" />
            <span>SPIRAL CORE</span>
          </button>

          <button
            onClick={() => onSelectTarget('planet')}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl transition-all duration-300 ${
              activeTarget === 'planet'
                ? 'bg-gradient-to-r from-cyan-500/30 to-purple-600/40 border border-cyan-400/60 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                : 'bg-slate-900/50 border border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-purple-400" />
            <span>EXO-PLANET</span>
          </button>

          <button
            onClick={() => onSelectTarget('belt')}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl transition-all duration-300 ${
              activeTarget === 'belt'
                ? 'bg-gradient-to-r from-cyan-500/30 to-purple-600/40 border border-cyan-400/60 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                : 'bg-slate-900/50 border border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-pink-400" />
            <span>ASTEROID BELT</span>
          </button>

          <button
            onClick={() => onSelectTarget('station')}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl transition-all duration-300 ${
              activeTarget === 'station'
                ? 'bg-gradient-to-r from-cyan-500/30 to-purple-600/40 border border-cyan-400/60 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                : 'bg-slate-900/50 border border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>DEEP NODE</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
