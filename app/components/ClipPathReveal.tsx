"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

const SESSION_KEY = "uptisement-clip-reveal-done";

/**
 * One-time session clip-path open: thin horizontal line → full viewport (~0.8s).
 * Skipped after first run in the session. For prefers-reduced-motion, skipped entirely.
 * Reveals already-rendered page chrome — does not move CTAs or the demo form.
 */
export function ClipPathReveal() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      /* private mode — still run once this mount */
    }

    const root = document.documentElement;
    root.classList.add("clip-reveal-active");

    const finish = () => {
      root.classList.remove("clip-reveal-active");
      root.classList.add("clip-reveal-done");
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
    };

    const timer = window.setTimeout(finish, 850);
    return () => {
      window.clearTimeout(timer);
      root.classList.remove("clip-reveal-active");
    };
  }, [reduce]);

  return null;
}
