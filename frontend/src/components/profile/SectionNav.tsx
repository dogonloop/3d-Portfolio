"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const sections = [
  { id: "intro", label: "Intro", index: "00" },
  { id: "experience", label: "Experience", index: "01" },
  { id: "projects", label: "Projects", index: "02" },
  { id: "skills", label: "Toolkit", index: "03" },
];

const ACTIVATION_OFFSET = 140;

export default function SectionNav() {
  const [activeId, setActiveId] = useState("intro");
  const tickingRef = useRef(false);

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActive = () => {
      tickingRef.current = false;

      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= ACTIVATION_OFFSET) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const linkClass = (active: boolean) =>
    `group flex items-center gap-3 text-sm transition-colors ${
      active ? "text-text" : "text-text-muted hover:text-text"
    }`;
  const rule = (active: boolean) =>
    `hidden h-px transition-all duration-300 md:block ${
      active ? "w-8 bg-accent" : "w-3 bg-border group-hover:w-5 group-hover:bg-text-muted"
    }`;

  return (
    <nav
      aria-label="Sections"
      className="flex flex-row flex-wrap gap-x-5 gap-y-2 md:flex-col md:flex-nowrap md:gap-2.5"
    >
      {sections.map((section) => {
        const active = activeId === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={active ? "location" : undefined}
            className={linkClass(active)}
          >
            <span aria-hidden="true" className={rule(active)} />
            <span
              className={`font-mono text-[11px] tabular-nums ${active ? "text-accent" : ""}`}
            >
              {section.index}
            </span>
            {section.label}
          </a>
        );
      })}
      <Link href="/blog" className={linkClass(false)}>
        <span aria-hidden="true" className={rule(false)} />
        <span className="font-mono text-[11px] tabular-nums">04</span>
        Writing
      </Link>
    </nav>
  );
}
