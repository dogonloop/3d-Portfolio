import { skillGroups } from "@/content/skills";
import SectionHeading from "@/components/ui/SectionHeading";

export default function SkillsSection() {
  return (
    <section id="skills" className="mt-20 scroll-mt-10">
      <SectionHeading index="03" title="Toolkit" />

      <dl className="mt-4">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="grid gap-x-6 gap-y-1 border-b border-border py-3.5 last:border-b-0 sm:grid-cols-[9.5rem_1fr]"
          >
            <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted sm:pt-0.5">
              {group.category}
            </dt>
            <dd className="text-sm leading-relaxed text-text">
              {group.items.map((item, i) => (
                <span key={item}>
                  {i > 0 && (
                    <span aria-hidden="true" className="mx-2 text-border">
                      /
                    </span>
                  )}
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
