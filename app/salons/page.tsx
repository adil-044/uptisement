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
  title: "When enquiries and DMs never become bookings — Ontario salons",
  description:
    "For salons, stylists, spas and barbers in Southern Ontario. A system that makes it easy to book on a phone, follows up people who didn't book, and shows you what filled the chair. Free demo within 24 hours. From $300.",
  alternates: { canonical: "/salons/" },
};

const SYSTEM_STEPS = [
  {
    title: "Capture the enquiry.",
    body: "A new client can book on their phone, including after hours, without having to call during open hours — including people who found you on Instagram.",
  },
  {
    title: "Respond quickly.",
    body: "If someone enquires or DMs and doesn't book, they get a clear next step instead of silence. If calls still matter and you miss one mid-appointment, they can get a text with a way to book.",
    diagram: "missed-call" as const,
  },
  {
    title: "Follow up anyone who didn't book.",
    body: "Enquiries that go quiet get a follow-up, instead of sitting in an Instagram inbox or an unanswered message thread.",
  },
  {
    title: "Remind before the appointment.",
    body: "Clients get a reminder before their appointment, so you're not chasing confirmations between clients.",
    diagram: "booking-reminders" as const,
  },
  {
    title: "Track what got booked.",
    body: "You can see enquiries captured, how fast the first reply went out, follow-ups sent, and which leads booked — and which haven't yet.",
  },
];

const COMPONENTS = [
  {
    title: "Booking-first website",
    body: "Your services, your location, and a clear booking button on the first screen, including after hours.",
    span: "bento-6",
    highlight: true,
  },
  {
    title: "Follow-up for enquiries and DMs",
    body: "People who enquire or message and don't book get a follow-up, instead of going quiet in your inbox.",
    span: "bento-6",
    highlight: true,
  },
  {
    title: "Booking reminders",
    body: "Clients get a reminder before their appointment, so you're not chasing confirmations between appointments.",
    diagram: "booking-reminders" as const,
    span: "bento-6",
  },
  {
    title: "Review requests and missed-call text-back",
    body: "A polite nudge for a Google review after a visit, and missed-call text-back if calls still matter for you. Start with one if you want it. Priced on a 30-minute call.",
    diagram: "review-requests" as const,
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
  "Replies to people who are ready to book, and the actual appointment once it's in the calendar",
  "The wording and timing of reminders and review asks, approved before anything goes out (review asks go to every finished visit, not a hand-picked list)",
];

const START_STEPS = [
  {
    title: "Tell us about your business.",
    body: "Two minutes, the form below.",
  },
  {
    title: "You get a free demo.",
    body: "A real preview with your name, your services, and a way for people to book. In your inbox within 24 hours. We will not touch your live site.",
  },
  {
    title: "You decide.",
    body: "If you want to go live, the starter is $300, one time, then $30 a month for hosting. If it's not for you, you keep the ideas. No hard feelings.",
  },
];

export default function SalonsPage() {
  return (
    <>
      <section className="section pb-8 pt-32 md:pt-40">
        <div className="container-x wrap max-w-3xl">
          <p className="eyebrow">
            Salons · Stylists · Spas · Barbers · Southern Ontario
          </p>
          <MaskedHeading className="mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02]">
            People enquire or DM. Then they never book.
          </MaskedHeading>
          <Reveal delay={0.1}>
            <p className="section-lede mt-4 text-lg">
              A new client finds you at 9pm, or messages you on Instagram, and
              the only way to book is to call during open hours. A lot of them
              won&apos;t wait. Follow-up slips, reminders depend on you, and the
              chair stays empty. We set up a system that makes it easy to book
              on a phone, follows up people who didn&apos;t book, reminds them
              before the appointment, and shows you what got booked.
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
                A new client finds you at 9pm, wants to book a cut, colour, or
                treatment, and your site asks them to call during open hours. A
                lot of them won&apos;t wait.
              </p>
              <p className="mt-3 text-[var(--color-muted)]">
                The same thing happens on Instagram. Someone DMs to ask about a
                service or a time, hears nothing back, and books someone else.
              </p>
              <p className="mt-3 text-[var(--color-muted)]">
                The ones who do book can still forget. An empty chair is a quiet
                loss. And even happy clients often leave without a Google
                review, unless someone remembers to ask.
              </p>
              <p className="mt-3 text-[var(--color-muted)]">
                If booking, reminders and follow-up all depend on you, the day
                gets heavier than the work in the chair.
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal className="bento-6" delay={0.06}>
            <SpotlightCard className="h-full compare-card--highlight">
              <h2 className="font-display text-2xl text-[var(--color-text)]">
                How the system works for salons and chairs
              </h2>
              <p className="mt-4 text-[var(--color-muted)]">
                We set up a system that makes it easy to book on a phone,
                follows up people who didn&apos;t book, reminds them before the
                appointment, and shows you what got booked. You see a free
                preview first, within 24 hours.
              </p>
              <p className="mt-3 text-[var(--color-muted)]">
                The starter is $300. Hosting is $30 a month. Reminders, review
                asks, and missed-call text-back are priced on a 30-minute call.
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
              Lead with booking and follow-up, then reminders. Missed-call
              text-back stays as an option if calls still matter. Start with the
              step that matches the problem. Add more later if you need them.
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
              We do not promise a set number of extra appointments, and we do
              not offer a refund tied to results. There isn&apos;t a written
              results policy yet. What we can do is show you the numbers below,
              once the system is live.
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
        heading="Guides for salon and chair owners"
        intro="Straight answers to the questions salon owners ask before they change anything."
        items={[
          {
            title:
              "Google Business Profile vs website: does a trade or salon need both?",
            href: "/blog/google-business-profile-vs-website/",
            description:
              "Where Google Maps enquiries leak before they're booked, and when your Business Profile plus a booking app is enough.",
          },
          {
            title:
              "Do you own your website and domain? What to check before you sign",
            href: "/blog/do-i-own-my-website-and-domain/",
            description:
              "How to check that you're the registrant of your domain and can take your site with you if you switch providers.",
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
        headline="See a free preview for your salon or chair."
        lede="Tell us about your salon or chair. Within 24 hours you'll get a preview built around your services, with a way for people to book. We will not touch your live site."
      />
    </>
  );
}
