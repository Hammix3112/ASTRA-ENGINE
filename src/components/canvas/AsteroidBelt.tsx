import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

interface AsteroidBeltProps {
  count?: number;
  mousePos: { x: number; y: number };
}

export function AsteroidBelt({ count = 35, mousePos }: AsteroidBeltProps) {
  const groupRef = useRef<THREE.Group>(null!);

  const asteroids = useMemo(() => {
    const list = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.2;
      const radius = 14 + Math.random() * 8;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = (Math.random() - 0.5) * 6;

      const scale = Math.random() * 0.4 + 0.15;
      const rotSpeed = {
        x: (Math.random() - 0.5) * 0.8,
        y: (Math.random() - 0.5) * 0.8,
        z: (Math.random() - 0.5) * 0.8,
      };

      // 0 = icosahedron crystal, 1 = dodecahedron, 2 = octahedron
      const type = Math.floor(Math.random() * 3);

      list.push({
        id: i,
        pos: [x, y, z] as [number, number, number],
        scale,
        rotSpeed,
        type,
        color: i % 2 === 0 ? '#38bdf8' : i % 3 === 0 ? '#c084fc' : '#94a3b8',
      });
    }
    return list;
  }, [count]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
      
      const targetX = mousePos.y * 0.05;
      const targetZ = mousePos.x * 0.05;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetZ, delta);
    }
  });

  return (
    <group ref={groupRef}>
      {asteroids.map((ast) => (
        <AsteroidItem key={ast.id} data={ast} />
      ))}
    </group>
  );
}

function AsteroidItem({ data }: { data: { pos: [number, number, number]; scale: number; rotSpeed: { x: number; y: number; z: number }; type: number; color: string } }) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * data.rotSpeed.x;
      meshRef.current.rotation.y += delta * data.rotSpeed.y;
      meshRef.current.rotation.z += delta * data.rotSpeed.z;
    }
  });

  return (
    <mesh ref={meshRef} position={data.pos} scale={data.scale}>
      {data.type === 0 && <icosahedronGeometry args={[1, 0]} />}
      {data.type === 1 && <dodecahedronGeometry args={[1, 0]} />}
      {data.type === 2 && <octahedronGeometry args={[1, 0]} />}
      <meshStandardMaterial
        color={data.color}
        roughness={0.2}
        metalness={0.8}
        emissive={data.color}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}
