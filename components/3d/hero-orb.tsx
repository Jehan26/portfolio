"use client";

import { MeshTransmissionMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

type PointerState = {
  x: number;
  y: number;
};

type HeroOrbProps = {
  mouseRef: MutableRefObject<PointerState>;
};

export function HeroOrb({ mouseRef }: HeroOrbProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const target = useMemo(() => ({ x: 0, y: 0 }), []);

  useFrame((state, delta) => {
    if (!groupRef.current) {
      return;
    }

    target.x = mouseRef.current.y * 0.18;
    target.y = mouseRef.current.x * 0.24;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      target.x,
      delta * 2.4
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      target.y + state.clock.elapsedTime * 0.15,
      delta * 1.8
    );
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.85) * 0.14;
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      mouseRef.current.x * 0.12,
      delta * 2.2
    );

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.18;
      ringOneRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.22;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.y -= delta * 0.12;
      ringTwoRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.5) * 0.18;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.1, 0]}>
      <mesh castShadow receiveShadow>
        <icosahedronGeometry args={[1.18, 8]} />
        <MeshTransmissionMaterial
          samples={4}
          resolution={256}
          thickness={0.62}
          roughness={0.12}
          chromaticAberration={0.015}
          anisotropicBlur={0.08}
          clearcoat={1}
          clearcoatRoughness={0.12}
          transmission={1}
          color="#d9ddff"
          attenuationColor="#6366F1"
          attenuationDistance={1.25}
          ior={1.14}
        />
      </mesh>

      <mesh scale={0.58}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#3b3f92"
          emissive="#2f356f"
          emissiveIntensity={0.16}
          roughness={0.38}
          metalness={0.12}
        />
      </mesh>

      <mesh ref={ringOneRef} rotation={[Math.PI / 2.35, 0, 0]} scale={1.18}>
        <torusGeometry args={[1.45, 0.028, 20, 180]} />
        <meshStandardMaterial
          color="#a5b4fc"
          metalness={0.5}
          roughness={0.3}
          transparent
          opacity={0.62}
        />
      </mesh>

      <mesh ref={ringTwoRef} rotation={[0.4, 0.3, 0]} scale={1.34}>
        <torusGeometry args={[1.58, 0.02, 20, 200]} />
        <meshStandardMaterial
          color="#cbd5e1"
          metalness={0.2}
          roughness={0.46}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}
