"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";
import { Icon } from "./Icons";

export function BookingProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener("open-booking", open);
    return () => window.removeEventListener("open-booking", open);
  }, []);

  return <>
    {children}
    {isOpen && <BookingModal onClose={() => setIsOpen(false)} />}
  </>;
}

export function BookCallButton({ children, className = "btn btn--primary" }) {
  return (
    <button
      className={className}
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-booking"))}
    >
      {children}
    </button>
  );
}

function BookingModal({ onClose }) {
  const [purpose, setPurpose] = useState("");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  function continueToCalendar(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const url = new URL(profile.calendly);
    url.searchParams.set("name", form.get("name"));
    url.searchParams.set("email", form.get("email"));

    const details = [
      form.get("organization") && `Organization: ${form.get("organization")}`,
      form.get("phone") && `Phone: ${form.get("phone")}`,
      `Call purpose: ${purpose}`,
      form.get("comment") && `Additional details: ${form.get("comment")}`,
    ].filter(Boolean).join("\n");
    if (details) url.searchParams.set("a1", details);

    window.location.assign(url.toString());
  }

  return (
    <div
      className="booking-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        aria-describedby="booking-description"
      >
        <button className="booking-close icon-btn" type="button" onClick={onClose} aria-label="Close booking form">
          <Icon name="close" size={20} />
        </button>
        <p className="eyebrow">Book a call</p>
        <h2 id="booking-title">A few details first</h2>
        <p className="booking-intro" id="booking-description">
          Tell me who you are and what the call is about. Then you pick a time on my calendar.
        </p>
        <p className="booking-note">Your name, email and any details you enter are shared with Calendly to prefill the booking.</p>
        <form className="booking-form" onSubmit={continueToCalendar}>
          <label className="booking-field" htmlFor="booking-name">
            <span>Name</span>
            <input id="booking-name" name="name" autoComplete="name" maxLength="100" required autoFocus />
          </label>
          <label className="booking-field" htmlFor="booking-email">
            <span>Email</span>
            <input id="booking-email" name="email" type="email" autoComplete="email" maxLength="254" required />
          </label>
          <div className="booking-fields-row">
            <label className="booking-field" htmlFor="booking-organization">
              <span>Organization <small>Optional</small></span>
              <input id="booking-organization" name="organization" autoComplete="organization" maxLength="120" />
            </label>
            <label className="booking-field" htmlFor="booking-phone">
              <span>Phone <small>Optional</small></span>
              <input id="booking-phone" name="phone" type="tel" autoComplete="tel" maxLength="40" />
            </label>
          </div>
          <label className="booking-field" htmlFor="booking-purpose">
            <span>What is the call about?</span>
            <select
              id="booking-purpose"
              name="purpose"
              value={purpose}
              onChange={(event) => setPurpose(event.target.value)}
              required
            >
              <option value="" disabled>Select a purpose</option>
              <option value="Power Platform project">Power Platform project</option>
              <option value="AI or Copilot solution">AI or Copilot solution</option>
              <option value="Career or collaboration">Career or collaboration</option>
              <option value="Something else">Something else</option>
            </select>
          </label>
          {purpose === "Something else" && (
            <label className="booking-field" htmlFor="booking-comment">
              <span>Tell me a little more <small>Optional</small></span>
              <textarea
                id="booking-comment"
                name="comment"
                rows="3"
                maxLength="1000"
                placeholder="A sentence or two about what you have in mind."
              />
            </label>
          )}
          <button className="btn btn--primary booking-submit" type="submit">Continue to calendar</button>
        </form>
      </section>
    </div>
  );
}
