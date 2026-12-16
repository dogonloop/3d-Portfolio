import {
  BackSide, BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, FrontSide, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Path, PlaneGeometry, Quaternion, Euler, Shape, ShapeGeometry, SRGBColorSpace, Vector2, Vector3,
} from "three";
import { buildDog, buildGlyphs } from "./rig";
import { createGaze, createStage } from "./stage";

const FLAPS = 12, ALONG = 22, ACROSS = 6;
const BEAT = 0.48;

const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const spring = (x: number) => (x <= 0 ? 0 : 1 - Math.exp(-5.2 * x) * Math.cos(9.5 * x));
function seeded(seed: number) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function paint(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = Object.assign(document.createElement("canvas"), { width: w, height: h });
  draw(el.getContext("2d")!);
  const t = new CanvasTexture(el);
  t.colorSpace = SRGBColorSpace;
  return t;
}

export interface SmashOptions {
  /** Colour of the printed page he tears through. */
  paper: string;
  /** Scene units top to bottom; smaller is a closer camera. */
  height?: number;
  /** Nudges the hole, in scene units. */
  offset?: [number, number];
  /** "wave" says hi, "point" taps whatever is below him, "guilty" has the page in his mouth. */
  pose?: "wave" | "point" | "guilty";
  /** Width in scene units that must stay visible on narrow screens. */
  fitWidth?: number;
  maxDpr?: number;
}
export type SmashScene = ReturnType<typeof createSmash>;

/** The page he bursts out of. `crack` draws the tear, `open` tears it; both can be undone, so it follows a scrub. */
export function createSmash(canvas: HTMLCanvasElement, { paper, height = 7, offset = [0, 0], pose = "wave", fitWidth = 7.4, maxDpr = 1.5 }: SmashOptions) {
  const guilty = pose === "guilty";
  const stage = createStage(canvas, { height, maxDpr });
  const world = new Group();
  stage.scene.add(world);
  const rnd = seeded(11), range = (a: number, b: number) => a + (b - a) * rnd();

  // ---- the tear: a ragged polygon whose triangles are hinged on its edge and meet in the middle
  const rim = Array.from({ length: FLAPS }, (_, i) => {
    const a = (2 * Math.PI * (i + range(-0.22, 0.22))) / FLAPS + 0.2, r = range(0.9, 1.1);
    return new Vector2(2.5 * r * Math.cos(a), 2.12 * r * Math.sin(a));
  });
  const tears = rim.map((p) => {
    const side = new Vector2(-p.y, p.x).normalize();
    return Array.from({ length: ALONG + 1 }, (_, s) => {
      const k = s / ALONG, j = s > 0 && s < ALONG ? range(-0.13, 0.13) * Math.sin(Math.PI * k) : 0;
      return p.clone().multiplyScalar(1 - k).addScaledVector(side, j);
    });
  });

  const print = paint(128, 256, (c) => {
    c.fillStyle = paper; c.fillRect(0, 0, 128, 256);
    c.fillStyle = "rgba(0,0,0,.16)";
    for (let y = 0; y < 256; y += 10) for (let x = (y / 10) % 2 ? 5 : 0; x < 128; x += 10) { c.beginPath(); c.arc(x, y, 2.4, 0, 7); c.fill(); }
    c.fillStyle = "#fff7e8";
    for (const left of [true, false]) { c.beginPath(); c.moveTo(left ? 0 : 128, 0); for (let y = 0; y <= 256; y += 8) { const w = 7 + rnd() * 9; c.lineTo(left ? w : 128 - w, y); } c.lineTo(left ? 0 : 128, 256); c.fill(); }
  });
  const front = new MeshStandardMaterial({ map: print, roughness: 0.8, side: FrontSide });
  const back = new MeshStandardMaterial({ color: "#fff3dc", roughness: 0.85, side: BackSide, emissive: "#fff3dc", emissiveIntensity: 0.12 });
  const flaps = rim.map((a, i) => {
    const b = rim[(i + 1) % FLAPS], mid = a.clone().add(b).multiplyScalar(0.5);
    const n = new Vector2(-(b.y - a.y), b.x - a.x).normalize();
    if (n.dot(mid) > 0) n.negate();
    const flat: Vector2[] = [], uv: number[] = [], index: number[] = [];
    for (let s = 0; s <= ALONG; s++) for (let u = 0; u <= ACROSS; u++) { flat.push(tears[i][s].clone().lerp(tears[(i + 1) % FLAPS][s], u / ACROSS)); uv.push(u / ACROSS, s / ALONG); }
    for (let s = 0; s < ALONG; s++) for (let u = 0; u < ACROSS; u++) { const q = s * (ACROSS + 1) + u; index.push(q, q + 1, q + ACROSS + 2, q, q + ACROSS + 2, q + ACROSS + 1); }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(new Float32Array(flat.length * 3), 3));
    geo.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
    geo.setIndex(index);
    const meshes = [new Mesh(geo, front), new Mesh(geo, back)];
    meshes.forEach((m) => { m.frustumCulled = false; world.add(m); });
    return { geo, flat, n, mid, meshes, a0: range(1.05, 1.5), k: range(0.75, 1.05), phase: range(0, 6.28), skew: range(-0.18, 0.18) };
  });
  // Each flap rolls back round its hinge: straight at first, then a tighter and tighter curl.
  const roll = (amount: number, t: number) => {
    for (const f of flaps) {
      const q = Math.max(0, amount) * (amount > 0.3 ? 1 + 0.035 * Math.sin(t * 3 + f.phase) : 1);
      const a0 = f.a0 * q, k = Math.max(1e-4, f.k * q), pos = f.geo.getAttribute("position") as BufferAttribute;
      f.flat.forEach((p, i) => {
        const d = Math.max(0, (p.x - f.mid.x) * f.n.x + (p.y - f.mid.y) * f.n.y);
        const X = (Math.sin(a0 + k * d) - Math.sin(a0)) / k - d, Z = (Math.cos(a0) - Math.cos(a0 + k * d)) / k, slip = f.skew * q * d * d * 0.5;
        pos.setXYZ(i, p.x + f.n.x * X - f.n.y * slip, p.y + f.n.y * X + f.n.x * slip, Z + 0.004);
      });
      pos.needsUpdate = true;
      f.geo.computeVertexNormals();
    }
  };

  // ---- an invisible sheet with the hole cut out, so whatever is behind the page only shows through the tear
  const sheetShape = new Shape([new Vector2(-40, -40), new Vector2(40, -40), new Vector2(40, 40), new Vector2(-40, 40)]);
  sheetShape.holes.push(new Path(rim));
  const sheet = new Mesh(new ShapeGeometry(sheetShape), new MeshBasicMaterial({ colorWrite: false }));
  sheet.renderOrder = -2;
  const dark = new Mesh(new PlaneGeometry(24, 18), new MeshBasicMaterial({
    map: paint(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 4, 128, 128, 128); g.addColorStop(0, "#8a4dff"); g.addColorStop(0.45, "#3a2390"); g.addColorStop(1, "#0d0b24"); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }),
  }));
  dark.position.z = -10;
  const shade = new Mesh(new PlaneGeometry(7.2, 6.2), new MeshBasicMaterial({
    transparent: true, depthWrite: false,
    map: paint(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 40, 128, 128, 126); g.addColorStop(0, "rgba(23,19,15,0)"); g.addColorStop(0.55, "rgba(23,19,15,.42)"); g.addColorStop(1, "rgba(23,19,15,0)"); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }),
  }));
  shade.position.set(0.25, -0.35, 0.002);
  world.add(sheet, dark, shade);

  // ---- cracks: white paper showing through, with an ink edge
  const ribbon = (width: number, z: number, color: string) => {
    const m = new MeshBasicMaterial({ color, side: DoubleSide });
    return tears.map((t) => {
      const pts = [...t].reverse(), pos: number[] = [], index: number[] = [];
      pts.forEach((p, i) => {
        const d = pts[Math.min(ALONG, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize(), w = width * (1 - 0.75 * (i / ALONG));
        pos.push(p.x - d.y * w, p.y + d.x * w, z, p.x + d.y * w, p.y - d.x * w, z);
        if (i < ALONG) { const q = i * 2; index.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
      });
      const g = new BufferGeometry();
      g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
      g.setIndex(index);
      const mesh = new Mesh(g, m);
      world.add(mesh);
      return mesh;
    });
  };
  const cracks = [...ribbon(0.115, 0.01, "#17130f"), ...ribbon(0.07, 0.014, "#fff7e8")];

  // ---- the dog and the debris
  const dog = buildDog({ arms: "reach" });
  world.add(dog.root);
  if (guilty) {
    const scrap = new Mesh(new PlaneGeometry(1.9, 1.35), new MeshStandardMaterial({
      roughness: 0.8, side: DoubleSide, alphaTest: 0.5,
      map: paint(380, 270, (c) => {
        c.beginPath();
        c.moveTo(20, 14);
        for (let x = 20; x < 360; x += 17) c.lineTo(x, 6 + rnd() * 12);
        for (let y = 14; y < 250; y += 17) c.lineTo(350 + rnd() * 24, y);
        for (let x = 360; x > 20; x -= 17) c.lineTo(x, 236 + rnd() * 28);
        for (let y = 250; y > 14; y -= 17) c.lineTo(6 + rnd() * 24, y);
        c.fillStyle = "#fffaf0";
        c.fill();
        const slab = getComputedStyle(document.body).getPropertyValue("--font-slab") || "Georgia, serif";
        c.font = `150px ${slab}`;
        c.textAlign = "center";
        c.fillStyle = "#d7263d";
        c.fillText("404", 190, 206);
      }),
    }));
    scrap.position.set(0.1, -1.36, 1.72);
    scrap.rotation.set(0.12, 0, -0.14);
    dog.head.add(scrap);
  }
  const gaze = createGaze(canvas);
  const bits: { origin: Vector3; hero: Vector3; spin: Vector3; rot: Vector3; phase: number; size: Vector3; delay: number }[] = [];
  const BITS = 34;
  const chip = new Shape([new Vector2(-0.9, -0.35), new Vector2(-0.1, -0.95), new Vector2(0.85, -0.5), new Vector2(0.7, 0.55), new Vector2(-0.2, 0.95)]);
  const confetti = new InstancedMesh(new ShapeGeometry(chip), new MeshStandardMaterial({ roughness: 0.8, side: DoubleSide }), BITS);
  confetti.frustumCulled = false;
  const tints = ["#fff3dc", "#fff3dc", paper, paper, "#f6c445", "#d7263d"].map((c) => new Color(c));
  const scatter = (hero: Vector3, size: Vector3, calm = 1) => bits.push({
    hero, size, origin: new Vector3(hero.x * 0.12, hero.y * 0.12, -2.6), phase: range(0, 6.28), delay: range(0, 0.18),
    spin: new Vector3(range(-5, 5), range(-5, 5), range(-5, 5)), rot: new Vector3(range(-1.1, 1.1) * calm, range(-1, 1) * calm, range(-3, 3) * calm),
  });
  for (let i = 0; i < BITS; ) {
    const p = new Vector3(range(-5.4, 5.4), range(-2.9, 2.9), range(0.4, 3.2));
    if (Math.hypot(p.x / 2.9, p.y / 2.8) < 1 || (p.x > 1.8 && p.x < 4.6 && p.y > -0.4)) continue;
    const s = range(0.07, 0.24);
    scatter(p, new Vector3(s, s * range(0.6, 1.2), s));
    confetti.setColorAt(i++, tints[Math.floor(rnd() * tints.length)]);
  }
  const glyphs = buildGlyphs();
  const spots: [number, number, number, number][] = [[-3.5, 0.45, 1.5, -0.2], [3.4, -1.15, 1.5, 0.25], [4.5, 0.2, 1.4, 0.2], [-4.4, -0.7, 1.2, 0.15]];
  glyphs.forEach((g, i) => { const [x, y, z, r] = spots[i]; scatter(new Vector3(x, y, z), new Vector3(0.66, 0.66, 0.66), 0); bits[bits.length - 1].rot.set(-0.1, i % 2 ? -0.35 : 0.35, r); });
  world.add(confetti, ...glyphs);

  const m4 = new Matrix4(), q4 = new Quaternion(), e3 = new Euler(), p3 = new Vector3(), s3 = new Vector3();
  let torn = false, since = 0, closing = 0, crack = 0, shown = 0, shake = 0;

  stage.onTick((dt, t) => {
    const fit = Math.min(1, stage.width() / fitWidth), spread = Math.min(1, stage.width() / fit / 11.6);
    since = torn ? since + dt / BEAT : 0;
    closing = torn ? 1 : Math.max(0, closing - dt / 0.34);
    const k = torn ? spring(since) : ss(0, 1, closing), f = torn ? spring(since / 0.8) : ss(0, 1, closing);
    const open = torn || closing > 0;

    shown += (crack - shown) * (1 - Math.exp(-dt * 22));
    cracks.forEach((c) => { c.visible = !open && shown > 0.02; c.geometry.setDrawRange(0, Math.round(ALONG * Math.min(1, shown)) * 6); });
    for (const o of [sheet, dark, shade, dog.root, confetti, ...glyphs]) o.visible = open;
    flaps.forEach((x) => x.meshes.forEach((m) => { m.visible = open; }));

    shake *= Math.exp(-dt * 5.5);
    world.scale.setScalar(fit);
    world.position.set(offset[0] * fit + 0.14 * shake * Math.sin(t * 61), offset[1] * fit + 0.11 * shake * Math.cos(t * 74), 0);
    if (!open) return;

    roll(f, t);
    (shade.material as MeshBasicMaterial).opacity = Math.min(1, f);
    const live = Math.min(1, k), look = gaze.update(dt);
    dog.set(guilty
      ? { yaw: 0.22 + look.yaw * 0.4, pitch: 0.06 + look.pitch * 0.4, roll: -0.08, eyes: 0.9, mouth: 0.05, brows: 0.5, groove: 0.1, wave: 0, guilt: 1 }
      : { yaw: look.yaw * 0.7 - 0.08, pitch: look.pitch * 0.6, roll: 0, eyes: 1, mouth: 1, brows: 0.2, groove: 0.85, point: pose === "point" ? 1 : 0 });
    dog.now.wave = guilty ? 0 : ss(0.45, 0.97, k);
    dog.target.wave = dog.now.wave;
    dog.update(dt, t / BEAT / 1.15);
    dog.root.position.set(0, -0.05 - (1 - live) * 0.5, 1.05 - (1 - k) * 6.2);

    bits.forEach((b, i) => {
      const x = Math.min(1, Math.max(0, (since - b.delay * 0.4) / 1.3)) - 1;
      const e = torn ? 1 + 2.1 * x ** 3 + 1.1 * x * x : ss(0, 1, closing);
      p3.copy(b.origin).lerp(b.hero, e);
      p3.x *= spread;
      p3.x += Math.sin(t * 0.8 + b.phase) * 0.09 * e;
      p3.y += Math.cos(t * 0.7 + b.phase) * 0.09 * e;
      e3.set(b.rot.x + b.spin.x * (1 - e) + 0.16 * Math.sin(t * 0.8 + b.phase), b.rot.y + b.spin.y * (1 - e) + 0.16 * Math.sin(t * 0.7 + b.phase), b.rot.z + b.spin.z * (1 - e));
      s3.copy(b.size).multiplyScalar(Math.max(0.001, Math.min(1, e * 1.6)));
      if (i < BITS) confetti.setMatrixAt(i, m4.compose(p3, q4.setFromEuler(e3), s3));
      else { const g = glyphs[i - BITS]; g.visible = !guilty; g.position.copy(p3); g.rotation.copy(e3); g.scale.copy(s3); }
    });
    confetti.instanceMatrix.needsUpdate = true;
  });

  return {
    /** 0..1: how far the cracks have spread. A bigger value also thumps the page. */
    crack(amount: number) { if (amount > crack) shake = 0.5; crack = amount; },
    open(on: boolean) { if (on && !torn) { shake = 1; since = 0; } torn = on; },
    pat() { dog.boop(); },
    dispose() {
      gaze.dispose();
      dog.dispose();
      world.traverse((o) => {
        if (!(o instanceof Mesh)) return;
        o.geometry.dispose();
        const m = o.material as MeshBasicMaterial;
        m.map?.dispose();
        m.dispose();
      });
      stage.dispose();
    },
  };
}
