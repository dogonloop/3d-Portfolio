"use client";

import { useEffect, useRef, useState } from "react";
import LoopDog from "@/components/dog/LoopDog";
import { API_URL } from "@/lib/api";
import { getVisitorId } from "@/lib/visitor";
import s from "./home.module.css";

const SPEED = 150; // px a second

/** A line on the page with a dog on it. He trots about, comes over when you point at his line, and likes being petted. */
export default function DogWalk() {
  const strip = useRef<HTMLDivElement>(null);
  const dog = useRef<HTMLButtonElement>(null);
  const petted = useRef(0);
  const [pats, setPats] = useState<number | null>(null);
  const [hearts, setHearts] = useState<number[]>([]);

  useEffect(() => {
    const line = strip.current, el = dog.current;
    if (!line || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const room = () => line.clientWidth - el.offsetWidth;
    let x = 0, to = room() * 0.62, face = 1, wait = 0, last = 0, frame = 0;
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (document.documentElement.dataset.flip) return; // light and dark are swapping
      if (now < petted.current) { el.dataset.mood = "happy"; to = x; wait = 2.5; return; }
      const gap = to - x;
      if (Math.abs(gap) > 2) {
        face = Math.sign(gap);
        x += face * Math.min(Math.abs(gap), SPEED * dt);
        if (Math.abs(to - x) <= 2) wait = 3 + Math.random() * 4;
        el.dataset.mood = "run";
      } else {
        el.dataset.mood = "sit";
        wait -= dt;
        if (wait <= 0) to = Math.random() * room();
      }
      x = Math.max(0, Math.min(room(), x));
      el.style.transform = `translateX(${x.toFixed(1)}px)`;
      el.style.setProperty("--face", String(face));
    };
    // he only runs while someone can see him
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(loop); }
    });
    seen.observe(line);
    const come = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const want = Math.max(0, Math.min(room(), e.clientX - line.getBoundingClientRect().left - el.offsetWidth / 2));
      if (Math.abs(want - x) > el.offsetWidth * 0.45) to = want;
    };
    line.addEventListener("pointermove", come);
    return () => { cancelAnimationFrame(frame); seen.disconnect(); line.removeEventListener("pointermove", come); };
  }, []);

  const pet = async () => {
    petted.current = performance.now() + 1600;
    const id = Date.now();
    setHearts((h) => [...h.slice(-5), id]);
    setTimeout(() => setHearts((h) => h.filter((x) => x !== id)), 1100);
    try {
      const res = await fetch(`${API_URL}/api/mascot/pat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId: getVisitorId() }),
        signal: AbortSignal.timeout(5000),
      });
      const json = res.ok ? await res.json() : null;
      if (json?.success) setPats(json.data.count);
    } catch { /* offline: he still enjoyed it */ }
  };

  return (
    <div className={s.walk} ref={strip}>
      <button type="button" ref={dog} className={s.dog} data-mood="sit" onClick={pet} aria-label="Pet the dog">
        <LoopDog className={s.flip} />
        {hearts.map((h) => <i key={h} className={s.heart} style={{ left: `${35 + (h % 40)}%` }} aria-hidden="true">♥</i>)}
      </button>
      <span className={s.pats} aria-live="polite">{pats === null ? "" : `${pats.toLocaleString("en-IN")} pats so far`}</span>
    </div>
  );
}
