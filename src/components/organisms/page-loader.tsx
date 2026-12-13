"use client";

import { useState, useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * Intro curtain for desktop. Pure CSS, so it lifts on time even if JavaScript
 * is slow. Phones skip it and go straight to the hero.
 */
export function PageLoader() {
  // True only while hydrating a full page load, so in-app navigation skips the loader
  const isFirstLoad = useSyncExternalStore(noop, () => false, () => true);
  const [show] = useState(isFirstLoad);
  if (!show) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-9999 hidden md:flex flex-col items-center justify-center gap-8 bg-background text-primary pointer-events-none animate-[curtain-up_0.8s_cubic-bezier(0.76,0,0.24,1)_0.5s_forwards]"
    >
      <div className="relative w-28 h-28">
        <svg viewBox="0 0 100 100" className="absolute inset-0 text-primary/20 animate-[spin_10s_linear]">
          <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="6 3" />
        </svg>
        <svg viewBox="0 0 100 100" className="absolute inset-1 text-primary/30 animate-[spin_8s_linear_reverse]">
          <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="15 8" />
        </svg>
        <svg viewBox="0 0 100 100" className="absolute inset-6 text-primary/50 animate-[spin_12s_linear]">
          <polygon points="50,5 93,25 93,75 50,95 7,75 7,25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <svg viewBox="0 0 100 100" className="absolute inset-8 animate-[spin_6s_linear_reverse]">
          <polygon points="50,15 85,75 15,75" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
        <div className="absolute inset-0 m-auto w-4 h-4 rounded-full bg-primary" />
      </div>

      <div className="w-52 h-1 bg-primary/10 rounded-full overflow-hidden">
        <div className="h-full bg-primary rounded-full origin-left animate-[grow-x_0.6s_ease-out_both]" />
      </div>

      <p className="text-sm text-muted-foreground font-medium tracking-[0.3em]">LOADING</p>
    </div>
  );
}
