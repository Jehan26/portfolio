"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.matches("a, button, [data-hover], input, textarea, select, label")
      ) {
        setExpanded(true);
      } else {
        setExpanded(false);
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`cursor-dot${expanded ? " expanded" : ""}`}
    />
  );
}
