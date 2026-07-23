import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

interface GalaxyParticlesProps {
  count?: number;
  mousePos: { x: number; y: number };
}

export function GalaxyParticles({ count = 10000, mousePos }: GalaxyParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null!);

  const { positions, colors, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    const arms = 4;
    const radius = 28;
    const colorInside = new THREE.Color('#38bdf8'); // Sky Cyan Core
    const colorMid = new THREE.Color('#a855f7');    // Electric Purple
    const colorOutside = new THREE.Color('#ec4899'); // Deep Magenta Edge

    for (let i = 0; i < count; i++) {
      // Spiral math
      const r = Math.pow(Math.random(), 2.2) * radius;
      const armIndex = i % arms;
      const spinAngle = r * 0.45;
      const branchAngle = ((armIndex * 2 * Math.PI) / arms) + spinAngle;

      const randomX = (Math.random() - 0.5) * Math.pow(r / radius, 1.5) * 4.5;
      const randomY = (Math.random() - 0.5) * Math.pow(r / radius, 1.5) * 3.0;
      const randomZ = (Math.random() - 0.5) * Math.pow(r / radius, 1.5) * 4.5;

      const x = Math.cos(branchAngle) * r + randomX;
      const y = randomY;
      const z = Math.sin(branchAngle) * r + randomZ;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Color interpolation based on distance from core
      const mixedColor = colorInside.clone();
      if (r < radius * 0.4) {
        mixedColor.lerp(colorMid, r / (radius * 0.4));
      } else {
        mixedColor.lerp(colorOutside, (r - radius * 0.4) / (radius * 0.6));
      }

      // Add slight color jitter for star realistic feel
      mixedColor.r += (Math.random() - 0.5) * 0.08;
      mixedColor.g += (Math.random() - 0.5) * 0.08;
      mixedColor.b += (Math.random() - 0.5) * 0.08;

      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;

      // Random scale for twinkle effect
      scales[i] = Math.random() * 1.8 + 0.4;
    }

    return { positions, colors, scales };
  }, [count]);

  // Texture for soft circular glowing stars
  const starTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.2, 'rgba(224, 242, 254, 0.8)');
      gradient.addColorStop(0.5, 'rgba(168, 85, 247, 0.3)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      // Rotation of spiral arms
      pointsRef.current.rotation.y += delta * 0.04;
      
      // Slight mouse interaction sway
      const targetRotX = mousePos.y * 0.15;
      const targetRotZ = mousePos.x * 0.15;
      
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(pointsRef.current.rotation.x, targetRotX, delta * 2.0);
      pointsRef.current.rotation.z = THREE.MathUtils.lerp(pointsRef.current.rotation.z, targetRotZ, delta * 2.0);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.16}
        vertexColors
        map={starTexture}
        transparent
        alphaTest={0.01}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
