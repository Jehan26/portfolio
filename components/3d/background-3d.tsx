"use client";

import { AdaptiveDpr } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

type PointerState = {
  x: number;
  y: number;
};

type ParticleLayerConfig = {
  count: number;
  color: string;
  opacity: number;
  size: number;
  spreadX: number;
  spreadY: number;
  depthMin: number;
  depthMax: number;
  driftX: number;
  driftY: number;
};

function createPositions({
  count,
  spreadX,
  spreadY,
  depthMin,
  depthMax,
}: ParticleLayerConfig) {
  const positions = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const stride = index * 3;
    positions[stride] = THREE.MathUtils.randFloatSpread(spreadX);
    positions[stride + 1] = THREE.MathUtils.randFloatSpread(spreadY);
    positions[stride + 2] = THREE.MathUtils.lerp(
      depthMin,
      depthMax,
      Math.random()
    );
  }

  return positions;
}

function ParticleLayer({
  config,
  mouseRef,
  rotationRef,
}: {
  config: ParticleLayerConfig;
  mouseRef: MutableRefObject<PointerState>;
  rotationRef: MutableRefObject<{ x: number; y: number }>;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => createPositions(config), [config]);

  useFrame((_, delta) => {
    if (!pointsRef.current) {
      return;
    }

    const targetRotationX = rotationRef.current.x + mouseRef.current.y * config.driftX;
    const targetRotationY = rotationRef.current.y + mouseRef.current.x * config.driftY;

    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      targetRotationX,
      0.035
    );
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      targetRotationY,
      0.035
    );
    pointsRef.current.rotation.z += delta * 0.0025;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={config.color}
        size={config.size}
        sizeAttenuation
        transparent
        opacity={config.opacity}
        depthWrite={false}
        toneMapped={false}
      />
    </points>
  );
}

function Scene({
  mouseRef,
}: {
  mouseRef: MutableRefObject<PointerState>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const farRotation = useRef({ x: -0.06, y: 0.12 });
  const nearRotation = useRef({ x: 0.04, y: -0.08 });

  useFrame((state) => {
    if (!rootRef.current) {
      return;
    }

    const elapsed = state.clock.getElapsedTime();
    const targetX = mouseRef.current.y * 0.045;
    const targetY = mouseRef.current.x * 0.065;

    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      targetX,
      0.03
    );
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetY,
      0.03
    );
    rootRef.current.position.x = THREE.MathUtils.lerp(
      rootRef.current.position.x,
      mouseRef.current.x * 0.12,
      0.025
    );
    rootRef.current.position.y = THREE.MathUtils.lerp(
      rootRef.current.position.y,
      mouseRef.current.y * 0.08,
      0.025
    );

    farRotation.current.x = -0.08 + Math.sin(elapsed * 0.08) * 0.02;
    farRotation.current.y += 0.00008;
    nearRotation.current.x = 0.05 + Math.cos(elapsed * 0.1) * 0.015;
    nearRotation.current.y -= 0.00012;
  });

  return (
    <group ref={rootRef}>
      <ParticleLayer
        mouseRef={mouseRef}
        rotationRef={farRotation}
        config={{
          count: 3400,
          color: "#6366F1",
          opacity: 0.12,
          size: 0.0015,
          spreadX: 15,
          spreadY: 10,
          depthMin: -7.5,
          depthMax: -3.2,
          driftX: 0.02,
          driftY: 0.03,
        }}
      />
      <ParticleLayer
        mouseRef={mouseRef}
        rotationRef={nearRotation}
        config={{
          count: 1200,
          color: "#6366F1",
          opacity: 0.2,
          size: 0.00195,
          spreadX: 11,
          spreadY: 7.5,
          depthMin: -4.2,
          depthMax: -1.2,
          driftX: 0.03,
          driftY: 0.045,
        }}
      />
    </group>
  );
}

export function Background3D() {
  const mouseRef = useRef<PointerState>({ x: 0, y: 0 });

  useEffect(() => {
    let animationFrame = 0;

    const updatePointer = (event: PointerEvent) => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }

      animationFrame = requestAnimationFrame(() => {
        mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouseRef.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
      });
    };

    const resetPointer = () => {
      mouseRef.current.x = 0;
      mouseRef.current.y = 0;
    };

    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("mouseleave", resetPointer);
    window.addEventListener("blur", resetPointer);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }

      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("mouseleave", resetPointer);
      window.removeEventListener("blur", resetPointer);
    };
  }, []);

  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, 1.2]}
        camera={{ position: [0, 0, 1.8], fov: 56, near: 0.1, far: 20 }}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      >
        <AdaptiveDpr pixelated />
        <Scene mouseRef={mouseRef} />
      </Canvas>
    </div>
  );
}
