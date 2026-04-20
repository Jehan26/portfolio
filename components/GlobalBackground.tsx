"use client";

import dynamic from "next/dynamic";

const SpaceBackground = dynamic(() => import("./SpaceBackground"), { ssr: false });

export default function GlobalBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <SpaceBackground />
    </div>
  );
}
