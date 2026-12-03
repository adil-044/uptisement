"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

export type SystemStep = {
  n: string;
  title: string;
  body: string;
};

type Props = {
  steps: SystemStep[];
};

type CursorPose = {
  left: string;
  top: string;
  label: string;
};

const CURSORS: CursorPose[] = [
  { left: "8%", top: "18%", label: "A" },
  { left: "72%", top: "28%", label: "B" },
  { left: "42%", top: "68%", label: "C" },
];

/**
 * Scroll-driven “agentic build” for the five system steps.
 * Step titles/bodies stay plain readable HTML at all times; cursors only decorate.
 * Under 768px or prefers-reduced-motion: simple staggered fade (CSS).
 */
export function AgenticSystemBuild({ steps }: Props) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.15, once: false });
  const [active, setActive] = useState(0);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktop(!reduce && mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [reduce]);

  useEffect(() => {
    if (!desktop || !inView) return;
    const el = rootRef.current;
    if (!el) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const view = window.innerHeight || 1;
        const total = Math.max(rect.height - view * 0.35, 1);
        const progressed = Math.min(
          Math.max((-rect.top + view * 0.2) / total, 0),
          0.999,
        );
        setActive(Math.min(steps.length - 1, Math.floor(progressed * steps.length)));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [desktop, inView, steps.length]);

  return (
    <div
      ref={rootRef}
      className={`agentic-build ${desktop ? "" : "agentic-build--simple"}`}
    >
      <ol className="agentic-build__list">
        {steps.map((step, i) => {
          const lit = !desktop || i <= active;
          const current = desktop && i === active;
          return (
            <li
              key={step.title}
              className={`agentic-build__step ${lit ? "is-lit" : ""} ${current ? "is-current" : ""}`}
              style={desktop ? { opacity: lit ? 1 : 0.55 } : undefined}
            >
              <article className="agentic-build__card">
                {desktop ? (
                  <div className="agentic-build__chrome" aria-hidden="true">
                    <span className="agentic-build__dot" />
                    <span className="agentic-build__dot" />
                    <span className="agentic-build__dot" />
                    <span className="agentic-build__bar" />
                  </div>
                ) : null}
                <span className="text-sm font-semibold tracking-wide text-[var(--color-lilac)]">
                  {step.n}
                </span>
                <h3 className="mt-3 font-display text-2xl text-[var(--color-text)] md:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xl text-[var(--color-muted)]">{step.body}</p>
                {current
                  ? CURSORS.map((c, ci) => (
                      <span
                        key={c.label}
                        className={`agentic-cursor agentic-cursor--${ci}`}
                        style={{ left: c.left, top: c.top }}
                        aria-hidden="true"
                      >
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                          <path
                            d="M2 2 L2 14 L6.2 10.4 L9.4 16.2 L11.2 15.3 L8 9.4 L13.5 9.4 Z"
                            fill="currentColor"
                          />
                        </svg>
                        <i>{c.label}</i>
                      </span>
                    ))
                  : null}
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
