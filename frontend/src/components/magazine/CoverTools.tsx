"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** A point in cover-relative units (0-1), so a doodle survives resizes. */
type Pt = [x: number, y: number, t: number];
type Stroke = { color: string; pts: Pt[] };

const INKS = [
  { name: "Black ink", color: "#17130f" },
  { name: "Red ink", color: "#d7263d" },
  { name: "Blue ink", color: "#1f6fa0" },
];
const SAVE_KEY = "gow:doodle";

/**
 * Doodle on the magazine cover. The canvas covers the whole cover (#cover) and only
 * takes the pointer while doodle mode is on; the toolbar always stays above it.
 */
export default function CoverTools() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Stroke[]>([]);
  const current = useRef<Stroke | null>(null);
  const [on, setOn] = useState(false);
  const [ink, setInk] = useState(INKS[0].color);
  const [count, setCount] = useState(0);

  const draw = useCallback(() => {
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const w = c.width / dpr;
    const h = c.height / dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const s of strokes.current) {
      ctx.strokeStyle = s.color;
      ctx.fillStyle = s.color;
      if (s.pts.length === 1) {
        ctx.beginPath();
        ctx.arc(s.pts[0][0] * w, s.pts[0][1] * h, 3.5, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      for (let i = 1; i < s.pts.length; i++) {
        const [x0, y0, t0] = s.pts[i - 1];
        const [x1, y1, t1] = s.pts[i];
        const dist = Math.hypot((x1 - x0) * w, (y1 - y0) * h);
        const speed = dist / Math.max(t1 - t0, 1);
        ctx.lineWidth = Math.max(2.5, Math.min(7, 7 - speed * 1.6)); // faster = thinner, like a real pen
        ctx.beginPath();
        ctx.moveTo(x0 * w, y0 * h);
        ctx.lineTo(x1 * w, y1 * h);
        ctx.stroke();
      }
    }
  }, []);

  // size the canvas to the whole cover, sharp on high-DPI screens, and keep it sized
  useEffect(() => {
    const c = canvasRef.current;
    const host = document.getElementById("cover");
    if (!c || !host) return;
    try {
      strokes.current = JSON.parse(localStorage.getItem(SAVE_KEY) || "[]");
      setCount(strokes.current.length);
    } catch {
      strokes.current = [];
    }
    const fit = () => {
      const dpr = window.devicePixelRatio || 1;
      c.width = Math.round(host.offsetWidth * dpr);
      c.height = Math.round(host.offsetHeight * dpr);
      draw();
    };
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    fit();
    return () => ro.disconnect();
  }, [draw]);

  // doodle mode: highlight the drawable area, pause the dot trail, Esc to finish
  useEffect(() => {
    document.body.toggleAttribute("data-doodling", on);
    document.getElementById("cover")?.classList.toggle("doodling", on);
    if (!on) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOn(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [on]);

  const persist = () => {
    setCount(strokes.current.length);
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(strokes.current));
    } catch {
      // storage full or blocked: the doodle just won't be remembered
    }
  };

  const point = (e: React.PointerEvent<HTMLCanvasElement>): Pt => {
    const r = e.currentTarget.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, e.timeStamp];
  };

  const save = () => {
    const c = canvasRef.current;
    if (!c) return;
    const out = document.createElement("canvas");
    out.width = c.width;
    out.height = c.height;
    const ctx = out.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#f2e6c9";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(c, 0, 0);
    ctx.fillStyle = "#d7263d";
    ctx.font = `${Math.round(18 * (window.devicePixelRatio || 1))}px sans-serif`;
    ctx.fillText("Doodled on Ghost Of Web, No. 01", 16, out.height - 16);
    const a = document.createElement("a");
    a.href = out.toDataURL("image/png");
    a.download = "ghost-of-web-doodle.png";
    a.click();
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className={`doodle${on ? " active" : ""}`}
        aria-hidden="true"
        onPointerDown={(e) => {
          if (!on) return;
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          current.current = { color: ink, pts: [point(e)] };
          strokes.current.push(current.current);
          draw();
        }}
        onPointerMove={(e) => {
          if (!current.current) return;
          current.current.pts.push(point(e));
          draw();
        }}
        onPointerUp={() => {
          if (current.current) persist();
          current.current = null;
        }}
        onPointerCancel={() => {
          current.current = null;
        }}
      />
      <div className="tools doodle-bar">
        {!on ? (
          <>
            <button type="button" className="gbtn" onClick={() => setOn(true)}>
              ✎ DOODLE ON THIS COVER
            </button>
            {count > 0 && (
              <button
                type="button"
                className="gbtn"
                onClick={() => {
                  strokes.current = [];
                  persist();
                  draw();
                }}
              >
                ERASE MY DOODLE
              </button>
            )}
            <button type="button" className="gbtn y" onClick={() => window.dispatchEvent(new Event("gow:replay"))}>
              ↺ REPLAY THE COMIC
            </button>
          </>
        ) : (
          <>
            <span className="doodle-hint">DRAW ANYWHERE ON THE COVER ↗</span>
            <div className="inks" role="radiogroup" aria-label="Ink colour">
              {INKS.map((i) => (
                <button
                  key={i.color}
                  type="button"
                  role="radio"
                  aria-checked={ink === i.color}
                  aria-label={i.name}
                  className={`ink${ink === i.color ? " picked" : ""}`}
                  style={{ background: i.color }}
                  onClick={() => setInk(i.color)}
                />
              ))}
            </div>
            <button
              type="button"
              className="gbtn"
              disabled={count === 0}
              onClick={() => {
                strokes.current.pop();
                persist();
                draw();
              }}
            >
              UNDO
            </button>
            <button
              type="button"
              className="gbtn"
              disabled={count === 0}
              onClick={() => {
                strokes.current = [];
                persist();
                draw();
              }}
            >
              CLEAR
            </button>
            <button type="button" className="gbtn" disabled={count === 0} onClick={save}>
              SAVE PNG
            </button>
            <button type="button" className="gbtn on" onClick={() => setOn(false)}>
              DONE (ESC)
            </button>
          </>
        )}
      </div>
    </>
  );
}
