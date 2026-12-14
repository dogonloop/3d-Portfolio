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

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const entrance = reduced || !("IntersectionObserver" in window) ? null : new IntersectionObserver(entries => {
      let offset = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entrance?.unobserve(entry.target);
        if (entry.boundingClientRect.top < 100) continue;
        entry.target.animate([
          { translate: "0 24px", rotate: "-1.4deg", opacity: .6 },
          { translate: "0 0", rotate: "0deg", opacity: 1 },
        ], { duration: 410, delay: Math.min(offset++ * 55, 170), easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" });
      }
    });
    issue.querySelectorAll("section.mag .hd,.feat,.frame,.xp").forEach(el => entrance?.observe(el));

    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = issue.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, bounds.height - innerHeight)));
      let current = "cover";
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= Math.max(126, innerHeight * .32) || progress === 1) current = s.id;
      }
      issue.style.setProperty("--read", (progress * 100).toFixed(2) + "%");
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
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      entrance?.disconnect();
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
