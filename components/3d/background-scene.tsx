"use client";

import { AdaptiveDpr } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function WaveField() {
  const waveRef = useRef<THREE.Points>(null);
  const ambientRef = useRef<THREE.Points>(null);

  const waveData = useMemo(() => {
    const columns = 26;
    const rows = 18;
    const total = columns * rows;
    const basePositions = new Float32Array(total * 3);
    const animatedPositions = new Float32Array(total * 3);

    let index = 0;

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const x = (column - (columns - 1) / 2) * 0.42;
        const y = (row - (rows - 1) / 2) * 0.36;
        const z = Math.sin(column * 0.35) * 0.08 + Math.cos(row * 0.3) * 0.06;

        basePositions[index] = x;
        basePositions[index + 1] = y;
        basePositions[index + 2] = z;

        animatedPositions[index] = x;
        animatedPositions[index + 1] = y;
        animatedPositions[index + 2] = z;

        index += 3;
      }
    }

    return { basePositions, animatedPositions, total };
  }, []);

  const ambientPositions = useMemo(() => {
    const total = 120;
    const positions = new Float32Array(total * 3);

    for (let index = 0; index < total; index += 1) {
      const stride = index * 3;
      positions[stride] = THREE.MathUtils.randFloatSpread(13);
      positions[stride + 1] = THREE.MathUtils.randFloatSpread(9);
      positions[stride + 2] = THREE.MathUtils.randFloatSpread(8);
    }

    return positions;
  }, []);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();

    if (waveRef.current) {
      const attribute = waveRef.current.geometry.attributes.position;
      const positions = attribute.array as Float32Array;

      for (let index = 0; index < waveData.total; index += 1) {
        const stride = index * 3;
        const baseX = waveData.basePositions[stride];
        const baseY = waveData.basePositions[stride + 1];
        const baseZ = waveData.basePositions[stride + 2];

        positions[stride] =
          baseX + Math.sin(baseY * 0.55 + elapsed * 0.18) * 0.04;
        positions[stride + 1] =
          baseY + Math.cos(baseX * 0.42 + elapsed * 0.16) * 0.05;
        positions[stride + 2] =
          baseZ +
          Math.sin(baseX * 0.7 + elapsed * 0.24) * 0.22 +
          Math.cos(baseY * 0.9 - elapsed * 0.17) * 0.16;
      }

      attribute.needsUpdate = true;
      waveRef.current.rotation.x = THREE.MathUtils.lerp(
        waveRef.current.rotation.x,
        -0.92 + Math.sin(elapsed * 0.08) * 0.02,
        0.04
      );
      waveRef.current.rotation.z = THREE.MathUtils.lerp(
        waveRef.current.rotation.z,
        Math.sin(elapsed * 0.07) * 0.04,
        0.04
      );
      waveRef.current.position.y = THREE.MathUtils.lerp(
        waveRef.current.position.y,
        -1.45 + Math.sin(elapsed * 0.12) * 0.08,
        0.05
      );
    }

    if (ambientRef.current) {
      ambientRef.current.rotation.y += 0.0009;
      ambientRef.current.rotation.x = Math.sin(elapsed * 0.05) * 0.08;
      ambientRef.current.position.x = Math.sin(elapsed * 0.08) * 0.18;
      ambientRef.current.position.y = Math.cos(elapsed * 0.06) * 0.12;
    }
  });

  return (
    <group>
      <points ref={ambientRef} position={[0, 0.2, -2.8]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[ambientPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#c7d2fe"
          size={0.03}
          transparent
          opacity={0.16}
          depthWrite={false}
          sizeAttenuation
        />
      </points>

      <points ref={waveRef} position={[0, -1.45, -1.8]} rotation={[-0.92, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[waveData.animatedPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#6366F1"
          size={0.05}
          transparent
          opacity={0.52}
          depthWrite={false}
          sizeAttenuation
        />
      </points>

      <points position={[0, -1.45, -1.78]} rotation={[-0.92, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[waveData.basePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#f8fafc"
          size={0.014}
          transparent
          opacity={0.16}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function BackgroundScene() {
  return (
    <div className="absolute inset-0 opacity-80">
      <Canvas
        dpr={[1, 1.35]}
        camera={{ position: [0, 0, 7.5], fov: 42 }}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#0B0F14", 5.5, 12]} />
        <ambientLight intensity={0.2} color="#eef2ff" />
        <pointLight position={[0, 2.8, 3.2]} intensity={7} color="#818CF8" />
        <pointLight position={[-4, -1.5, 1]} intensity={1.5} color="#e2e8f0" />
        <WaveField />
        <AdaptiveDpr pixelated />
      </Canvas>
    </div>
  );
}
