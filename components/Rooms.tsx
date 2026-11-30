"use client";

import { useState } from "react";

const ROOMS = [
  {
    name: "The Chrome Room",
    line: "Our signature. Floor-to-ceiling mirror tiles wrapped 300° around your guests, silver balloons and oversized star props overhead.",
    img: "/img/ig-chrome-tongue.jpg",
    alt: "A guest posing playfully among chrome stars in the mirror room",
  },
  {
    name: "Colour Rooms",
    line: "Soft, solid backdrops with framed lighting, matched to your palette. Can sit right next to the Chrome Room so guests get two looks in one night.",
    img: "/img/chrome-sage.webp",
    alt: "The chrome room next to a sage green backdrop room with framed lights",
  },
  {
    name: "Soft Drape",
    line: "Layered terracotta and sage fabric crowned with fresh flowers. Warm and calm, made for pengajian, engagements and family days.",
    img: "/img/ig-drape-friends-photo.jpg",
    alt: "Friends in white posing in front of terracotta and sage drapes",
  },
  {
    name: "Themed Builds",
    line: "Pool party, jazz club, garden. We build the set and design the print template around your theme, down to the name on the strip.",
    img: "/img/ig-bday-parents.jpg",
    alt: "Parents smiling in front of a pool party set with a giant inflatable ring",
  },
  {
    name: "Maternity Studio",
    line: "A calmer, slower set for the season of waiting. Run as a seasonal programme with Klinik Sida Bandung.",
    img: "/img/maternity-couple.webp",
    alt: "A couple holding ultrasound photos in the maternity set",
  },
];

export function Rooms() {
  const [active, setActive] = useState(0);
  return (
    <div className="rooms-grid">
      <div className="rooms-stage">
        {ROOMS.map((r, i) => (
          <img
            key={r.name}
            src={r.img}
            alt={r.alt}
            width={1920}
            height={1280}
            loading="lazy"
            className={i === active ? "on" : ""}
            aria-hidden={i !== active}
          />
        ))}
        <span className="rooms-count" aria-hidden="true">
          {String(active + 1).padStart(2, "0")} / {String(ROOMS.length).padStart(2, "0")}
        </span>
      </div>
      <ul className="rooms-list">
        {ROOMS.map((r, i) => (
          <li key={r.name}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="rooms-name">{r.name}</span>
              <span className="rooms-line">{r.line}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
