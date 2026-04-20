"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";
import styles from "@/components/GooeyNav.module.css";

type GooeyNavItem = {
  label: string;
  href: string;
};

type GooeyNavProps = {
  items: GooeyNavItem[];
  initialActiveIndex?: number;
};

export default function GooeyNav({
  items,
  initialActiveIndex = 0,
}: GooeyNavProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const filterRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(initialActiveIndex);

  const updateEffectPosition = (element: HTMLElement) => {
    if (!containerRef.current || !filterRef.current || !textRef.current) {
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const rect = element.getBoundingClientRect();

    const stylesMap = {
      left: `${rect.left - containerRect.left}px`,
      top: `${rect.top - containerRect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
    };

    Object.assign(filterRef.current.style, stylesMap);
    Object.assign(textRef.current.style, stylesMap);
    textRef.current.textContent = element.textContent ?? "";
  };

  const handleActivate = (element: HTMLElement, index: number) => {
    if (activeIndex === index) {
      return;
    }

    setActiveIndex(index);
    updateEffectPosition(element);
    filterRef.current?.classList.remove(styles.active);
    textRef.current?.classList.remove(styles.active);

    window.requestAnimationFrame(() => {
      filterRef.current?.classList.add(styles.active);
      textRef.current?.classList.add(styles.active);
    });
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLAnchorElement>,
    index: number
  ) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    const li = event.currentTarget.parentElement;

    if (li) {
      handleActivate(li, index);
      event.currentTarget.click();
    }
  };

  useEffect(() => {
    if (!navRef.current) {
      return;
    }

    const activeLi = navRef.current.querySelectorAll("li")[activeIndex] as
      | HTMLElement
      | undefined;

    if (activeLi) {
      updateEffectPosition(activeLi);
      textRef.current?.classList.add(styles.active);
      filterRef.current?.classList.add(styles.active);
    }

    const observer = new ResizeObserver(() => {
      const current = navRef.current?.querySelectorAll("li")[activeIndex] as
        | HTMLElement
        | undefined;

      if (current) {
        updateEffectPosition(current);
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [activeIndex]);

  return (
    <div className={styles.container} ref={containerRef}>
      <nav className={styles.nav} aria-label="Section navigation">
        <ul className={styles.list} ref={navRef}>
          {items.map((item, index) => (
            <li
              key={item.href}
              className={`${styles.item} ${activeIndex === index ? styles.itemActive : ""}`.trim()}
            >
              <a
                href={item.href}
                onClick={(event) =>
                  handleActivate(event.currentTarget.parentElement as HTMLElement, index)
                }
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={styles.link}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <span className={`${styles.effect} ${styles.filter}`} ref={filterRef} />
      <span className={`${styles.effect} ${styles.text}`} ref={textRef} />
    </div>
  );
}
