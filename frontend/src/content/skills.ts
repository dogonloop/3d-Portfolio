export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    category: "Backend",
    items: ["Node.js", "NestJS", "Express", "REST", "WebSockets", "BullMQ"],
  },
  {
    category: "Frontend & mobile",
    items: ["React", "Next.js", "Flutter", "React Native", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Data",
    items: ["MongoDB", "PostgreSQL", "Redis", "Prisma", "TypeORM"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "GCP", "Docker", "Jenkins", "GitHub Actions", "Play Store & App Store releases"],
  },
  {
    category: "Media & realtime",
    items: ["FFmpeg transcoding", "DRM", "WebRTC", "Queues & batching", "Caching"],
  },
  {
    category: "Integrations",
    items: ["WhatsApp Business API", "Razorpay", "Stripe", "UPI", "S3", "Cloudinary"],
  },
  {
    category: "Observability",
    items: ["Prometheus", "Grafana"],
  },
  {
    category: "AI tooling",
    items: ["Claude Code", "Cursor", "GitHub Copilot", "Antigravity", "Custom agents"],
  },
];
