"use client";

import { createElement, ElementType, useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import styles from "@/components/TextType.module.css";

type TextTypeProps = {
  text: string | string[];
  as?: ElementType;
  typingSpeed?: number;
  initialDelay?: number;
  pauseDuration?: number;
  deletingSpeed?: number;
  loop?: boolean;
  className?: string;
  showCursor?: boolean;
  hideCursorWhileTyping?: boolean;
  cursorCharacter?: React.ReactNode;
  cursorClassName?: string;
  cursorBlinkDuration?: number;
  startOnVisible?: boolean;
};

export default function TextType({
  text,
  as: Component = "div",
  typingSpeed = 54,
  initialDelay = 0,
  pauseDuration = 2200,
  deletingSpeed = 28,
  loop = true,
  className = "",
  showCursor = true,
  hideCursorWhileTyping = false,
  cursorCharacter = "|",
  cursorClassName = "",
  cursorBlinkDuration = 0.75,
  startOnVisible = false,
}: TextTypeProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(!startOnVisible);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLElement | null>(null);

  const textArray = useMemo(() => (Array.isArray(text) ? text : [text]), [text]);

  useEffect(() => {
    if (!showCursor || !cursorRef.current) {
      return;
    }

    const tween = gsap.to(cursorRef.current, {
      opacity: 0,
      duration: cursorBlinkDuration,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    });

    return () => {
      tween.kill();
    };
  }, [cursorBlinkDuration, showCursor]);

  useEffect(() => {
    if (!startOnVisible || !containerRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [startOnVisible]);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const currentText = textArray[currentTextIndex] ?? "";
    let timer: ReturnType<typeof setTimeout>;

    const runTyping = () => {
      if (isDeleting) {
        if (displayedText.length === 0) {
          setIsDeleting(false);

          if (!loop && currentTextIndex === textArray.length - 1) {
            return;
          }

          setCurrentTextIndex((prev) => (prev + 1) % textArray.length);
          setCurrentCharIndex(0);
          return;
        }

        timer = setTimeout(() => {
          setDisplayedText((prev) => prev.slice(0, -1));
        }, deletingSpeed);

        return;
      }

      if (currentCharIndex < currentText.length) {
        timer = setTimeout(() => {
          setDisplayedText((prev) => prev + currentText[currentCharIndex]);
          setCurrentCharIndex((prev) => prev + 1);
        }, typingSpeed);

        return;
      }

      if (!loop && currentTextIndex === textArray.length - 1) {
        return;
      }

      timer = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    };

    if (displayedText.length === 0 && currentCharIndex === 0 && !isDeleting) {
      timer = setTimeout(runTyping, initialDelay);
    } else {
      runTyping();
    }

    return () => clearTimeout(timer);
  }, [
    currentCharIndex,
    currentTextIndex,
    deletingSpeed,
    displayedText,
    initialDelay,
    isDeleting,
    isVisible,
    loop,
    pauseDuration,
    textArray,
    typingSpeed,
  ]);

  const shouldHideCursor =
    hideCursorWhileTyping &&
    ((textArray[currentTextIndex]?.length ?? 0) > currentCharIndex || isDeleting);

  return createElement(
    Component,
    {
      ref: containerRef,
      className: `${styles.root} ${className}`.trim(),
    },
    <span className={styles.content}>{displayedText}</span>,
    showCursor ? (
      <span
        ref={cursorRef}
        className={`${styles.cursor} ${shouldHideCursor ? styles.cursorHidden : ""} ${cursorClassName}`.trim()}
      >
        {cursorCharacter}
      </span>
    ) : null
  );
}
