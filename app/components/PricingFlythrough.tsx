"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

type Props = {
  children: ReactNode;
};

/**
 * One-shot 3D tilt into the pricing block when it first enters view.
 * Mobile (<768) and prefers-reduced-motion: plain fade-in instead.
 * Pricing content (and any CTAs inside) are not delayed behind an overlay.
 */
export function PricingFlythrough({ children }: Props) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [played, setPlayed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || played) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setPlayed(true);
        io.disconnect();
      },
      { threshold: 0.22 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [played]);

  const mode =
    reduce || !isDesktop ? "flythrough--fade" : "flythrough--3d";

  return (
    <div
      ref={rootRef}
      className={`flythrough ${mode} ${played ? "is-in" : ""}`}
    >
      {children}
    </div>
  );
}
