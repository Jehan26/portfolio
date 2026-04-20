"use client";

import { AdaptiveDpr, ContactShadows, Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, type MutableRefObject } from "react";
import { HeroOrb } from "./hero-orb";

type PointerState = {
  x: number;
  y: number;
};

function Scene({
  mouseRef,
}: {
  mouseRef: MutableRefObject<PointerState>;
}) {
  return (
    <>
      <ambientLight intensity={0.65} color="#f8fafc" />
      <hemisphereLight args={["#ffffff", "#0B0F14", 0.7]} />
      <directionalLight
        castShadow
        position={[4.5, 6, 4]}
        intensity={1.4}
        color="#ffffff"
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={12}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0002}
      />
      <pointLight position={[-3.5, 1.5, 2.5]} intensity={0.38} color="#a5b4fc" />
      <pointLight position={[0, -2, -2]} intensity={0.22} color="#94a3b8" />

      <HeroOrb mouseRef={mouseRef} />

      <ContactShadows
        position={[0, -1.45, 0]}
        opacity={0.28}
        scale={8}
        blur={2.5}
        far={2.8}
        resolution={512}
        color="#020617"
      />

      <AdaptiveDpr />
      <Preload all />
    </>
  );
}

export function HeroScene() {
  const mouseRef = useRef<PointerState>({ x: 0, y: 0 });

  useEffect(() => {
    let animationFrame = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }

      animationFrame = requestAnimationFrame(() => {
        mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
      });
    };

    const resetPointer = () => {
      mouseRef.current.x = 0;
      mouseRef.current.y = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mouseleave", resetPointer);
    window.addEventListener("blur", resetPointer);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mouseleave", resetPointer);
      window.removeEventListener("blur", resetPointer);
    };
  }, []);

  return (
    <div className="absolute inset-0">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.1, 5.8], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#0B0F14"]} />
        <fog attach="fog" args={["#0B0F14", 5.6, 9]} />
        <Suspense fallback={null}>
          <Scene mouseRef={mouseRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}
