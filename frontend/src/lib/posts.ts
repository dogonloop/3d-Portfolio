import { API_URL } from "@/lib/api";

export interface Post {
  _id: string;
  slug: string;
  title: string;
  content: string;
  coverImage?: string;
  tags: string[];
  createdAt: string;
  author?: { name?: string; username?: string };
}

export interface PostPage {
  blogs: Post[];
  totalPages: number;
  currentPage: number;
  totalPosts: number;
}

/** Revalidated every 30s, so a newly published post shows up without a redeploy. */
const FRESH = { next: { revalidate: 30 } } as const;

export async function getPosts(page = 1, limit = 9): Promise<PostPage | null> {
  try {
    const res = await fetch(`${API_URL}/api/blog/blogs?page=${page}&limit=${limit}`, {
      ...FRESH,
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.success ? (json.data as PostPage) : null;
  } catch {
    return null;
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  try {
    const res = await fetch(`${API_URL}/api/blog/blog/${slug}`, {
      ...FRESH,
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.success ? (json.data as Post) : null;
  } catch {
    return null;
  }
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/** Rough reading time from the post HTML. */
export function readMinutes(html: string) {
  const words = html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
