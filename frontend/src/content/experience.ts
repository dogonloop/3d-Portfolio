import { Experience } from "@/types/experience";

export const experiences: Experience[] = [
  {
    id: 0,
    company: "EyeSetu",
    figures: [["3", "production apps owned"], ["70–80%", "more website traffic"], ["700+", "backend tests, up from zero"], ["50%", "of patients reply on WhatsApp"]],
    logo: "/assets/eyesetu.svg",
    href: "https://eyesetu.in",
    blurb:
      "NABH-accredited health-tech: home eye tests, teleconsults and eye camps.",
    location: "New Delhi · On-site",
    duration: "Sep 2026 - Present",
    current: true,
    stack: ["MongoDB", "Express", "React", "Node.js", "Flutter", "Docker", "Jenkins", "WhatsApp Business API"],
    roles: [
      {
        title: "Product Engineer",
        duration: "Sep 2026 - Present",
        summary:
          "I'm the sole engineer at EyeSetu and I own the product end to end: what gets built, how it's designed, and how it ships and runs. That covers the patient, optometrist and doctor apps, the backend and CRM, the admin platform, DevOps and the websites.",
        groups: [
          {
            label: "Product",
            points: [
              "Decide what gets built: I work directly with doctors, operations and marketing, turn what they need into specs, and take every feature from idea to release.",
              "Fixed the on-page SEO of the websites in code, which is where the extra traffic came from.",
            ],
          },
          {
            label: "Automation & CRM",
            points: [
              "Built a CRM that brings every lead and patient into one journey and automates the manual work around it. The team is testing it before launch.",
              "Built Partner Connect, a WhatsApp Business API and email automation that runs referral-partner follow-ups, patient referrals and status updates without anyone doing them by hand.",
              "Set up WhatsApp follow-ups that bring patients back, so retention comes from the system, not from someone remembering to call.",
            ],
          },
          {
            label: "Engineering & DevOps",
            points: [
              "Own the platform, built on the MERN stack (MongoDB, Express, React, Node.js) with Flutter apps, and took the backend from no automated tests to more than 700.",
              "Run DevOps on our own Linux server: Docker, CI/CD with Jenkins, builds, environments and production deployments, plus Play Store and App Store releases, including forced updates.",
            ],
          },
          {
            label: "Payments & security",
            points: [
              "Family booking with a single payment, UPI on iOS, and pay-in-app or pay-at-visit.",
              "Fixed a payment-webhook race condition and an API authorization hole.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: 1,
    company: "Newral",
    figures: [["100,000+", "students on the platform"], ["40%", "off the cloud bill"], ["9", "services moved to AWS"], ["40%+", "better student retention"]],
    blurb: "EdTech: Competishun (JEE/NEET prep) and the Synappses creator platform.",
    logo: "/assets/newral.svg",
    location: "Noida, Uttar Pradesh · On-site",
    duration: "Sep 2025 - Sep 2026",
    roles: [
      {
        title: "Software Engineer",
        duration: "Jan 2026 - Sep 2026",
        summary:
          "Owned full-stack delivery on Competishun and Synappses, from query performance and infrastructure cost to the features users see.",
        groups: [
          {
            label: "Competishun",
            description:
              "EdTech platform for JEE/NEET aspirants, running as a set of microservices.",
            points: [
              "Led the migration from GCP to AWS, improving scalability, reliability, and cost efficiency.",
              "Rewrote the whole student flow end to end, which is what kept students coming back.",
            ],
          },
          {
            label: "Synappses",
            href: "https://synappses.in",
            description:
              "Multi-tenant platform for creators and EdTech businesses to sell courses and products and engage their audience. Currently onboarding pilot clients.",
            points: [
              "Built the platform with NestJS, TypeScript, Prisma, and React.",
              "Owned architecture decisions for a multi-tenant system serving multiple EdTech businesses from a single codebase.",
            ],
          },
          {
            label: "Client projects",
            description: "Backends for two separate US-based clients.",
            points: [
              "Designed and built the entire backend solo for Upto, a social media application, with NestJS, TypeScript, Prisma, and PostgreSQL.",
              "Modeled the core social data layer (feed, relationships, content) for scale from day one.",
              "Developed a scalable real-time backend with Node.js, Express, Redis, and WebSockets for a separate US-based startup.",
            ],
          },
          {
            label: "Across all projects",
            points: [
              "Set up CI/CD pipelines with GitHub Actions and unit and integration test suites.",
              "Used AI-assisted development tools (GitHub Copilot, Claude Code, Antigravity, Cursor, and custom AI agents) to speed up delivery while maintaining code quality.",
            ],
          },
        ],
      },
      {
        title: "Junior Software Developer Intern",
        collapsed: true,
        duration: "Sep 2025 - Dec 2025",
        groups: [
          {
            points: [
              "Built and maintained microservices using NestJS, TypeScript, PostgreSQL, Redis, and BullMQ.",
              "Handled large-scale data operations across multiple SQL and NoSQL databases.",
              "Resolved production issues across distributed microservices by analyzing application logs, improving system stability and reliability.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: 2,
    company: "Unite Creatives",
    figures: [["5,000+", "community members"], ["100+", "hackathon participants"]],
    logo: "/assets/unite-creative.jpg",
    location: "New Delhi, Delhi · Volunteer",
    duration: "Feb 2025 - Oct 2025",
    roles: [
      {
        title: "Programming Challenge Head",
        summary:
          "Volunteer role leading the programming side of a creative community.",
        groups: [
          {
            points: [
              "Led coding challenges for the community.",
              "Handled anything coding related for the organization, working mainly with JavaScript and REST APIs.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: 3,
    company: "Tech Access Learning Pvt Ltd",
    figures: [["2", "apps built: Kotlin and React Native"]],
    logo: "/assets/tech-access.jpg",
    location: "New Delhi, Delhi · On-site",
    duration: "Jul 2023 - Dec 2023",
    roles: [
      {
        title: "Mobile Application Developer",
        summary: "Worked on native Android and cross-platform mobile apps.",
        groups: [
          {
            points: [
              "Built a local MP3 player in Kotlin (Android Studio) with playlist management and media controls.",
              "Developed a cross-platform movie bookmarking app in React Native with persistent storage.",
              "Learned mobile application architecture across native Android and cross-platform development.",
              "Strengthened debugging and deployment skills, delivering functional mobile apps under tight deadlines.",
            ],
          },
        ],
      },
    ],
  },
];
