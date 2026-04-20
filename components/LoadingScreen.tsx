"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LETTERS = ["J", "B"];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"assemble" | "split" | "done">("assemble");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("split"), 1800);
    const t2 = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <div className="loading-screen" style={{ zIndex: 100000 }}>
          {/* Letters assembling */}
          {phase === "assemble" && (
            <div className="flex gap-4 items-center">
              {LETTERS.map((letter, i) => (
                <motion.span
                  key={letter}
                  initial={{
                    x: i === 0 ? -400 : 400,
                    y: i === 0 ? -200 : 200,
                    opacity: 0,
                    scale: 0.5,
                  }}
                  animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                    delay: i * 0.15,
                  }}
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "clamp(80px, 15vw, 160px)",
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "-0.05em",
                    textShadow:
                      "0 0 40px rgba(0, 255, 135, 0.6), 0 0 80px rgba(0, 255, 135, 0.3)",
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
          )}

          {/* Split reveal */}
          {phase === "split" && (
            <>
              <div className="flex gap-4 items-center">
                {LETTERS.map((letter) => (
                  <span
                    key={letter}
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "clamp(80px, 15vw, 160px)",
                      fontWeight: 700,
                      color: "#ffffff",
                      textShadow:
                        "0 0 40px rgba(0, 255, 135, 0.6), 0 0 80px rgba(0, 255, 135, 0.3)",
                    }}
                  >
                    {letter}
                  </span>
                ))}
              </div>
              <motion.div
                className="loading-half-left"
                initial={{ x: 0 }}
                animate={{ x: "-100%" }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              />
              <motion.div
                className="loading-half-right"
                initial={{ x: 0 }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              />
            </>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
