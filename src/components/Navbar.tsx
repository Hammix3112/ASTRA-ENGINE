import { Activity, Sparkles, Volume2, VolumeX, Compass } from 'lucide-react';
import { useState } from 'react';
import { cosmicAudio } from '../utils/audioSynthesizer';

interface NavbarProps {
  onOpenPortal: () => void;
}

export function Navbar({ onOpenPortal }: NavbarProps) {
  const [soundActive, setSoundActive] = useState(false);

  const toggleSound = () => {
    const isPlaying = cosmicAudio.toggle();
    setSoundActive(isPlaying);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-4">
      <nav className="max-w-7xl mx-auto glass-nav rounded-2xl px-6 py-3.5 flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-300">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.5)] flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg tracking-tighter uppercase text-white">
              ASTRA ENGINE
            </span>
            <span className="font-mono-tech text-[9px] text-blue-300/70 tracking-widest uppercase -mt-1">
              SYSTEMS 4.0
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-mono-tech text-xs tracking-widest text-white/70">
          <a href="#features" className="hover:text-white transition-colors flex items-center gap-1.5 py-1">
            <Compass className="w-3.5 h-3.5 text-blue-400" />
            <span>SYSTEMS</span>
          </a>
          <a href="#stats" className="hover:text-white transition-colors py-1">
            <span>TELEMETRY</span>
          </a>
          <a href="#sandbox" className="hover:text-white transition-colors flex items-center gap-1.5 py-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span>3D SIMULATOR</span>
          </a>
          <a href="#cta" className="hover:text-white transition-colors py-1">
            <span>PROTOCOL</span>
          </a>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-3">
          {/* Ambient Soundscape Synthesizer Toggle */}
          <button
            onClick={toggleSound}
            title={soundActive ? "Mute Cosmic Soundscape" : "Enable Ambient Cosmic Soundscape"}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono-tech transition-all duration-300 ${
              soundActive
                ? 'bg-purple-500/20 border-purple-400/50 text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/30'
            }`}
          >
            {soundActive ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                <span className="hidden sm:inline text-[10px] tracking-wider">SYNTH ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="hidden sm:inline text-[10px] tracking-wider">SYNTH OFF</span>
              </>
            )}
          </button>

          {/* Node Active Badge */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-mono-tech">
            <Activity className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span className="text-[10px] tracking-wider">NODE_01: ONLINE</span>
          </div>

          {/* Primary Launch Console Button */}
          <button
            onClick={onOpenPortal}
            className="px-5 py-2 rounded-full border border-white/20 backdrop-blur-md hover:bg-white/10 text-xs font-mono-tech font-semibold text-white tracking-wider transition-all duration-300 active:scale-95 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:border-white/40"
          >
            LAUNCH CONSOLE
          </button>
        </div>
      </nav>
    </header>
  );
}
