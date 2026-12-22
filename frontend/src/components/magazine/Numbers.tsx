import type { CSSProperties, ReactNode } from "react";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

/** A dial from 0 to 100. The arc is 270 degrees long. */
const Gauge = (
  <svg viewBox="0 0 400 400">
    <circle className="ring" cx="200" cy="200" r="150" pathLength="400" strokeDasharray="300 400" transform="rotate(135 200 200)" />
    <circle className="ring hot" cx="200" cy="200" r="150" pathLength="400" transform="rotate(135 200 200)" />
    {Array.from({ length: 11 }, (_, i) => <path key={i} className="tick" d="M200 88V104" transform={`rotate(${-135 + i * 27} 200 200)`} />)}
    <g className="needle"><path d="M190 212L200 82L210 212Z" /><circle cx="200" cy="200" r="20" /></g>
    <text x="200" y="318">CPU</text>
  </svg>
);

/** A real twelve-hour dial, so six hours is half of it. */
const Clock = (
  <svg viewBox="0 0 400 400">
    <circle className="face" cx="200" cy="200" r="170" />
    <circle className="wedge" cx="200" cy="200" r="75" pathLength="720" transform="rotate(-90 200 200)" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} className="tick" d={i % 3 ? "M200 44V58" : "M200 42V70"} transform={`rotate(${i * 30} 200 200)`} />)}
    <path className="hand hour" d="M200 200V108" />
    <path className="hand minute" d="M200 200V66" />
    <circle className="cap" cx="200" cy="200" r="13" />
  </svg>
);

const Cores = (
  <svg viewBox="0 0 400 400">
    {Array.from({ length: 32 }, (_, i) => (
      <g key={i} transform={`translate(${14 + (i % 6) * 63} ${14 + Math.floor(i / 6) * 63})`}>
        <g className={i < 4 ? "core kept" : "core"} style={at(i)}>
          <path d="M14 0V52M26 0V52M38 0V52M0 14H52M0 26H52M0 38H52" />
          <rect x="6" y="6" width="40" height="40" />
          <rect className="die" x="17" y="17" width="18" height="18" />
        </g>
      </g>
    ))}
  </svg>
);

/** 120 ticks for 120 seconds. */
const Stopwatch = (
  <svg viewBox="0 0 400 400">
    <path className="crown" d="M180 14H220V44H180Z M312 66L334 88" />
    <circle className="face" cx="200" cy="216" r="168" />
    {Array.from({ length: 120 }, (_, i) => <path key={i} className={i < 30 ? "sec kept" : "sec"} style={at(i)} d="M200 66V96" transform={`rotate(${i * 3} 200 216)`} />)}
    <g className="sweep"><path d="M193 236L200 104L207 236Z" /><circle cx="200" cy="216" r="15" /></g>
  </svg>
);

interface Scene { key: string; where: string; what: string; from: number; to: number; unit: string; before: string; after: string; how: string; art: ReactNode }

const SCENES: Scene[] = [
  { key: "cpu", where: "NEWRAL", what: "Backend CPU", from: 99, to: 25, unit: "%", before: "99%", after: "25%", how: "Rewrote the slow SQL, put Redis in front of it and restructured the workloads.", art: Gauge },
  { key: "video", where: "NEWRAL", what: "Transcoding a video", from: 360, to: 30, unit: "min", before: "6 h", after: "<30 min", how: "Rebuilt the FFmpeg transcoding pipeline.", art: Clock },
  { key: "cores", where: "NEWRAL", what: "Compute", from: 32, to: 4, unit: "cores", before: "32 cores", after: "4 cores", how: "Put cross-service calls on one network path.", art: Cores },
  { key: "booking", where: "EYESETU", what: "Booking an eye test", from: 120, to: 30, unit: "sec", before: "2 min", after: "30 s", how: "Rebuilt the patient app around that one job: smaller login, fewer taps.", art: Stopwatch },
];

/** Four results, each drawn to scale and played by the scroll. Without motion they simply stack, finished. */
export default function Numbers() {
  return (
    <section className="nums bleed" id="numbers" aria-labelledby="numbers-title" style={{ "--n": SCENES.length } as CSSProperties}>
      <div className="nums-pin">
        <div className="nums-top"><span className="kicker">PAGE 04 · RESULTS</span><h2 className="hd" id="numbers-title">By The Numbers</h2></div>
        {SCENES.map((s) => (
          <article className={`num num-${s.key}`} key={s.key} data-from={s.from} data-to={s.to} data-unit={s.unit} data-after={s.after}>
            <div className="num-in">
              <div className="num-copy">
                <span className="num-where">{s.where}</span>
                <h3>{s.what}</h3>
                <p className="num-fig">
                  <s><span className="sr-only">from </span>{s.before}</s>
                  <b aria-hidden="true">{s.after}</b>
                  <span className="sr-only"> to {s.after}</span>
                </p>
                <p className="num-how">{s.how}</p>
              </div>
              <div className="num-art" aria-hidden="true">{s.art}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
