import { Sparkles, Terminal, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Footer() {
  const [utcTime, setUtcTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative z-10 border-t border-white/10 glass-nav py-12 px-4 sm:px-8 pointer-events-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand & Subtitle */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-600/30 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-lg tracking-wider text-white">
              ASTRAEA OS
            </span>
          </div>
          <p className="font-mono-tech text-xs text-slate-400">
            Next-Generation Deep Space Operating System
          </p>
        </div>

        {/* System Coordinates & UTC Live Clock */}
        <div className="font-mono-tech text-xs text-slate-400/80 flex flex-col items-center md:items-end gap-1">
          <div className="flex items-center gap-2 text-cyan-400">
            <Terminal className="w-3.5 h-3.5" />
            <span>TIMESTAMP: {utcTime}</span>
          </div>
          <span className="text-slate-500">
            NODE_STATION: ALPHA-SECTOR-9 // 0x482F
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-[11px] text-slate-500">
        <span>&copy; 2026 ASTRAEA COSMIC INTELLIGENCE. ALL RIGHTS RESERVED.</span>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-cyan-300 transition-colors">SECURITY PROTOCOLS</a>
          <a href="#" className="hover:text-cyan-300 transition-colors">ORBITAL API</a>
          <a href="#" className="hover:text-cyan-300 transition-colors">DEEP SPACE TERMS</a>
        </div>
      </div>
    </footer>
  );
}
