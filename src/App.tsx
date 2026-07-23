/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CosmicCanvas } from './components/canvas/CosmicCanvas';
import { CTA } from './components/CTA';
import { CosmicSandbox } from './components/CosmicSandbox';
import { CursorGlow } from './components/CursorGlow';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortalModal } from './components/PortalModal';
import { Stats } from './components/Stats';
import { CelestialTarget } from './types';

export default function App() {
  const [activeTarget, setActiveTarget] = useState<CelestialTarget>('galaxy');
  const [isPortalOpen, setIsPortalOpen] = useState(false);

  const handleWarpTrigger = () => {
    // Quickly rotate focus target during warp trigger
    setActiveTarget('planet');
    setTimeout(() => {
      setActiveTarget('galaxy');
    }, 2500);
  };

  return (
    <div className="relative min-h-screen bg-[#02040a] text-white font-sans selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden">
      {/* Frosted Glass Background Ambient Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-blue-500/10 blur-[140px]" />
        <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full bg-orange-500/10 blur-[100px]" />
      </div>

      {/* Interactive Mouse Glow Follower */}
      <CursorGlow />

      {/* 3D Background Canvas Layer */}
      <CosmicCanvas activeTarget={activeTarget} />

      {/* Glassmorphic Navbar Header */}
      <Navbar onOpenPortal={() => setIsPortalOpen(true)} />

      {/* Main Landing Page Sections */}
      <main className="relative z-10 space-y-12 sm:space-y-24">
        {/* Hero Section */}
        <Hero
          activeTarget={activeTarget}
          onSelectTarget={(target) => setActiveTarget(target)}
          onOpenPortal={() => setIsPortalOpen(true)}
        />

        {/* Feature Preview Cards */}
        <Features />

        {/* Live Telemetry Statistics */}
        <Stats />

        {/* 3D Simulator / Environment Controls */}
        <CosmicSandbox onWarpEffect={handleWarpTrigger} />

        {/* Call To Action */}
        <CTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Orbital Deployment Modal */}
      <PortalModal isOpen={isPortalOpen} onClose={() => setIsPortalOpen(false)} />
    </div>
  );
}
