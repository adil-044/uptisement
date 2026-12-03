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

/**
 * Scroll-driven “agentic build” for the five system steps.
 * Step titles/bodies stay plain readable HTML at all times; cursors only decorate.
 * Under 768px or prefers-reduced-motion: simple staggered fade (CSS).
 *
 * Desktop: non-overlapping cards (no sticky stack over body copy). Cursors live
 * in a dedicated chrome rail / corner pockets — never on headings or paragraphs.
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
        const total = Math.max(rect.height - view * 0.4, 1);
        const progressed = Math.min(
          Math.max((-rect.top + view * 0.25) / total, 0),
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
            >
              <article className="agentic-build__card">
                {desktop ? (
                  <div className="agentic-build__chrome" aria-hidden="true">
                    <span className="agentic-build__dot" />
                    <span className="agentic-build__dot" />
                    <span className="agentic-build__dot" />
                    <span className="agentic-build__bar" />
                    {current ? (
                      <span className="agentic-cursor agentic-cursor--rail" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                          <path
                            d="M2 2 L2 14 L6.2 10.4 L9.4 16.2 L11.2 15.3 L8 9.4 L13.5 9.4 Z"
                            fill="currentColor"
                          />
                        </svg>
                        <i>A</i>
                      </span>
                    ) : null}
                  </div>
                ) : null}
                <div className="agentic-build__copy">
                  <span className="text-sm font-semibold tracking-wide text-[var(--color-lilac)]">
                    {step.n}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-[var(--color-text)] md:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[var(--color-muted)]">{step.body}</p>
                </div>
                {current ? (
                  <div className="agentic-build__cursors" aria-hidden="true">
                    <span className="agentic-cursor agentic-cursor--corner-tl">
                      <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                        <path
                          d="M2 2 L2 14 L6.2 10.4 L9.4 16.2 L11.2 15.3 L8 9.4 L13.5 9.4 Z"
                          fill="currentColor"
                        />
                      </svg>
                      <i>B</i>
                    </span>
                    <span className="agentic-cursor agentic-cursor--corner-br">
                      <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                        <path
                          d="M2 2 L2 14 L6.2 10.4 L9.4 16.2 L11.2 15.3 L8 9.4 L13.5 9.4 Z"
                          fill="currentColor"
                        />
                      </svg>
                      <i>C</i>
                    </span>
                  </div>
                ) : null}
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
