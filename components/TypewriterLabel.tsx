"use client";

import { useEffect, useState } from "react";

const phrases = ["NEXT.JS DEVELOPER", "REACT DEVELOPER", "PYTHON · AWS · CI/CD", ""];

export default function TypewriterLabel() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleCount(phrases[0].length);
      return;
    }

    const phrase = phrases[phraseIndex];
    const complete = visibleCount === phrase.length;
    const empty = visibleCount === 0;
    const delay = complete && !deleting ? 1400 : empty && deleting ? 350 : deleting ? 35 : 72;

    const timeout = window.setTimeout(() => {
      if (!deleting && complete) {
        setDeleting(true);
      } else if (deleting && empty) {
        setDeleting(false);
        setPhraseIndex((current) => (current + 1) % phrases.length);
      } else {
        setVisibleCount((current) => current + (deleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, phraseIndex, visibleCount]);

  return (
    <span className="typewriter-label" aria-label={phrases[phraseIndex]}>
      <span aria-hidden="true">{phrases[phraseIndex].slice(0, visibleCount)}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </span>
  );
}
