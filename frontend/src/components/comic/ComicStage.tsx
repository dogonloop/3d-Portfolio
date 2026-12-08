"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SHOTS } from "./comicPage";

const SEEN_KEY = "gow:seenIntro";
/** Where the reader was when they left the homepage (restored on the way back). */
const RETURN_KEY = "gow:return";
type Shot = keyof typeof SHOTS;

/**
 * Plays the scroll comic: pins #intro, flips the cover open, then flies a camera
 * across #page, playing each chapter as a run of frames. Renders nothing itself.
 */
export default function ComicStage() {
  // Layout effect: the comic is set up (and any return position restored) before first paint.
  useLayoutEffect(() => {
    const intro = document.getElementById("intro");
    const page = document.getElementById("page");
    const issue = document.getElementById("issue");
    const skip = document.querySelector<HTMLAnchorElement>(".gow-skip");
    if (!intro || !page || !issue) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timeline: gsap.core.Timeline | undefined;

    // Jump without smooth scrolling, then snap the comic to that point, instead of
    // letting the scrubbed timeline race through every frame to catch up.
    const jumpTo = (y: number) => {
      window.scrollTo({ top: y, behavior: "instant" });
      const st = timeline?.scrollTrigger;
      if (!st || !timeline) return;
      ScrollTrigger.update();
      st.getTween()?.progress(1);
      timeline.progress(st.progress);
    };
    const issueTop = () => issue.getBoundingClientRect().top + window.scrollY;
    const onSkip = (e: MouseEvent) => {
      e.preventDefault();
      localStorage.setItem(SEEN_KEY, "1");
      jumpTo(issueTop());
    };
    skip?.addEventListener("click", onSkip);

    if (reduce) {
      intro.classList.add("static");
      return () => skip?.removeEventListener("click", onSkip);
    }

    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

    const cam = (k: Shot, axis: "s" | "x" | "y") => () => {
      const [x, y, w, h] = SHOTS[k];
      const W = window.innerWidth;
      const H = window.innerHeight;
      const s = Math.min(W / w, H / h) * 0.92;
      return axis === "s" ? s : axis === "x" ? W / 2 - (x + w / 2) * s : H / 2 - (y + h / 2) * s;
    };
    const at = (k: Shot) => ({ scale: cam(k, "s"), x: cam(k, "x"), y: cam(k, "y") });

    const ctx = gsap.context(() => {
      const q = (sel: string) => page.querySelectorAll(sel);
      const pop = { scale: 1, opacity: 1, ease: "back.out(3)", duration: 0.45 };
      const slam = { scale: 1, opacity: 1, duration: 0.3, ease: "power4.in" };
      const say = (sel: string) => [sel, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }] as const;

      // The closed book: the first page of the comic sits exactly under the cover.
      const book = intro.querySelector<HTMLElement>(".cc-book");
      const wrap = intro.querySelector<HTMLElement>("#pagewrap");
      const FIRST = [0, 0, 740, 1110] as const; // a 2:3 slice of the page, same shape as the cover
      const inBook = (axis: "s" | "x" | "y") => () => {
        const r = book!.getBoundingClientRect();
        const [x, y, w, h] = FIRST;
        const s = Math.min(r.width / w, r.height / h);
        return axis === "s" ? s : axis === "x" ? r.left + r.width / 2 - (x + w / 2) * s : r.top + r.height / 2 - (y + h / 2) * s;
      };
      const bookClip = () => {
        const r = book!.getBoundingClientRect();
        return `inset(${r.top}px ${window.innerWidth - r.right}px ${window.innerHeight - r.bottom}px ${r.left}px)`;
      };
      intro.classList.add("live");
      gsap.set(q(".ink"), { drawSVG: "0%" });
      gsap.set(q(".cap-l"), { opacity: 0, y: 6 });
      gsap.set(q(".sfx, .stamp, .promo-stamp, .medal"), { scale: 0, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set(q(".stamp, .promo-stamp"), { scale: 3.2 });
      gsap.set(q(".mb"), { y: "+=300", opacity: 0 });
      gsap.set(q(".sheet"), { y: "+=260", rotation: "+=20" });
      gsap.set(q(".p1c-box, .p4e-box, .booked, .sun, .mug, .browser, .thought, .glyph, .bubble3, .sticker, .kid"), { opacity: 0 });
      gsap.set(q(".arc, .net, .nf, .loop"), { drawSVG: "0%" });
      gsap.set(q(".loop-head"), { opacity: 0 });
      gsap.set(q(".bar4"), { scaleY: 0, transformOrigin: "50% 100%" });
      gsap.set(q(".node"), { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(q(".flame"), { scale: 0.4, transformOrigin: "50% 100%" });
      gsap.set(q(".glow"), { opacity: 0.15 });
      gsap.set(q(".tbc"), { scale: 0.2, opacity: 0, transformOrigin: "0% 50%" });

      const tl = (timeline = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: intro,
          pin: true,
          scrub: 0.7,
          end: "+=2200%",
          invalidateOnRefresh: true,
          onLeave: () => localStorage.setItem(SEEN_KEY, "1"),
        },
      }));
      const move = (k: Shot, d = 1) => tl.to(page, { ...at(k), duration: d });
      const hold = (d = 0.4) => tl.to({}, { duration: d });

      // the book opens: the cover swings on its spine and shades as it turns,
      // then the reader dives from the first page into the first panel
      tl.fromTo(wrap, { clipPath: bookClip }, { clipPath: bookClip, duration: 0.01 })
        .fromTo(page, { scale: inBook("s"), x: inBook("x"), y: inBook("y") }, { scale: inBook("s"), x: inBook("x"), y: inBook("y"), duration: 0.01 }, "<")
        .to(".cc-hint", { autoAlpha: 0, duration: 0.2 })
        .to(".cc-flip", { rotationY: -180, duration: 1.3, ease: "power1.inOut" }, "<")
        .to(".cc-shade", { opacity: 1, duration: 0.65, ease: "power1.in" }, "<")
        .to(".cc-inside", { autoAlpha: 0, duration: 0.4 })
        .to(wrap, { clipPath: "inset(0px 0px 0px 0px)", duration: 1.1, ease: "power2.inOut" }, "<")
        .to(page, { ...at("p1a"), duration: 1.1, ease: "power2.inOut" }, "<");

      // 1 · 2022 — frame 1: the building; 2: top 100; 3: graduation stamp; 4: caps in the air
      tl.to(q(".p1 .ink"), { drawSVG: "100%", duration: 0.6 }).to(...say(".p1a"));
      hold();
      move("p1b").to(q(".medal"), pop).to(...say(".p1b")).to(q(".s1b"), pop, "<.1");
      hold();
      move("p1c").to(q(".sheet"), { y: "-=260", rotation: "-=20", duration: 0.5, ease: "back.out(1.4)" })
        .to(q(".stamp"), slam).to(q(".s1"), pop, "<.2")
        .to(q(".p1c-box"), { opacity: 1, duration: 0.2 }, "<").to(...say(".p1c"));
      hold();
      move("p1", 0.8).to(q(".mb"), { y: "-=300", opacity: 1, rotation: (i) => [-18, 14, -8][i], stagger: 0.12, duration: 0.7, ease: "back.out(1.6)" });
      hold();

      // 2 · second year — 1: night; 2: the perfume idea; 3: building it; 4: never logged off
      move("p2", 1.1).to(q(".p2 .ink"), { drawSVG: "100%", duration: 0.6 }, "<.4").to(...say(".p2a"));
      hold();
      tl.to(q(".thought"), { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }).to(...say(".p2b"));
      hold();
      tl.to(q(".glow"), { opacity: 1, duration: 0.5 })
        .to(q(".glyph"), { opacity: 1, stagger: 0.08, duration: 0.3 }, "<")
        .to(q(".browser"), { opacity: 1, duration: 0.4 }, "<.2")
        .to(q(".s2"), pop);
      hold();
      tl.to(q(".thought"), { opacity: 0, duration: 0.3 })
        .to(q(".sky"), { fill: "#f6a04a", duration: 0.6 }, "<")
        .to(q(".moon"), { y: 60, opacity: 0, duration: 0.6 }, "<")
        .to(q(".sun"), { opacity: 1, y: -60, duration: 0.6 }, "<")
        .to(q(".mug"), { opacity: 1, stagger: 0.12, duration: 0.25 }, "<.2")
        .to(".me-p2", { "--lid": 0.3, duration: 0.4 }, "<")
        .to(...say(".p2c"));
      hold();

      // 3 · first gigs — 1: phones; 2: the apps run; 3: the trophy; 4: the crowd
      move("p3l", 1.1).to(q(".p3 .ink"), { drawSVG: "100%", duration: 0.6 }, "<.4")
        .from(q(".phone1"), { y: "+=340", rotation: "-=24", duration: 0.5, ease: "back.out(1.4)" })
        .from(q(".phone2"), { y: "+=340", rotation: "+=24", duration: 0.5, ease: "back.out(1.4)" }, "<.12")
        .to(...say(".p3a"));
      hold();
      tl.to(...say(".p3b"))
        .to(q(".bar"), { scaleY: (i) => [0.4, 1, 0.6, 0.9, 0.3, 0.8, 0.5][i], transformOrigin: "50% 100%", duration: 0.4, stagger: 0.04 })
        .to(q(".s3"), pop, "<");
      hold();
      move("p3r", 1).from(q(".trophy"), { scale: 0, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2)" })
        .to(...say(".p3c")).to(...say(".p3d"));
      hold();
      tl.to(q(".bubble3"), { opacity: 1, duration: 0.01 })
        .from(q(".bubble3"), { scale: 0, transformOrigin: "60% 100%", duration: 0.4, ease: "back.out(2.4)" }, "<")
        .to(q(".arm"), { rotation: (i) => [-25, 25, -20, 22][i], transformOrigin: "50% 100%", y: -18, duration: 0.4, stagger: 0.06, ease: "back.out(2)" });
      hold();

      // 4 · Newral — badge, promotion, then five pieces of work
      move("p4h", 1.1).to(q(".p4 .ink"), { drawSVG: "100%", duration: 0.8, stagger: 0.04 }, "<.4").to(...say(".p4a")).to(...say(".p4b"));
      hold();
      tl.to(q(".promo-stamp"), slam).to(q(".role-old"), { opacity: 0.3, duration: 0.2 }, "<.2").to(...say(".p4c"));
      hold();
      move("a").to(q(".flame"), { scale: 1.25, duration: 0.5, ease: "back.out(2)" })
        .to(q(".sa"), pop, "<.1").to(...say(".p4d")).to(...say(".p4d2"));
      hold();
      tl.to(q(".needle"), { rotation: -150, svgOrigin: "300 1440", duration: 0.8 })
        .to(q(".flame, .smoke"), { opacity: 0, y: -30, duration: 0.5 }, "<")
        .to(q(".led"), { fill: "#5ee38b", duration: 0.3 }, "<.3")
        .to(q(".p4e-box"), { opacity: 1, duration: 0.2 }).to(...say(".p4e"));
      hold();
      move("b").to(...say(".p4v"))
        .to(q(".reel"), { rotation: 1080, transformOrigin: "50% 50%", duration: 1, ease: "power1.in" })
        .to(q(".hand-m"), { rotation: 1440, svgOrigin: "690 1408", duration: 1, ease: "none" }, "<")
        .to(q(".hand-h"), { rotation: 120, svgOrigin: "690 1408", duration: 1, ease: "none" }, "<")
        .to(q(".speed"), { x: -12, opacity: 0.35, duration: 0.4 }, "<")
        .to(q(".sb"), pop, "<.6").to(...say(".p4v2"));
      hold();
      move("c").to(...say(".p4m")).to(q(".arc"), { drawSVG: "100%", duration: 0.5 })
        .to(q(".box"), { keyframes: [{ x: 95, y: -70, duration: 0.45 }, { x: 190, y: 86, duration: 0.45 }], stagger: 0.08, ease: "power1.inOut" })
        .to(q(".sc"), pop, "<.4").to(...say(".p4m2"));
      hold();
      move("d").to(...say(".p4f"))
        .to(q(".oldflow"), { opacity: 0, scale: 0.9, transformOrigin: "50% 50%", duration: 0.4 })
        .to(q(".nf"), { drawSVG: "100%", stagger: 0.15, duration: 0.4 });
      hold();
      tl.to(q(".loop"), { drawSVG: "100%", duration: 0.5 }).to(q(".loop-head"), { opacity: 1, duration: 0.1 })
        .to(q(".kid"), { opacity: 1, stagger: 0.08, duration: 0.2 })
        .to(q(".bar4"), { scaleY: 1, stagger: 0.1, duration: 0.4, ease: "back.out(1.6)" }, "<")
        .to(q(".sdd"), pop).to(...say(".p4g"));
      hold();
      move("e").to(...say(".p4s")).to(q(".net"), { drawSVG: "100%", stagger: 0.05, duration: 0.45 })
        .to(q(".node"), { scale: 1, stagger: 0.05, duration: 0.3, ease: "back.out(3)" }, "<.15")
        .to(q(".sd"), pop).to(...say(".p4s2"));
      hold();

      // 5 · EyeSetu — 1: now; 2: the apps; 3: a booking lands; 4: the CRM ships
      move("p5", 1.2).to(q(".p5 .ink"), { drawSVG: "100%", duration: 0.6 }, "<.4").to(...say(".p5a"));
      hold();
      tl.from(q(".ph"), { y: "+=300", stagger: 0.12, duration: 0.5, ease: "back.out(1.3)" }).to(...say(".p5b"));
      hold();
      tl.to(q(".bookbtn"), { scale: 0.85, transformOrigin: "50% 50%", duration: 0.12, yoyo: true, repeat: 1 })
        .to(q(".booked"), { opacity: 1, duration: 0.2 })
        .from(q(".chat"), { scale: 0, transformOrigin: "0% 100%", stagger: 0.2, duration: 0.3, ease: "back.out(2.5)" });
      hold();
      tl.from(q(".crm"), { x: "+=170", opacity: 0, stagger: 0.12, duration: 0.35 }).to(q(".s5"), pop);
      hold();

      // 6 · side quests, one per frame
      move("p6", 1.1).to(q(".p6 .ink"), { drawSVG: "100%", duration: 0.6 }, "<.4").to(...say(".p6a")).to(...say(".p6b"));
      (["q1", "q2", "q3"] as const).forEach((c, i) => {
        tl.from(q(`.${c}`), { x: "+=440", rotation: [10, -8, 12][i], duration: 0.55, ease: "back.out(1.2)" });
        hold(0.3);
      });
      tl.to(q(".sticker"), { opacity: 1, duration: 0.01 }).from(q(".sticker"), { scale: 0, duration: 0.35, ease: "back.out(3)" }, "<");
      hold();

      // 7 · to be continued
      move("p7", 1.2).to(q(".p7 .ink"), { drawSVG: "100%", duration: 0.6 }, "<.4")
        .to(q(".tbc"), { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(2)" });
      hold(0.3);
      tl.to(...say(".p7a")).to(q(".dog7"), { y: -16, duration: 0.2, yoyo: true, repeat: 1 });
      hold(0.6);

      // ambient life, independent of scroll
      gsap.to(q(".led"), { opacity: 0.3, repeat: -1, yoyo: true, duration: 0.25, stagger: 0.1 });
      gsap.to(q(".smoke circle"), { y: -6, repeat: -1, yoyo: true, duration: 0.6, stagger: 0.2 });
      q(".glyph").forEach((t, i) =>
        gsap.to(t, { y: -12 - i * 3, repeat: -1, yoyo: true, duration: 1.4 + i * 0.3, ease: "sine.inOut" }),
      );
      // the dog lives in a shared <symbol> outside #intro, so query the whole document
      gsap.to(document.querySelectorAll(".dog-tail"), { rotation: 22, svgOrigin: "48 37", repeat: -1, yoyo: true, duration: 0.32 });
    }, intro);

    // every comic Sahil in the panels blinks now and then (the cover portrait blinks on its own)
    const people = Array.from(page.querySelectorAll<SVGGElement>(".me"));
    let blinkTimer: ReturnType<typeof setTimeout>;
    const blink = () => {
      const who = people[Math.floor(Math.random() * people.length)];
      if (who) {
        gsap.fromTo(who, { "--blink": 0 }, {
          "--blink": 1, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.in", overwrite: true,
          onComplete: () => gsap.set(who, { "--blink": 0 }),
        });
      }
      blinkTimer = setTimeout(blink, 900 + Math.random() * 1400);
    };
    blinkTimer = setTimeout(blink, 1500);

    // Coming back to the homepage: return to where the reader left, or to the section a
    // link points at (e.g. /#file from the blog), or, for anyone who has already seen
    // the comic, straight to the issue. First visits start at the cover.
    ScrollTrigger.refresh();
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const target = hash && hash !== "intro" ? document.getElementById(hash) : null;
    const saved = sessionStorage.getItem(RETURN_KEY);
    sessionStorage.removeItem(RETURN_KEY);
    const returnTo = target
      ? target.getBoundingClientRect().top + window.scrollY - 56
      : saved !== null
        ? Number(saved)
        : localStorage.getItem(SEEN_KEY)
          ? issueTop()
          : null;
    let restoreFrame = 0;
    if (returnTo !== null) {
      jumpTo(returnTo);
      // once more after the router has finished its own scroll handling
      restoreFrame = requestAnimationFrame(() => jumpTo(returnTo));
    }

    // Remember the spot when leaving for another page (or reloading).
    const remember = () => sessionStorage.setItem(RETURN_KEY, String(Math.round(window.scrollY)));
    const onLinkClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      const samePage = url.origin === window.location.origin && url.pathname === window.location.pathname;
      if (!samePage) remember();
    };
    const onReplay = () => {
      localStorage.removeItem(SEEN_KEY);
      sessionStorage.removeItem(RETURN_KEY);
      jumpTo(0);
    };
    document.addEventListener("click", onLinkClick, true);
    window.addEventListener("pagehide", remember);
    window.addEventListener("gow:replay", onReplay);

    // the skip button only matters while the comic is on screen
    const skipToggle = ScrollTrigger.create({
      trigger: issue,
      start: "top 85%",
      onEnter: () => gsap.to(".gow-skip", { autoAlpha: 0, duration: 0.2 }),
      onLeaveBack: () => gsap.to(".gow-skip", { autoAlpha: 1, duration: 0.2 }),
    });

    return () => {
      cancelAnimationFrame(restoreFrame);
      document.removeEventListener("click", onLinkClick, true);
      window.removeEventListener("pagehide", remember);
      window.removeEventListener("gow:replay", onReplay);
      clearTimeout(blinkTimer);
      skipToggle.kill();
      ctx.revert();
      skip?.removeEventListener("click", onSkip);
    };
  }, []);

  return null;
}
