import { site } from "@/content/site";
import Mascot from "@/components/mascot/Mascot";
import SectionNav from "./SectionNav";
import LinkRow from "./LinkRow";

export default function Sidebar() {
  return (
    <aside className="flex w-full shrink-0 flex-col gap-7 pt-6 md:sticky md:top-10 md:h-fit md:w-52 md:gap-10 md:pt-10">
      <div className="flex items-center gap-4 md:flex-col md:items-start">
        <Mascot />
        <div>
          <p className="font-serif text-sm font-semibold leading-snug text-text">{site.name}</p>
          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-text-muted">
            {site.role}
          </p>
        </div>
      </div>

      <SectionNav />

      <div className="flex flex-col gap-3">
        <p className="hidden font-mono text-[11px] uppercase tracking-wider text-text-muted md:block">
          Elsewhere
        </p>
        <LinkRow />
      </div>
    </aside>
  );
}
