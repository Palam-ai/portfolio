"use client";

import { useEffect, useState } from "react";

const headlinePhrases = [
  "reliable enterprise systems",
  "automations that replace email chains",
];

export function AnimatedHeadline() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setPhraseIndex((index) => (index + 1) % headlinePhrases.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const phrase = headlinePhrases[phraseIndex];

  return (
    <h1>
      I forge manual work into{" "}
      <span className="grad headline-phrase" key={phrase}>{phrase}</span>.
    </h1>
  );
}

export function TiltPhoto({ name }) {
  function tilt(event) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${-y * 7}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 7}deg`);
  }

  function resetTilt(event) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <div className="hero__photo" onPointerMove={tilt} onPointerLeave={resetTilt}>
      <div className="frame"><img src="hero.jpg" alt={name} width="866" height="1172" /></div>
      <div className="pill"><div className="k">Experience</div><div className="v">5+ years</div></div>
    </div>
  );
}
