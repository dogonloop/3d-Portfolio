import type { Contributions } from "@/lib/github";
import { site } from "@/content/site";
import InView from "./InView";

const LEVEL_FILL = ["#e6dcc0", "#f7dc8a", "#f6c445", "#f08a3b", "#d7263d"];
const CELL = 13;
const GAP = 3;
const STEP = CELL + GAP;
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

const fmt = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** A year of GitHub commits, drawn as a comic-print heatmap. */
export default function CommitGraph({ data }: { data: Contributions }) {
  const first = new Date(`${data.days[0].date}T00:00:00Z`);
  const offset = first.getUTCDay(); // calendar columns start on Sunday
  const cells = data.days.map((d, i) => {
    const slot = i + offset;
    return { ...d, col: Math.floor(slot / 7), row: slot % 7 };
  });
  const cols = cells[cells.length - 1].col + 1;
  const months: { col: number; label: string }[] = [];
  cells.forEach((c) => {
    const day = Number(c.date.slice(8, 10));
    if (day <= 7 && c.row === 0) months.push({ col: c.col, label: MONTHS[Number(c.date.slice(5, 7)) - 1] });
  });
  const width = cols * STEP + 34;
  const height = 7 * STEP + 22;
  const handle = site.socials.github.replace(/^https?:\/\//, "");

  return (
    <section className="mag" id="grind">
      <div className="kicker">PAGE 03 · THE GRIND</div>
      <h2 className="hd">Commit History</h2>
      <p className="deck">What &ldquo;never logged off&rdquo; looks like, straight from GitHub. Updated every few hours.</p>
      <InView className="grind">
        <div className="grind-head">
          <span className="grind-total">{data.total.toLocaleString("en-IN")}</span>
          <span className="grind-label">
            CONTRIBUTIONS
            <br />
            IN THE LAST YEAR
          </span>
          <span className="grind-burst">BAM!</span>
        </div>
        <div className="grind-scroll">
          <svg viewBox={`0 0 ${width} ${height}`} width={width} className="grind-svg" role="img" aria-label={`${data.total} GitHub contributions in the last year`}>
            {months.map((m) => (
              <text key={`${m.col}-${m.label}`} x={34 + m.col * STEP} y={10} className="grind-month">
                {m.label}
              </text>
            ))}
            {["MON", "WED", "FRI"].map((d, i) => (
              <text key={d} x={0} y={22 + (i * 2 + 1) * STEP + 10} className="grind-month">
                {d}
              </text>
            ))}
            {cells.map((c) => (
              <rect
                key={c.date}
                className="d"
                x={34 + c.col * STEP}
                y={18 + c.row * STEP}
                width={CELL}
                height={CELL}
                fill={LEVEL_FILL[c.level] ?? LEVEL_FILL[0]}
                stroke="#17130f"
                strokeWidth={c.level ? 1.5 : 0.6}
                style={{ ["--c" as string]: c.col }}
              >
                <title>{`${c.count === 0 ? "No" : c.count} contribution${c.count === 1 ? "" : "s"} on ${fmt(c.date)}`}</title>
              </rect>
            ))}
          </svg>
        </div>
        <div className="grind-stats">
          <div>
            <small>LONGEST STREAK</small>
            <b>{data.longestStreak} DAYS</b>
          </div>
          <div>
            <small>CURRENT STREAK</small>
            <b>{data.currentStreak} DAYS</b>
          </div>
          <div>
            <small>ACTIVE DAYS</small>
            <b>{data.activeDays} / {data.days.length}</b>
          </div>
          {data.busiest && (
            <div>
              <small>BUSIEST DAY</small>
              <b>
                {data.busiest.count} ON {fmt(data.busiest.date).toUpperCase()}
              </b>
            </div>
          )}
          <a className="grind-link" href={site.socials.github} target="_blank" rel="noreferrer">
            {handle.toUpperCase()} ↗
          </a>
        </div>
        <div className="grind-legend" aria-hidden="true">
          LESS
          {LEVEL_FILL.map((f) => (
            <i key={f} style={{ background: f }} />
          ))}
          MORE
        </div>
      </InView>
    </section>
  );
}
