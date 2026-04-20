'use client';

import { useRef, useEffect, useState } from 'react';
import './FlowingMenu.css';

interface MenuItemData {
  link: string;
  text: string;
  image: string;
}

interface FlowingMenuProps {
  items?: MenuItemData[];
  speed?: number;
  textColor?: string;
  bgColor?: string;
  marqueeBgColor?: string;
  marqueeTextColor?: string;
  borderColor?: string;
}

function FlowingMenu({
  items = [],
  speed = 15,
  textColor = '#E2E8F0',
  bgColor = 'transparent',
  marqueeBgColor = '#7C3AED',
  marqueeTextColor = '#ffffff',
  borderColor = 'rgba(124,58,237,0.25)',
}: FlowingMenuProps) {
  return (
    <div className="menu-wrap" style={{ backgroundColor: bgColor }}>
      <nav className="menu">
        {items.map((item, idx) => (
          <MenuItem
            key={idx}
            {...item}
            speed={speed}
            textColor={textColor}
            marqueeBgColor={marqueeBgColor}
            marqueeTextColor={marqueeTextColor}
            borderColor={borderColor}
          />
        ))}
      </nav>
    </div>
  );
}

interface MenuItemProps extends MenuItemData {
  speed: number;
  textColor: string;
  marqueeBgColor: string;
  marqueeTextColor: string;
  borderColor: string;
}

function MenuItem({
  link, text, image, speed,
  textColor, marqueeBgColor, marqueeTextColor, borderColor,
}: MenuItemProps) {
  const itemRef       = useRef<HTMLDivElement>(null);
  const marqueeRef    = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(6);
  const rafRef = useRef<number>(0);
  const posRef = useRef(0);
  const dirRef = useRef(-1); // scrolls left

  // Calculate how many copies needed to fill viewport
  useEffect(() => {
    if (!marqueeInnerRef.current) return;
    const firstPart = marqueeInnerRef.current.querySelector<HTMLElement>('.marquee__part');
    if (!firstPart) return;
    const partW = firstPart.offsetWidth || 300;
    const needed = Math.ceil(window.innerWidth / partW) + 3;
    setCopies(Math.max(5, needed));
  }, [text, image]);

  // Vanilla rAF marquee loop
  useEffect(() => {
    const inner = marqueeInnerRef.current;
    if (!inner) return;

    const firstPart = inner.querySelector<HTMLElement>('.marquee__part');
    if (!firstPart) return;
    const partW = firstPart.offsetWidth || 300;
    const pxPerFrame = partW / (speed * 60); // speed seconds × 60fps

    const tick = () => {
      posRef.current += dirRef.current * pxPerFrame;
      // reset when scrolled one full part width
      if (posRef.current <= -partW) posRef.current += partW;
      if (posRef.current >= 0)      posRef.current -= partW;
      inner.style.transform = `translateX(${posRef.current}px)`;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [text, image, copies, speed]);

  // Edge-detect helpers
  const distMetric = (x: number, y: number, x2: number, y2: number) =>
    (x - x2) ** 2 + (y - y2) ** 2;

  const closestEdge = (mx: number, my: number, w: number, h: number) => {
    const top = distMetric(mx, my, w / 2, 0);
    const bot = distMetric(mx, my, w / 2, h);
    return top < bot ? 'top' : 'bottom';
  };

  const animateMarquee = (fromY: string, toY: string, fromInner: string, toInner: string) => {
    const mq = marqueeRef.current;
    const mi = marqueeInnerRef.current;
    if (!mq || !mi) return;

    // Instant set then transition
    mq.style.transition  = 'none';
    mi.style.transition  = 'none';
    mq.style.transform   = `translate3d(0,${fromY},0)`;
    mi.style.transform   = `translateX(${posRef.current}px) translateY(${fromInner})`;

    // Force reflow
    mq.getBoundingClientRect();

    mq.style.transition  = 'transform 0.6s cubic-bezier(0.77,0,0.175,1)';
    mi.style.transition  = 'transform 0.6s cubic-bezier(0.77,0,0.175,1)';
    mq.style.transform   = `translate3d(0,${toY},0)`;
    mi.style.transform   = `translateX(${posRef.current}px) translateY(${toInner})`;
  };

  const handleMouseEnter = (ev: React.MouseEvent<HTMLAnchorElement>) => {
    if (!itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = closestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);
    animateMarquee(
      edge === 'top' ? '-101%' : '101%', '0%',
      edge === 'top' ?  '101%' : '-101%', '0%'
    );
  };

  const handleMouseLeave = (ev: React.MouseEvent<HTMLAnchorElement>) => {
    if (!itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = closestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);
    animateMarquee(
      '0%', edge === 'top' ? '-101%' : '101%',
      '0%', edge === 'top' ?  '101%' : '-101%'
    );
  };

  return (
    <div className="menu__item" ref={itemRef} style={{ borderColor }}>
      <a
        className="menu__item-link"
        href={link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ color: textColor }}
      >
        {text}
      </a>
      <div
        className="marquee"
        ref={marqueeRef}
        style={{ backgroundColor: marqueeBgColor, transform: 'translate3d(0,101%,0)' }}
      >
        <div className="marquee__inner-wrap">
          <div
            className="marquee__inner"
            ref={marqueeInnerRef}
            aria-hidden="true"
            style={{ transform: 'translateX(0px)' }}
          >
            {[...Array(copies)].map((_, idx) => (
              <div className="marquee__part" key={idx} style={{ color: marqueeTextColor }}>
                <span>{text}</span>
                <div className="marquee__img" style={{ backgroundImage: `url(${image})` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlowingMenu;
