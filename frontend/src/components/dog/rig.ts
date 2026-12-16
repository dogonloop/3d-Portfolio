import {
  BackSide, CatmullRomCurve3, Color, ConeGeometry, CubicBezierCurve3, Euler, Group, LatheGeometry, Matrix4, Mesh,
  MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, Plane, Quaternion, SphereGeometry, TubeGeometry, Vector2, Vector3,
  type BufferGeometry, type Curve, type Material,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/**
 * The Dog With Headphones, in 3D. Same measurements as the Blender film (link-preview/ghost-dog-final.blend),
 * built from spheres, lathes and tubes so there is no model file to download and every joint can move.
 * Numbers are written in Blender space (x right, y away, z up); `v` converts them to three.js.
 */
type V3 = [number, number, number];
const v = ([x, y, z]: V3) => new Vector3(x, z, -y);
const turn = ([x, y, z]: V3) => {
  const q = new Quaternion().setFromEuler(new Euler(x, y, z, "ZYX"));
  return new Quaternion(q.x, q.z, -q.y, q.w);
};

const skins = () => ({
  fur: new MeshPhysicalMaterial({ color: "#ff9a22", roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.3 }),
  dark: new MeshStandardMaterial({ color: "#bd6017", roughness: 0.5 }),
  cream: new MeshStandardMaterial({ color: "#ffe2b0", roughness: 0.5 }),
  ink: new MeshPhysicalMaterial({ color: "#15100c", roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.08 }),
  white: new MeshBasicMaterial({ color: "#ffffff" }),
  mouth: new MeshStandardMaterial({ color: "#5b1220", roughness: 0.6 }),
  tongue: new MeshStandardMaterial({ color: "#ff6f7d", roughness: 0.35 }),
  pad: new MeshStandardMaterial({ color: "#5a2c22", roughness: 0.45 }),
  phone: new MeshPhysicalMaterial({ color: "#1d1d24", roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15 }),
  cush: new MeshStandardMaterial({ color: "#34343f", roughness: 0.8 }),
  glow: new MeshBasicMaterial({ color: "#5ff2ff" }),
});
type Skins = ReturnType<typeof skins>;
type Skin = keyof Skins;

/** A joint: shapes are collected per material, then merged, so the whole dog is a few dozen draw calls. */
class Joint {
  readonly group = new Group();
  private bins = new Map<Skin, BufferGeometry[]>();
  constructor(at: V3, parent?: Joint | Group) {
    this.group.position.copy(v(at));
    if (parent) (parent instanceof Joint ? parent.group : parent).add(this.group);
  }
  add(skin: Skin, geo: BufferGeometry, at: V3 = [0, 0, 0], scale: V3 = [1, 1, 1], rot: V3 = [0, 0, 0]) {
    geo.applyMatrix4(new Matrix4().compose(v(at), turn(rot), new Vector3(scale[0], scale[2], scale[1])));
    this.bins.set(skin, [...(this.bins.get(skin) ?? []), geo]);
    return this;
  }
  ball(skin: Skin, at: V3, r: number | V3, rot?: V3, seg = 24) {
    return this.add(skin, new SphereGeometry(1, seg, Math.ceil(seg * 0.7)), at, typeof r === "number" ? [r, r, r] : r, rot);
  }
  tube(skin: Skin, curve: Curve<Vector3>, radius: number, steps = 24, closed = false) {
    return this.add(skin, new TubeGeometry(curve, steps, radius, 12, closed));
  }
  /** `profile` is [radius, height] pairs revolved round the joint's Blender Z axis. */
  lathe(skin: Skin, profile: [number, number][], at?: V3, scale?: V3, rot?: V3) {
    return this.add(skin, new LatheGeometry(profile.map(([r, h]) => new Vector2(r, h)), 32), at, scale, rot);
  }
  bake(mats: Skins, outline?: Material) {
    for (const [skin, geos] of this.bins) {
      const merged = mergeGeometries(geos);
      geos.forEach((g) => g.dispose());
      this.group.add(new Mesh(merged, mats[skin]));
      if (outline && !["white", "glow", "mouth", "tongue", "ink"].includes(skin)) this.group.add(new Mesh(merged, outline));
    }
    this.bins.clear();
    return this.group;
  }
}

const arc = (r: number, a0: number, a1: number, y: number, n = 12) =>
  new CatmullRomCurve3(Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return v([r * Math.cos(a), y, r * Math.sin(a)]);
  }));
const ring = (r: number) =>
  new CatmullRomCurve3(Array.from({ length: 20 }, (_, i) => new Vector3(r * Math.cos((i / 20) * Math.PI * 2), 0, r * Math.sin((i / 20) * Math.PI * 2))), true);
const limb = (...p: [V3, V3, V3, V3]) => new CubicBezierCurve3(v(p[0]), v(p[1]), v(p[2]), v(p[3]));

/** Ink line round the dog, so a 3D toy still belongs on a printed page. */
function inkLine(width: number) {
  const m = new MeshBasicMaterial({ color: "#17130f", side: BackSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <begin_vertex>", `vec3 transformed = position + normalize(normal) * ${width.toFixed(4)};`);
  };
  return m;
}

function paw(joint: Joint, pads: boolean) {
  joint.ball("fur", [0, 0, 0], [0.6, 0.4, 0.56]);
  for (const [x, z] of [[-0.46, 0.36], [-0.17, 0.58], [0.17, 0.58], [0.46, 0.36]]) {
    joint.ball("fur", [x, -0.04, z], [0.215, 0.26, 0.25], undefined, 16);
    if (pads) joint.ball("pad", [x, -0.26, z + 0.02], [0.115, 0.07, 0.14], undefined, 12);
  }
  if (pads) joint.ball("pad", [0, -0.34, -0.06], [0.31, 0.12, 0.25], undefined, 16);
  return joint;
}

export type DogRig = ReturnType<typeof buildDog>;

/** What the dog is doing. Everything is 0..1 or radians and is eased towards every frame. */
export interface Mood {
  yaw: number; pitch: number; roll: number;
  /** Eye shape: 1 open, 0 shut. */
  eyes: number;
  /** Mouth: 1 wide open, 0 shut. */
  mouth: number;
  /** Brows: positive is raised and surprised, negative is cross. */
  brows: number;
  /** 0..1 strength of the head bob. */
  groove: number;
  /** 0..1 waving arm out. */
  wave: number;
  /** 0..1 swings that arm down to tap whatever is below him. */
  point: number;
  /** 0..1 ears flat and brows up in the middle: he knows what he did. */
  guilt: number;
}
const REST: Mood = { yaw: 0, pitch: 0, roll: 0, eyes: 1, mouth: 0.75, brows: 0, groove: 0, wave: 0, point: 0, guilt: 0 };

/**
 * @param clip keep everything but the paws above this plane (used when he leans over an edge)
 * @param arms "reach" is the film pose, "lean" puts both paws on the edge in front of him
 */
export function buildDog({ clip, arms = "reach", outline = 0.035 }: { clip?: Plane; arms?: "reach" | "lean"; outline?: number } = {}) {
  const mats = skins();
  const pawMats = clip ? skins() : mats;
  const line = outline ? inkLine(outline) : undefined;
  const pawLine = outline ? inkLine(outline) : undefined;
  if (clip) [...Object.values(mats), line].forEach((m) => m && (m.clippingPlanes = [clip]));

  const root = new Group();
  const body = new Joint([0, 0, 0], root);
  body.ball("fur", [0, 0.75, -2], [1.3, 1.1, 1.6]).ball("cream", [0, 0.1, -2.3], [0.9, 0.7, 1.2]);

  const head = new Joint([0, 0, 0.18], root);
  head.ball("fur", [0, 0, 0], [1.56, 1.46, 1.45], undefined, 44)
    .ball("cream", [0, -1.2, -0.42], [0.8, 0.56, 0.52], undefined, 32)
    .ball("ink", [0, -1.74, -0.2], [0.25, 0.17, 0.18])
    .tube("phone", arc(1.76, -0.02, Math.PI + 0.02, -0.12), 0.135, 40)
    .tube("cush", arc(1.63, 0.85, Math.PI - 0.85, -0.12), 0.15, 24);

  const jaw = new Joint([0, -0.95, -0.72], head);
  jaw.ball("mouth", [0, -0.36, -0.12], [0.55, 0.32, 0.42]).ball("tongue", [0, -0.5, -0.33], [0.32, 0.27, 0.18]).ball("cream", [0, -0.2, -0.52], [0.55, 0.42, 0.18]);

  const eyes: Group[] = [], brows: Group[] = [], ears: Group[] = [], cups: Group[] = [];
  for (const s of [-1, 1]) {
    const eye = new Joint([0.6 * s, -1.26, 0.24], head);
    eye.ball("ink", [0, 0, 0], [0.235, 0.13, 0.29], [0, 0, s * 0.42]).ball("white", [-0.07, -0.12, 0.11], 0.072, undefined, 10).ball("white", [0.07, -0.115, -0.1], 0.035, undefined, 8);
    eyes.push(eye.bake(mats));

    const brow = new Joint([0.6 * s, -1.26, 0.8], head);
    brow.tube("dark", new CatmullRomCurve3([v([-0.24 * s, -0.1, -0.06]), v([0, 0, 0.02]), v([0.26 * s, 0.18, -0.04])]), 0.065, 12);
    for (const e of [[-0.24 * s, -0.1, -0.06], [0.26 * s, 0.18, -0.04]] as V3[]) brow.ball("dark", e, 0.065, undefined, 10);
    brows.push(brow.bake(mats));

    const ear = new Joint([1.02 * s, 0.2, 1.02], head);
    ear.lathe("fur", [[0.5, -0.35], [0.5, 0], [0.4, 0.35], [0.25, 0.72], [0.1, 1], [0.001, 1.07]], undefined, [1, 0.5, 1])
      .lathe("dark", [[0.33, -0.2], [0.33, 0.02], [0.25, 0.32], [0.14, 0.6], [0.001, 0.8]], [0, -0.13, 0.03], [1, 0.45, 1]);
    ears.push(ear.bake(mats, line));

    const cup = new Joint([1.66 * s, -0.2, -0.05], head);
    cup.group.quaternion.copy(turn([0, (Math.PI / 2) * s, -0.5 * s]));
    cup.lathe("cush", [[0.3, -0.32], [0.56, -0.32], [0.68, -0.22], [0.68, -0.1], [0.56, 0]])
      .lathe("phone", [[0.5, -0.05], [0.66, 0], [0.68, 0.12], [0.62, 0.26], [0.5, 0.33], [0.001, 0.35]])
      .ball("glow", [0, 0, 0.34], [0.15, 0.15, 0.05], undefined, 16)
      .add("glow", new TubeGeometry(ring(0.44), 40, 0.045, 8, true), [0, 0, 0.35]);
    cups.push(cup.bake(mats, line));
  }

  // sound rings leaving the headphones
  const ringGeo = new TubeGeometry(ring(1), 48, 0.028, 6, true);
  const waves = cups.flatMap((cup) => [0, 0.5].map((phase) => {
    const mesh = new Mesh(ringGeo, new MeshBasicMaterial({ color: "#7df6ff", transparent: true, depthWrite: false }));
    cup.add(mesh);
    return { mesh, phase };
  }));

  // the waving arm pivots at the shoulder, so it can fold away behind him
  const SH: V3 = [1, 0.5, -1.5];
  const armWave = new Joint(SH, root);
  armWave.tube("fur", limb([0, 0, 0], [0.9, -0.7, 0.2], [1.5, -2.1, 0.95], [1.48, -3.25, 2.05]), 0.4, 24);
  const wavePaw = paw(new Joint([1.5, -3.5, 2.42], armWave), true);
  wavePaw.group.quaternion.copy(turn([0.12, 0.3, -0.1]));
  wavePaw.group.scale.setScalar(0.98);

  const grips: Group[] = [];
  for (const s of arms === "lean" ? [-1, 1] : [-1]) {
    const grip = paw(new Joint(arms === "lean" ? [1.42 * s, -1.75, -1.62] : [-1.6, -1, -1.5], root), false);
    grip.group.quaternion.copy(turn(arms === "lean" ? [1.95, 0, -0.16 * s] : [1.75, 0, 0.22]));
    grip.group.scale.setScalar(arms === "lean" ? 0.72 : 0.78);
    grips.push(grip.bake(pawMats, pawLine));
  }
  if (arms === "reach") body.tube("fur", limb([-1, 0.6, -1.6], [-1.45, 0.55, -1.5], [-1.68, 0.1, -1.42], [-1.6, -0.75, -1.47]), 0.36, 20);

  body.bake(mats, line);
  head.bake(mats, line);
  jaw.bake(mats);
  wavePaw.bake(pawMats, pawLine);
  armWave.bake(pawMats, pawLine);

  const target: Mood = { ...REST };
  const now: Mood = { ...REST };
  const glow = [mats.glow.color, pawMats.glow.color];
  const cool = new Color("#1fb9cf"), hot = new Color("#c9fdff");
  let squash = 0, squashV = 0, flop = 0, flopV = 0, nextBlink = 2, time = 0;

  return {
    root, head: head.group, grips, target, now,
    set(m: Partial<Mood>) { Object.assign(target, m); },
    /** Snap to the target (first frame, or when he was off screen). */
    settle() { Object.assign(now, target); },
    /** A pat: he squashes like a toy and his ears flop. */
    boop(power = 1) { squashV -= 5.5 * power; flopV += 11 * power; },
    /** @param beat position in beats; whole numbers are the kick */
    update(dt: number, beat: number) {
      time += dt;
      const ease = 1 - Math.exp(-dt * 9);
      for (const k of Object.keys(now) as (keyof Mood)[]) now[k] += (target[k] - now[k]) * ease;
      squashV += (-190 * squash - 11 * squashV) * dt; squash += squashV * dt;
      flopV += (-120 * flop - 6 * flopV) * dt; flop += flopV * dt;

      const hit = Math.exp(-4.2 * (((beat % 1) + 1) % 1)) * now.groove;
      const nod = (Math.cos(2 * Math.PI * beat) * 0.5 + 0.5) * now.groove;
      const sway = Math.sin(Math.PI * beat) * now.groove;
      const breathe = Math.sin(time * 1.9) * 0.5;

      head.group.rotation.set(now.pitch + 0.13 * nod + 0.012 * breathe, now.yaw + 0.06 * sway, now.roll + 0.085 * sway, "YXZ");
      head.group.position.set(0.05 * sway, 0.18 - 0.12 * nod + 0.025 * breathe + squash * 0.5, 0);
      head.group.scale.set(1 - squash * 0.5, 1 + squash, 1 - squash * 0.5);
      jaw.group.scale.set(0.6 + 0.4 * now.mouth, Math.max(0.04, now.mouth + 0.12 * hit), 1);
      jaw.group.position.y = -0.72 + 0.12 * (1 - now.mouth);

      if (time > nextBlink + 0.16) nextBlink = time + 2.2 + Math.random() * 3;
      const blink = time > nextBlink ? 1 - Math.abs((time - nextBlink) / 0.08 - 1) : 0;
      const lid = Math.max(0.07, Math.min(1.12, now.eyes) * (1 - blink));
      eyes.forEach((e) => e.scale.set(1 + 0.18 * (1 - lid), lid, 1));
      brows.forEach((b, i) => { b.position.y = 0.8 + 0.12 * now.brows - 0.1 * (1 - now.eyes); b.rotation.z = (i ? 1 : -1) * (-0.3 * now.brows - 0.5 * now.guilt); });
      ears.forEach((e, i) => { const s = i ? 1 : -1; e.rotation.set(0.1 * nod - Math.abs(flop) * 0.4, 0, -s * (0.62 + 0.1 * hit + flop * 0.5 + 0.75 * now.guilt)); });
      cups.forEach((c) => c.scale.setScalar(1 + 0.07 * hit));
      for (const g of glow) g.copy(cool).lerp(hot, 0.35 + 0.65 * hit);
      for (const { mesh, phase } of waves) {
        const h = (((beat * 0.5 + phase + 0.3) % 1) + 1) % 1;
        mesh.position.y = 0.4 + 0.95 * h;
        mesh.scale.setScalar(0.6 + 0.5 * h);
        (mesh.material as MeshBasicMaterial).opacity = (1 - h) * now.groove;
        mesh.visible = now.groove > 0.02;
      }
      armWave.group.scale.setScalar(Math.max(0.001, now.wave * (1 - 0.3 * now.point)));
      armWave.group.rotation.z = -now.point * (1.02 + 0.12 * Math.max(0, Math.sin(time * 7)) * (Math.sin(time * 1.4) > 0 ? 1 : 0));
      armWave.group.visible = now.wave > 0.02;
      wavePaw.group.rotation.z = -0.3 + 0.16 * Math.sin(time * 6) * now.wave * (1 - now.point);
    },
    dispose() {
      root.traverse((o) => { if (o instanceof Mesh) { o.geometry.dispose(); (o.material as Material).dispose(); } });
      [...Object.values(mats), ...Object.values(pawMats), line, pawLine].forEach((m) => m?.dispose());
    },
  };
}

/** Chunky toy code symbols that fly out with the paper. */
export function buildGlyphs() {
  const red = new MeshStandardMaterial({ color: "#d3122c", roughness: 0.4 }), white = new MeshStandardMaterial({ color: "#fff6e2", roughness: 0.4 });
  const stroke = (pts: [number, number][], m: Material, r = 0.1) => {
    const path = new CatmullRomCurve3(pts.map(([x, y]) => new Vector3(x, y, 0)));
    const caps = [pts[0], pts[pts.length - 1]].map(([x, y]) => new SphereGeometry(r, 12, 8).translate(x, y, 0));
    return new Mesh(mergeGeometries([new TubeGeometry(path, 30, r, 10), ...caps]), m);
  };
  const make = (...parts: Mesh[]) => { const g = new Group(); g.add(...parts); return g; };
  const brace: [number, number][] = [[0.32, 0.72], [0.12, 0.66], [0.04, 0.46], [0.03, 0.2], [-0.04, 0.06], [-0.18, 0], [-0.04, -0.06], [0.03, -0.2], [0.04, -0.46], [0.12, -0.66], [0.32, -0.72]];
  return [
    make(stroke(brace, red)),
    make(stroke(brace.map(([x, y]) => [-x, y]), red)),
    make(stroke([[-0.35, 0.34], [-0.75, 0], [-0.35, -0.34]], white), stroke([[0.14, 0.48], [-0.14, -0.48]], white), stroke([[0.35, 0.34], [0.75, 0], [0.35, -0.34]], white)),
    make(new Mesh(new SphereGeometry(0.15, 16, 12).translate(0, 0.28, 0), white), new Mesh(mergeGeometries([new SphereGeometry(0.15, 16, 12).translate(0, -0.2, 0), new ConeGeometry(0.12, 0.42, 12).rotateX(Math.PI).rotateZ(-0.35).translate(-0.07, -0.42, 0)]), white)),
  ];
}
