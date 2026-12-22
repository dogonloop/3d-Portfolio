"use client";

import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import s from "./home.module.css";

/** The new colours spread out of the button, both ways. Both icons are always in the page, so nothing flickers on load. */
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const flip = (e: MouseEvent<HTMLButtonElement>) => {
    const dark = resolvedTheme !== "dark";
    const change = () => setTheme(dark ? "dark" : "light");
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return change();

    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const root = document.documentElement;
    const turn = String(performance.now());
    root.dataset.flip = turn;
    const show = document.startViewTransition(() => flushSync(change));
    show.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
        { duration: 520, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "both", pseudoElement: "::view-transition-new(root)" },
      );
    }).catch(() => { /* clicked again mid-way: the next one takes over */ });
    show.finished.finally(() => { if (root.dataset.flip === turn) delete root.dataset.flip; });
  };

  return (
    <button type="button" className={s.theme} aria-label="Switch between light and dark" title="Light or dark" onClick={flip}>
      <svg className={s.moon} viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" /></svg>
      <svg className={s.sun} viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7" /></svg>
    </button>
  );
}
