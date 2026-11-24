"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: site.timezone,
});

// One shared minute ticker; aligned to the minute boundary so the clock never lags.
const subscribe = (onChange: () => void) => {
  let interval: ReturnType<typeof setInterval> | undefined;
  const timeout = setTimeout(() => {
    onChange();
    interval = setInterval(onChange, 60_000);
  }, 60_000 - (Date.now() % 60_000));
  return () => {
    clearTimeout(timeout);
    if (interval) clearInterval(interval);
  };
};
const getTime = () => formatter.format(new Date());
const getServerTime = () => "--:--";

export default function NowLine() {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);

  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-text-muted">
      <span className="inline-flex items-center gap-2 text-text">
        <span className="live-dot" aria-hidden="true" />
        Now
      </span>
      <span>
        {site.now.title} @{" "}
        <a
          href={site.now.href}
          target="_blank"
          rel="noreferrer"
          className="text-text underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
        >
          {site.now.company}
        </a>
      </span>
      <span aria-hidden="true" className="text-border">
        /
      </span>
      <span>
        {site.location.split(",")[0]}{" "}
        <time className="tabular-nums text-text" suppressHydrationWarning>
          {time}
        </time>{" "}
        IST
      </span>
    </p>
  );
}
