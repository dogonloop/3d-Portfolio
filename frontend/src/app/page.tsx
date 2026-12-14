import LinkedData, { author } from "@/components/magazine/LinkedData";
import ComicDefs from "@/components/comic/ComicDefs";
import ComicIntro from "@/components/comic/ComicIntro";
import Magazine from "@/components/magazine/Magazine";
import { getPosts } from "@/lib/posts";
import { getContributions } from "@/lib/github";
import { site } from "@/content/site";

export default async function Home() {
  const [latest, grind] = await Promise.all([getPosts(1, 3), getContributions(site.socials.github.split("/").pop() ?? "")]);
  return (
    <div className="gow">
      <LinkedData value={author} />
      <ComicDefs />
      <ComicIntro />
      <Magazine posts={latest?.blogs ?? null} grind={grind} />
    </div>
  );
}
