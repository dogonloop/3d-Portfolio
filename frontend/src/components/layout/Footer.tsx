import { site } from "@/content/site";

const links = [
  { label: "GitHub", href: site.socials.github },
  { label: "LinkedIn", href: site.socials.linkedin },
  { label: "X", href: site.socials.twitter },
  { label: "Email", href: `mailto:${site.email}` },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-border pt-6 font-mono text-[11px] text-text-muted">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
        <p className="tabular-nums">
          © {new Date().getFullYear()} {site.name}
        </p>
        <nav aria-label="Elsewhere" className="flex items-center gap-4 uppercase tracking-wider">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className="transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mt-3 leading-relaxed">
        Designed and built in Next.js. Set in Geist and IBM Plex Mono. Press{" "}
        <kbd className="rounded border border-border px-1 text-text">T</kbd> to switch theme.
      </p>
    </footer>
  );
}
