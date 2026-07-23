import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

interface ExoPlanetProps {
  position?: [number, number, number];
  scale?: number;
  mousePos: { x: number; y: number };
}

export function ExoPlanet({ position = [8, 1, -5], scale = 2.2, mousePos }: ExoPlanetProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const planetRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const moonRef = useRef<THREE.Mesh>(null!);
  const moon2Ref = useRef<THREE.Mesh>(null!);

  // Procedural marble texture for planet surface
  const planetTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 512, 256);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(0.25, '#3b82f6');
      grad.addColorStop(0.5, '#8b5cf6');
      grad.addColorStop(0.75, '#06b6d4');
      grad.addColorStop(1, '#020617');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 256);

      // Add atmospheric storm bands
      for (let i = 0; i < 30; i++) {
        const y = Math.random() * 256;
        const h = Math.random() * 12 + 2;
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.15})`;
        ctx.fillRect(0, y, 512, h);
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }, []);

  // Ring texture with radial bands
  const ringTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 1;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 256, 0);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.2, 'rgba(168, 85, 247, 0.8)');
      grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.9)');
      grad.addColorStop(0.8, 'rgba(236, 72, 153, 0.6)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 1);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Planet self-rotation
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.15;
    }

    // Ring subtle wobble
    if (ringRef.current) {
      ringRef.current.rotation.z = Math.sin(time * 0.5) * 0.05 + Math.PI / 3;
    }

    // Moon 1 Orbiting
    if (moonRef.current) {
      const moonDist = 3.6;
      moonRef.current.position.x = Math.cos(time * 0.8) * moonDist;
      moonRef.current.position.z = Math.sin(time * 0.8) * moonDist;
      moonRef.current.position.y = Math.sin(time * 0.4) * 0.8;
      moonRef.current.rotation.y += delta * 0.5;
    }

    // Moon 2 Orbiting
    if (moon2Ref.current) {
      const moonDist2 = 4.8;
      moon2Ref.current.position.x = Math.cos(-time * 0.5 + 2) * moonDist2;
      moon2Ref.current.position.z = Math.sin(-time * 0.5 + 2) * moonDist2;
      moon2Ref.current.position.y = Math.cos(time * 0.3) * 1.2;
    }

    // Gentle floating motion based on mouse
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(time * 0.8) * 0.25;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, mousePos.y * 0.1, delta * 2.0);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mousePos.x * 0.1, delta * 2.0);
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Exo-Planet Body */}
      <mesh ref={planetRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={planetTexture}
          roughness={0.4}
          metalness={0.3}
          emissive={new THREE.Color('#1e1b4b')}
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Atmospheric Glow Halo */}
      <mesh scale={1.08}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.18}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Saturn-like Planetary Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <ringGeometry args={[1.4, 2.5, 64]} />
        <meshStandardMaterial
          map={ringTexture}
          side={THREE.DoubleSide}
          transparent
          opacity={0.85}
          roughness={0.2}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Orbiting Moon 1 (Crystal Diamond) */}
      <mesh ref={moonRef} position={[3.6, 0, 0]} scale={0.18}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#06b6d4"
          roughness={0.1}
          metalness={0.9}
          emissive="#06b6d4"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Orbiting Moon 2 (Luminous Sphere) */}
      <mesh ref={moon2Ref} position={[-4.8, 1, 0]} scale={0.12}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color="#e0e7ff"
          emissive="#a855f7"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}
