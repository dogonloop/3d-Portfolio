import Link from "next/link";
import { site } from "@/content/site";
import DogSeal from "@/components/comic/DogSeal";

/** Slim masthead for inner pages (the blog). */
export function MagHead() {
  return (
    <header className="mag-head">
      <Link href="/magazine" className="logo">
        Ghost Of Web
      </Link>
      <nav aria-label="Site">
        <Link href="/">HOME</Link>
        <Link href="/magazine#file">THE FULL FILE</Link>
        <Link href="/blog">BACK ISSUES</Link>
        <a href={site.resumeUrl}>RESUME</a>
      </nav>
    </header>
  );
}

/** Footer with the Dog With Headphones imprint. */
export function Colophon() {
  return (
    <footer className="gow-foot">
      <span className="imprint">
        <DogSeal id="seal-foot" top="A DOG WITH" bottom="HEADPHONES PRODUCTION" />
        A Dog With Headphones production · © {new Date().getFullYear()} <Link href="/">{site.name}</Link>
      </span>
      <span>
        Inspired by Madvillain&apos;s <i>All Caps</i> (MF DOOM &amp; Madlib) · Printed in New Delhi
      </span>
    </footer>
  );
}
