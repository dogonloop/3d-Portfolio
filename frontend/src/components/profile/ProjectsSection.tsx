"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { ownProjects } from "@/content/projects";
import SectionHeading from "@/components/ui/SectionHeading";

const PREVIEW_W = 300;
const PREVIEW_H = 188;
const OFFSET = 28;

/**
 * A row list of projects. On devices with a fine pointer, hovering a row shows its
 * cover in a small frame that trails the cursor (eased, not glued to it).
 */
export default function ProjectsSection() {
  const [active, setActive] = useState<number | null>(null);
  const [enabled, setEnabled] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  const tick = () => {
    const c = current.current;
    const t = target.current;
    c.x += (t.x - c.x) * 0.18;
    c.y += (t.y - c.y) * 0.18;
    if (frameRef.current) {
      frameRef.current.style.transform = `translate3d(${c.x}px, ${c.y}px, 0)`;
    }
    if (Math.abs(t.x - c.x) > 0.3 || Math.abs(t.y - c.y) > 0.3) {
      raf.current = requestAnimationFrame(tick);
    } else {
      raf.current = null;
    }
  };

  const place = (e: PointerEvent, snap = false) => {
    // Keep the frame inside the viewport: flip to the cursor's left near the right edge.
    const x =
      e.clientX + OFFSET + PREVIEW_W > window.innerWidth
        ? e.clientX - OFFSET - PREVIEW_W
        : e.clientX + OFFSET;
    const y = Math.min(
      Math.max(e.clientY - PREVIEW_H / 2, 12),
      window.innerHeight - PREVIEW_H - 12,
    );
    target.current = { x, y };
    if (snap) current.current = { x, y };
    if (!raf.current) raf.current = requestAnimationFrame(tick);
  };

  return (
    <section id="projects" className="mt-20 scroll-mt-10">
      <SectionHeading
        index="02"
        title="Own projects"
        aside={`${ownProjects.length.toString().padStart(2, "0")} shipped`}
      />

      <ul className="mt-4" onPointerLeave={() => setActive(null)}>
        {ownProjects.map((project, i) => (
          <li key={project.slug} className="border-b border-border last:border-b-0">
            <Link
              href={`/projects/${project.slug}`}
              onPointerEnter={(e) => {
                if (!enabled) return;
                place(e, active === null);
                setActive(i);
              }}
              onPointerMove={(e) => enabled && place(e)}
              onFocus={() => setActive(null)}
              className="group -mx-3 grid grid-cols-[2rem_1fr_auto] items-start gap-x-3 rounded-lg px-3 py-5 transition-colors hover:bg-bg-elevated/70"
            >
              <span className="pt-0.5 font-mono text-xs tabular-nums text-text-muted transition-colors group-hover:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <h3 className="font-serif text-base font-semibold text-text">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-text-muted">{project.desc}</p>
                <p className="mt-2 font-mono text-[11px] text-text-muted">
                  {project.tags.map((t) => t.name).join(" · ")}
                </p>
                {/* Touch and small screens get the cover inline instead of the hover frame. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.cover}
                  alt=""
                  loading="lazy"
                  className={`mt-4 aspect-[16/10] w-full rounded-md border border-border object-cover ${
                    enabled ? "hidden" : "sm:hidden"
                  }`}
                />
              </div>

              <span
                aria-hidden="true"
                className="pt-0.5 font-mono text-sm text-text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              >
                ↗
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {enabled && (
        <div
          ref={frameRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40"
          style={{ width: PREVIEW_W, height: PREVIEW_H }}
        >
          <div
            className={`relative h-full w-full overflow-hidden rounded-lg border border-border bg-bg-elevated shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] transition-[opacity,transform] duration-300 ease-out ${
              active === null ? "scale-95 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            {ownProjects.map((project, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={project.slug}
                src={project.cover}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                  active === i ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
