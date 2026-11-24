import { Fragment } from "react";

/** Draws `→` in the accent so before/after figures read at a glance. */
export function Figure({ value }: { value: string }) {
  const parts = value.split("→");
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="arrow">→</span>}
          {part}
        </Fragment>
      ))}
    </>
  );
}

/** Renders `**text**` spans as inline metrics. Everything else is plain text. */
export default function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="metric">
            <Figure value={part} />
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
