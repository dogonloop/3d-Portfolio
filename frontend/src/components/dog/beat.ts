import type { BeatClock } from "./stage";

const BPM = 88;
const STEP = 60 / BPM / 4; // sixteenth notes

/** A dusty two-bar loop, synthesised on the spot: no samples, nothing to download. Starts on a click, as browsers require. */
export function createBeat() {
  const ctx = new AudioContext();
  const out = ctx.createGain();
  out.gain.value = 0;
  const warm = ctx.createBiquadFilter();
  warm.type = "lowpass";
  warm.frequency.value = 5200;
  warm.connect(out).connect(ctx.destination);

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  noise.getChannelData(0).forEach((_, i, d) => { d[i] = Math.random() * 2 - 1; });
  const env = (at: number, peak: number, decay: number) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(peak, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + decay);
    g.connect(warm);
    return g;
  };
  const tone = (type: OscillatorType, freq: number, at: number, peak: number, decay: number, drop?: number) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    if (drop) o.frequency.exponentialRampToValueAtTime(drop, at + 0.12);
    o.connect(env(at, peak, decay));
    o.start(at);
    o.stop(at + decay);
  };
  const hiss = (at: number, type: BiquadFilterType, freq: number, peak: number, decay: number) => {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    s.buffer = noise;
    f.type = type;
    f.frequency.value = freq;
    s.connect(f).connect(env(at, peak, decay));
    s.start(at, Math.random() * 0.5, decay);
  };
  // vinyl crackle under everything
  const dust = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  dust.getChannelData(0).forEach((_, i, d) => { d[i] = Math.random() < 0.0006 ? (Math.random() - 0.5) * 0.7 : (Math.random() - 0.5) * 0.012; });
  const vinyl = ctx.createBufferSource();
  vinyl.buffer = dust;
  vinyl.loop = true;
  vinyl.connect(warm);
  vinyl.start();

  const CHORDS = [[146.83, 220, 261.63, 329.63], [196, 246.94, 293.66, 329.63]]; // Dm9, G6
  const KICK = new Set([0, 7, 10, 16, 19, 26]), SNARE = new Set([4, 12, 20, 28]);
  const BASS: Record<number, number> = { 0: 73.42, 6: 73.42, 10: 87.31, 16: 98, 22: 98, 27: 73.42 };
  const play = (step: number, at: number) => {
    const t = at + (step % 2 ? STEP * 0.18 : 0); // swing
    if (KICK.has(step)) tone("sine", 130, t, 0.9, 0.34, 46);
    if (SNARE.has(step)) { hiss(t, "bandpass", 1900, 0.55, 0.17); tone("triangle", 190, t, 0.22, 0.1); }
    if (step % 2 === 0) hiss(t, "highpass", 7500, step % 4 ? 0.14 : 0.08, 0.05);
    if (BASS[step]) tone("sine", BASS[step], t, 0.42, 0.42);
    if (step % 16 === 0 || step % 16 === 6) CHORDS[step < 16 ? 0 : 1].forEach((f, i) => { tone("triangle", f, t + i * 0.012, 0.075, 1.5); tone("sine", f * 2, t + i * 0.012, 0.025, 0.9); });
  };

  const t0 = ctx.currentTime + 0.06;
  let next = 0;
  const pump = () => { while (t0 + next * STEP < ctx.currentTime + 0.25) { play(next % 32, t0 + next * STEP); next++; } };
  pump();
  const timer = setInterval(pump, 60);
  out.gain.linearRampToValueAtTime(0.5, t0 + 0.15);
  const onHide = () => { void (document.hidden ? ctx.suspend() : ctx.resume()); };
  document.addEventListener("visibilitychange", onHide);

  const clock: BeatClock = { position: () => Math.max(0, ctx.currentTime - t0) / (STEP * 4) };
  return {
    clock,
    stop() {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onHide);
      out.gain.cancelScheduledValues(ctx.currentTime);
      out.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      setTimeout(() => void ctx.close(), 350);
    },
  };
}
