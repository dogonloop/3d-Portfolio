import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import sanitizeHtml from "sanitize-html";
import { site } from "@/content/site";
import { toHttps, secureContentImages, excerptOf } from "@/lib/blog";
import ImageLightbox from "@/components/common/ImageLightbox";
import LinkedData, { author } from "@/components/magazine/LinkedData";
import { blogArt } from "@/content/blogArt";
import ComicDefs from "@/components/comic/ComicDefs";
import { gow } from "@/app/fonts";
import { MagHead, Colophon } from "@/components/magazine/MagChrome";
import { getPost, formatDate, readMinutes } from "@/lib/posts";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getPost(slug);
  if (!blog) return { title: "Post not found" };

  const description = excerptOf(blog.content);
  const cover = toHttps(blog.coverImage);
  const ogImageUrl = cover || site.share.image;

  return {
    title: blog.title,
    description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: blog.title,
      description,
      type: "article",
      url: `/blog/${slug}`,
      publishedTime: blog.createdAt,
      authors: [blog.author?.name || site.name],
      tags: blog.tags,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description,
      images: [ogImageUrl],
      creator: site.socials.twitterHandle || "@ghostofweb",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getPost(slug);

  if (!blog) notFound();

  const cover = toHttps(blog.coverImage);
  const safeContent = sanitizeHtml(secureContentImages(blog.content), {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "h1", "h2", "span", "u"]),
    transformTags: {
      h1: "h2",
      img: (tagName, attrs) => {
        const image = blogArt(attrs.src ?? "");
        delete attrs.srcset;
        delete attrs.sizes;
        if (image) {
          if ("srcSet" in image && image.srcSet) {
            attrs.srcset = image.srcSet;
            attrs.sizes = image.sizes;
          }
          attrs.width = String(image.width);
          attrs.height = String(image.height);
          if (!attrs.alt && image.alt) attrs.alt = image.alt;
        }
        return { tagName, attribs: attrs };
      },
    },
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      img: ["src", "alt", "width", "height", "srcset", "sizes"],
      "*": ["style", "class"],
    },
    allowedSchemes: ["http", "https", "data"],
  });

  return (
    <div className={gow}>
      <LinkedData value={{
        "@type": "BlogPosting", headline: blog.title, datePublished: blog.createdAt,
        author: blog.author?.name && blog.author.name !== site.name
          ? { "@type": "Person", name: blog.author.name } : author,
        url: site.url + "/blog/" + slug, image: cover,
      }} />
      <ComicDefs portrait={false} />
      <div className="wrap">
        <MagHead />
        <ImageLightbox>
          <article className="article">
            <Link href="/blog" className="kicker" style={{ textDecoration: "none" }}>
              ← THE COLUMNS{blog.tags?.[0] ? ` · ${blog.tags[0].toUpperCase()}` : ""}
            </Link>
            <h1>{blog.title}</h1>
            <div className="byline">
              <span>By {blog.author?.name || site.name}</span>
              <span>{formatDate(blog.createdAt)}</span>
              <span>{readMinutes(blog.content)} min read</span>
            </div>
            {cover && (
              <div className="cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...blogArt(cover)} src={cover} alt="" />
              </div>
            )}
            {blog.tags?.length > 0 && (
              <div className="tags">
                {blog.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            )}
            <div className="blog-content" dangerouslySetInnerHTML={{ __html: safeContent }} />
          </article>
        </ImageLightbox>
        <Colophon />
      </div>
    </div>
  );
}
