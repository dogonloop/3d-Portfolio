"use client";

import { useEffect, useRef, useState } from "react";
import { useDogScene } from "./useDogScene";

const load = () => import("./peekScene").then((m) => (c: HTMLCanvasElement) => m.createPeek(c, { up: false }));
const NAP_AFTER = 14000;

/** Pops up behind a project card, ducks when poked, and nods off when nobody is scrolling. */
export default function PeekDog() {
  const { canvasRef, scene, state } = useDogScene(load);
  const [asleep, setAsleep] = useState(false);
  const back = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (state !== "live" || !canvas) return;
    let nap: ReturnType<typeof setTimeout>;
    let napping = false;
    const rest = (on: boolean) => { napping = on; setAsleep(on); scene.current?.sleep(on); };
    const awake = () => { if (napping) rest(false); clearTimeout(nap); nap = setTimeout(() => rest(true), NAP_AFTER); };
    const seen = new IntersectionObserver(([e]) => scene.current?.show(e.isIntersecting), { threshold: 0.6 });
    seen.observe(canvas);
    const events = ["pointermove", "scroll", "keydown", "touchstart"] as const;
    events.forEach((n) => window.addEventListener(n, awake, { passive: true }));
    awake();
    return () => {
      clearTimeout(nap);
      clearTimeout(back.current);
      seen.disconnect();
      events.forEach((n) => window.removeEventListener(n, awake));
    };
  }, [state, canvasRef, scene]);

  const poke = () => {
    scene.current?.show(false);
    clearTimeout(back.current);
    back.current = setTimeout(() => { scene.current?.show(true); scene.current?.pat(); }, 900);
  };

  return (
    <div className={`peek-dog ${state}`} aria-hidden="true" onClick={poke}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {state === "still" && <img src="/dog/lean.webp" alt="" width={640} height={640} loading="lazy" />}
      <canvas ref={canvasRef} />
      {asleep && <span className="zzz"><i>Z</i><i>Z</i><i>Z</i></span>}
    </div>
  );
}
