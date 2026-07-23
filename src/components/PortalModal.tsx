import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ShieldAlert, Sparkles, X, Zap, Cpu, Compass } from 'lucide-react';
import { useState } from 'react';
import { cosmicAudio } from '../utils/audioSynthesizer';

interface PortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PortalModal({ isOpen, onClose }: PortalModalProps) {
  const [step, setStep] = useState<'select' | 'launching' | 'ready'>('select');
  const [selectedNode, setSelectedNode] = useState('ALPHA-1');

  const handleLaunch = () => {
    cosmicAudio.playPulse();
    setStep('launching');
    setTimeout(() => {
      setStep('ready');
    }, 1800);
  };

  const handleReset = () => {
    setStep('select');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-xl glass-card rounded-3xl p-6 sm:p-8 border border-cyan-400/50 shadow-[0_0_50px_rgba(6,182,212,0.3)] z-10 overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-xl bg-slate-800/60 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {step === 'select' && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">
                      SELECT ORBITAL DEPLOYMENT NODE
                    </h3>
                    <p className="font-mono-tech text-xs text-cyan-300/80">
                      INITIALIZE ASTRAEA KERNEL CONNECTION
                    </p>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {[
                    { id: 'ALPHA-1', name: 'Alpha Station (Earth High Orbit)', latency: '12ms', status: 'Optimal' },
                    { id: 'LUNAR-3', name: 'Lunar Orbital Hub (Gateway)', latency: '48ms', status: 'Stable' },
                    { id: 'MARS-DEEP', name: 'Olympus Relay (Mars Deep Space)', latency: '120ms', status: 'High Throughput' },
                  ].map((node) => (
                    <div
                      key={node.id}
                      onClick={() => setSelectedNode(node.id)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                        selectedNode === node.id
                          ? 'bg-cyan-950/60 border-cyan-400 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                          : 'bg-slate-900/40 border-white/10 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      <div>
                        <span className="font-display text-sm font-bold block">{node.name}</span>
                        <span className="font-mono-tech text-xs text-slate-400">LATENCY: {node.latency}</span>
                      </div>
                      <span className="font-mono-tech text-xs px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                        {node.status}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleLaunch}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-600 font-mono-tech text-sm font-bold text-white shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:shadow-[0_0_50px_rgba(168,85,247,0.7)] transition-all flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 text-cyan-200" />
                  <span>INITIALIZE ORBIT LINK ({selectedNode})</span>
                </button>
              </div>
            )}

            {step === 'launching' && (
              <div className="text-center py-12">
                <Cpu className="w-16 h-16 text-cyan-400 animate-spin mx-auto mb-6" />
                <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wider mb-2">
                  ESTABLISHING QUANTUM LINK...
                </h3>
                <p className="font-mono-tech text-xs text-cyan-300">
                  SYNCHRONIZING TENSOR MATRIX WITH NODE {selectedNode}
                </p>
              </div>
            )}

            {step === 'ready' && (
              <div className="text-center py-6">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
                <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wider mb-2">
                  ORBITAL CONNECTION ESTABLISHED
                </h3>
                <p className="font-mono-tech text-xs text-emerald-300 max-w-sm mx-auto mb-8 leading-relaxed">
                  You are now connected to Node {selectedNode}. Quantum telemetry data is live and transmitting.
                </p>
                <button
                  onClick={handleReset}
                  className="px-8 py-3 rounded-2xl bg-emerald-600/30 border border-emerald-400/50 font-mono-tech text-sm text-emerald-200 hover:bg-emerald-600/50 transition-colors"
                >
                  RETURN TO FLIGHT DECK
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
