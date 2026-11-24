import Image from "next/image";
import { experiences } from "@/content/experience";
import type { ExperienceRole } from "@/types/experience";
import SectionHeading from "@/components/ui/SectionHeading";
import Rich from "@/components/ui/Rich";

function ArrowUpRight({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function Dates({ range }: { range: string }) {
  const [start, end] = range.split(/\s+-\s+/);
  return (
    <span className="tabular-nums">
      {start}
      {end && (
        <>
          <span className="mx-1 text-border sm:hidden">—</span>
          <br className="hidden sm:block" />
          <span className="hidden text-border sm:inline">— </span>
          {end}
        </>
      )}
    </span>
  );
}

function RoleBody({ role }: { role: ExperienceRole }) {
  return (
    <>
      {role.summary && (
        <p className="mt-2 text-sm leading-relaxed text-text-muted">
          <Rich text={role.summary} />
        </p>
      )}

      <div className="mt-5 flex flex-col gap-5">
        {role.groups.map((group, gi) => (
          <div key={group.label ?? gi}>
            {group.label &&
              (group.href ? (
                <a
                  href={group.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-wider text-accent hover:underline"
                >
                  {group.label}
                  <ArrowUpRight />
                </a>
              ) : (
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                  {group.label}
                </p>
              ))}

            {group.description && (
              <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                <Rich text={group.description} />
              </p>
            )}

            <ul className="mt-2 flex flex-col gap-1.5">
              {group.points.map((point) => (
                <li
                  key={point}
                  className="grid grid-cols-[0.875rem_1fr] text-sm leading-relaxed text-text"
                >
                  <span aria-hidden="true" className="select-none font-mono text-text-muted/60">
                    –
                  </span>
                  <span>
                    <Rich text={point} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="mt-20 scroll-mt-10">
      <SectionHeading index="01" title="Experience" />

      <ol className="mt-4">
        {experiences.map((exp) => (
          <li
            key={exp.id}
            className="grid gap-x-6 gap-y-3 border-b border-border py-9 last:border-b-0 sm:grid-cols-[6.5rem_1fr]"
          >
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-text-muted sm:flex-col sm:items-start sm:pt-1.5">
              <Dates range={exp.duration} />
              {exp.current && (
                <span className="inline-flex items-center gap-1.5 text-text">
                  <span className="live-dot" aria-hidden="true" />
                  Current
                </span>
              )}
            </div>

            <article className="min-w-0">
              <header className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-white">
                  <Image
                    src={exp.logo}
                    alt=""
                    width={36}
                    height={36}
                    className="h-full w-full object-contain p-1"
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif text-base font-semibold leading-tight text-text">
                    {exp.href ? (
                      <a
                        href={exp.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1 hover:text-accent"
                      >
                        {exp.company}
                        <ArrowUpRight className="h-3 w-3 text-text-muted transition-transform group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-accent" />
                      </a>
                    ) : (
                      exp.company
                    )}
                  </h3>
                  <p className="mt-0.5 text-xs text-text-muted">
                    {exp.blurb ? `${exp.blurb} · ` : ""}
                    {exp.location}
                  </p>
                </div>
              </header>

              <div className="mt-6 flex flex-col gap-8">
                {exp.roles.map((role) =>
                  role.collapsed ? (
                    <details key={role.title} className="group border-t border-dashed border-border pt-5">
                      <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-4 text-sm text-text-muted transition-colors hover:text-text">
                        <span className="inline-flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-accent transition-transform group-open:rotate-45"
                          >
                            +
                          </span>
                          <span className="font-medium">{role.title}</span>
                        </span>
                        {role.duration && (
                          <span className="font-mono text-[11px] uppercase tracking-wider tabular-nums">
                            {role.duration}
                          </span>
                        )}
                      </summary>
                      <RoleBody role={role} />
                    </details>
                  ) : (
                    <div key={role.title}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <h4 className="text-sm font-semibold text-text">{role.title}</h4>
                        {role.duration && exp.roles.length > 1 && (
                          <span className="font-mono text-[11px] uppercase tracking-wider tabular-nums text-text-muted">
                            {role.duration}
                          </span>
                        )}
                      </div>
                      <RoleBody role={role} />
                    </div>
                  ),
                )}
              </div>

              {exp.stack && (
                <p className="mt-6 font-mono text-[11px] leading-relaxed text-text-muted">
                  <span className="uppercase tracking-wider text-text">Stack</span>
                  <span className="mx-2 text-border">/</span>
                  {exp.stack.join(" · ")}
                </p>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
