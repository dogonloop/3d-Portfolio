"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { useDogScene } from "./useDogScene";

const load = () => import("./peekScene").then((m) => (c: HTMLCanvasElement) => m.createPeek(c));

export interface CoverDogHandle { pat(): void }

/** The cover dog: leans on the frame, watches the cursor, and plays a beat through his headphones. */
export default function CoverDog({ ref, onPat }: { ref: Ref<CoverDogHandle>; onPat: () => void }) {
  const { canvasRef, scene, state } = useDogScene(load);
  const beat = useRef<{ stop(): void } | null>(null);
  const [playing, setPlaying] = useState(false);
  useImperativeHandle(ref, () => ({ pat: () => scene.current?.pat() }), [scene]);

  const stop = () => {
    beat.current?.stop();
    beat.current = null;
    scene.current?.setMusic(null);
    setPlaying(false);
  };
  const toggle = async () => {
    if (beat.current) return stop();
    const { createBeat } = await import("./beat");
    if (beat.current) return;
    const b = createBeat();
    beat.current = b;
    scene.current?.setMusic(b.clock);
    setPlaying(true);
  };
  useEffect(() => () => { beat.current?.stop(); beat.current = null; }, []);

  return (
    <>
      <div className={`cover-dog ${state}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {state !== "live" && <img src="/dog/lean.webp" alt="" width={640} height={640} />}
        <canvas ref={canvasRef} aria-hidden="true" />
        <button type="button" className="dogbtn" aria-label="Pat the dog" onClick={onPat} />
      </div>
      <button type="button" className={`beatbtn${playing ? " on" : ""}`} aria-pressed={playing} onClick={toggle}>
        {playing ? "■ STOP THE BEAT" : "♫ PLAY HIS BEAT"}
      </button>
    </>
  );
}
