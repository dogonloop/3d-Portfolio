"use client";

import { useEffect, useRef, useState } from "react";

/** Slow phones, data saver and reduced motion get the still picture instead. */
function canRun3D() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || nav.connection?.saveData) return false;
  if ((nav.deviceMemory ?? 8) <= 2 || (nav.hardwareConcurrency ?? 8) <= 2) return false;
  return !!document.createElement("canvas").getContext("webgl2");
}

/**
 * Loads three.js and builds a scene only when its canvas gets close to the screen.
 * `load` must be a stable function (defined outside the component).
 */
export function useDogScene<T extends { dispose(): void }>(load: () => Promise<(canvas: HTMLCanvasElement) => T>, { wait = false, margin = "500px" } = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scene = useRef<T | null>(null);
  const [state, setState] = useState<"waiting" | "live" | "still">("waiting");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || wait) return;
    let gone = false;
    const still = () => { if (!gone) setState("still"); };
    const onLost = (e: Event) => { e.preventDefault(); scene.current?.dispose(); scene.current = null; still(); };
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      if (!canRun3D()) return still();
      load().then((create) => {
        if (gone) return;
        scene.current = create(canvas);
        canvas.addEventListener("webglcontextlost", onLost);
        setState("live");
      }).catch(still);
    }, { rootMargin: margin });
    near.observe(canvas);
    return () => {
      gone = true;
      near.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [load, wait, margin]);

  return { canvasRef, scene, state };
}
