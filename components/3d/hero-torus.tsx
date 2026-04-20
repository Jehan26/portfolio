"use client";

import { AdaptiveDpr } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function TorusObject() {
  const groupRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#94b9ff"),
        emissive: new THREE.Color("#6366F1"),
        emissiveIntensity: 0.16,
        metalness: 0.74,
        roughness: 0.22,
        clearcoat: 0.92,
        clearcoatRoughness: 0.22,
        reflectivity: 0.78,
        transparent: true,
        opacity: 0.72,
      }),
    []
  );

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      groupRef.current.rotation.x = Math.sin(elapsed * 0.22) * 0.08;
      groupRef.current.rotation.z = Math.cos(elapsed * 0.18) * 0.06;
      groupRef.current.position.y = Math.sin(elapsed * 0.45) * 0.045;
    }

    if (torusRef.current) {
      const meshMaterial = torusRef.current.material as THREE.MeshPhysicalMaterial;
      meshMaterial.emissiveIntensity = 0.14 + Math.sin(elapsed * 0.8) * 0.018;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.72, 0.3, -0.16]}>
      <mesh ref={torusRef} material={material}>
        <torusGeometry args={[1.18, 0.28, 48, 180]} />
      </mesh>
    </group>
  );
}

export function HeroTorus() {
  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, 1.3]}
        camera={{ position: [0, 0, 4.9], fov: 34 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.6} color="#dbeafe" />
        <directionalLight position={[3.5, 3.5, 3]} intensity={1.4} color="#ffffff" />
        <pointLight position={[-2.2, -1.2, 1.6]} intensity={0.7} color="#818cf8" />
        <AdaptiveDpr pixelated />
        <TorusObject />
      </Canvas>
    </div>
  );
}
