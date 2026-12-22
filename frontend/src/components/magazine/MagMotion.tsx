"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Everything that slides, stamps or gets pasted in as it arrives. Each one gets `--in`, 0 to 1; CSS decides what that means. */
const ARRIVES = "#issue :not(#grind *):is(section.mag > .kicker, section.mag > .deck, .hd, .xp-logo, .fig, .g, .feat, .col-item, .card, .gpa, .ad, .dir, .m, .honor)";

const shown = (v: number, unit: string) => {
  if (unit === "min") return v >= 60 ? `${Math.floor(v / 60)}h ${String(Math.round(v % 60)).padStart(2, "0")}m` : `${Math.round(v)} min`;
  if (unit === "sec") return `${Math.floor(v / 60)}:${String(Math.round(v % 60)).padStart(2, "0")}`;
  return unit === "%" ? `${Math.round(v)}%` : `${Math.round(v)} ${unit}`;
};

/** Ties the magazine to the scrollbar: forwards, backwards, or stopped halfway. Renders nothing. */
export default function MagMotion() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const issue = document.getElementById("issue");
    if (!issue) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(ARRIVES).forEach((el) => {
        gsap.fromTo(el, { "--in": 0 }, {
          "--in": 1, ease: "none",
          scrollTrigger: { trigger: el, start: "clamp(top 100%)", end: "clamp(top 66%)", scrub: 0.35 },
        });
      });

      // the cover: he stays a moment longer than the page does
      gsap.fromTo(".hero-wrap", { "--leave": 0 }, { "--leave": 1, ease: "none", scrollTrigger: { trigger: "#cover", start: "top top", end: "bottom top", scrub: true } });

      // by the numbers
      const nums = issue.querySelector<HTMLElement>(".nums");
      if (nums) {
        const tl = gsap.timeline({ scrollTrigger: { trigger: nums, start: "top 52px", end: "bottom bottom", scrub: 0.4 } });
        nums.querySelectorAll<HTMLElement>(".num").forEach((scene, i) => {
          const { from, to, unit = "", after = "" } = scene.dataset;
          const fig = scene.querySelector("b")!;
          const o = { p: 0 };
          const draw = () => {
            scene.style.setProperty("--p", o.p.toFixed(4));
            fig.textContent = o.p > 0.995 ? after : shown(Number(from) + (Number(to) - Number(from)) * o.p, unit);
          };
          draw();
          if (i) tl.fromTo(scene, { "--wipe": 0 }, { "--wipe": 1, duration: 0.45, ease: "power2.inOut" });
          tl.to(o, { p: 1, duration: 1, ease: "power1.inOut", onUpdate: draw }, i ? "-=0.05" : 0.12);
          tl.to({}, { duration: 0.4 });
        });
      }

      gsap.utils.toArray<HTMLElement>(".ticker > div").forEach((row, i) => {
        gsap.fromTo(row, { xPercent: i ? -30 : 0 }, { xPercent: i ? 0 : -30, ease: "none", scrollTrigger: { trigger: row.parentElement, start: "top bottom", end: "bottom top", scrub: 0.4 } });
      });
      gsap.utils.toArray<HTMLElement>(".feat .shot img").forEach((img) => {
        gsap.fromTo(img, { yPercent: -2.4 }, { yPercent: 2.4, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      return () => {
        // hand back the finished page
        nums?.querySelectorAll<HTMLElement>(".num").forEach((n) => { n.style.removeProperty("--p"); n.querySelector("b")!.textContent = n.dataset.after ?? ""; });
      };
    });

    return () => mm.revert();
  }, []);
  return null;
}
