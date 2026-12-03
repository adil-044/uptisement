"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useReducedMotion } from "motion/react";
import { DEMO_EXAMPLES, type DemoExample } from "@/app/lib/demos";

type Props = {
  demos?: DemoExample[];
};

/**
 * Demo examples carousel.
 * Desktop (≥768 + motion OK): tilted 3D cylinder with snap-to-centre.
 * Mobile / reduced-motion: horizontal swipe with neighbours peeking.
 */
export function DemoCylinder({ demos = DEMO_EXAMPLES }: Props) {
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [index, setIndex] = useState(0);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startIndex: 0,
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
  const angleStep = 360 / Math.max(count, 1);
  const useCylinder = isDesktop && !reduce;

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
      startIndex: index,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) < 8) return;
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

  return (
    <div className={`demo-cylinder ${useCylinder ? "demo-cylinder--3d" : "demo-cylinder--flat"}`}>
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
            useCylinder
              ? {
                  transform: `rotateX(8deg) rotateY(${-index * angleStep}deg)`,
                }
              : {
                  transform: `translateX(${flatOffset})`,
                }
          }
        >
          {demos.map((demo, i) => {
            const rot = i * angleStep;
            return (
              <article
                key={demo.id}
                className={`demo-cylinder__card ${i === index ? "is-front" : ""}`}
                style={
                  useCylinder
                    ? {
                        transform: `rotateY(${rot}deg) translateZ(18rem)`,
                      }
                    : undefined
                }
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
