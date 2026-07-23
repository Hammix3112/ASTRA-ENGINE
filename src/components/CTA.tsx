import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Rocket, ShieldCheck, Sparkles, Send } from 'lucide-react';
import { useState } from 'react';
import confetti from 'canvas-confetti';
import { cosmicAudio } from '../utils/audioSynthesizer';

export function CTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    cosmicAudio.playPulse();
    setSubmitted(true);

    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.7 },
      colors: ['#06b6d4', '#a855f7', '#ec4899', '#38bdf8'],
    });
  };

  return (
    <section id="cta" className="relative py-28 px-4 sm:px-8 max-w-6xl mx-auto z-10 pointer-events-auto">
      <div className="relative glass-card rounded-3xl p-8 sm:p-16 border border-cyan-500/40 text-center overflow-hidden shadow-[0_0_60px_rgba(6,182,212,0.2)]">
        {/* Ambient Backlight Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-gradient-to-b from-cyan-500/20 via-purple-600/15 to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Floating Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-mono-tech tracking-widest mb-8 backdrop-blur-sm"
        >
          <Rocket className="w-3.5 h-3.5 text-blue-400" />
          <span>JOIN THE ORBITAL MISSION</span>
        </motion.div>

        {/* Heading */}
        <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white mb-6 leading-tight">
          READY TO ACCESS <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40 text-glow-cyan">
            DEEP SPACE INTELLIGENCE?
          </span>
        </h2>

        {/* Subtitle */}
        <p className="font-sans text-white/60 text-base sm:text-xl font-light max-w-2xl mx-auto mb-12 leading-relaxed">
          Secure early access to Astraea OS 4.0. Deploy your first orbital node in under 60 seconds with full quantum cipher encryption.
        </p>

        {/* Interactive Form or Confirmation State */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type="email"
                required
                placeholder="Enter officer email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 rounded-full glass-card border border-white/20 text-white placeholder-white/40 font-sans text-sm focus:outline-none focus:border-white/50 focus:ring-2 focus:ring-white/20 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 rounded-full bg-white text-black font-mono-tech text-xs font-bold shadow-[0_0_30px_rgba(255,255,255,0.35)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5 whitespace-nowrap"
            >
              <span>REQUEST ACCESS</span>
              <Send className="w-4 h-4 text-black" />
            </button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto glass-card rounded-2xl p-6 border border-emerald-500/50 bg-emerald-950/30 text-emerald-200 flex items-center gap-4 text-left"
          >
            <CheckCircle2 className="w-8 h-8 text-emerald-400 flex-shrink-0" />
            <div>
              <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                ORBITAL KEY GRANTED
              </h4>
              <p className="font-mono-tech text-xs text-emerald-300/90 mt-0.5">
                Verification key dispatched to {email}. Check your secure inbox.
              </p>
            </div>
          </motion.div>
        )}

        {/* Micro Guarantee Badges */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-12 font-mono-tech text-xs text-slate-400">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            SOC-2 Type II Certified
          </span>
          <span className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            Quantum Entangled Cipher
          </span>
          <span className="flex items-center gap-2">
            <Rocket className="w-4 h-4 text-pink-400" />
            Instant Node Deployment
          </span>
        </div>
      </div>
    </section>
  );
}
