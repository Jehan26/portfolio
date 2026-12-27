"use client";

import { CSSProperties, memo, useEffect, useRef } from "react";
import styles from "@/components/DotField.module.css";

const TWO_PI = Math.PI * 2;

type Dot = {
  ax: number;
  ay: number;
  sx: number;
  sy: number;
  vx: number;
  vy: number;
  x: number;
  y: number;
};

type DotFieldProps = {
  dotRadius?: number;
  dotSpacing?: number;
  cursorRadius?: number;
  cursorForce?: number;
  bulgeOnly?: boolean;
  bulgeStrength?: number;
  glowRadius?: number;
  sparkle?: boolean;
  waveAmplitude?: number;
  gradientFrom?: string;
  gradientTo?: string;
  glowColor?: string;
  className?: string;
  style?: CSSProperties;
};

const DotField = memo(function DotField({
  dotRadius = 1.5,
  dotSpacing = 14,
  cursorRadius = 500,
  cursorForce = 0.1,
  bulgeOnly = true,
  bulgeStrength = 67,
  glowRadius = 160,
  sparkle = false,
  waveAmplitude = 0,
  gradientFrom = "rgba(168, 85, 247, 0.35)",
  gradientTo = "rgba(180, 151, 207, 0.25)",
  glowColor = "#120F17",
  className = "",
  style,
}: DotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const mouseRef = useRef({
    x: -9999,
    y: -9999,
    prevX: -9999,
    prevY: -9999,
    speed: 0,
  });
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef({ w: 0, h: 0, offsetX: 0, offsetY: 0 });
  const glowOpacityRef = useRef(0);
  const engagementRef = useRef(0);
  const rebuildRef = useRef<(() => void) | null>(null);
  const glowIdRef = useRef(
    `dot-field-glow-${Math.random().toString(36).slice(2, 9)}`
  );
  const propsRef = useRef({
    dotRadius,
    dotSpacing,
    cursorRadius,
    cursorForce,
    bulgeOnly,
    bulgeStrength,
    sparkle,
    waveAmplitude,
    gradientFrom,
    gradientTo,
  });

  propsRef.current = {
    dotRadius,
    dotSpacing,
    cursorRadius,
    cursorForce,
    bulgeOnly,
    bulgeStrength,
    sparkle,
    waveAmplitude,
    gradientFrom,
    gradientTo,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const glow = glowRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d", { alpha: true });

    if (!context) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let isInView = true;
    let isPageVisible = !document.hidden;
    let running = false;
    let speedInterval: ReturnType<typeof setInterval> | null = null;
    let resizeTimer: ReturnType<typeof setTimeout>;

    const buildDots = (width: number, height: number) => {
      const currentProps = propsRef.current;
      const step = currentProps.dotRadius + currentProps.dotSpacing;
      const cols = Math.floor(width / step);
      const rows = Math.floor(height / step);
      const padX = (width % step) / 2;
      const padY = (height % step) / 2;
      const dots = new Array(rows * cols);
      let index = 0;

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const ax = padX + col * step + step / 2;
          const ay = padY + row * step + step / 2;
          dots[index++] = { ax, ay, sx: ax, sy: ay, vx: 0, vy: 0, x: ax, y: ay };
        }
      }

      dotsRef.current = dots;
    };

    const doResize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();

      if (!rect) {
        return;
      }

      const width = rect.width;
      const height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      sizeRef.current = {
        w: width,
        h: height,
        offsetX: rect.left + window.scrollX,
        offsetY: rect.top + window.scrollY,
      };

      buildDots(width, height);

      if (reducedMotion && !running) {
        render();
      }
    };

    const resize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(doResize, 100);
    };

    const onMouseMove = (event: MouseEvent) => {
      const size = sizeRef.current;
      mouseRef.current.x = event.pageX - size.offsetX;
      mouseRef.current.y = event.pageY - size.offsetY;
    };

    const updateMouseSpeed = () => {
      const mouse = mouseRef.current;
      const dx = mouse.prevX - mouse.x;
      const dy = mouse.prevY - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      mouse.speed += (distance - mouse.speed) * 0.5;
      if (mouse.speed < 0.001) mouse.speed = 0;
      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;
    };

    let frameCount = 0;

    const render = () => {
      const dots = dotsRef.current;
      const mouse = mouseRef.current;
      const { w, h } = sizeRef.current;
      const currentProps = propsRef.current;
      const time = frameCount * 0.02;

      const targetEngagement = Math.min(mouse.speed / 5, 1);
      engagementRef.current +=
        (targetEngagement - engagementRef.current) * 0.06;
      if (engagementRef.current < 0.001) engagementRef.current = 0;
      const engagement = engagementRef.current;

      glowOpacityRef.current += (engagement - glowOpacityRef.current) * 0.08;

      if (glow) {
        glow.setAttribute("cx", `${mouse.x}`);
        glow.setAttribute("cy", `${mouse.y}`);
        glow.style.opacity = `${glowOpacityRef.current}`;
      }

      context.clearRect(0, 0, w, h);

      const gradient = context.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, currentProps.gradientFrom);
      gradient.addColorStop(1, currentProps.gradientTo);
      context.fillStyle = gradient;

      const cursorRadiusSq = currentProps.cursorRadius * currentProps.cursorRadius;
      const radius = currentProps.dotRadius / 2;
      const isBulge = currentProps.bulgeOnly;

      context.beginPath();

      for (let i = 0; i < dots.length; i += 1) {
        const dot = dots[i];
        const dx = mouse.x - dot.ax;
        const dy = mouse.y - dot.ay;
        const distanceSq = dx * dx + dy * dy;

        if (distanceSq < cursorRadiusSq && engagement > 0.01) {
          const distance = Math.sqrt(distanceSq);

          if (isBulge) {
            const t = 1 - distance / currentProps.cursorRadius;
            const push = t * t * currentProps.bulgeStrength * engagement;
            const angle = Math.atan2(dy, dx);
            dot.sx += (dot.ax - Math.cos(angle) * push - dot.sx) * 0.15;
            dot.sy += (dot.ay - Math.sin(angle) * push - dot.sy) * 0.15;
          } else {
            const angle = Math.atan2(dy, dx);
            const move =
              (500 / distance) * (mouse.speed * currentProps.cursorForce);
            dot.vx += Math.cos(angle) * -move;
            dot.vy += Math.sin(angle) * -move;
          }
        } else if (isBulge) {
          dot.sx += (dot.ax - dot.sx) * 0.1;
          dot.sy += (dot.ay - dot.sy) * 0.1;
        }

        if (!isBulge) {
          dot.vx *= 0.9;
          dot.vy *= 0.9;
          dot.x = dot.ax + dot.vx;
          dot.y = dot.ay + dot.vy;
          dot.sx += (dot.x - dot.sx) * 0.1;
          dot.sy += (dot.y - dot.sy) * 0.1;
        }

        let drawX = dot.sx;
        let drawY = dot.sy;

        if (currentProps.waveAmplitude > 0) {
          drawY += Math.sin(dot.ax * 0.03 + time) * currentProps.waveAmplitude;
          drawX +=
            Math.cos(dot.ay * 0.03 + time * 0.7) *
            currentProps.waveAmplitude *
            0.5;
        }

        if (currentProps.sparkle) {
          const hash = ((i * 2654435761) ^ (frameCount >> 3)) >>> 0;

          if (hash % 100 < 3) {
            context.moveTo(drawX + radius * 1.8, drawY);
            context.arc(drawX, drawY, radius * 1.8, 0, TWO_PI);
          } else {
            context.moveTo(drawX + radius, drawY);
            context.arc(drawX, drawY, radius, 0, TWO_PI);
          }
        } else {
          context.moveTo(drawX + radius, drawY);
          context.arc(drawX, drawY, radius, 0, TWO_PI);
        }
      }

      context.fill();
    };

    const tick = () => {
      rafRef.current = null;
      frameCount += 1;
      render();

      if (running) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      running = false;

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      if (speedInterval) {
        clearInterval(speedInterval);
        speedInterval = null;
      }
    };

    const start = () => {
      if (running || reducedMotion || !isInView || !isPageVisible) {
        return;
      }

      running = true;
      speedInterval = setInterval(updateMouseSpeed, 20);

      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const updatePlayback = () => {
      if (reducedMotion) {
        stop();
        render();
        return;
      }

      if (isInView && isPageVisible) {
        start();
      } else {
        stop();
      }
    };

    doResize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    updatePlayback();

    const observerTarget = canvas.parentElement ?? canvas;
    const intersectionObserver = new IntersectionObserver((entries) => {
      isInView = entries[0]?.isIntersecting ?? true;
      updatePlayback();
    });
    intersectionObserver.observe(observerTarget);

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      updatePlayback();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      updatePlayback();
    };
    motionQuery.addEventListener("change", handleMotionChange);

    rebuildRef.current = () => {
      const { w, h } = sizeRef.current;
      if (w > 0 && h > 0) buildDots(w, h);
    };

    return () => {
      stop();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  useEffect(() => {
    rebuildRef.current?.();
  }, [dotRadius, dotSpacing]);

  return (
    <div
      className={`${styles.container} ${className}`.trim()}
      style={style}
    >
      <canvas ref={canvasRef} className={styles.canvas} />
      <svg ref={svgRef} className={styles.overlay}>
        <defs>
          <radialGradient id={glowIdRef.current}>
            <stop offset="0%" stopColor={glowColor} />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <circle
          ref={glowRef}
          cx="-9999"
          cy="-9999"
          r={glowRadius}
          fill={`url(#${glowIdRef.current})`}
          className={styles.glow}
        />
      </svg>
    </div>
  );
});

export default DotField;
