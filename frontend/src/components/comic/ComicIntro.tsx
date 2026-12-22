import { COMIC_PAGE } from "./comicPage";
import Link from "next/link";
import DogSeal from "./DogSeal";
import ComicStage from "./ComicStage";
import PressScenery from "./PressScenery";
import SmashOverlay from "@/components/dog/SmashOverlay";

const chapters = ["Cover", "College", "First build", "First jobs", "Newral", "EyeSetu", "Projects", "Finale"];

/**
 * The scroll comic: a closed comic book. Scrolling opens the cover on its spine,
 * the first page underneath comes into view, and the camera dives into the panels.
 */
export default function ComicIntro() {
  return (
    <>
      <a className="gow-skip" href="#issue">
        Skip to the magazine
      </a>
      <section id="intro" aria-label="Comic: the story of Sahiljeet Singh Kalsi, from college to now">
        <PressScenery />
        <Link className="to-cv" href="/">← NORMAL RÉSUMÉ</Link>
        <div id="pagewrap">
          <svg
            id="page"
            viewBox="0 0 1200 2900"
            xmlns="http://www.w3.org/2000/svg"
            dangerouslySetInnerHTML={{ __html: COMIC_PAGE }}
          />
        </div>
        <SmashOverlay />
        <div className="cc-book">
          <div className="cc-flip">
            <div id="ccover">
              <div className="cc-top">
                <div className="cc-title">
                  Ghost
                  <br />
                  Of Web
                </div>
                <div className="cc-no">
                  No.<b>1</b>DEC 2026
                  <br />
                  ₹0
                </div>
              </div>
              <div className="cc-art">
                <DogSeal id="seal-cover" className="cc-seal" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/comic/me.svg" width="685" height="715" fetchPriority="high" alt="Comic portrait of Sahiljeet Singh Kalsi" />
                <div className="cc-burst"><span>The origin<br/>story!</span></div>
              </div>
              <div className="cc-bottom">
                STARRING <b>SAHILJEET SINGH KALSI</b> · PRODUCT ENGINEER
              </div>
              <button className="cc-open" type="button" data-advance aria-label="Open the comic" />
              <div className="cc-shade" aria-hidden="true" />
            </div>
            <div className="cc-inside" aria-hidden="true">
              <span className="cc-inside-kicker">INSIDE COVER · No. 1</span>
              <p>
                This issue is for everyone
                <br />
                who never logged off.
              </p>
              <DogSeal id="seal-inside" className="cc-inside-seal" top="A DOG WITH" bottom="HEADPHONES PRODUCTION" />
              <span className="cc-inside-small">
                Inspired by Madvillain&apos;s All Caps · MF DOOM &amp; Madlib
                <br />
                Printed in New Delhi · Dec 2026
              </span>
            </div>
          </div>
        </div>
        <button className="cc-hint" type="button" data-advance>Scroll or click to open</button>
        <nav className="press-rail" aria-label="Comic chapters">
          {chapters.map((label, i) => (
            <button key={label} data-chapter={i} aria-label={label} title={label} type="button">
              <span>{i ? i : "★"}</span><strong>{label}</strong>
            </button>
          ))}
          <button type="button" data-advance aria-label="Next chapter" title="Next chapter">▶</button>
        </nav>
      </section>
      <noscript>
        <style>{`.nums{height:auto!important}.nums-pin{position:static!important;height:auto!important}.num{position:relative!important}#intro{height:auto;overflow:visible;padding:24px}#pagewrap{position:static}#intro #page{position:static;width:100%;height:auto;visibility:visible}.smash,.press-scene,.press-rail,.cc-book,.cc-hint,.gow-skip{display:none}`}</style>
      </noscript>
      <ComicStage />
    </>
  );
}
