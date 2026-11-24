import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Figure } from "@/components/ui/Rich";
import NowLine from "./NowLine";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Header() {
  return (
    <header id="intro" className="flex scroll-mt-10 flex-col gap-7 pt-6 md:pt-10">
      <div className="rise" style={step(0)}>
        <NowLine />
      </div>

      <div className="rise" style={step(1)}>
        <h1 className="font-serif text-[2rem] font-semibold leading-[1.1] tracking-tighter text-balance text-text sm:text-[2.6rem]">
          {site.name}
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-wider text-text-muted">
          <span className="text-accent">{site.role}</span>
          <span className="mx-2 text-border">/</span>
          {site.discipline}
          <span className="mx-2 text-border">/</span>
          <span className="tabular-nums">{site.experienceYears}</span>
        </p>
      </div>

      <div className="max-w-xl rise" style={step(2)}>
        <p className="text-xl font-medium leading-snug tracking-tight text-balance text-text sm:text-2xl">
          {site.tagline}
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-text-muted">{site.bio}</p>
      </div>

      <figure className="rise w-full" style={step(3)}>
        <figcaption className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-text-muted">
          <span>Shipped to production</span>
          <span className="tabular-nums">before → after</span>
        </figcaption>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
          {site.metrics.map((m) => (
            <div
              key={m.label}
              className="group relative bg-bg px-4 py-3.5 transition-colors hover:bg-bg-elevated"
            >
              <dt className="sr-only">{m.label}</dt>
              <dd className="whitespace-nowrap font-mono text-lg font-medium tabular-nums tracking-tight text-text">
                <Figure value={m.value} />
              </dd>
              <dd className="mt-1 text-xs leading-snug text-text-muted">{m.label}</dd>
              <dd className="absolute right-3 top-3 font-mono text-[10px] uppercase tracking-wider text-text-muted opacity-0 transition-opacity group-hover:opacity-100">
                {m.where}
              </dd>
            </div>
          ))}
        </dl>
      </figure>

      <p className="max-w-xl text-sm leading-relaxed text-text-muted rise" style={step(4)}>
        {site.openTo}{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-text underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
        >
          Email me
        </a>{" "}
        or{" "}
        <a
          href={site.socials.cal}
          target="_blank"
          rel="noreferrer"
          className="text-text underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
        >
          book a call
        </a>
        .
      </p>
    </header>
  );
}
