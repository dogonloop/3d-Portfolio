import type { Metadata } from "next";
import Link from "next/link";
import ComicDefs from "@/components/comic/ComicDefs";
import { gow } from "@/app/fonts";
import BurstDog from "@/components/dog/BurstDog";
import { MagHead, Colophon } from "@/components/magazine/MagChrome";

export const metadata: Metadata = { title: "The dog ate this page" };

export default function NotFound() {
  return (
    <div className={gow}>
      <ComicDefs portrait={false} />
      <div className="wrap">
        <MagHead />
        <main className="lost">
          <BurstDog scene="lost" still="/dog/guilty.webp" />
          <div>
            <div className="kicker">ERROR 404 · MISSING PAGE</div>
            <h1 className="hd">The Dog Ate This Page</h1>
            <p className="deck">He says it was like that when he got here. The rest of the issue is fine.</p>
            <div className="tools">
              <Link className="gbtn y" href="/">BACK TO THE HOMEPAGE</Link>
              <Link className="gbtn" href="/magazine">READ THE MAGAZINE</Link>
            </div>
          </div>
        </main>
        <Colophon />
      </div>
    </div>
  );
}
