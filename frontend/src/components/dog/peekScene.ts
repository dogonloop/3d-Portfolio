import { Plane, Vector3 } from "three";
import { buildDog } from "./rig";
import { createGaze, createStage, DISTANCE, type BeatClock } from "./stage";

const EDGE = -1.62; // the ledge he leans on, in scene units
const EYE = 0.28; // camera height
const BPS = 88 / 60;
/** Height at depth z that lines up with height y on the ledge, as the camera sees it. */
const seenAt = (y: number, z: number) => EYE + ((y - EYE) * (DISTANCE - z)) / DISTANCE;
const PAW_Y = seenAt(EDGE + 0.1, 1.75);

export type PeekScene = ReturnType<typeof createPeek>;

/** He leans over the edge of whatever is under the canvas, paws hooked on it. */
export function createPeek(canvas: HTMLCanvasElement, { up = true }: { up?: boolean } = {}) {
  const stage = createStage(canvas, { height: 5.3, centerY: EYE });
  // the cut runs through the camera, so it lands exactly on the ledge whatever the depth
  const clip = new Plane().setFromNormalAndCoplanarPoint(new Vector3(0, DISTANCE, EDGE - EYE).normalize(), new Vector3(0, EDGE, 0));
  const dog = buildDog({ clip, arms: "lean" });
  stage.scene.add(dog.root);
  const gaze = createGaze(canvas);

  let want = up ? 1 : 0, rise = 0, riseV = 0, asleep = false, happy = 0, music: BeatClock | null = null, idle = 0;
  stage.onTick((dt) => {
    idle += dt * BPS;
    happy = Math.max(0, happy - dt);
    riseV += (90 * (want - rise) - 13 * riseV) * dt;
    rise += riseV * dt;
    const look = gaze.update(dt);
    dog.set(asleep
      ? { yaw: 0.18, pitch: 0.42, roll: 0.16, eyes: 0, mouth: 0.05, brows: 0, groove: 0 }
      : { ...look, roll: 0, eyes: happy > 0 ? 0.1 : 1, mouth: happy > 0 || music ? 1 : 0.7, brows: happy > 0 ? 1 : 0.15, groove: music ? 1 : 0.4 });
    dog.update(dt, music ? music.position() : idle);
    dog.root.position.y = (rise - 1) * 4.6;
    // the paws stay on the ledge: they arrive first and leave last
    dog.grips.forEach((g) => { g.position.y = PAW_Y - dog.root.position.y; g.scale.setScalar(Math.max(0.001, 0.72 * Math.min(1, Math.max(0, rise * 2.4)))); });
  });

  return {
    pat() { happy = 0.9; asleep = false; dog.boop(); },
    show(on: boolean) { want = on ? 1 : 0; },
    sleep(on: boolean) { if (asleep && !on) { dog.boop(0.6); } asleep = on; },
    setMusic(clock: BeatClock | null) { music = clock; },
    dispose() { gaze.dispose(); dog.dispose(); stage.dispose(); },
  };
}
