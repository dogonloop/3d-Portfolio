"use client";

import { useEffect } from "react";

/** Keep the contents strip, paper tint and reading progress in sync. */
export default function TocSpy() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc a[href^="#"]'));
    const sections = links
      .map((a) => document.getElementById(a.getAttribute("href")!.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    const issue = document.getElementById("issue");
    const strip = document.querySelector<HTMLElement>(".toc .wrap");
    if (!issue || !strip || sections.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = issue.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, bounds.height - innerHeight)));
      let current = "cover";
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= Math.max(126, innerHeight * .32) || progress === 1) current = s.id;
      }
      strip.parentElement!.style.setProperty("--read", (progress * 100).toFixed(2) + "%");
      if (issue.dataset.section === current) return;
      issue.dataset.section = current;
      links.forEach(a => {
        const active = a.hash === "#" + current;
        a.classList.toggle("active", active);
        if (!active) { a.removeAttribute("aria-current"); return; }
        a.setAttribute("aria-current", "location");
        if (strip.scrollWidth > strip.clientWidth) {
          const target = a.getBoundingClientRect();
          const nav = strip.getBoundingClientRect();
          strip.scrollLeft += target.left - nav.left - (nav.width - target.width) / 2;
        }
      });
      if (current === "cover") strip.scrollLeft = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // A plain #link leaves a history entry Next.js can't restore, which breaks Back from a project page.
    // pushState is patched by Next.js, so going through it keeps the entry whole.
    const jump = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const target = a && document.getElementById(a.hash.slice(1));
      if (!target || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      window.history.pushState(null, "", a.hash);
      target.scrollIntoView();
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    };
    issue.addEventListener("click", jump);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      issue.removeEventListener("click", jump);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
