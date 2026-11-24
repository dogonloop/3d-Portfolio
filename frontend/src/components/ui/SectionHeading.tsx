export default function SectionHeading({
  index,
  title,
  aside,
}: {
  index: string;
  title: string;
  aside?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-xs tabular-nums text-accent">{index}</span>
      <h2 className="font-serif text-xl font-semibold tracking-tight text-text">
        {title}
      </h2>
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
      {aside && (
        <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
          {aside}
        </span>
      )}
    </div>
  );
}
