"use client";

import { useEffect, useRef, useState } from "react";
import { useDogScene } from "./useDogScene";

const load = () => import("./smashScene").then((m) => (c: HTMLCanvasElement) => m.createSmash(c, { paper: "#2b2a55" }));

/**
 * The comic's ending: knock, knock, and the dog tears through the last panel.
 * ComicStage sends the scroll position as `gow:smash` (0..1); `gow:chapter` says when to start loading.
 */
export default function SmashOverlay() {
  const [wait, setWait] = useState(true);
  const { canvasRef, scene, state } = useDogScene(load, { wait });
  const [step, setStep] = useState(0);
  const progress = useRef(0);

  useEffect(() => {
    const onChapter = (e: Event) => { if ((e as CustomEvent<number>).detail >= 5) setWait(false); };
    const onSmash = (e: Event) => {
      progress.current = (e as CustomEvent<number>).detail;
      const p = progress.current;
      setStep(p > 0.42 ? 3 : p > 0.24 ? 2 : p > 0.08 ? 1 : 0);
    };
    window.addEventListener("gow:chapter", onChapter);
    window.addEventListener("gow:smash", onSmash);
    return () => {
      window.removeEventListener("gow:chapter", onChapter);
      window.removeEventListener("gow:smash", onSmash);
    };
  }, []);

  useEffect(() => {
    scene.current?.crack(step === 0 ? 0 : step === 1 ? 0.5 : 1);
    scene.current?.open(step === 3);
    const wrap = document.getElementById("pagewrap");
    if (!wrap || !step) return;
    wrap.classList.remove("thump");
    void wrap.offsetWidth; // restart the shake for every knock
    wrap.classList.add("thump");
  }, [step, state, scene]);

  return (
    <div className="smash" data-step={step} aria-hidden="true">
      <canvas ref={canvasRef} onClick={() => scene.current?.pat()} />
      {state === "live" && (
        <>
          <b className="knock k1">KNOCK!</b>
          <b className="knock k2">KNOCK!</b>
          <span className="smash-say">THIS WAY! ↓</span>
        </>
      )}
    </div>
  );
}
