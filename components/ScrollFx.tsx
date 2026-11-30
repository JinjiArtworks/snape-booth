"use client";

import { useEffect } from "react";

// Drives the scroll-linked scenes with CSS custom properties, so the styling
// stays in CSS:
//   [data-progress]  --p  0..1 while the section scrolls past its sticky frame
//   [data-hscroll]   --p and --shift (px) for the horizontal gallery; the
//                    section's height is set so vertical scroll maps to the track
//   [data-parallax]  --y  roughly -1..1, element centre relative to viewport
//   .hero            --mx / --my pointer position, -1..1
export function ScrollFx() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("reduce");
      return;
    }
    const progress = Array.from(document.querySelectorAll<HTMLElement>("[data-progress]"));
    const hscroll = Array.from(document.querySelectorAll<HTMLElement>("[data-hscroll]"));
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const hero = document.querySelector<HTMLElement>(".hero");
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of [...progress, ...hscroll]) {
        const r = el.getBoundingClientRect();
        const total = r.height - vh;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        el.style.setProperty("--p", p.toFixed(4));
      }
      for (const el of parallax) {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--y", ((r.top + r.height / 2 - vh / 2) / vh).toFixed(4));
      }
    };

    const layout = () => {
      const wide = window.innerWidth >= 900;
      for (const el of hscroll) {
        const track = el.querySelector<HTMLElement>(".h-track");
        if (!track) continue;
        if (!wide) {
          el.style.height = "";
          el.style.setProperty("--shift", "0px");
          continue;
        }
        const shift = Math.max(0, track.scrollWidth - window.innerWidth);
        el.style.setProperty("--shift", `${shift}px`);
        el.style.height = `${shift + window.innerHeight}px`;
      }
      update();
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const fine = window.matchMedia("(pointer: fine)").matches;
    const onPointer = (e: PointerEvent) => {
      if (!hero) return;
      hero.style.setProperty("--mx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      hero.style.setProperty("--my", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };

    layout();
    root.classList.add("fx");
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    window.addEventListener("load", layout);
    if (fine && hero) hero.addEventListener("pointermove", onPointer);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
      if (hero) hero.removeEventListener("pointermove", onPointer);
    };
  }, []);
  return null;
}
