"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 2500;

type Props = { lead: string; words: string[]; full: string };

/**
 * Headline whose ending changes every few seconds. Every word sits in the same
 * grid cell, so the box is always sized for the longest one and nothing below
 * it moves. Assistive technology and search engines read `full` instead.
 */
export function RotatingTitle({ lead, words, full }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % words.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, words.length]);

  return (
    <h1
      className="rotating-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="sr-only">{full}</span>
      <span aria-hidden="true">
        {lead}{" "}
        <span className="rotating-words">
          {words.map((word, i) => (
            <span key={word} data-active={i === index}>{word}</span>
          ))}
        </span>
      </span>
    </h1>
  );
}
