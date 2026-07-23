import { motion } from 'motion/react';
import { Sliders, Sparkles, Flame, Orbit, RefreshCw, Zap } from 'lucide-react';
import { useState } from 'react';
import confetti from 'canvas-confetti';
import { cosmicAudio } from '../utils/audioSynthesizer';

interface CosmicSandboxProps {
  onWarpEffect: () => void;
}

export function CosmicSandbox({ onWarpEffect }: CosmicSandboxProps) {
  const [gravity, setGravity] = useState(1.0);
  const [starSpeed, setStarSpeed] = useState(1.5);
  const [auraColor, setAuraColor] = useState('cyan');
  const [isWarping, setIsWarping] = useState(false);

  const handleWarpTrigger = () => {
    setIsWarping(true);
    cosmicAudio.playPulse();

    // Trigger full screen cosmic particle explosion
    confetti({
      particleCount: 120,
      spread: 360,
      startVelocity: 45,
      origin: { x: 0.5, y: 0.5 },
      colors: auraColor === 'cyan' ? ['#06b6d4', '#38bdf8', '#ffffff'] : ['#a855f7', '#ec4899', '#f43f5e'],
      scalar: 1.2,
    });

    onWarpEffect();

    setTimeout(() => {
      setIsWarping(false);
    }, 1200);
  };

  return (
    <section id="sandbox" className="relative py-28 px-4 sm:px-8 max-w-7xl mx-auto z-10 pointer-events-auto">
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-purple-500/30 relative overflow-hidden shadow-2xl">
        {/* Background Radial Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-mono-tech tracking-widest mb-3">
              <Sliders className="w-3.5 h-3.5 text-purple-400" />
              <span>3D SIMULATOR CONTROLS</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
              COSMIC ENVIRONMENT SIMULATOR
            </h2>
            <p className="font-sans text-slate-300 text-sm sm:text-base font-light mt-1">
              Manipulate space-time gravity tensors and star rotation speeds in real time.
            </p>
          </div>

          <button
            onClick={handleWarpTrigger}
            disabled={isWarping}
            className={`px-8 py-4 rounded-2xl font-mono-tech text-sm font-bold text-white shadow-2xl flex items-center gap-3 transition-all duration-300 active:scale-95 ${
              isWarping
                ? 'bg-purple-800 animate-pulse border border-purple-400'
                : 'bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-500 hover:shadow-[0_0_40px_rgba(236,72,153,0.6)] hover:scale-[1.02]'
            }`}
          >
            <Flame className="w-5 h-5 text-yellow-300 animate-bounce" />
            <span>{isWarping ? 'WARP DRIVE ENGAGED...' : 'TRIGGER SUPERNOVA WARP'}</span>
          </button>
        </div>

        {/* Control Sliders & Interactive Toggles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          {/* Slider 1: Orbital Gravity */}
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono-tech text-xs text-cyan-300 font-semibold uppercase tracking-wider flex items-center gap-2">
                <Orbit className="w-4 h-4 text-cyan-400" />
                GRAVITATIONAL FORCE
              </span>
              <span className="font-mono-tech text-xs text-white bg-cyan-950/80 px-2.5 py-1 rounded border border-cyan-500/30">
                {gravity.toFixed(1)} G
              </span>
            </div>
            <input
              type="range"
              min="0.1"
              max="3.0"
              step="0.1"
              value={gravity}
              onChange={(e) => setGravity(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <p className="font-sans text-xs text-slate-400 mt-3 font-light">
              Controls particle attraction pull and orbital velocity harmonics.
            </p>
          </div>

          {/* Slider 2: Star Rotation Velocity */}
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono-tech text-xs text-purple-300 font-semibold uppercase tracking-wider flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-purple-400" />
                GALAXY SPIN RATE
              </span>
              <span className="font-mono-tech text-xs text-white bg-purple-950/80 px-2.5 py-1 rounded border border-purple-500/30">
                {starSpeed.toFixed(1)}x
              </span>
            </div>
            <input
              type="range"
              min="0.2"
              max="4.0"
              step="0.2"
              value={starSpeed}
              onChange={(e) => setStarSpeed(parseFloat(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <p className="font-sans text-xs text-slate-400 mt-3 font-light">
              Adjusts spiral galaxy arm rotation speed across 11,000 star particles.
            </p>
          </div>

          {/* Color Spectrum Selector */}
          <div className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
            <span className="font-mono-tech text-xs text-pink-300 font-semibold uppercase tracking-wider flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-pink-400" />
              NEBULA EMISSION SPECTRUM
            </span>
            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => setAuraColor('cyan')}
                className={`py-3 rounded-xl border font-mono-tech text-xs transition-all ${
                  auraColor === 'cyan'
                    ? 'bg-cyan-500/30 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                    : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                CYAN
              </button>
              <button
                onClick={() => setAuraColor('purple')}
                className={`py-3 rounded-xl border font-mono-tech text-xs transition-all ${
                  auraColor === 'purple'
                    ? 'bg-purple-500/30 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                    : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                VIOLET
              </button>
              <button
                onClick={() => setAuraColor('magenta')}
                className={`py-3 rounded-xl border font-mono-tech text-xs transition-all ${
                  auraColor === 'magenta'
                    ? 'bg-pink-500/30 border-pink-400 text-white shadow-[0_0_15px_rgba(236,72,153,0.4)]'
                    : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                PINK
              </button>
              <button
                onClick={() => setAuraColor('emerald')}
                className={`py-3 rounded-xl border font-mono-tech text-xs transition-all ${
                  auraColor === 'emerald'
                    ? 'bg-emerald-500/30 border-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                    : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                GREEN
              </button>
            </div>
            <p className="font-sans text-xs text-slate-400 mt-3 font-light">
              Sets active radiation glow tint across volumetric space nebulae.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
