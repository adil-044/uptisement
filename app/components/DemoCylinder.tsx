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

/**
 * Demo examples carousel.
 * Desktop (≥768 + motion OK): cover-flow with mild 3D — full front card, neighbours peek.
 * Mobile / reduced-motion: flat horizontal swipe with neighbours peeking.
 */
export function DemoCylinder({ demos = DEMO_EXAMPLES }: Props) {
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [index, setIndex] = useState(0);
  const dragRef = useRef({
    active: false,
    startX: 0,
  });
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const count = demos.length;
  const useCoverFlow = isDesktop && !reduce;

  const go = useCallback(
    (next: number) => {
      const wrapped = ((next % count) + count) % count;
      setIndex(wrapped);
    },
    [count],
  );

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    dragRef.current.active = false;
    if (dx > 48) go(index - 1);
    else if (dx < -48) go(index + 1);
  };

  const flatOffset = useMemo(() => {
    /* centre the active card; neighbours peek */
    return `calc(50% - 9.5rem - ${index * 19.5}rem)`;
  }, [index]);

  function coverStyle(i: number): CSSProperties | undefined {
    if (!useCoverFlow) return undefined;
    const offset = i - index;
    /* wrap shortest distance for continuous feel */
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
    /* farther cards tucked behind / hidden */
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
      className={`demo-cylinder ${useCoverFlow ? "demo-cylinder--3d" : "demo-cylinder--flat"}`}
    >
      <div
        className="demo-cylinder__stage"
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="region"
        aria-roledescription="carousel"
        aria-label="Demo examples"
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
          onClick={() => go(index - 1)}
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
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className="demo-cylinder__nav"
          aria-label="Next demo"
          onClick={() => go(index + 1)}
        >
          →
        </button>
      </div>
    </div>
  );
}
