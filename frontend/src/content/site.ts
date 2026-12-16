export const site = {
  name: "Sahiljeet Singh Kalsi",
  alternateNames: ["Sahiljeet Singh", "Sahiljeet"],
  role: "Product Engineer",
  discipline: "Full-stack",
  experienceYears: "1.5+ years",
  location: "New Delhi, India",
  timezone: "Asia/Kolkata",
  now: {
    title: "Product Engineer",
    company: "EyeSetu",
    href: "https://eyesetu.in",
  },
  tagline: "I take products from 0 to 1, then make them cheap to run at scale.",
  bio: "Sahiljeet Singh Kalsi is a product engineer in New Delhi. Explore his work at EyeSetu, try CipherSprint and read his notes on video compression and backend systems.",
  /** Numbers from production work, rendered as a spec table in the hero. `→` is drawn in the accent. */
  metrics: [
    { value: "2m → 30s", label: "to book a consult", where: "EyeSetu" },
    { value: "+70–80%", label: "traffic, on-page SEO", where: "EyeSetu" },
    { value: "~50%", label: "patient reply rate", where: "EyeSetu" },
    { value: "99% → 25%", label: "backend CPU", where: "Newral" },
    { value: "6h → 30m", label: "video transcode", where: "Newral" },
    { value: "−40%", label: "cloud infra cost", where: "Newral" },
    { value: "32 → 4", label: "cores of compute", where: "Newral" },
    { value: "GCP → AWS", label: "9 services migrated", where: "Newral" },
  ],
  openTo:
    "Happy to talk about backend performance, product engineering, or a problem you're stuck on.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ghostofweb.com",
  email: "sahiljeetsinghkalsi@gmail.com",
  resumeUrl: "/resume.pdf",
  /** Link preview card. Keep the image under 300KB: WhatsApp drops heavy ones and shows the favicon instead. */
  share: {
    image: "/share/ghost-dog.jpg",
    /** Silent loop for apps that play previews (iMessage, Discord). Its first frame matches the image. */
    video: "/share/ghost-dog.mp4",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Ghost of Web: a 3D dog in headphones smashing through a comic page",
  },
  socials: {
    github: "https://github.com/ghostofweb",
    instagram: "https://www.instagram.com/sahiljeet_kk/",
    linkedin: "https://www.linkedin.com/in/sahiljeet-singh/",
    twitter: "https://x.com/ghostofweb",
    twitterHandle: "@ghostofweb",
    cal: "https://cal.com/syntaxpath",
  },
};
