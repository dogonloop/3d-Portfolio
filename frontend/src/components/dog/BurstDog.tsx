"use client";

import { useEffect } from "react";
import { useDogScene } from "./useDogScene";

const loaders = {
  letters: () => import("./smashScene").then((m) => (c: HTMLCanvasElement) => m.createSmash(c, { paper: "#d7263d", height: 6.9, pose: "point", maxDpr: 2 })),
  lost: () => import("./smashScene").then((m) => (c: HTMLCanvasElement) => m.createSmash(c, { paper: "#f2e6c9", height: 6.6, pose: "guilty", maxDpr: 2 })),
};

/** Knocks twice and bursts through whatever he is placed on, the first time it is properly in view. */
export default function BurstDog({ scene: kind, still, say }: { scene: keyof typeof loaders; still: string; say?: string }) {
  const { canvasRef, scene, state } = useDogScene(loaders[kind]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (state !== "live" || !canvas) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      [[250, 0.5], [750, 1]].forEach(([ms, amount]) => timers.push(setTimeout(() => scene.current?.crack(amount), ms)));
      timers.push(setTimeout(() => { scene.current?.open(true); canvas.parentElement?.classList.add("out"); }, 1250));
    }, { threshold: 0.55 });
    seen.observe(canvas);
    return () => { seen.disconnect(); timers.forEach(clearTimeout); };
  }, [state, canvasRef, scene]);

  return (
    <div className={`burst-dog ${kind} ${state}`} aria-hidden="true" onClick={() => scene.current?.pat()}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {state === "still" && <img src={still} alt="" loading="lazy" />}
      <canvas ref={canvasRef} />
      {say && <span className="burst-say">{say}</span>}
    </div>
  );
}
