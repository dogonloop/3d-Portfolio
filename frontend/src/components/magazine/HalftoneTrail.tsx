"use client";

import { useEffect, useRef } from "react";

const CELL = 14;

/** The cursor leaves a trail of print dots that fade, like ink soaking into newsprint. */
export default function HalftoneTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;

    let cols = 0;
    let heat = new Float32Array(0);
    let frame = 0;
    let active = false;

    const size = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cols = Math.ceil(window.innerWidth / CELL);
      heat = new Float32Array(cols * Math.ceil(window.innerHeight / CELL));
    };

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#d7263d";
      let alive = false;
      for (let i = 0; i < heat.length; i++) {
        const h = heat[i];
        if (h < 0.02) continue;
        alive = true;
        heat[i] = h * 0.93;
        ctx.beginPath();
        ctx.arc((i % cols) * CELL + CELL / 2, Math.floor(i / cols) * CELL + CELL / 2, h * CELL * 0.48, 0, Math.PI * 2);
        ctx.fill();
      }
      active = alive;
      frame = alive ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (document.body.hasAttribute("data-doodling")) return;
      const cx = Math.floor(e.clientX / CELL);
      const cy = Math.floor(e.clientY / CELL);
      for (let y = -3; y <= 3; y++) {
        for (let x = -3; x <= 3; x++) {
          const f = 1 - Math.hypot(x, y) / 4;
          const i = (cy + y) * cols + cx + x;
          if (f > 0 && cx + x >= 0 && cx + x < cols && i >= 0 && i < heat.length) heat[i] = Math.min(1, heat[i] + f * 0.35);
        }
      }
      if (!active) {
        active = true;
        frame = requestAnimationFrame(loop);
      }
    };

    size();
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="trail" aria-hidden="true" />;
}
