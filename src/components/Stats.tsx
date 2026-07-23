import { motion, useInView } from 'motion/react';
import { Activity, ShieldAlert, Sparkles, Trophy, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface MetricItem {
  id: string;
  label: string;
  targetValue: number;
  suffix: string;
  decimals?: number;
  change: string;
  subtext: string;
}

const metricsData: MetricItem[] = [
  {
    id: 'lightyears',
    label: 'COSMIC DISTANCE MAPPED',
    targetValue: 10.4,
    suffix: 'M LIGHT YRS',
    decimals: 1,
    change: '+3.2% THIS MONTH',
    subtext: '450 Deep Space Array Telescopes',
  },
  {
    id: 'precision',
    label: 'QUANTUM PREDICTION',
    targetValue: 99.988,
    suffix: '%',
    decimals: 3,
    change: 'ZERO-MARGIN ERROR',
    subtext: 'Validated by CERN & NASA datasets',
  },
  {
    id: 'pflops',
    label: 'ORBITAL COMPUTE POWER',
    targetValue: 14.8,
    suffix: 'PFLOPS',
    decimals: 1,
    change: 'HYPER-SCALED CLUSTER',
    subtext: '2,048 Orbital Quantum Cores',
  },
  {
    id: 'latency',
    label: 'SUB-LIGHT TRANSMISSION',
    targetValue: 0.042,
    suffix: 'ms',
    decimals: 3,
    change: 'QUANTUM ENTANGLED',
    subtext: 'Zero attenuation across vacuum',
  },
];

export function Stats() {
  return (
    <section id="stats" className="relative py-28 px-4 sm:px-8 max-w-7xl mx-auto z-10 pointer-events-auto">
      {/* Background Volumetric Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-mono-tech tracking-widest mb-4 backdrop-blur-sm">
          <Activity className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
          <span>LIVE QUANTUM TELEMETRY</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40">
          PROVEN ORBITAL SCALE
        </h2>
        <p className="font-sans text-white/60 text-base sm:text-lg font-light leading-relaxed">
          Real-time metrics verified across active orbital nodes and deep space relays around the solar system.
        </p>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {metricsData.map((item, idx) => (
          <CounterCard key={item.id} metric={item} index={idx} />
        ))}
      </div>

      {/* Live System Status Ticker */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-16 glass-card rounded-2xl p-6 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
          </div>
          <div>
            <span className="font-display text-sm font-bold text-white block tracking-wide">
              SYSTEM INTEGRITY: 100% NOMINAL
            </span>
            <span className="font-mono-tech text-xs text-slate-400">
              All 450 deep space arrays synchronized with zero orbital drift detected.
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6 font-mono-tech text-xs">
          <div className="flex items-center gap-2 text-cyan-300 bg-cyan-950/60 px-3.5 py-2 rounded-xl border border-cyan-500/30">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span>PING: 12ms</span>
          </div>
          <div className="flex items-center gap-2 text-purple-300 bg-purple-950/60 px-3.5 py-2 rounded-xl border border-purple-500/30">
            <Trophy className="w-4 h-4 text-purple-400" />
            <span>ENCRYPTION: RSA-8192</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function CounterCard({ metric, index }: { metric: MetricItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [currentVal, setCurrentVal] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2s smooth counter
    const startTime = performance.now();

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // EaseOutQuart
      const easedProgress = 1 - Math.pow(1 - progress, 4);

      const nextVal = easedProgress * metric.targetValue;
      setCurrentVal(nextVal);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, metric.targetValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-cyan-400/50 flex flex-col justify-between relative group"
    >
      <div>
        {/* Label */}
        <span className="font-mono-tech text-[11px] text-cyan-400/90 tracking-widest uppercase block mb-3 font-semibold">
          {metric.label}
        </span>

        {/* Big Number Display */}
        <div className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2 flex items-baseline gap-1">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-purple-200">
            {currentVal.toFixed(metric.decimals ?? 0)}
          </span>
          <span className="text-xl sm:text-2xl text-cyan-400 font-mono-tech">
            {metric.suffix}
          </span>
        </div>

        {/* Change Badge */}
        <span className="inline-block font-mono-tech text-[10px] px-2.5 py-1 rounded-md bg-purple-950/60 border border-purple-500/30 text-purple-300 font-semibold mb-6">
          {metric.change}
        </span>
      </div>

      {/* Subtext Footer */}
      <p className="font-sans text-xs text-slate-400 font-light pt-4 border-t border-white/10">
        {metric.subtext}
      </p>
    </motion.div>
  );
}
