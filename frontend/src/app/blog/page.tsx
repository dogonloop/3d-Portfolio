import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { toHttps, excerptOf } from "@/lib/blog";
import { getPosts, formatDate } from "@/lib/posts";
import LinkedData, { author } from "@/components/magazine/LinkedData";
import { blogArt } from "@/content/blogArt";
import ComicDefs from "@/components/comic/ComicDefs";
import { gow } from "@/app/fonts";
import { MagHead, Colophon } from "@/components/magazine/MagChrome";

const blogDescription = `Writing from ${site.name} on backend systems, distributed architectures, cloud infrastructure, and building products from 0 to 1.`;

export const metadata: Metadata = {
  title: "Blog",
  description: blogDescription,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Blog | ${site.name}`,
    description: blogDescription,
    url: "/blog",
    type: "website",
    images: [
      {
        url: site.share.image,
        width: site.share.width,
        height: site.share.height,
        alt: site.share.alt,
        type: site.share.type,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog | ${site.name}`,
    description: blogDescription,
    images: [{ url: site.share.image, alt: site.share.alt }],
    creator: site.socials.twitterHandle || "@ghostofweb",
  },
};

const PER_PAGE = 9;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const page = Number(pageParam) > 0 ? Number(pageParam) : 1;
  const data = await getPosts(page, PER_PAGE);

  return (
    <div className={gow}>
      <LinkedData value={{ "@type": "Blog", name: "From The Blog", url: site.url + "/blog", author }} />
      <ComicDefs portrait={false} />
      <div className="wrap">
        <MagHead />
        <section className="mag" style={{ paddingTop: 46 }}>
          <div className="kicker">THE COLUMNS · BACK ISSUES</div>
          <h1 className="hd">From The Blog</h1>
          <p className="deck">Notes on backend systems, infrastructure, and the things I&apos;m building.</p>

          {!data && <p className="col-empty">Couldn&apos;t reach the printing press right now. Check back soon.</p>}
          {data && data.blogs.length === 0 && <p className="col-empty">No columns yet. The first issue is on its way.</p>}

          {data && data.blogs.length > 0 && (
            <div className="back-issues">
              {data.blogs.map((blog, i) => {
                const cover = toHttps(blog.coverImage);
                const no = (page - 1) * PER_PAGE + i + 1;
                return (
                  <Link key={blog._id} href={`/blog/${blog.slug}`} className="bi">
                    {cover && (
                      <div className="shot">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img {...blogArt(cover)} src={cover} alt="" loading="lazy" />
                      </div>
                    )}
                    <div className="body">
                      <span className="no">COLUMN No. {String(no).padStart(2, "0")}</span>
                      <span className="title">{blog.title}</span>
                      <p>{excerptOf(blog.content, 140)}</p>
                      <span className="date">{formatDate(blog.createdAt)}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {data && data.totalPages > 1 && (
            <div className="pager">
              <Link href={`/blog?page=${page - 1}`} aria-disabled={page <= 1}>
                ← NEWER
              </Link>
              <span>
                PAGE {data.currentPage} OF {data.totalPages}
              </span>
              <Link href={`/blog?page=${page + 1}`} aria-disabled={page >= data.totalPages}>
                OLDER →
              </Link>
            </div>
          )}
        </section>
        <Colophon />
      </div>
    </div>
  );
}
