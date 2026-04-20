"use client";

import Galaxy from "@/components/Galaxy";

export default function CinematicBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020617]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_24%),radial-gradient(circle_at_18%_20%,rgba(96,165,250,0.12),transparent_26%),radial-gradient(circle_at_82%_18%,rgba(124,58,237,0.16),transparent_30%),linear-gradient(180deg,#020617_0%,#040816_42%,#020617_100%)]" />
      <div className="absolute inset-0 opacity-[0.96]">
        <Galaxy
          focal={[0.5, 0.5]}
          rotation={[1, 0.18]}
          starSpeed={0.32}
          density={1.15}
          hueShift={218}
          speed={0.9}
          mouseInteraction
          glowIntensity={0.36}
          saturation={0.82}
          mouseRepulsion
          twinkleIntensity={0.4}
          rotationSpeed={0.035}
          repulsionStrength={1.45}
          transparent
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_18%,rgba(2,6,23,0.2)_58%,rgba(2,6,23,0.72)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.18)_0%,rgba(2,6,23,0.08)_18%,rgba(2,6,23,0.28)_100%)]" />
    </div>
  );
}
