"use client";

import { useEffect, useMemo, useState } from "react";
import PillNav from "@/components/PillNav";
import { portfolioData } from "@/lib/portfolio-data";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Interests", href: "#interests" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Publications", href: "#publications" },
  { label: "Research", href: "#research" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contacts", href: "#contacts" },
];

export default function Navbar() {
  const [activeHref, setActiveHref] = useState("#home");

  const sections = useMemo(
    () => navLinks.map((item) => item.href).filter((href) => href.startsWith("#")),
    []
  );

  useEffect(() => {
    const updateActive = () => {
      const offset = 160;
      let current = "#home";

      sections.forEach((href) => {
        const section = document.querySelector(href);

        if (!section) {
          return;
        }

        const top = section.getBoundingClientRect().top + window.scrollY;

        if (window.scrollY + offset >= top) {
          current = href;
        }
      });

      setActiveHref(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [sections]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="mx-auto flex w-full max-w-[1200px] justify-center">
        <PillNav
          logoAlt={portfolioData.name}
          logoText={portfolioData.initials}
          items={navLinks}
          activeHref={activeHref}
          baseColor="rgba(2, 6, 23, 0.8)"
          pillColor="rgba(255,255,255,0.04)"
          hoveredPillTextColor="#020617"
          pillTextColor="#E2E8F0"
          initialLoadAnimation={false}
        />
      </div>
    </header>
  );
}
