import type { Metadata, Viewport } from "next";
import { gow } from "@/app/fonts";
import ComicDefs from "@/components/comic/ComicDefs";
import ComicIntro from "@/components/comic/ComicIntro";
import Magazine from "@/components/magazine/Magazine";
import { getPosts } from "@/lib/posts";
import { getContributions } from "@/lib/github";
import { site } from "@/content/site";

const title = "Ghost of Web, the magazine";
const description = "Sahiljeet Singh Kalsi's career as a comic book: seven chapters and a dog with headphones.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/magazine" },
  openGraph: {
    title,
    description,
    url: "/magazine",
    type: "website",
    images: [{ url: site.share.image, width: site.share.width, height: site.share.height, alt: site.share.alt, type: site.share.type }],
  },
};
export const viewport: Viewport = { themeColor: "#4ab6bb" };

export default async function MagazinePage() {
  const [latest, grind] = await Promise.all([getPosts(1, 3), getContributions(site.socials.github.split("/").pop() ?? "")]);
  return (
    <div className={gow}>
      <ComicDefs />
      <ComicIntro />
      <Magazine posts={latest?.blogs ?? null} grind={grind} />
    </div>
  );
}
