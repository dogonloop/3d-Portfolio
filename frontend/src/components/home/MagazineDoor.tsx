"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import s from "./home.module.css";

/** Sections that lived on the homepage before the magazine moved to its own page. */
const MOVED = new Set(["intro", "issue", "cover", "grind", "story", "file", "features", "columns", "report", "classifieds", "letters", "seomaxxing", "make-video-small", "ciphersprint", "gaberina"]);

/** The way into the magazine: a small copy of the cover. */
export default function MagazineDoor({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (MOVED.has(hash)) router.replace(hash === "story" ? "/magazine" : "/magazine#" + hash);
  }, [router]);

  // coming from here always means starting at the cover
  const forget = () => { try { sessionStorage.removeItem("gow:return"); } catch { /* storage blocked: nothing to forget */ } };
  return (
    <Link href="/magazine" className={s.door} onClick={forget}>
      <div className={s.preview} aria-hidden="true">{children}</div>
      <span>Read the magazine version</span>
    </Link>
  );
}
