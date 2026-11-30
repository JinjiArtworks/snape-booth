"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";

const EVENT_TYPES = ["Wedding", "Graduation", "Birthday / Anniversary", "Corporate / Brand Activation", "Maternity", "Something else"];

export function BookingForm() {
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const contact = String(f.get("contact") || "").trim();
    const type = String(f.get("type") || "");
    const guests = String(f.get("guests") || "").trim();
    if (!name || !contact || !type || !guests) {
      setError("Please fill in your name, contact, event type and guest count.");
      return;
    }
    setError("");
    const date = String(f.get("date") || "").trim();
    const vision = String(f.get("vision") || "").trim();
    const msg = [
      "Hi Snape Booth, I'd like to talk about my event.",
      "",
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Event: ${type}`,
      date ? `Date: ${date}` : null,
      `Guests: ${guests}`,
      vision ? `Venue / concept: ${vision}` : null,
    ]
      .filter((line) => line !== null)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <label>
        <span>Full name *</span>
        <input name="name" autoComplete="name" placeholder="Your name" required />
      </label>
      <label>
        <span>WhatsApp or email *</span>
        <input name="contact" autoComplete="tel" placeholder="+62 8xx or you@email.com" required />
      </label>
      <label>
        <span>Event date</span>
        <input name="date" type="date" />
      </label>
      <label>
        <span>Event type *</span>
        <select name="type" defaultValue="" required>
          <option value="" disabled>
            Choose one
          </option>
          {EVENT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Expected guests *</span>
        <input name="guests" inputMode="numeric" placeholder="e.g. 300" required />
      </label>
      <label className="form-wide">
        <span>Tell us about the night</span>
        <textarea name="vision" rows={4} placeholder="Venue, theme, colours, or any custom idea you have in mind" />
      </label>
      {error && (
        <p className="form-error form-wide" role="alert">
          {error}
        </p>
      )}
      <div className="form-wide form-foot">
        <button type="submit" className="btn btn-dark">
          Send via WhatsApp
        </button>
        <p>Opens WhatsApp with your details already written. Nothing is sent until you press send there.</p>
      </div>
    </form>
  );
}
