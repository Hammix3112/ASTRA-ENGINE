import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { CelestialTarget } from '../../types';
import { AsteroidBelt } from './AsteroidBelt';
import { ExoPlanet } from './ExoPlanet';
import { GalaxyParticles } from './GalaxyParticles';
import { SpaceFog } from './SpaceFog';

interface CameraRigProps {
  scrollProgress: number;
  mousePos: { x: number; y: number };
  activeTarget: CelestialTarget;
}

function CameraRig({ scrollProgress, mousePos, activeTarget }: CameraRigProps) {
  const targetPos = useRef(new THREE.Vector3(0, 0, 15));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    // Determine position based on active 3D inspector target or scroll height
    let baseCamX = 0;
    let baseCamY = 0;
    let baseCamZ = 15;
    let lookX = 0;
    let lookY = 0;
    let lookZ = 0;

    if (activeTarget === 'planet') {
      baseCamX = 6;
      baseCamY = 1.2;
      baseCamZ = 3.5;
      lookX = 8;
      lookY = 1;
      lookZ = -5;
    } else if (activeTarget === 'belt') {
      baseCamX = 0;
      baseCamY = 6;
      baseCamZ = 10;
      lookX = 0;
      lookY = 0;
      lookZ = 0;
    } else if (activeTarget === 'station') {
      baseCamX = -5;
      baseCamY = -2;
      baseCamZ = 8;
      lookX = -2;
      lookY = 0;
      lookZ = -2;
    } else {
      // Default 'galaxy' mode with scroll reactivity
      baseCamX = mousePos.x * 2.5;
      baseCamY = -scrollProgress * 12 + mousePos.y * 2.5;
      baseCamZ = 14 + scrollProgress * 6;
      lookX = mousePos.x * 0.8;
      lookY = -scrollProgress * 12;
      lookZ = 0;
    }

    targetPos.current.set(baseCamX, baseCamY, baseCamZ);
    targetLookAt.current.set(lookX, lookY, lookZ);

    // Smooth lerp camera movement
    state.camera.position.lerp(targetPos.current, delta * 3.0);
    state.camera.lookAt(targetLookAt.current);
  });

  return null;
}

interface CosmicCanvasProps {
  activeTarget: CelestialTarget;
  customParticleSpeed?: number;
}

export function CosmicCanvas({ activeTarget }: CosmicCanvasProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        setScrollProgress(window.scrollY / maxScroll);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <SpaceFog />
          <GalaxyParticles count={11000} mousePos={mousePos} />
          <ExoPlanet position={[8, 1, -5]} scale={2.2} mousePos={mousePos} />
          <AsteroidBelt count={38} mousePos={mousePos} />
          <CameraRig
            scrollProgress={scrollProgress}
            mousePos={mousePos}
            activeTarget={activeTarget}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
