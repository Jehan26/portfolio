"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import * as THREE from "three";

interface AISphereProps {
  mousePosition: { x: number; y: number };
}

export function AISphere({ mousePosition }: AISphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Smooth mouse tracking
  const targetRotation = useMemo(() => ({ x: 0, y: 0 }), []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Smooth rotation based on mouse position
      targetRotation.x = mousePosition.y * 0.3;
      targetRotation.y = mousePosition.x * 0.3;

      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotation.x,
        delta * 2
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotation.y,
        delta * 2
      );

      // Floating animation
      meshRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    }
  });

  return (
    <group>
      {/* Main sphere with distortion */}
      <Sphere ref={meshRef} args={[1.5, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#00D4FF"
          emissive="#00D4FF"
          emissiveIntensity={0.2}
          roughness={0.1}
          metalness={0.8}
          distort={0.3}
          speed={2}
          transparent
          opacity={0.9}
        />
      </Sphere>

      {/* Inner glow sphere */}
      <Sphere args={[1.2, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial
          color="#9D00FF"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Outer glow */}
      <Sphere args={[1.8, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
}
