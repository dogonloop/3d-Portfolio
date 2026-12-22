import { Color, DirectionalLight, HemisphereLight, PerspectiveCamera, PMREMGenerator, PointLight, Scene, WebGLRenderer } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export const DISTANCE = 11; // same camera distance as the film

/**
 * A transparent canvas with the film's lighting. `height` is how many scene units fit top to bottom at z = 0.
 * Only draws while it is on screen and the tab is visible.
 */
export function createStage(canvas: HTMLCanvasElement, { height, centerY = 0, maxDpr = 2 }: { height: number; centerY?: number; maxDpr?: number }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.localClippingEnabled = true;
  const scene = new Scene();
  const camera = new PerspectiveCamera((2 * Math.atan(height / 2 / DISTANCE) * 180) / Math.PI, 1, 1, 40);
  camera.position.set(0, centerY, DISTANCE);

  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.42;
  const key = new DirectionalLight("#fff1dd", 2.5);
  key.position.set(-5, 7, 9);
  const fill = new DirectionalLight("#ffeedd", 0.8);
  fill.position.set(7, -2, 8);
  const cyan = new PointLight("#5ff2ff", 60, 0, 2);
  cyan.position.set(-3.4, 3.2, -2.4);
  const pink = new PointLight("#ff5fa8", 60, 0, 2);
  pink.position.set(3.6, 1.8, -2.4);
  scene.add(new HemisphereLight("#fff6e6", new Color("#c98b4a"), 1.1), key, fill, cyan, pink);

  let tick: (dt: number, t: number) => void = () => {};
  let frame = 0, last = 0, total = 0, onScreen = false, ready = false, warming = false, gone = false;
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    total += dt;
    tick(dt, total);
    renderer.render(scene, camera);
  };
  const sync = () => {
    const run = onScreen && !document.hidden;
    // build the shaders off the main thread first, so his entrance never freezes the scroll
    if (run && !ready) {
      if (warming) return;
      warming = true;
      const go = () => { ready = true; if (!gone) sync(); };
      renderer.compileAsync(scene, camera).then(go, go);
      return;
    }
    if (run && !frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
    if (!run && frame) { cancelAnimationFrame(frame); frame = 0; }
  };
  const fit = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const size = new ResizeObserver(fit);
  const view = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); }, { rootMargin: "60px" });
  size.observe(canvas);
  view.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  fit();

  return {
    scene, camera, renderer,
    /** Scene width visible at z = 0. */
    width: () => height * camera.aspect,
    onTick(fn: typeof tick) { tick = fn; },
    dispose() {
      gone = true;
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", sync);
      env.dispose();
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}

/** Turns the visitor's pointer into where the dog looks. With no pointer (touch), he glances around by himself. */
export function createGaze(canvas: HTMLCanvasElement) {
  let x = 0, y = 0, seen = -10, clock = 0, next = 0, gx = 0, gy = 0;
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 520));
    y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.45)) / 420));
    seen = clock;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  return {
    update(dt: number) {
      clock += dt;
      if (clock - seen < 6) return { yaw: x * 0.62, pitch: y * 0.34 };
      if (clock > next) { next = clock + 1.6 + Math.random() * 2.6; gx = (Math.random() - 0.5) * 0.9; gy = (Math.random() - 0.4) * 0.3; }
      return { yaw: gx, pitch: gy };
    },
    dispose() { window.removeEventListener("pointermove", onMove); },
  };
}
