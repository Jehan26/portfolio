"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import styles from "@/components/PillNav.module.css";

type PillNavItem = {
  label: string;
  href: string;
  ariaLabel?: string;
};

type PillNavProps = {
  logo?: string;
  logoAlt?: string;
  logoText?: string;
  items: PillNavItem[];
  activeHref?: string;
  className?: string;
  ease?: string;
  baseColor?: string;
  pillColor?: string;
  hoveredPillTextColor?: string;
  pillTextColor?: string;
  onMobileMenuClick?: () => void;
  initialLoadAnimation?: boolean;
};

export default function PillNav({
  logo,
  logoAlt = "Logo",
  logoText,
  items,
  activeHref,
  className = "",
  ease = "power3.easeOut",
  baseColor = "rgba(2, 6, 23, 0.84)",
  pillColor = "rgba(255, 255, 255, 0.04)",
  hoveredPillTextColor = "#020617",
  pillTextColor,
  onMobileMenuClick,
  initialLoadAnimation = false,
}: PillNavProps) {
  const resolvedPillTextColor = pillTextColor ?? baseColor;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const circleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const timelineRefs = useRef<(gsap.core.Timeline | null)[]>([]);
  const tweenRefs = useRef<(gsap.core.Tween | null)[]>([]);
  const logoImageRef = useRef<HTMLImageElement | null>(null);
  const logoTweenRef = useRef<gsap.core.Tween | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const navItemsRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const layout = () => {
      circleRefs.current.forEach((circle) => {
        if (!circle?.parentElement) {
          return;
        }

        const pill = circle.parentElement as HTMLElement;
        const rect = pill.getBoundingClientRect();
        const { width, height } = rect;
        const radius = ((width * width) / 4 + height * height) / (2 * height);
        const diameter = Math.ceil(2 * radius) + 2;
        const delta =
          Math.ceil(
            radius - Math.sqrt(Math.max(0, radius * radius - (width * width) / 4))
          ) + 1;
        const originY = diameter - delta;

        circle.style.width = `${diameter}px`;
        circle.style.height = `${diameter}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`,
        });

        const label = pill.querySelector("[data-pill-label]") as HTMLElement | null;
        const hover = pill.querySelector(
          "[data-pill-label-hover]"
        ) as HTMLElement | null;

        if (label) {
          gsap.set(label, { y: 0 });
        }
        if (hover) {
          gsap.set(hover, { y: height + 12, opacity: 0 });
        }

        const index = circleRefs.current.indexOf(circle);
        if (index === -1) {
          return;
        }

        timelineRefs.current[index]?.kill();
        const timeline = gsap.timeline({ paused: true });

        timeline.to(
          circle as Element,
          {
            scale: 1.2,
            xPercent: -50,
            duration: 2,
            ease,
            overwrite: "auto",
          },
          0
        );

        if (label) {
          timeline.to(
            label,
            { y: -(height + 8), duration: 2, ease, overwrite: "auto" },
            0
          );
        }

        if (hover) {
          gsap.set(hover, { y: Math.ceil(height + 100), opacity: 0 });
          timeline.to(
            hover,
            { y: 0, opacity: 1, duration: 2, ease, overwrite: "auto" },
            0
          );
        }

        timelineRefs.current[index] = timeline;
      });
    };

    layout();
    window.addEventListener("resize", layout);

    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => {});
    }

    if (mobileMenuRef.current) {
      gsap.set(mobileMenuRef.current, { visibility: "hidden", opacity: 0, y: 12 });
    }

    if (initialLoadAnimation) {
      if (logoRef.current) {
        gsap.set(logoRef.current, { scale: 0 });
        gsap.to(logoRef.current, {
          scale: 1,
          duration: 0.6,
          ease,
        });
      }

      if (navItemsRef.current) {
        gsap.set(navItemsRef.current, {
          width: 0,
          overflow: "hidden",
        });
        gsap.to(navItemsRef.current, {
          width: "auto",
          duration: 0.6,
          ease,
        });
      }
    }

    return () => {
      window.removeEventListener("resize", layout);
      timelineRefs.current.forEach((timeline) => timeline?.kill());
      tweenRefs.current.forEach((tween) => tween?.kill());
      logoTweenRef.current?.kill();
    };
  }, [ease, initialLoadAnimation, items]);

  const handleEnter = (index: number) => {
    const timeline = timelineRefs.current[index];

    if (!timeline) {
      return;
    }

    tweenRefs.current[index]?.kill();
    tweenRefs.current[index] = timeline.tweenTo(timeline.duration(), {
      duration: 0.3,
      ease,
      overwrite: "auto",
    });
  };

  const handleLeave = (index: number) => {
    const timeline = timelineRefs.current[index];

    if (!timeline) {
      return;
    }

    tweenRefs.current[index]?.kill();
    tweenRefs.current[index] = timeline.tweenTo(0, {
      duration: 0.22,
      ease,
      overwrite: "auto",
    });
  };

  const handleLogoEnter = () => {
    if (!logoImageRef.current) {
      return;
    }

    logoTweenRef.current?.kill();
    gsap.set(logoImageRef.current, { rotate: 0 });
    logoTweenRef.current = gsap.to(logoImageRef.current, {
      rotate: 360,
      duration: 0.2,
      ease,
      overwrite: "auto",
    });
  };

  const toggleMobileMenu = () => {
    const nextState = !isMobileMenuOpen;
    setIsMobileMenuOpen(nextState);

    if (hamburgerRef.current) {
      const lines = hamburgerRef.current.querySelectorAll("span");
      if (nextState) {
        gsap.to(lines[0], { rotation: 45, y: 3, duration: 0.28, ease });
        gsap.to(lines[1], { rotation: -45, y: -3, duration: 0.28, ease });
      } else {
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.22, ease });
        gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.22, ease });
      }
    }

    if (mobileMenuRef.current) {
      if (nextState) {
        gsap.set(mobileMenuRef.current, { visibility: "visible" });
        gsap.fromTo(
          mobileMenuRef.current,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.28,
            ease,
          }
        );
      } else {
        gsap.to(mobileMenuRef.current, {
          opacity: 0,
          y: 12,
          duration: 0.2,
          ease,
          onComplete: () => {
            if (mobileMenuRef.current) {
              gsap.set(mobileMenuRef.current, { visibility: "hidden" });
            }
          },
        });
      }
    }

    onMobileMenuClick?.();
  };

  const cssVars = {
    "--base": baseColor,
    "--pill-bg": pillColor,
    "--hover-text": hoveredPillTextColor,
    "--pill-text": resolvedPillTextColor,
  } as React.CSSProperties;

  return (
    <div className={styles.container}>
      <nav
        className={`${styles.nav} ${className}`.trim()}
        aria-label="Primary"
        style={cssVars}
      >
        <a
          href={items[0]?.href || "#home"}
          aria-label="Home"
          className={styles.logo}
          onMouseEnter={handleLogoEnter}
          ref={logoRef}
        >
          {logo ? (
            <img
              src={logo}
              alt={logoAlt}
              className={styles.logoImage}
              ref={logoImageRef}
            />
          ) : (
            <span className={styles.logoText}>{logoText ?? logoAlt}</span>
          )}
        </a>

        <div
          ref={navItemsRef}
          className={`${styles.navItems} ${styles.desktopOnly}`.trim()}
        >
          <ul className={styles.list} role="menubar">
            {items.map((item, index) => (
              <li key={item.href} className={styles.listItem} role="none">
                <a
                  href={item.href}
                  role="menuitem"
                  aria-label={item.ariaLabel || item.label}
                  className={`${styles.pill} ${
                    activeHref === item.href ? styles.active : ""
                  }`.trim()}
                  onMouseEnter={() => handleEnter(index)}
                  onMouseLeave={() => handleLeave(index)}
                >
                  <span
                    ref={(element) => {
                      circleRefs.current[index] = element;
                    }}
                    className={styles.hoverCircle}
                    aria-hidden="true"
                  />
                  <span className={styles.labelStack}>
                    <span data-pill-label className={styles.label}>
                      {item.label}
                    </span>
                    <span
                      data-pill-label-hover
                      className={styles.labelHover}
                      aria-hidden="true"
                    >
                      {item.label}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation-menu"
          onClick={toggleMobileMenu}
          ref={hamburgerRef}
          className={`${styles.mobileButton} ${styles.mobileOnly}`.trim()}
        >
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
        </button>
      </nav>

      <div
        id="mobile-navigation-menu"
        ref={mobileMenuRef}
        className={`${styles.mobileMenu} ${styles.mobileOnly}`.trim()}
        style={cssVars}
      >
        <ul className={styles.mobileMenuList}>
          {items.map((item) => (
            <li key={`mobile-${item.href}`}>
              <a
                href={item.href}
                className={`${styles.mobileMenuLink} ${
                  activeHref === item.href ? styles.mobileMenuLinkActive : ""
                }`.trim()}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
