"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { meMarkup } from "@/components/comic/art";
import { API_URL } from "@/lib/api";
import { getVisitorId } from "@/lib/visitor";
import CoverDog, { type CoverDogHandle } from "@/components/dog/CoverDog";

const HOVER_LINES = ["OH, YOU'RE CLICKING THAT?", "GOOD CHOICE.", "READ THE FULL FILE. IT'S GOOD.", "THAT ONE'S MY FAVOURITE."];
const PAT_LINES = ["WOOF!", "GOOD HUMAN.", "AGAIN!", "SHIP IT!", "10/10 PAT."];

/** The cover star: eyes follow the cursor, blinks, glasses glint, brows lift on links. Plus the dog. */
export default function HeroPortrait() {
  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const dogRef = useRef<CoverDogHandle>(null);
  const [line, setLine] = useState("HEY. MOVE YOUR CURSOR. I SEE YOU.");
  const [dogLine, setDogLine] = useState("PAT ME!");
  const [pats, setPats] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/mascot/pats", { signal: AbortSignal.timeout(5000) })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => j?.success && setPats(j.data.count))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const irises = svg.querySelectorAll(".me-iris");
    const brows = svg.querySelector(".me-brows");
    const me = svg.querySelector(".me");

    // Eyes move a little, like someone glancing, never a fixed stare.
    const onMove = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width * 0.5);
      const dy = e.clientY - (r.top + r.height * 0.33);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(d / 160, 1);
      // the page has depth: he, the rays and the frame each drift by a different amount
      if (!reduce && e.pointerType === "mouse") {
        boxRef.current?.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
        boxRef.current?.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
      }
      gsap.to(irises, { x: (dx / d) * k * 2.8, y: (dy / d) * k * 1.2, duration: 0.35, ease: "power2.out" });
    };
    window.addEventListener("pointermove", onMove);

    const links = Array.from(document.querySelectorAll<HTMLElement>("#issue a, #issue button"));
    const enter = () => {
      gsap.to(brows, { y: -6, duration: 0.18 });
      setLine(HOVER_LINES[Math.floor(Math.random() * HOVER_LINES.length)]);
    };
    const leave = () => gsap.to(brows, { y: 0, duration: 0.25 });
    links.forEach((el) => {
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointerleave", leave);
    });

    let blinkTimer: ReturnType<typeof setTimeout>;
    const tweens: gsap.core.Tween[] = [];
    if (!reduce && me) {
      const blink = () => {
        gsap.fromTo(me, { "--blink": 0 }, {
          "--blink": 1, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.in", overwrite: true,
          onComplete: () => gsap.set(me, { "--blink": 0 }),
        });
        blinkTimer = setTimeout(blink, 2600 + Math.random() * 3000);
      };
      blinkTimer = setTimeout(blink, 1800);
      tweens.push(
        gsap.fromTo(svg.querySelector(".me-glint"), { x: -90 }, { x: 220, duration: 1.1, ease: "power2.inOut", repeat: -1, repeatDelay: 3.5 }),
      );
    }

    return () => {
      window.removeEventListener("pointermove", onMove);
      links.forEach((el) => {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", leave);
      });
      clearTimeout(blinkTimer);
      tweens.forEach((t) => t.kill());
    };
  }, []);

  const pat = async () => {
    const box = boxRef.current;
    const dog = box?.querySelector(".dogbtn");
    if (box && dog) {
      const b = dog.getBoundingClientRect();
      const h0 = box.getBoundingClientRect();
      for (let i = 0; i < 5; i++) {
        const el = Object.assign(document.createElement("span"), { className: "heart", textContent: "♥" });
        el.style.left = `${b.left - h0.left + b.width * (0.25 + Math.random() * 0.5)}px`;
        el.style.top = `${b.top - h0.top}px`;
        box.appendChild(el);
        gsap.to(el, { y: -90 - Math.random() * 40, x: (Math.random() - 0.5) * 70, opacity: 0, duration: 1, ease: "power1.out", onComplete: () => el.remove() });
      }
    }
    dogRef.current?.pat();
    setDogLine(PAT_LINES[Math.floor(Math.random() * PAT_LINES.length)]);
    try {
      const res = await fetch(`${API_URL}/api/mascot/pat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId: getVisitorId() }),
        signal: AbortSignal.timeout(5000),
      });
      const json = res.ok ? await res.json() : null;
      if (json?.success) setPats(json.data.count);
    } catch {
      // offline: the hearts still fly, the count just doesn't move
    }
  };

  return (
    <div className="hero-wrap" ref={boxRef}>
    <div className="hero">
      <div className="bubble b1 comic" aria-live="polite">
        {line}
      </div>
      <svg
        ref={svgRef}
        className="hero-me"
        viewBox="0 0 685 715"
        role="img"
        aria-label="Comic portrait of Sahiljeet: black turban, gold aviators, beard, varsity jacket"
        dangerouslySetInnerHTML={{ __html: meMarkup(0, 0, 685, "me-hero") }}
      />
    </div>
      <button type="button" className="bubble b2" onClick={pat}>
        {dogLine}
        {pats !== null && <span className="pat-count">{pats.toLocaleString()} PATS SO FAR</span>}
      </button>
      <CoverDog ref={dogRef} onPat={pat} />
    </div>
  );
}
