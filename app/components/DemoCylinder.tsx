"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useReducedMotion } from "motion/react";
import { DEMO_EXAMPLES, type DemoExample } from "@/app/lib/demos";

type Props = {
  demos?: DemoExample[];
};

const AUTO_MS = 4200;
const RESUME_MS = 2000;

/**
 * Demo examples carousel.
 * Desktop (≥768 + motion OK): cover-flow with mild 3D — full front card, neighbours peek.
 * Mobile / reduced-motion: flat horizontal swipe with neighbours peeking.
 * Slow continuous auto-advance unless reduced-motion; pauses on hover/touch,
 * while off-screen, or when the tab is hidden; resumes after RESUME_MS.
 */
export function DemoCylinder({ demos = DEMO_EXAMPLES }: Props) {
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    moved: false,
  });
  const resumeTimer = useRef<number | null>(null);
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const count = demos.length;
  const useCoverFlow = isDesktop && !reduce;
  const autoPlay = !reduce && inView && tabVisible && !userPaused;

  const clearResume = useCallback(() => {
    if (resumeTimer.current != null) {
      window.clearTimeout(resumeTimer.current);
      resumeTimer.current = null;
    }
  }, []);

  const pauseForUser = useCallback(() => {
    clearResume();
    setUserPaused(true);
  }, [clearResume]);

  const scheduleResume = useCallback(() => {
    clearResume();
    resumeTimer.current = window.setTimeout(() => {
      setUserPaused(false);
      resumeTimer.current = null;
    }, RESUME_MS);
  }, [clearResume]);

  const go = useCallback(
    (next: number) => {
      const wrapped = ((next % count) + count) % count;
      setIndex(wrapped);
    },
    [count],
  );

  useEffect(() => {
    if (!autoPlay || count < 2) return;
    const id = window.setInterval(() => {
      go(indexRef.current + 1);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [autoPlay, count, go]);

  useEffect(() => () => clearResume(), [clearResume]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    /* Don't steal clicks on links/buttons inside cards */
    const target = e.target as HTMLElement | null;
    if (target?.closest("a, button")) return;

    pauseForUser();
    dragRef.current = {
      active: true,
      startX: e.clientX,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    if (Math.abs(e.clientX - dragRef.current.startX) > 8) {
      dragRef.current.moved = true;
    }
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) {
      /* link click path — still schedule resume if we paused somehow */
      return;
    }
    const dx = e.clientX - dragRef.current.startX;
    const moved = dragRef.current.moved;
    dragRef.current.active = false;
    if (dx > 48) go(index - 1);
    else if (dx < -48) go(index + 1);
    if (moved || Math.abs(dx) > 8) {
      scheduleResume();
    } else {
      scheduleResume();
    }
  };

  const onPointerCancel = () => {
    dragRef.current.active = false;
    scheduleResume();
  };

  const flatOffset = useMemo(() => {
    return `calc(50% - 9.5rem - ${index * 19.5}rem)`;
  }, [index]);

  function coverStyle(i: number): CSSProperties | undefined {
    if (!useCoverFlow) return undefined;
    const offset = i - index;
    let d = offset;
    if (d > count / 2) d -= count;
    if (d < -count / 2) d += count;

    if (d === 0) {
      return {
        transform: "translateX(-50%) translateZ(0) rotateY(0deg) scale(1)",
        zIndex: 5,
        opacity: 1,
      };
    }
    if (d === -1 || d === 1) {
      const dir = d;
      return {
        transform: `translateX(calc(-50% + ${dir * 72}%)) translateZ(-4rem) rotateY(${dir * -32}deg) scale(0.9)`,
        zIndex: 3,
        opacity: 1,
      };
    }
    const dir = d < 0 ? -1 : 1;
    return {
      transform: `translateX(calc(-50% + ${dir * 110}%)) translateZ(-10rem) rotateY(${dir * -48}deg) scale(0.82)`,
      zIndex: 1,
      opacity: 0,
      pointerEvents: "none",
    };
  }

  return (
    <div
      ref={rootRef}
      className={`demo-cylinder ${useCoverFlow ? "demo-cylinder--3d" : "demo-cylinder--flat"}`}
      onMouseEnter={() => {
        if (isDesktop) pauseForUser();
      }}
      onMouseLeave={() => {
        if (isDesktop) scheduleResume();
      }}
    >
      <div
        className="demo-cylinder__stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        role="region"
        aria-roledescription="carousel"
        aria-label="Demo examples"
        aria-live="off"
      >
        <div
          className="demo-cylinder__ring"
          style={
            useCoverFlow
              ? undefined
              : {
                  transform: `translateX(${flatOffset})`,
                }
          }
        >
          {demos.map((demo, i) => {
            const near =
              useCoverFlow &&
              (() => {
                let d = i - index;
                if (d > count / 2) d -= count;
                if (d < -count / 2) d += count;
                return Math.abs(d) <= 1;
              })();
            return (
              <article
                key={demo.id}
                className={`demo-cylinder__card ${i === index ? "is-front" : ""} ${near ? "is-near" : ""}`}
                style={coverStyle(i)}
                aria-hidden={i !== index}
              >
                <span className="label-pill" data-kind={demo.label}>
                  {demo.label}
                </span>
                <div className="demo-cylinder__shot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={demo.image}
                    alt={`${demo.name} demo preview`}
                    width={960}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </div>
                <h3 className="mt-4 font-display text-2xl text-[var(--color-text)]">
                  {demo.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{demo.blurb}</p>
                <a
                  href={demo.href}
                  target={demo.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    demo.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="link-plain mt-3 inline-flex"
                  tabIndex={i === index ? 0 : -1}
                  onPointerDown={(e) => {
                    /* Keep links clickable; pause while interacting */
                    e.stopPropagation();
                    pauseForUser();
                  }}
                  onClick={() => scheduleResume()}
                  onBlur={() => scheduleResume()}
                >
                  Open demo →
                </a>
              </article>
            );
          })}
        </div>
      </div>

      <div className="demo-cylinder__controls">
        <button
          type="button"
          className="demo-cylinder__nav"
          aria-label="Previous demo"
          onClick={() => {
            pauseForUser();
            go(index - 1);
            scheduleResume();
          }}
        >
          ←
        </button>
        <div className="demo-cylinder__dots" role="tablist" aria-label="Demo slides">
          {demos.map((demo, i) => (
            <button
              key={demo.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${demo.name}`}
              className={`demo-cylinder__dot ${i === index ? "is-active" : ""}`}
              onClick={() => {
                pauseForUser();
                go(i);
                scheduleResume();
              }}
            />
          ))}
        </div>
        <button
          type="button"
          className="demo-cylinder__nav"
          aria-label="Next demo"
          onClick={() => {
            pauseForUser();
            go(index + 1);
            scheduleResume();
          }}
        >
          →
        </button>
      </div>
    </div>
  );
}
