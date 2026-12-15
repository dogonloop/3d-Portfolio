import { site } from "@/content/site";

export const author = {
  "@type": "Person",
  "@id": site.url + "/#sahiljeet",
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  sameAs: [site.socials.github, site.socials.linkedin, site.socials.twitter, site.socials.instagram],
};

export default function LinkedData({ value }: { value: Record<string, unknown> }) {
  const data = JSON.stringify({ "@context": "https://schema.org", ...value }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />;
}
