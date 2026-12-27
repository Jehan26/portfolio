"use client";

import Lenis from "lenis";
import {
  ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import styles from "@/components/ScrollStack.module.css";

type ScrollStackItemProps = {
  children: ReactNode;
  itemClassName?: string;
};

type ScrollStackProps = {
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: string;
  scaleEndPosition?: string;
  baseScale?: number;
  scaleDuration?: number;
  rotationAmount?: number;
  blurAmount?: number;
  useWindowScroll?: boolean;
  onStackComplete?: () => void;
};

export function ScrollStackItem({
  children,
  itemClassName = "",
}: ScrollStackItemProps) {
  return (
    <div
      data-scroll-stack-card
      className={`scroll-stack-card ${styles.card} ${itemClassName}`.trim()}
    >
      {children}
    </div>
  );
}

type TransformState = {
  translateY: number;
  scale: number;
  rotation: number;
  blur: number;
};

export default function ScrollStack({
  children,
  className = "",
  itemDistance = 100,
  itemScale = 0.03,
  itemStackDistance = 30,
  stackPosition = "20%",
  scaleEndPosition = "10%",
  baseScale = 0.85,
  scaleDuration = 0.5,
  rotationAmount = 0,
  blurAmount = 0,
  useWindowScroll = false,
  onStackComplete,
}: ScrollStackProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const stackCompletedRef = useRef(false);
  const updateFrameRef = useRef<number | null>(null);
  const lenisFrameRef = useRef<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const lastTransformsRef = useRef(new Map<number, TransformState>());
  const resizeFrameRef = useRef<number | null>(null);
  const isUpdatingRef = useRef(false);
  const isPausedRef = useRef(false);
  const reduceMotionRef = useRef(false);
  const isInViewRef = useRef(true);
  const isPageVisibleRef = useRef(true);
  const startLenisRafRef = useRef<(() => void) | null>(null);

  const calculateProgress = useCallback(
    (scrollTop: number, start: number, end: number) => {
      if (scrollTop <= start) return 0;
      if (scrollTop >= end) return 1;
      return (scrollTop - start) / Math.max(end - start, 1);
    },
    []
  );

  const parsePercentage = useCallback(
    (value: string, containerHeight: number) => {
      if (value.includes("%")) {
        return (Number.parseFloat(value) / 100) * containerHeight;
      }

      return Number.parseFloat(value);
    },
    []
  );

  const getScrollData = useCallback(() => {
    if (useWindowScroll) {
      return {
        scrollTop: window.scrollY,
        containerHeight: window.innerHeight,
        scrollContainer: document.documentElement,
      };
    }

    const scroller = scrollerRef.current;
    return {
      scrollTop: scroller?.scrollTop ?? 0,
      containerHeight: scroller?.clientHeight ?? window.innerHeight,
      scrollContainer: scroller,
    };
  }, [useWindowScroll]);

  const getElementOffset = useCallback(
    (element: HTMLElement) => {
      if (useWindowScroll) {
        const rect = element.getBoundingClientRect();
        return rect.top + window.scrollY;
      }

      return element.offsetTop;
    },
    [useWindowScroll]
  );

  const updateCardTransforms = useCallback(() => {
    if (
      !cardsRef.current.length ||
      isUpdatingRef.current ||
      isPausedRef.current ||
      reduceMotionRef.current
    ) {
      return;
    }

    isUpdatingRef.current = true;

    const { scrollTop, containerHeight } = getScrollData();
    const stackPositionPx = parsePercentage(stackPosition, containerHeight);
    const scaleEndPositionPx = parsePercentage(scaleEndPosition, containerHeight);
    const endElement = useWindowScroll
      ? (document.querySelector(".scroll-stack-end") as HTMLElement | null)
      : (scrollerRef.current?.querySelector(".scroll-stack-end") as HTMLElement | null);
    const endElementTop = endElement
      ? getElementOffset(endElement)
      : getElementOffset(cardsRef.current[cardsRef.current.length - 1]) +
        containerHeight;

    cardsRef.current.forEach((card, index) => {
      const cardTop = getElementOffset(card);
      const triggerStart = cardTop - stackPositionPx - itemStackDistance * index;
      const triggerEnd = cardTop - scaleEndPositionPx;
      const pinStart = triggerStart;
      const pinEnd = endElementTop - containerHeight * 0.6;
      const scaleProgress = calculateProgress(scrollTop, triggerStart, triggerEnd);
      const targetScale = baseScale + index * itemScale;
      const scale = 1 - scaleProgress * (1 - targetScale);
      const rotation = rotationAmount
        ? index * rotationAmount * scaleProgress
        : 0;

      let blur = 0;
      if (blurAmount) {
        let topCardIndex = 0;

        for (let i = 0; i < cardsRef.current.length; i += 1) {
          const currentTop = getElementOffset(cardsRef.current[i]);
          const currentTriggerStart =
            currentTop - stackPositionPx - itemStackDistance * i;
          if (scrollTop >= currentTriggerStart) {
            topCardIndex = i;
          }
        }

        if (index < topCardIndex) {
          blur = Math.max(0, (topCardIndex - index) * blurAmount);
        }
      }

      let translateY = 0;
      const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd;

      if (isPinned) {
        translateY =
          scrollTop - cardTop + stackPositionPx + itemStackDistance * index;
      } else if (scrollTop > pinEnd) {
        translateY = pinEnd - cardTop + stackPositionPx + itemStackDistance * index;
      }

      const newTransform = {
        translateY: Math.round(translateY * 100) / 100,
        scale: Math.round(scale * 1000) / 1000,
        rotation: Math.round(rotation * 100) / 100,
        blur: Math.round(blur * 100) / 100,
      };

      const lastTransform = lastTransformsRef.current.get(index);
      const hasChanged =
        !lastTransform ||
        Math.abs(lastTransform.translateY - newTransform.translateY) > 0.1 ||
        Math.abs(lastTransform.scale - newTransform.scale) > 0.001 ||
        Math.abs(lastTransform.rotation - newTransform.rotation) > 0.1 ||
        Math.abs(lastTransform.blur - newTransform.blur) > 0.1;

      if (hasChanged) {
        const transform = `translate3d(0, ${newTransform.translateY}px, 0) scale(${newTransform.scale}) rotate(${newTransform.rotation}deg)`;
        const filter = newTransform.blur > 0 ? `blur(${newTransform.blur}px)` : "";

        card.style.transform = transform;
        card.style.filter = filter;
        lastTransformsRef.current.set(index, newTransform);
      }

      if (index === cardsRef.current.length - 1) {
        const isInView = scrollTop >= pinStart && scrollTop <= pinEnd;
        if (isInView && !stackCompletedRef.current) {
          stackCompletedRef.current = true;
          onStackComplete?.();
        } else if (!isInView && stackCompletedRef.current) {
          stackCompletedRef.current = false;
        }
      }
    });

    isUpdatingRef.current = false;
  }, [
    baseScale,
    blurAmount,
    calculateProgress,
    getElementOffset,
    getScrollData,
    itemScale,
    itemStackDistance,
    onStackComplete,
    parsePercentage,
    rotationAmount,
    scaleEndPosition,
    stackPosition,
    useWindowScroll,
  ]);

  const handleScroll = useCallback(() => {
    updateCardTransforms();
  }, [updateCardTransforms]);

  const queueUpdate = useCallback(() => {
    if (updateFrameRef.current) {
      return;
    }

    updateFrameRef.current = window.requestAnimationFrame(() => {
      updateFrameRef.current = null;
      updateCardTransforms();
    });
  }, [updateCardTransforms]);

  const setupInternalLenis = useCallback(() => {
    if (useWindowScroll) {
      return null;
    }

    const scroller = scrollerRef.current;
    const inner = innerRef.current;

    if (!scroller || !inner) {
      return null;
    }

    const lenis = new Lenis({
      wrapper: scroller,
      content: inner,
      autoRaf: false,
      duration: 1.2,
      lerp: 0.1,
      smoothWheel: true,
      touchMultiplier: 2,
      wheelMultiplier: 1,
      infinite: false,
      syncTouch: true,
      syncTouchLerp: 0.075,
    });

    lenis.on("scroll", handleScroll);

    const raf = (time: number) => {
      lenisFrameRef.current = null;

      if (isPausedRef.current || reduceMotionRef.current) {
        return;
      }

      lenis.raf(time);
      lenisFrameRef.current = window.requestAnimationFrame(raf);
    };

    startLenisRafRef.current = () => {
      if (
        lenisFrameRef.current ||
        isPausedRef.current ||
        reduceMotionRef.current
      ) {
        return;
      }

      lenisFrameRef.current = window.requestAnimationFrame(raf);
    };

    startLenisRafRef.current();
    lenisRef.current = lenis;
    return lenis;
  }, [handleScroll, useWindowScroll]);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;

    if (!scroller) {
      return;
    }

    reduceMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const cards = Array.from(
      (useWindowScroll ? document : scroller).querySelectorAll<HTMLElement>(
        ".scroll-stack-card"
      )
    );
    cardsRef.current = cards;
    const transformsCache = lastTransformsRef.current;

    cards.forEach((card, index) => {
      if (index < cards.length - 1) {
        card.style.marginBottom = `${itemDistance}px`;
      }
      card.style.willChange = "transform, filter";
      card.style.backfaceVisibility = "hidden";
      card.style.transformOrigin = "top center";
      card.style.transform = "translateZ(0)";
      card.style.webkitTransform = "translateZ(0)";
      card.style.perspective = "1000px";
      card.style.webkitPerspective = "1000px";
      card.style.transition = `transform ${scaleDuration}s cubic-bezier(0.22, 1, 0.36, 1), filter 0.25s ease`;
    });

    setupInternalLenis();
    updateCardTransforms();

    const handleResize = () => {
      if (resizeFrameRef.current) {
        window.cancelAnimationFrame(resizeFrameRef.current);
      }

      resizeFrameRef.current = window.requestAnimationFrame(() => {
        resizeFrameRef.current = null;
        queueUpdate();
      });
    };

    let cleanupScroll: (() => void) | undefined;

    if (useWindowScroll) {
      window.addEventListener("scroll", handleScroll, { passive: true });
      cleanupScroll = () => window.removeEventListener("scroll", handleScroll);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      if (updateFrameRef.current) {
        window.cancelAnimationFrame(updateFrameRef.current);
        updateFrameRef.current = null;
      }
      if (lenisFrameRef.current) {
        window.cancelAnimationFrame(lenisFrameRef.current);
        lenisFrameRef.current = null;
      }
      if (resizeFrameRef.current) {
        window.cancelAnimationFrame(resizeFrameRef.current);
      }
      window.removeEventListener("resize", handleResize);
      cleanupScroll?.();
      startLenisRafRef.current = null;
      lenisRef.current?.destroy();
      lenisRef.current = null;
      stackCompletedRef.current = false;
      cardsRef.current = [];
      transformsCache.clear();
      isUpdatingRef.current = false;
    };
  }, [
    baseScale,
    blurAmount,
    itemDistance,
    itemScale,
    itemStackDistance,
    onStackComplete,
    rotationAmount,
    scaleEndPosition,
    scaleDuration,
    stackPosition,
    setupInternalLenis,
    updateCardTransforms,
    useWindowScroll,
  ]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotionRef.current = motionQuery.matches;

    const applyState = () => {
      isPausedRef.current = !(isInViewRef.current && isPageVisibleRef.current);

      if (!isPausedRef.current && !reduceMotionRef.current) {
        startLenisRafRef.current?.();
        queueUpdate();
      }
    };

    const clearTransforms = () => {
      cardsRef.current.forEach((card) => {
        card.style.transform = "translateZ(0)";
        card.style.filter = "";
      });
      lastTransformsRef.current.clear();
    };

    const target = scrollerRef.current;

    let intersectionObserver: IntersectionObserver | null = null;

    if (target) {
      intersectionObserver = new IntersectionObserver((entries) => {
        isInViewRef.current = entries[0]?.isIntersecting ?? true;
        applyState();
      });
      intersectionObserver.observe(target);
    }

    const handleVisibilityChange = () => {
      isPageVisibleRef.current = !document.hidden;
      applyState();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reduceMotionRef.current = event.matches;

      if (reduceMotionRef.current) {
        if (lenisFrameRef.current) {
          window.cancelAnimationFrame(lenisFrameRef.current);
          lenisFrameRef.current = null;
        }
        clearTransforms();
      }

      applyState();
    };
    motionQuery.addEventListener("change", handleMotionChange);

    applyState();

    return () => {
      intersectionObserver?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [queueUpdate, useWindowScroll]);

  useEffect(() => {
    queueUpdate();
  }, [
    baseScale,
    blurAmount,
    itemScale,
    itemStackDistance,
    queueUpdate,
    rotationAmount,
    scaleEndPosition,
    stackPosition,
  ]);

  return (
    <div
      ref={scrollerRef}
      className={`scroll-stack-scroller ${styles.scroller} ${
        useWindowScroll ? styles.windowScroll : styles.internalScroll
      } ${className}`.trim()}
    >
      <div ref={innerRef} className={`scroll-stack-inner ${styles.inner}`}>
        {children}
        <div
          data-scroll-stack-end
          className={`scroll-stack-end ${styles.end}`}
        />
      </div>
    </div>
  );
}
