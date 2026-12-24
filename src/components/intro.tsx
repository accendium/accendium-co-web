"use client";

import { useEffect, useRef, useState } from "react";

function typed(text: string, start: number) {
  return Array.from(text, (letter, index) => (
    <span
      aria-hidden="true"
      key={index}
      className="intro-letter"
      style={{ animationDelay: `${start + index * 105}ms` }}
    >
      {letter}
    </span>
  ));
}

export default function Intro({ onEnter }: { onEnter: () => void }) {
  const border = useRef<SVGRectElement>(null);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // Short or reduced-motion animations may finish before hydration.
    if (!border.current?.getAnimations().length) setReady(true);
  }, []);

  return (
    <div className="fixed inset-0 grid place-items-center bg-black text-white">
      <div
        className={`flex flex-col items-center gap-8 transition-opacity duration-500 motion-reduce:transition-none ${leaving ? "opacity-0" : ""}`}
      >
        <h1 aria-label="accendium." className="text-5xl sm:text-7xl font-bold tracking-tighter">
          {typed("accendium.", 240)}
        </h1>
        <button
          type="button"
          aria-label="enter."
          disabled={!ready || leaving}
          onClick={() => {
            setLeaving(true);
            onEnter();
          }}
          className="relative h-12 w-32 rounded-full font-medium tracking-tight enabled:cursor-pointer enabled:hover:bg-white enabled:hover:text-black focus-visible:outline-offset-4 transition-colors"
        >
          {typed("enter.", 1550)}
          <svg aria-hidden="true" className="absolute inset-0" viewBox="0 0 128 48">
            <rect
              ref={border}
              x=".5" y=".5" width="127" height="47" rx="23.5"
              fill="none" stroke="currentColor" pathLength="1"
              className="intro-border"
              onAnimationEnd={() => setReady(true)}
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
