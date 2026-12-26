/** Copy for the homepage: the short, outcome-first version. The full detail lives in experience.ts (the magazine). */

/** Before and after, in one shared unit so the bars can be drawn to scale. */
export const results = [
  { what: "Booking a consultation", where: "EyeSetu", before: "2 min", after: "30 s", ratio: 30 / 120 },
  { what: "Backend CPU", where: "Newral", before: "99%", after: "25%", ratio: 25 / 99 },
  { what: "Transcoding a video", where: "Newral", before: "6 h", after: "under 30 min", ratio: 30 / 360 },
  { what: "Compute footprint", where: "Newral", before: "32 cores", after: "4 cores", ratio: 4 / 32 },
];

export interface Job {
  company: string;
  href?: string;
  dates: string;
  title: string;
  about: string;
  points: string[];
  stack?: string;
}

export const jobs: Job[] = [
  {
    company: "EyeSetu",
    href: "https://eyesetu.in",
    dates: "Sep 2026 – now",
    title: "Product Engineer",
    about:
      "NABH-accredited eye care: home tests, teleconsults and eye camps. I'm the only engineer. I decide what gets built with doctors, operations and marketing, then design it, ship it and run it.",
    points: [
      "Redesigned the patient app around one job, booking a consultation, and cut it from two minutes to thirty seconds.",
      "Built a CRM that carries every lead and patient through one journey, from first call to follow-up. The team is testing it before launch.",
      "Automated follow-ups and partner referrals over the WhatsApp Business API. About half of patients reply.",
      "Fixed on-page SEO in code across the websites and raised traffic by 70–80%.",
      "Own payments, the production servers, Jenkins CI/CD, and Play Store and App Store releases for the patient, optometrist and doctor apps.",
    ],
    stack: "Node.js, React, Flutter, MongoDB, Docker, Jenkins",
  },
  {
    company: "Newral",
    dates: "Sep 2025 – Sep 2026",
    title: "Software Engineer, joined as an intern",
    about:
      "Competishun, a JEE and NEET learning platform with 100,000+ active users on about nine microservices, and Synappses, a multi-tenant platform for course creators.",
    points: [
      "Took backend CPU from 99% to 25% with SQL query optimisation, Redis caching and restructured workloads.",
      "Rebuilt the FFmpeg transcoding pipeline: six hours became less than thirty minutes.",
      "Cut cloud cost by 40% and compute from 32 cores to 4 by moving cross-service calls onto a single network path.",
      "Led the migration of nine microservices from GCP to AWS.",
      "Rewrote the student flow end to end, which lifted retention by more than 40%.",
      "Owned the architecture of Synappses, and designed and built the whole backend for Upto, a US client's social app, alone.",
    ],
    stack: "NestJS, TypeScript, PostgreSQL, Prisma, Redis, BullMQ, FFmpeg, AWS",
  },
  {
    company: "Unite Creatives",
    dates: "Feb – Oct 2025",
    title: "Programming Challenge Head, volunteer",
    about: "Ran coding challenges for a creative community and led a hackathon with 100+ participants.",
    points: [],
  },
  {
    company: "Tech Access Learning",
    dates: "Jul – Dec 2023",
    title: "Mobile Application Developer",
    about: "Android apps in Kotlin and cross-platform apps in React Native.",
    points: [],
  },
];

export const work = [
  { slug: "seomaxxing", line: "A pre-launch check for search engines and AI crawlers. Runs as a CLI and an MCP server, so a coding agent can use it.", stack: "TypeScript, MCP" },
  { slug: "make-video-small", line: "Desktop AV1 compression that reads your hardware, previews the result and never uploads a file.", stack: "Electron, Python, FFmpeg" },
  { slug: "ciphersprint", line: "A typing test with live 1v1 races, keystroke replays and weak-key heatmaps. Works offline.", stack: "React, Firebase" },
  { slug: "gaberina", line: "A perfume shop told through scroll, with real login, payments and an admin panel behind it.", stack: "React, Node.js, MongoDB" },
];

export const skills = [
  ["Languages", "TypeScript, JavaScript, Python, SQL"],
  ["Backend", "Node.js, NestJS, Express, WebSockets, BullMQ"],
  ["Data", "PostgreSQL, MongoDB, Redis, Prisma"],
  ["Apps", "React, Next.js, Flutter, React Native"],
  ["Infrastructure", "AWS, GCP, Docker, Jenkins, GitHub Actions, Prometheus, Grafana"],
  ["Media", "FFmpeg, DRM, WebRTC"],
];

export const education = [
  { dates: "2025 – now", what: "Master of Computer Applications", where: "Amity University Online" },
  { dates: "2022 – 2025", what: "Bachelor of Computer Applications, CGPA 9.16", where: "Don Bosco Institute of Technology. Top 100 in the university." },
];
