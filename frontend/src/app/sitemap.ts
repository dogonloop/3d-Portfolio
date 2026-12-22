import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { ownProjects } from "@/content/projects";
import { getPosts } from "@/lib/posts";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url;
  const urls = new Set([base + "/", base + "/magazine", base + "/blog"]);
  for (const project of ownProjects) urls.add(base + "/projects/" + project.slug);
  let page = 1;
  while (true) {
    const posts = await getPosts(page, 30);
    if (!posts?.blogs?.length) break;
    for (const post of posts.blogs) urls.add(base + "/blog/" + encodeURIComponent(post.slug));
    if (page >= posts.totalPages || !posts.totalPages) break;
    page++;
  }
  return Array.from(urls, url => ({ url }));
}
