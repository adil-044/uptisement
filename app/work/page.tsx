import type { Metadata } from "next";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { MaskedHeading } from "@/app/components/MaskedHeading";
import { Reveal } from "@/app/components/Reveal";
import { SpotlightCard } from "@/app/components/SpotlightCard";
import { WORK_ITEMS } from "@/app/lib/work";

export const metadata: Metadata = {
  title: "Work and client reviews",
  description:
    "Work so far, in their words. Real businesses we've worked with and verbatim reviews from RHR Tax, Kuzz Kreations, Miami Hair Spa and Chocor. These reviews are not measured booking results.",
  alternates: { canonical: "/work/" },
};

const SPANS = ["bento-7", "bento-5", "bento-5", "bento-7"];

export default function WorkPage() {
  return (
    <>
      <section className="section pb-8 pt-32 md:pt-40">
        <div className="container-x wrap max-w-3xl">
          <p className="eyebrow">Work · Since 2023</p>
          <MaskedHeading className="mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02]">
            Work so far, in their words.
          </MaskedHeading>
          <Reveal delay={0.1}>
            <p className="section-lede">
              These are real businesses we&apos;ve worked with, and the reviews
              are their words, shown as they wrote them. They speak to how it
              was to work with Adil, not to a measured rise in booked jobs. We
              don&apos;t have that kind of result to show yet.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x wrap bento">
          {WORK_ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06} className={SPANS[i]}>
              <SpotlightCard className="h-full">
                <span className="label-pill" data-kind={item.label}>
                  {item.label}
                </span>
                <h2 className="mt-4 font-display text-3xl text-[var(--color-text)]">
                  {item.title}
                </h2>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex link-plain"
                  >
                    rhrtax.ca →
                  </a>
                ) : null}
                <p className="remy-note mt-5">{item.remyNote}</p>
                <blockquote className="mt-5 border-t border-[var(--color-border)] pt-4">
                  <p className="font-display text-xl text-[var(--color-text)]">
                    “{item.review.quote}”
                  </p>
                  <footer className="mt-2 text-sm font-semibold text-[var(--color-muted)]">
                    — {item.review.attribution}
                  </footer>
                </blockquote>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <DemoFormSection headline="Want to see a preview for your business?" />
    </>
  );
}
