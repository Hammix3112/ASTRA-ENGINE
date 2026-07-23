import { motion } from 'motion/react';
import { Cpu, Lock, Radio, Sparkles, Terminal, Waypoints, Zap } from 'lucide-react';
import { useState } from 'react';

interface FeatureCardData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Cpu;
  badge: string;
  metrics: string;
}

const features: FeatureCardData[] = [
  {
    id: 'quantum-mapping',
    title: 'Neural Star Mapping',
    subtitle: 'HYPER-DIMENSIONAL SPATIAL COMPUTING',
    description: 'Process billions of light-year coordinates per second using spatial tensor clusters and real-time gravitational lensing algorithms.',
    icon: Waypoints,
    badge: '10.8 PFLOPS',
    metrics: 'MATRIX LATENCY < 0.04ms',
  },
  {
    id: 'warp-engine',
    title: 'Gravitational Warp Core',
    subtitle: 'SUB-LIGHT TRANSMISSION PROTOCOL',
    description: 'Zero-loss telemetry stream across galaxy sectors with quantum entangled encryption and self-healing data packet routing.',
    icon: Radio,
    badge: 'ZERO-PACKET LOSS',
    metrics: 'BANDWIDTH: 1.2 YOTTABYTES',
  },
  {
    id: 'autonomous-sensing',
    title: 'Cosmic Anomaly AI',
    subtitle: 'AUTONOMOUS DEEP SPACE PREDICTION',
    description: 'Machine intelligence trained on cosmic radiation signatures to detect dark matter fluctuations and solar storm flares before impact.',
    icon: Cpu,
    badge: 'AI MODEL v9.4',
    metrics: 'ACCURACY: 99.988%',
  },
];

export function Features() {
  const [activeTab, setActiveTab] = useState<string>('quantum-mapping');
  const [signalValue, setSignalValue] = useState<number>(88);

  return (
    <section id="features" className="relative py-28 px-4 sm:px-8 max-w-7xl mx-auto z-10 pointer-events-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-mono-tech tracking-widest mb-4 backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>CORE SYSTEMS ARCHITECTURE</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40">
          POWERED BY QUANTUM INTELLIGENCE
        </h2>
        <p className="font-sans text-white/60 text-base sm:text-lg font-light leading-relaxed">
          Engineered to withstand the extreme throughput demands of interplanetary data telemetry and deep galaxy exploration.
        </p>
      </div>

      {/* Feature Cards Grid with 3D Mouse Tilt */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((item, idx) => (
          <TiltFeatureCard
            key={item.id}
            feature={item}
            index={idx}
            isActive={activeTab === item.id}
            onSelect={() => setActiveTab(item.id)}
          />
        ))}
      </div>

      {/* Interactive Feature Terminal / Deep Dive Drawer */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-16 glass-card rounded-3xl p-6 sm:p-8 border border-cyan-500/20 shadow-2xl relative overflow-hidden"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white tracking-wide uppercase">
                SYSTEM DIAGNOSTIC CONSOLE
              </h3>
              <p className="font-mono-tech text-xs text-slate-400">
                ACTIVE PROFILE: {activeTab.toUpperCase()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="font-mono-tech text-xs text-cyan-300 bg-cyan-950/60 px-4 py-2 rounded-xl border border-cyan-500/30 flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>SIGNAL HARMONICS: {signalValue}%</span>
            </div>
            <button
              onClick={() => setSignalValue((prev) => (prev >= 98 ? 75 : prev + 5))}
              className="px-4 py-2 rounded-xl bg-purple-600/30 border border-purple-400/40 hover:bg-purple-600/50 text-xs font-mono-tech text-purple-200 transition-colors"
            >
              CALIBRATE
            </button>
          </div>
        </div>

        {/* Live Code/Telemetry Visualizer Stream */}
        <div className="mt-6 font-mono-tech text-xs text-slate-300 bg-[#050714]/80 p-5 rounded-2xl border border-white/5 space-y-2 overflow-x-auto">
          <div className="flex items-center justify-between text-slate-500 text-[11px] pb-2 border-b border-white/5">
            <span>[LOG_STREAM_009412]</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              REALTIME_FEED
            </span>
          </div>
          <p className="text-cyan-300">&gt; INITIALIZING ORBITAL TENSOR NETWORK... [DONE]</p>
          <p className="text-purple-300">&gt; FETCHING DARK MATTER DENSITY VECTOR: {Math.sin(signalValue) * 4.2 + 12.8} T-UNITS</p>
          <p className="text-slate-300">&gt; QUANTUM CIPHER KEY: 0x8F9A4B2... VERIFIED WITH 0 LATENCY DROPS</p>
          <p className="text-cyan-400">&gt; STATUS: ALL 14 DEEP SPACE RELAY STATIONS OPERATIONAL</p>
        </div>
      </motion.div>
    </section>
  );
}

function TiltFeatureCard({
  feature,
  index,
  isActive,
  onSelect,
}: {
  feature: FeatureCardData;
  index: number;
  isActive: boolean;
  onSelect: () => void;
}) {
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rY = ((x - centerX) / centerX) * 12; // Rotate max 12 deg
    const rX = -((y - centerY) / centerY) * 12;

    setRotX(rX);
    setRotY(rY);
  };

  const handleMouseLeave = () => {
    setRotX(0);
    setRotY(0);
  };

  const IconComp = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      style={{
        perspective: 1000,
      }}
    >
      <div
        onClick={onSelect}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1, 1, 1)`,
          transition: 'transform 0.15s ease-out',
        }}
        className={`glass-card glass-card-hover rounded-3xl p-8 border cursor-pointer relative group overflow-hidden ${
          isActive
            ? 'border-cyan-400/60 shadow-[0_0_30px_rgba(6,182,212,0.25)] bg-slate-900/80'
            : 'border-white/10 hover:border-purple-400/40'
        }`}
      >
        {/* Top Glow Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all" />

        {/* Badge & Icon Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-600/30 border border-cyan-400/30 text-cyan-300 group-hover:scale-110 group-hover:text-cyan-200 transition-all duration-300">
            <IconComp className="w-6 h-6" />
          </div>
          <span className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-semibold tracking-wider">
            {feature.badge}
          </span>
        </div>

        {/* Subtitle & Title */}
        <span className="font-mono-tech text-[11px] text-purple-400 tracking-widest uppercase block mb-1">
          {feature.subtitle}
        </span>
        <h3 className="font-display text-2xl font-bold text-white mb-4 tracking-tight group-hover:text-cyan-200 transition-colors">
          {feature.title}
        </h3>

        {/* Description */}
        <p className="font-sans text-slate-300/90 text-sm font-light leading-relaxed mb-8">
          {feature.description}
        </p>

        {/* Bottom Metrics Pill */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono-tech text-xs text-slate-400">
          <span>{feature.metrics}</span>
          <Lock className="w-3.5 h-3.5 text-cyan-400/70" />
        </div>
      </div>
    </motion.div>
  );
}
