import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { ownProjects } from "@/content/projects";
import ImageLightbox from "@/components/common/ImageLightbox";
import LinkedData, { author } from "@/components/magazine/LinkedData";
import ComicDefs from "@/components/comic/ComicDefs";
import { gow } from "@/app/fonts";
import { MagHead, Colophon } from "@/components/magazine/MagChrome";

export function generateStaticParams() {
  return ownProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = ownProjects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };

  const coverImage = project.shareImage || project.cover || site.share.image;

  return {
    title: project.title,
    description: project.desc,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study | ${site.name}`,
      description: project.desc,
      url: `/projects/${slug}`,
      type: "website",
      images: [
        {
          url: coverImage,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${site.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${site.name}`,
      description: project.desc,
      images: [coverImage],
      creator: site.socials.twitterHandle || "@ghostofweb",
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = ownProjects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <div className={gow}>
      <LinkedData value={{
        "@type": project.repository ? "SoftwareSourceCode" : "CreativeWork",
        name: project.title, description: project.desc, author,
        url: site.url + "/projects/" + project.slug, image: site.url + project.cover,
        sameAs: project.href, codeRepository: project.repository,
      }} />
      <ComicDefs portrait={false} />
      <div className="wrap">
        <MagHead />
      </div>
    <div className="project-story mx-auto max-w-3xl px-6 pb-12 pt-12">
      <Link
        href="/magazine#features"
        className="comic"
      >
        ← Back to projects
      </Link>

      <article className="mt-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-elevated">
            <Image
              src={project.logo}
              alt=""
              width={20}
              height={20}
              className="object-contain"
            />
          </span>
          <h1 className="slab text-4xl sm:text-5xl">
            {project.title}
          </h1>
        </div>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-text">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="gbtn y inline-flex items-center gap-1 whitespace-nowrap"
          >
            Visit live site
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>

          {project.repository && (
            <a href={project.repository} target="_blank" rel="noreferrer" className="gbtn">
              GitHub ↗
            </a>
          )}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag.id}
                className="project-tag"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>

        {project.video && (
          <video
            controls
            preload="metadata"
            poster={project.video.poster}
            className="mt-10 w-full border-4 border-[#17130f] shadow-[8px_8px_0_#17130f]"
          >
            <source src={project.video.src} type="video/mp4" />
          </video>
        )}

        {project.shots.length > 0 && (
          <ImageLightbox>
            <div className="mt-10 flex flex-col gap-8">
              {project.shots.map((shot) => (
                <figure key={shot.src}>
                  <Image
                    sizes="(min-width: 768px) 720px, 95vw"
                    data-original={shot.src}
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.caption ?? ""}
                    loading="lazy"
                    className="w-full h-auto cursor-zoom-in border-4 border-[#17130f] object-cover shadow-[8px_8px_0_#17130f]"
                  />
                  {shot.caption && (
                    <figcaption className="mt-2 text-sm text-text-muted">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </ImageLightbox>
        )}
      </article>
    </div>
      <div className="wrap">
        <Colophon />
      </div>
    </div>
  );
}
