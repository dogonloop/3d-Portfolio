import type { Metadata, Viewport } from "next";
import { Alfa_Slab_One, Bangers, Geist, IBM_Plex_Mono, Newsreader } from "next/font/google";
import { ToastContainer } from "react-toastify";
import ThemeProvider from "@/components/theme/ThemeProvider";
import { site } from "@/content/site";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";
import "./comic.css";
import "./press.css";
import "./dog.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const display = IBM_Plex_Mono({
  variable: "--font-serif",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

// Comic magazine type: a slab masthead, comic lettering, and a newsprint serif for reading.
const slab = Alfa_Slab_One({ variable: "--font-slab", weight: "400", subsets: ["latin"] });
const comic = Bangers({ variable: "--font-comic", weight: "400", subsets: ["latin"] });
const news = Newsreader({ variable: "--font-news", subsets: ["latin"], style: ["normal", "italic"] });

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2e6c9" },
    { media: "(prefers-color-scheme: dark)", color: "#14110e" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role} | Ghost of Web`,
    template: `%s | ${site.name}`,
  },
  description: site.bio,
  applicationName: "Ghost of Web",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    site.name,
    ...site.alternateNames,
    "Product Engineer",
    "Full-Stack Engineer",
    "EyeSetu",
    "React Native",
    "Backend Developer",
    "Distributed Systems",
    "Cloud Optimization",
    "Node.js",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "AWS",
    "Next.js",
    "Software Engineer Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.bio,
    url: site.url,
    siteName: "Ghost of Web",
    locale: "en_US",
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
    // Next resolves og:image against metadataBase but not og:video, so this one must be absolute.
    videos: [
      {
        url: site.url + site.share.video,
        secureUrl: site.url + site.share.video,
        width: site.share.width,
        height: site.share.height,
        type: "video/mp4",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.bio,
    images: [{ url: site.share.image, alt: site.share.alt }],
    creator: site.socials.twitterHandle || "@ghostofweb",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  category: "technology",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${display.variable} ${slab.variable} ${comic.variable} ${news.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-text">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
        >
          {children}
          <ToastContainer position="bottom-right" theme="dark" />
        </ThemeProvider>
      </body>
    </html>
  );
}
