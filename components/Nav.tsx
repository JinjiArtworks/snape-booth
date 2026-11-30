"use client";

import { useEffect, useState } from "react";
import { Mark } from "./Mark";
import { waLink } from "@/lib/site";

const LINKS = [
  { href: "#inside", label: "The Booth" },
  { href: "#work", label: "Gallery" },
  { href: "#rooms", label: "Rooms" },
  { href: "#packages", label: "Packages" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav ${solid || open ? "nav-solid" : ""}`}>
      <a href="#top" className="brand" aria-label="Snape Booth, back to top">
        <Mark className="brand-mark" />
        <span className="brand-word">
          SNAPE<i>.</i>BOOTH
        </span>
      </a>
      <nav id="menu" className={`nav-links ${open ? "is-open" : ""}`} aria-label="Main">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a
          className="btn btn-light nav-cta"
          href={waLink("Hi Snape Booth, I'd like to check if a date is available.")}
          target="_blank"
          rel="noopener"
        >
          Check a date
        </a>
      </nav>
      <button className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span className="nav-bars" aria-hidden="true" />
      </button>
    </header>
  );
}
