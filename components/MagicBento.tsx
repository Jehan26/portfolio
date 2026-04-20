"use client";

import { CSSProperties, useMemo } from "react";
import { gsap } from "gsap";
import styles from "@/components/MagicBento.module.css";

export type MagicBentoItem = {
  label: string;
  title: string;
  description: string;
  accent?: string;
  wide?: boolean;
};

type MagicBentoProps = {
  items: MagicBentoItem[];
};

export default function MagicBento({ items }: MagicBentoProps) {
  const normalizedItems = useMemo(() => items, [items]);

  return (
    <div className={styles.grid}>
      {normalizedItems.map((item) => (
        <article
          key={`${item.label}-${item.title}`}
          className={`${styles.card} ${item.wide ? styles.cardWide : ""}`.trim()}
          onMouseMove={(event) => {
            const card = event.currentTarget;
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 7;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);

            gsap.to(card, {
              rotateX,
              rotateY,
              x: (x - centerX) * 0.015,
              y: (y - centerY) * 0.015,
              duration: 0.22,
              ease: "power2.out",
              transformPerspective: 1000,
            });
          }}
          onMouseLeave={(event) => {
            const card = event.currentTarget;

            gsap.to(card, {
              rotateX: 0,
              rotateY: 0,
              x: 0,
              y: 0,
              duration: 0.35,
              ease: "power2.out",
            });
          }}
          onClick={(event) => {
            const card = event.currentTarget;
            const ripple = document.createElement("span");
            ripple.className = styles.ripple;

            const rect = card.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height) * 1.4;
            ripple.style.width = `${size}px`;
            ripple.style.height = `${size}px`;
            ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
            card.appendChild(ripple);

            gsap.fromTo(
              ripple,
              { scale: 0, opacity: 0.45 },
              {
                scale: 1,
                opacity: 0,
                duration: 0.7,
                ease: "power2.out",
                onComplete: () => ripple.remove(),
              }
            );
          }}
        >
          <div
            className={styles.accent}
            style={
              item.accent
                ? ({ "--accent": item.accent } as CSSProperties)
                : undefined
            }
          />
          <div className={styles.header}>
            <span className={styles.label}>{item.label}</span>
          </div>
          <div className={styles.content}>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.description}>{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
