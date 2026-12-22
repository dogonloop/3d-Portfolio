"use client";

import { useImperativeHandle, type Ref } from "react";
import { useDogScene } from "./useDogScene";

const load = () => import("./peekScene").then((m) => (c: HTMLCanvasElement) => m.createPeek(c));

export interface CoverDogHandle { pat(): void }

/** The cover dog: leans on the frame, and watches the cursor. */
export default function CoverDog({ ref, onPat }: { ref: Ref<CoverDogHandle>; onPat: () => void }) {
  const { canvasRef, scene, state } = useDogScene(load);
  useImperativeHandle(ref, () => ({ pat: () => scene.current?.pat() }), [scene]);

  return (
      <div className={`cover-dog ${state}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {state !== "live" && <img src="/dog/lean.webp" alt="" width={640} height={640} />}
        <canvas ref={canvasRef} aria-hidden="true" />
        <button type="button" className="dogbtn" aria-label="Pat the dog" onClick={onPat} />
      </div>
  );
}
