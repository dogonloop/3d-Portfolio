import type { Viewport } from "next";
import Link from "next/link";
import LinkedData, { author } from "@/components/magazine/LinkedData";
import ComicCover from "@/components/comic/ComicCover";
import ComicDefs from "@/components/comic/ComicDefs";
import { coverFonts } from "./fonts";
import MagazineDoor from "@/components/home/MagazineDoor";
import DogWalk from "@/components/home/DogWalk";
import ThemeToggle from "@/components/home/ThemeToggle";
import { getPosts, formatDate } from "@/lib/posts";
import { ownProjects } from "@/content/projects";
import { education, jobs, results, skills, work } from "@/content/resume";
import { site } from "@/content/site";
import { grotesk } from "./homeFont";
import s from "./home.module.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#131519" },
  ],
};

export default async function Home() {
  const latest = await getPosts(1, 3);
  const posts = latest?.blogs ?? [];
  return (
    <div className={`${s.page} ${grotesk.className}`}>
      <LinkedData value={{
        "@type": "ProfilePage",
        "@id": site.url + "/#profile",
        url: site.url + "/",
        name: site.name + " — " + site.role,
        description: site.bio,
        mainEntity: author,
        isPartOf: { "@id": site.url + "/#website" },
      }} />
      <LinkedData value={{
        "@type": "WebSite",
        "@id": site.url + "/#website",
        name: "Dog on Loop",
        url: site.url + "/",
        author: { "@id": author["@id"] },
      }} />

      <main className={s.sheet}>
        <header className={s.head}>
          <div>
            <h1>{site.name}</h1>
            <p className={s.role}>Product engineer in New Delhi · Dog on Loop</p>
            <p className={s.intro}>
              I&apos;m the sole engineer at <a href={site.now.href} target="_blank" rel="noreferrer">EyeSetu</a>, where I own
              three production apps, the backend, the CRM and the servers they run on. Before that I worked on
              a learning platform with 100,000+ students and made it much cheaper to run.
            </p>
            <nav className={s.links} aria-label="Contact and profiles">
              <a href={`mailto:${site.email}`}>Email</a>
              <a href={site.resumeUrl}>Résumé (PDF)</a>
              <a href={site.socials.cal} target="_blank" rel="noreferrer">Book a call</a>
              <a href={site.socials.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={site.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={site.socials.twitter} target="_blank" rel="noreferrer">X</a>
            </nav>
          </div>
          <MagazineDoor>
            <div className={coverFonts + " " + s.cover}>
              <ComicDefs portrait={false} />
              <ComicCover preview />
            </div>
          </MagazineDoor>
        </header>
        <ThemeToggle />
        <DogWalk />

        <section className={s.row} aria-labelledby="results">
          <h2 id="results">Results</h2>
          <table className={s.results}>
            <thead>
              <tr><th scope="col">What changed</th><th scope="col">Before</th><th scope="col">After</th><td aria-hidden="true" /></tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.what}>
                  <th scope="row">{r.what} <span>{r.where}</span></th>
                  <td>{r.before}</td>
                  <td><b>{r.after}</b></td>
                  <td aria-hidden="true"><i className={s.bar}><i style={{ width: `${r.ratio * 100}%` }} /></i></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="experience">
          <h2 id="experience" className={s.title}>Experience</h2>
          {jobs.map((job) => (
            <article className={s.row} key={job.company}>
              <p className={s.when}>{job.dates}</p>
              <div>
                <h3>{job.href ? <a href={job.href} target="_blank" rel="noreferrer">{job.company}</a> : job.company}</h3>
                <p className={s.sub}>{job.title}</p>
                <p>{job.about}</p>
                {job.points.length > 0 && <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                {job.stack && <p className={s.sub}>{job.stack}</p>}
              </div>
            </article>
          ))}
        </section>

        <section className={s.row} aria-labelledby="work">
          <h2 id="work">Own projects</h2>
          <div className={s.list}>
            {work.map((w) => {
              const p = ownProjects.find((x) => x.slug === w.slug)!;
              return (
                <article key={w.slug}>
                  <h3><a href={p.href} target="_blank" rel="noreferrer">{p.title}</a></h3>
                  <p>{w.line}</p>
                  <p className={s.sub}>
                    {w.stack}
                    {p.repository && <> · <a href={p.repository} target="_blank" rel="noreferrer">Source</a></>}
                    {" · "}<Link href={`/projects/${p.slug}`}>Screenshots</Link>
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {posts.length > 0 && (
          <section className={s.row} aria-labelledby="writing">
            <h2 id="writing">Writing</h2>
            <div className={s.list}>
              {posts.map((p) => (
                <article key={p._id}>
                  <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
                  <p className={s.sub}>{formatDate(p.createdAt)}</p>
                </article>
              ))}
              <p><Link href="/blog">All posts</Link></p>
            </div>
          </section>
        )}

        <section className={s.row} aria-labelledby="skills">
          <h2 id="skills">Skills</h2>
          <dl className={s.skills}>
            {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </section>

        <section aria-labelledby="education">
          <h2 id="education" className={s.title}>Education</h2>
          {education.map((e) => (
            <div className={s.row} key={e.what}>
              <p className={s.when}>{e.dates}</p>
              <div><h3>{e.what}</h3><p className={s.sub}>{e.where}</p></div>
            </div>
          ))}
        </section>

        <footer className={`${s.row} ${s.foot}`}>
          <p className={s.when}>Contact</p>
          <p>{site.openTo} <a href={`mailto:${site.email}`}>{site.email}</a></p>
        </footer>
      </main>
    </div>
  );
}
