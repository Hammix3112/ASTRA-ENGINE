import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

export function SpaceFog() {
  const shootingStarRef = useRef<THREE.Mesh>(null!);
  const starTrailRef = useRef<{ x: number; y: number; z: number; speed: number; progress: number }>({
    x: -25,
    y: 15,
    z: -10,
    speed: 0.8,
    progress: 0,
  });

  useFrame((state, delta) => {
    // Shooting star animation loop
    if (shootingStarRef.current) {
      starTrailRef.current.progress += delta * starTrailRef.current.speed;
      if (starTrailRef.current.progress > 1) {
        starTrailRef.current.progress = 0;
        starTrailRef.current.x = (Math.random() - 0.5) * 40;
        starTrailRef.current.y = 10 + Math.random() * 15;
        starTrailRef.current.z = -15 + (Math.random() - 0.5) * 20;
      }

      const p = starTrailRef.current.progress;
      shootingStarRef.current.position.x = starTrailRef.current.x + p * 30;
      shootingStarRef.current.position.y = starTrailRef.current.y - p * 20;
      shootingStarRef.current.position.z = starTrailRef.current.z;
      
      const opacity = Math.sin(p * Math.PI);
      (shootingStarRef.current.material as THREE.MeshBasicMaterial).opacity = opacity * 0.9;
    }
  });

  // Soft glowing ambient sprite clouds
  const nebulaSprites = useMemo(() => {
    return [
      { pos: [-12, -4, -18] as [number, number, number], color: '#7e22ce', size: 28 },
      { pos: [14, 6, -20] as [number, number, number], color: '#0284c7', size: 32 },
      { pos: [0, 10, -25] as [number, number, number], color: '#be185d', size: 36 },
      { pos: [-18, 12, -15] as [number, number, number], color: '#06b6d4', size: 25 },
    ];
  }, []);

  return (
    <group>
      {/* Deep Space Fog */}
      <fogExp2 attach="fog" color="#03030c" density={0.018} />

      {/* Dynamic Cosmic Lights */}
      <ambientLight intensity={0.25} />
      <pointLight position={[0, 0, 0]} intensity={2.5} color="#38bdf8" distance={30} />
      <pointLight position={[15, 10, -10]} intensity={2.0} color="#a855f7" distance={40} />
      <pointLight position={[-15, -10, -10]} intensity={1.5} color="#ec4899" distance={35} />

      {/* Shooting Star */}
      <mesh ref={shootingStarRef} position={[-20, 15, -10]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0} />
      </mesh>

      {/* Soft Procedural Nebula Clouds */}
      {nebulaSprites.map((neb, idx) => (
        <mesh key={idx} position={neb.pos}>
          <planeGeometry args={[neb.size, neb.size]} />
          <meshBasicMaterial
            color={neb.color}
            transparent
            opacity={0.08}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}
