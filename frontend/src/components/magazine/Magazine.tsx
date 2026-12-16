import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { site } from "@/content/site";
import { experiences } from "@/content/experience";
import { ownProjects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { excerptOf } from "@/lib/blog";
import { formatDate, type Post } from "@/lib/posts";
import DogSeal from "@/components/comic/DogSeal";
import HeroPortrait from "./HeroPortrait";
import CoverTools from "./CoverTools";
import HalftoneTrail from "./HalftoneTrail";
import CopyButton from "./CopyButton";
import { Colophon } from "./MagChrome";
import CommitGraph from "./CommitGraph";
import TocSpy from "./TocSpy";
import PeekDog from "@/components/dog/PeekDog";
import BurstDog from "@/components/dog/BurstDog";
import type { Contributions } from "@/lib/github";

/** `**text**` in content files becomes a highlighted figure. */
function ink(text: string): ReactNode {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? (
      <b key={i} className="m">
        {part}
      </b>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

const KIND: Record<string, string> = {
  seomaxxing: "OPEN SOURCE · MCP",
  "make-video-small": "DESKTOP APP",
  ciphersprint: "WEB APP",
  gaberina: "E-COMMERCE",
};

const AD_LINES: Record<string, string> = {
  Backend: "Will build your API by Friday.",
  Data: "Queries made fast, or your CPU back.",
  Observability: "Sees the fire before it starts.",
  "Cloud & DevOps": "Ships to both app stores, too.",
};

const STORY = [
  { yr: "2022", title: "THE ORIGIN", at: "Don Bosco Institute of Technology", text: "Started a BCA in New Delhi, and landed in the top 100 of the whole university." },
  { yr: "2023", title: "CODE CLICKED", at: "Second year", text: "Wanted to build a perfume site. Built it, and never logged off." },
  { yr: "2023", title: "FIRST GIG", at: "Tech Access Learning", text: "Mobile developer: native Android in Kotlin, cross-platform in React Native." },
  { yr: "2025", title: "THE CREW", at: "Unite Creatives", text: "Programming Challenge Head for a creative community." },
  { yr: "2025", title: "GRADUATED", at: "BCA · CGPA 9.16", text: "Then straight into an MCA, and the big leagues." },
  { yr: "2025", title: "BIG LEAGUES", at: "Newral", text: "Intern to Software Engineer in four months, on a platform for 100,000+ students." },
];

export default function Magazine({ posts, grind }: { posts: Post[] | null; grind: Contributions | null }) {
  return (
    <main id="issue" tabIndex={-1}>
      <HalftoneTrail />
      <div className="wrap" id="cover">
        <header className="mast">
          <div className="mast-title">
            Ghost{" "}
            <br />
            Of Web
          </div>
          <div className="mast-side">
            <DogSeal id="seal-mast" className="mast-seal" />
            <div className="issue">
              <b>No. 01</b>DEC 2026
              <br />
              FREE
            </div>
          </div>
        </header>
        <div className="strap">
          <h1>{site.name}</h1>
          <span>Product Engineer · New Delhi</span>
        </div>
        <div className="spread">
          <div className="lines">
            <p>
              <span>THE GHOST WHO SHIPS</span>
              <small>Sole engineer at EyeSetu, owning the whole product, end to end.</small>
            </p>
            <p>
              <a href="#story"><span>FROM A CLASSROOM TO PRODUCTION</span></a>
              <small>Top 100 in the university, a 9.16 CGPA, and a perfume site.</small>
            </p>
            <p>
              <a href="#file"><span>THE FULL FILE</span></a>
              <small>Every job, every win, in detail. Page 06.</small>
            </p>
            <p>
              <a href="#features"><span>{ownProjects.length} SIDE QUESTS + THE COLUMNS</span></a>
              <small>New this issue, SEOMAXXING. An SEO check before you ship.</small>
            </p>
            <p>
              <span>PLUS: DOODLE ON THIS PAGE</span>
              <small>Grab the marker. Go on.</small>
            </p>
            <CoverTools />
          </div>
          <HeroPortrait />
        </div>
      </div>

      <nav className="toc" aria-label="Contents">
        <div className="wrap">
          {grind && <a href="#grind">THE GRIND</a>}
          <a href="#story">THE STORY</a>
          <a href="#file">THE FULL FILE</a>
          <a href="#features">FEATURES</a>
          <a href="#columns">COLUMNS</a>
          <a href="#report">REPORT CARD</a>
          <a href="#classifieds">CLASSIFIEDS</a>
          <a href="#letters">LETTERS</a>
          <span className="sp" />
          <a href={site.resumeUrl}>RESUME ↗</a>
        </div>
        <TocSpy />
      </nav>

      <div className="wrap">
        {grind && <CommitGraph data={grind} />}
        <section className="mag" id="story">
          <div className="kicker">PAGE 04 · ORIGINS</div>
          <h2 className="hd">The Story So Far</h2>
          <p className="deck">I’m Sahiljeet. I started with a perfume website in college. Today I build the apps and backend at EyeSetu.</p>
          <div className="strip">
            {STORY.map((s) => (
              <div className="frame" key={s.title}>
                <span className="yr">{s.yr}</span>
                <h3>{s.title}</h3>
                <div className="at">{s.at}</div>
                <p>{s.text}</p>
              </div>
            ))}
            <div className="frame now">
              <span className="yr">NOW</span>
              <h3>THE WHOLE PRODUCT</h3>
              <div className="at">EyeSetu</div>
              <p>Sole engineer: three apps, backend, CRM, automation and DevOps.</p>
            </div>
          </div>
        </section>

        <section className="mag" id="file">
          <div className="kicker">PAGE 06 · THE FULL FILE</div>
          <h2 className="hd">Experience</h2>
          <p className="deck">The details behind the panels.</p>
          {experiences.map((exp) => (
            <article className="xp" key={exp.id}>
              <div>
                <div className="xp-logo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img width={84} height={84} src={exp.logo} alt={`${exp.company} logo`} />
                </div>
                <div className="xp-when">{exp.duration.toUpperCase().replace(" - ", " — ")}</div>
                <div className="xp-where">{exp.location}</div>
                {exp.current && <span className="badge">CURRENT</span>}
              </div>
              <div>
                {exp.blurb && <div className="kicker">{exp.blurb}</div>}
                <h3>
                  {exp.href ? (
                    <a href={exp.href} target="_blank" rel="noreferrer">
                      {exp.company} ↗
                    </a>
                  ) : (
                    exp.company
                  )}
                </h3>
                {exp.roles.map((role) => {
                  const body = (
                    <>
                      {role.summary && <p className="lead">{ink(role.summary)}</p>}
                      <div className="groups">
                        {role.groups.map((g, gi) => (
                          <div className="g" key={g.label ?? gi}>
                            {g.label && (
                              <h4>
                                {g.href ? (
                                  <a href={g.href} target="_blank" rel="noreferrer">
                                    {g.label.toUpperCase()} ↗
                                  </a>
                                ) : (
                                  g.label.toUpperCase()
                                )}
                              </h4>
                            )}
                            {g.description && <p className="gd">{ink(g.description)}</p>}
                            <ul>
                              {g.points.map((p) => (
                                <li key={p}>{ink(p)}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </>
                  );
                  return role.collapsed ? (
                    <details className="older" key={role.title}>
                      <summary>
                        + {role.title.toUpperCase()}
                        {role.duration ? ` · ${role.duration.toUpperCase()}` : ""}
                      </summary>
                      {body}
                    </details>
                  ) : (
                    <div key={role.title}>
                      <div className="role">
                        {role.title.toUpperCase()}
                        {role.duration && <span>{role.duration}</span>}
                      </div>
                      {body}
                    </div>
                  );
                })}
                {exp.stack && (
                  <p className="stack">
                    <b>STACK</b>
                    {exp.stack.join(" · ")}
                  </p>
                )}
              </div>
            </article>
          ))}
        </section>

        <section className="mag" id="features">
          <div className="kicker">PAGE 14 · SIDE QUESTS</div>
          <h2 className="hd">Features</h2>
          <p className="deck">Things built after hours, because they had to exist.</p>
          <div className="features">
            <PeekDog />
            {ownProjects.map((p) => (
              <article className="feat" key={p.slug} id={p.slug}>
                <div className="shot">
                  <span className="tag">{KIND[p.slug] ?? "PROJECT"}</span>
                  <Image sizes="(min-width: 900px) 560px, 95vw" src={p.cover} alt={`${p.title} cover`} width={1200} height={630} loading="lazy" />
                </div>
                <div className="body">
                  {p.repository && <span className="debut">NEW THIS ISSUE</span>}
                  <h3 className="title">{p.title}</h3>
                  <p>{p.summary}</p>
                  <div className="tags">{p.tags.map((t) => t.name).join(" · ")}</div>
                  <div className="links">
                    <a href={p.href} target="_blank" rel="noreferrer">
                      LIVE ↗
                    </a>
                    {p.repository && <a href={p.repository} target="_blank" rel="noreferrer">GITHUB ↗</a>}
                    <Link href={`/projects/${p.slug}`}>THE FULL STORY →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mag" id="columns">
          <div className="kicker">PAGE 18 · THE COLUMNS</div>
          <h2 className="hd">From The Blog</h2>
          <p className="deck">Notes from the engine room. New columns land here as soon as they&apos;re published.</p>
          <div className="columns">
            {posts && posts.length > 0 ? (
              posts.map((post, i) => (
                <Link className="col-item" href={`/blog/${post.slug}`} key={post._id}>
                  <span className="no">COLUMN No. {String(i + 1).padStart(2, "0")}</span>
                  <span className="title">{post.title}</span>
                  <p>{excerptOf(post.content, 130)}</p>
                  <span className="date">{formatDate(post.createdAt)}</span>
                </Link>
              ))
            ) : (
              <p className="col-empty">The presses are warming up. Check the back issues in a bit.</p>
            )}
          </div>
          <div className="tools">
            <Link className="gbtn y" href="/blog">
              ALL BACK ISSUES →
            </Link>
          </div>
        </section>

        <section className="mag" id="report">
          <div className="kicker">PAGE 20 · EDUCATION</div>
          <h2 className="hd">Report Card</h2>
          <p className="deck">The classroom part of the origin story.</p>
          <div className="report">
            <div>
              <div className="card">
                <h3>Don Bosco Institute of Technology</h3>
                <div>Bachelor of Computer Applications · New Delhi</div>
                <div className="row">
                  <span>Aug 2022 – Jul 2025 · Graduated</span>
                </div>
                <span className="honor">TOP 100 IN THE WHOLE UNIVERSITY</span>
                <div style={{ height: 56 }} />
                <div className="gpa">
                  <div>
                    CGPA<b>9.16</b>/ 10
                  </div>
                </div>
              </div>
              <div className="card">
                <h3>Amity University Online</h3>
                <div>Master of Computer Applications · Noida</div>
                <div className="row">
                  <span>Aug 2025 – Ongoing</span>
                  <span>In progress</span>
                </div>
              </div>
            </div>
            <div className="card extra">
              <h3>Extra Credit</h3>
              <ul>
                <li>
                  <b>Coding Head, Unite Creatives</b>: organized coding initiatives and led a hackathon with 100+ participants.
                </li>
                <li>
                  <b>Rotaract Club</b>: community service campaigns, including blood and stem cell donation drives.
                </li>
                <li>
                  <b>Off duty</b>: mountains, side projects, and a dog with headphones who wants pats.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mag" id="classifieds">
          <div className="kicker">PAGE 24 · CLASSIFIEDS</div>
          <h2 className="hd">Skills For Hire</h2>
          <p className="deck">Tools of the trade, listed the old-fashioned way.</p>
          <div className="ads">
            {skillGroups.map((g) => (
              <div className="ad" key={g.category}>
                <h4>{g.category.toUpperCase()}</h4>
                <p>
                  {g.items.join(", ")}.{AD_LINES[g.category] ? ` ${AD_LINES[g.category]}` : ""}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="letters" id="letters">
          <div className="kicker">PAGE 28 · LETTERS TO THE EDITOR</div>
          <h2 className="hd">Write In.</h2>
          <p className="deck">Got a product to build, or a problem you&apos;re stuck on? The editor reads everything.</p>
          <BurstDog scene="letters" still="/dog/burst.webp" say="THIS ONE'S FASTEST!" />
          <div className="directory">
            <div className="dir big">
              <small>THE EDITOR&apos;S DESK · EMAIL</small>
              <a href={`mailto:${site.email}`} style={{ textDecoration: "none" }}>
                <span>{site.email}</span>
              </a>
              <em>The fastest way to reach me.</em>
              <CopyButton text={site.email} />
            </div>
            <a className="dir" href={site.socials.cal} target="_blank" rel="noreferrer">
              <small>BOOK A CALL ↗</small>
              <span>cal.com/syntaxpath</span>
              <em>Pick a slot that works for you.</em>
            </a>
            <a className="dir" href={site.socials.linkedin} target="_blank" rel="noreferrer">
              <small>LINKEDIN ↗</small>
              <span>in/sahiljeet-singh</span>
              <em>Work history, in the corporate format.</em>
            </a>
            <a className="dir" href={site.socials.github} target="_blank" rel="noreferrer">
              <small>GITHUB ↗</small>
              <span>github.com/ghostofweb</span>
              <em>The code behind the side quests.</em>
            </a>
            <a className="dir" href={site.socials.twitter} target="_blank" rel="noreferrer">
              <small>X ↗</small>
              <span>{site.socials.twitterHandle}</span>
              <em>Short thoughts, shipped often.</em>
            </a>
            <a className="dir" href={site.socials.instagram} target="_blank" rel="noreferrer">
              <small>INSTAGRAM ↗</small>
              <span>@sahiljeet_kk</span>
              <em>Off the clock.</em>
            </a>
            <a className="dir" href={site.resumeUrl}>
              <small>RESUME ↓</small>
              <span>Sahiljeet_Singh_Kalsi_Resume.pdf</span>
              <em>One page. Everything that matters.</em>
            </a>
            <Link className="dir" href="/blog">
              <small>THE COLUMNS →</small>
              <span>All back issues of the blog</span>
              <em>FFmpeg, codecs, compression and more.</em>
            </Link>
            <div className="dir">
              <small>BASED IN</small>
              <span>{site.location}</span>
              <em>IST (UTC+5:30).</em>
            </div>
            <div className="dir">
              <small>RIGHT NOW</small>
              <span>
                {site.now.title} at {site.now.company}
              </span>
              <em>Sole engineer, owning the product end to end.</em>
            </div>
          </div>
        </section>
        <Colophon />
      </div>
    </main>
  );
}
