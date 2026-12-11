import type { Metadata } from "next";
import { AutomationDiagram } from "@/app/components/AutomationDiagram";
import { BookLink } from "@/app/components/BookLink";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { HaloButton } from "@/app/components/HaloButton";
import { Reveal } from "@/app/components/Reveal";
import { MaskedHeading } from "@/app/components/MaskedHeading";
import { RelatedGuides } from "@/app/components/RelatedGuides";
import { SpotlightCard } from "@/app/components/SpotlightCard";

export const metadata: Metadata = {
  title: "Missed calls and quiet quote requests — Ontario trades",
  description:
    "For HVAC, plumbing, roofing and electrical owners in Southern Ontario. A system that captures missed calls and quote requests, replies fast, and shows you what became a booked job. Free demo within 24 hours. From $300.",
  alternates: { canonical: "/trades/" },
};

const SYSTEM_STEPS = [
  {
    title: "Capture the enquiry.",
    body: "A homeowner can request a visit on their phone, including after hours, without having to catch you on a call.",
  },
  {
    title: "Respond quickly.",
    body: "If you miss a call, they get a text in seconds with a way to continue. If they ask for a price, they can get a rough range — you approve it before it goes out.",
    diagram: "instant-quotes" as const,
  },
  {
    title: "Follow up anyone who didn't book.",
    body: "Quote requests that go quiet get a follow-up, instead of sitting in a missed-call list.",
  },
  {
    title: "Recover missed calls.",
    body: "The missed call is logged, the text goes out, and their reply comes back to you so you can take the job.",
    diagram: "missed-call" as const,
  },
  {
    title: "Track what got booked.",
    body: "You can see enquiries captured, how fast the first reply went out, follow-ups sent, and which leads booked — and which haven't yet.",
  },
];

const COMPONENTS = [
  {
    title: "Missed-call text-back",
    body: "You miss a call on the job. The customer gets a text in seconds with a way to continue. Their reply comes back to you.",
    diagram: "missed-call" as const,
    span: "bento-6",
    highlight: true,
  },
  {
    title: "Quote estimate you approve",
    body: "Customers get a rough price range online. You approve it before it goes out, so the first number doesn't sit in your drafts for days.",
    diagram: "instant-quotes" as const,
    span: "bento-6",
    highlight: true,
  },
  {
    title: "Booking-first website",
    body: "Your name, your services, and a clear way to book or request a visit, without making people call during business hours.",
    span: "bento-6",
  },
  {
    title: "Review requests and booking reminders",
    body: "A polite ask for a Google review after a job, or a reminder before a booked visit. Start with one if you want it. Priced on a 30-minute call.",
    span: "bento-6",
  },
];

const MEASURE_SEE = [
  "Enquiries captured (forms, booking requests, and missed-call texts)",
  "Time to the first response",
  "Follow-ups sent to people who didn't book",
  "Missed calls that received a text back",
  "Booked vs not-yet-booked leads",
];

const MEASURE_PROVIDE = [
  "Your services, service area, and usual availability",
  "Approval on quote ranges before they go out",
  "Replies to people who are ready to book, and the actual job once it's in the calendar",
];

const START_STEPS = [
  {
    title: "Tell us about your business.",
    body: "Two minutes, the form below.",
  },
  {
    title: "You get a free demo.",
    body: "A real preview with your name, your services, and a way for people to request work. In your inbox within 24 hours. We will not touch your live site.",
  },
  {
    title: "You decide.",
    body: "If you want to go live, the starter is $300, one time, then $30 a month for hosting. If it's not for you, you keep the ideas. No hard feelings.",
  },
];

export default function TradesPage() {
  return (
    <>
      <section className="section pb-8 pt-32 md:pt-40">
        <div className="container-x wrap max-w-3xl">
          <p className="eyebrow">
            HVAC · Plumbing · Roofing · Electrical · Southern Ontario
          </p>
          <MaskedHeading className="mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02]">
            Missed calls and quiet quote requests shouldn&apos;t mean missed
            jobs.
          </MaskedHeading>
          <Reveal delay={0.1}>
            <p className="section-lede mt-4 text-lg">
              You&apos;re on a job, the phone rings in the truck, and by the
              time you call back they&apos;ve tried the next company. After
              hours, a homeowner looks you up, can&apos;t leave a clear request,
              and moves on. We set up a system that captures the enquiry, texts
              back, lets you approve a first price range, and tracks what became
              a booked job.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <HaloButton href="#claim-demo">Get a free demo</HaloButton>
              <BookLink>Book a 30-minute call →</BookLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x wrap bento">
          <Reveal className="bento-6">
            <SpotlightCard className="h-full">
              <h2 className="font-display text-2xl text-[var(--color-text)]">
                The problem
              </h2>
              <p className="mt-4 text-[var(--color-muted)]">
                You&apos;re on a job, and the phone rings in the truck. You
                can&apos;t pick up. By the time you call back, they&apos;ve
                already tried the next company on the list.
              </p>
              <p className="mt-3 text-[var(--color-muted)]">
                The same thing happens after hours. A homeowner looks you up at
                7pm, can&apos;t book or even leave a clear request, and moves
                on. Or they ask for a price, wait, and go cold.
              </p>
              <p className="mt-3 text-[var(--color-muted)]">
                If your site is slow or hard to use on a phone, a lot of that
                starts before you ever hear the call.
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal className="bento-6" delay={0.06}>
            <SpotlightCard className="h-full compare-card--highlight">
              <h2 className="font-display text-2xl text-[var(--color-text)]">
                How the system works for trades
              </h2>
              <p className="mt-4 text-[var(--color-muted)]">
                We set up a system that captures missed calls and quote
                requests, replies fast, follows up people who didn&apos;t book,
                and shows you what became a booked job. You see a free preview
                first, within 24 hours.
              </p>
              <p className="mt-3 text-[var(--color-muted)]">
                The starter is $300. Hosting is $30 a month. Missed-call
                text-back, quote estimates, and reminders are priced on a
                30-minute call.
              </p>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x wrap">
          <Reveal>
            <p className="eyebrow">How the system works</p>
            <h2 className="mt-3 font-display text-2xl text-[var(--color-text)] md:text-3xl">
              Capture the enquiry. Reply. Follow up. See what got booked.
            </h2>
          </Reveal>
          <ol className="bento mt-6 list-none">
            {SYSTEM_STEPS.map((step, i) => (
              <Reveal
                key={step.title}
                delay={i * 0.05}
                as="li"
                className={i === 4 ? "bento-12" : "bento-6"}
              >
                <SpotlightCard className="h-full">
                  <span className="font-display text-sm font-bold text-[var(--color-lilac)]">
                    {i + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg text-[var(--color-text)] md:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[var(--color-muted)]">{step.body}</p>
                  {"diagram" in step && step.diagram ? (
                    <AutomationDiagram kind={step.diagram} className="mt-4" />
                  ) : null}
                </SpotlightCard>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-3xl text-[var(--color-muted)]">
              The first components for most trades are missed-call text-back and
              the quote estimate. The booking-first website is how people leave
              a clear request after hours. Start with the step that matches the
              problem. Add more later if you need them.
            </p>
            <p className="mt-3 max-w-3xl text-[var(--color-muted)]">
              Not sure which step to start with? On a 30-minute call we&apos;ll
              look at how you take enquiries today and pick the first one. Plain
              English. No pile of tools on day one.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x wrap">
          <Reveal>
            <h2 className="font-display text-2xl text-[var(--color-text)] md:text-3xl">
              The parts that do this
            </h2>
          </Reveal>
          <div className="bento mt-6">
            {COMPONENTS.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05} className={item.span}>
                <SpotlightCard
                  className={`h-full ${item.highlight ? "compare-card--highlight" : ""}`}
                >
                  <h3 className="font-display text-xl text-[var(--color-text)] md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[var(--color-muted)]">{item.body}</p>
                  {"diagram" in item && item.diagram ? (
                    <AutomationDiagram kind={item.diagram} className="mt-4" />
                  ) : null}
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x wrap">
          <Reveal>
            <h2 className="font-display text-2xl text-[var(--color-text)] md:text-3xl">
              What you&apos;ll see, and what you do
            </h2>
            <p className="section-lede mt-3 max-w-3xl">
              We do not promise a set number of extra jobs, and we do not offer
              a refund tied to results. There isn&apos;t a written results
              policy yet. What we can do is show you the numbers below, once the
              system is live.
            </p>
          </Reveal>
          <div className="bento mt-6">
            <Reveal className="bento-6">
              <SpotlightCard className="h-full">
                <h3 className="font-display text-xl text-[var(--color-text)]">
                  What you&apos;ll see
                </h3>
                <ul className="mt-4 space-y-2 text-[var(--color-muted)]">
                  {MEASURE_SEE.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
            <Reveal className="bento-6" delay={0.06}>
              <SpotlightCard className="h-full">
                <h3 className="font-display text-xl text-[var(--color-text)]">
                  What you provide
                </h3>
                <ul className="mt-4 space-y-2 text-[var(--color-muted)]">
                  {MEASURE_PROVIDE.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      <RelatedGuides
        heading="Guides for trades owners"
        intro="Straight answers to the questions trades owners ask before they change anything."
        items={[
          {
            title:
              "Missed-call text-back for trades: is it worth it, and is it legal in Canada?",
            href: "/blog/missed-call-text-back-for-trades/",
            description:
              "How to tell whether unanswered calls are costing you jobs, and what Canada's anti-spam rules say about texting back.",
          },
          {
            title: "HVAC website design: what to put on it so the phone rings",
            href: "/blog/hvac-website-design-checklist/",
            description:
              "What a homeowner needs to see on a phone in the first few seconds: that you fix their problem, come to their town, and can be reached right now.",
          },
          {
            title:
              "Google Business Profile vs website: does a trade or salon need both?",
            href: "/blog/google-business-profile-vs-website/",
            description:
              "Where Google Maps enquiries leak before they become booked jobs, and how to measure it with free Google tools.",
          },
          {
            title:
              "How much does a website cost for a small business in Ontario? (2026)",
            href: "/blog/website-cost-small-business-ontario/",
            description:
              "Price ranges Ontario firms publish, what drives the cost, and what you pay every month after.",
          },
        ]}
      />

      <section className="section pt-0">
        <div className="container-x wrap">
          <Reveal>
            <h2 className="font-display text-2xl text-[var(--color-text)] md:text-3xl">
              How you start
            </h2>
          </Reveal>
          <ol className="bento mt-6 list-none">
            {START_STEPS.map((step, i) => (
              <Reveal
                key={step.title}
                delay={i * 0.08}
                as="li"
                className={i === 2 ? "bento-12" : "bento-4"}
              >
                <SpotlightCard className="h-full">
                  <span className="font-display text-sm font-bold text-[var(--color-lilac)]">
                    {i + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg text-[var(--color-text)] md:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[var(--color-muted)]">{step.body}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <DemoFormSection
        headline="See a free preview for your trade."
        lede="Tell us about your trade. Within 24 hours you'll get a preview built around your services, with a way for people to request work. We will not touch your live site."
      />
    </>
  );
}
