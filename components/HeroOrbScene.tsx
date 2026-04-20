"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function OrbitalSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    const targetX = state.pointer.y * 0.18;
    const targetY = state.pointer.x * 0.26;

    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.04
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + elapsed * 0.14,
        0.035
      );
      groupRef.current.rotation.z = Math.sin(elapsed * 0.35) * 0.08;
      groupRef.current.position.y = Math.sin(elapsed * 0.9) * 0.08;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x += 0.0035;
      outerRingRef.current.rotation.z += 0.0025;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= 0.004;
      innerRingRef.current.rotation.z += 0.003;
    }

    if (coreRef.current) {
      coreRef.current.rotation.x += 0.0025;
      coreRef.current.rotation.y -= 0.003;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= 0.002;
      wireRef.current.rotation.x += 0.0015;
    }
  });

  return (
    <group ref={groupRef} scale={1.18}>
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.18, 0.14, 48, 180]} />
        <meshPhysicalMaterial
          color="#8b5cf6"
          metalness={0.5}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
          emissive="#312e81"
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh ref={innerRingRef} rotation={[1.2, 0.2, 0.4]}>
        <torusGeometry args={[0.8, 0.08, 32, 160]} />
        <meshStandardMaterial
          color="#38bdf8"
          metalness={0.62}
          roughness={0.18}
          emissive="#0ea5e9"
          emissiveIntensity={0.25}
        />
      </mesh>

      <mesh ref={coreRef} rotation={[0.35, 0.6, 0.15]}>
        <icosahedronGeometry args={[0.56, 1]} />
        <meshPhysicalMaterial
          color="#dbeafe"
          metalness={0.08}
          roughness={0.12}
          transmission={0.48}
          thickness={0.8}
          transparent
          opacity={0.58}
        />
      </mesh>

      <mesh ref={wireRef} scale={1.5} rotation={[0.2, 0.6, 0]}>
        <icosahedronGeometry args={[0.56, 2]} />
        <meshBasicMaterial color="#818cf8" wireframe transparent opacity={0.14} />
      </mesh>

      <Sparkles
        count={90}
        scale={[4.6, 4.6, 4.6]}
        size={2}
        speed={0.5}
        opacity={0.75}
        color="#93c5fd"
      />
    </group>
  );
}

export default function HeroOrbScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.8], fov: 34 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    >
      <fog attach="fog" args={["#030712", 5.5, 9.5]} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[2.5, 2, 4]} intensity={1.4} color="#dbeafe" />
      <pointLight position={[-2.4, -1.5, 3]} intensity={1.1} color="#38bdf8" />
      <pointLight position={[2.2, 0.6, -1]} intensity={1.2} color="#8b5cf6" />
      <OrbitalSculpture />
    </Canvas>
  );
}
