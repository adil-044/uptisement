import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { BOOK_URL } from "./lib/config";
import { AgenticSystemBuild } from "./components/AgenticSystemBuild";
import { CardStack } from "./components/CardStack";
import { DemoForm } from "./components/DemoForm";
import { DemoFormSection } from "./components/DemoFormSection";
import { FAQList } from "./components/FAQList";
import { LogoLoop } from "./components/LogoLoop";
import { MaskedHeading } from "./components/MaskedHeading";
import { ParallaxStrip } from "./components/ParallaxStrip";
import { PricingFlythrough } from "./components/PricingFlythrough";
import { Reveal } from "./components/Reveal";
import { SoftAurora } from "./components/SoftAurora";
import { SpotlightCard } from "./components/SpotlightCard";
import { WordReveal } from "./components/WordReveal";
import { REVIEWS } from "./lib/reviews";

const DemoCylinder = dynamic(
  () =>
    import("./components/DemoCylinder").then((mod) => mod.DemoCylinder),
  {
    ssr: true,
    loading: () => (
      <div className="demo-cylinder demo-cylinder--flat" aria-hidden="true">
        <div className="demo-cylinder__stage" />
      </div>
    ),
  },
);

export const metadata: Metadata = {
  title: {
    absolute:
      "Fewer lost enquiries for Ontario trades and salons — see a free demo first | Uptisement",
  },
  description:
    "For owner-run trades and salons in Southern Ontario. We set up a system that captures enquiries, replies fast, follows up people who didn't book, and shows you what became a job or appointment. Free demo within 24 hours. From $300, then $30/month hosting.",
  alternates: { canonical: "/" },
};

const SYSTEM_STEPS = [
  {
    n: "01",
    title: "Capture the enquiry.",
    body: "A customer can book or request a visit on their phone, including after hours, without having to catch you on a call.",
  },
  {
    n: "02",
    title: "Respond quickly.",
    body: "If you miss a call, they get a text in seconds with a way to continue. If they ask for a price, they can get a rough range — you approve it before it goes out.",
  },
  {
    n: "03",
    title: "Follow up anyone who didn't book.",
    body: "Enquiries that go quiet get a follow-up, instead of sitting in a missed-call list or an Instagram inbox.",
  },
  {
    n: "04",
    title: "Recover missed calls.",
    body: "The missed call is logged, the text goes out, and their reply comes back to you so you can take the job or appointment.",
  },
  {
    n: "05",
    title: "Track what got booked.",
    body: "You can see enquiries captured, how fast the first reply went out, follow-ups sent, and which leads booked — and which haven't yet.",
  },
];

const START_STEPS = [
  {
    n: "01",
    title: "Tell us about your business.",
    body: "Two minutes, the form on this page.",
  },
  {
    n: "02",
    title: "You get a free demo.",
    body: "A real preview with your name, your services, and a way for people to book or request work. In your inbox within 24 hours. We will not touch your live site.",
  },
  {
    n: "03",
    title: "You decide.",
    body: "If you want to go live, the starter is $300, one time, then $30 a month for hosting. If it's not for you, you keep the ideas. No hard feelings.",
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
  "Replies to people who are ready to book, and the actual job or appointment once it's in the calendar",
];

const PRICING = [
  {
    label: "Free demo",
    value: "$0",
    note: "A preview built around your services, with a way for people to book or request work. In your inbox within 24 hours.",
  },
  {
    label: "Starter",
    value: "$300, one time",
    note: "We put it live for your business after you approve the demo, including two rounds of revisions. A complete site is delivered within 24 hours of you saying yes.",
  },
  {
    label: "Hosting",
    value: "$30/month",
    note: "Keeps the site up (up to 5 pages) and gives you access to manage it. Month to month. Cancel with 30 days' notice.",
  },
  {
    label: "Missed-call text-back, quote estimates, reminders, and review asks",
    value: "Priced on a 30-minute call",
    note: "Based on what you actually need. Start with one if you want it.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-28 pt-24 md:pb-28 md:pt-36 max-md:pb-[calc(7.5rem+env(safe-area-inset-bottom))]">
        <SoftAurora />
        <div className="container-x wrap relative z-10 grid items-start gap-10 md:gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,23rem)]">
          <div>
            <p className="eyebrow">
              Owner-run trades and salons · Southern Ontario
            </p>
            <MaskedHeading
              priority
              className="mt-3 max-w-[16ch] font-display text-[clamp(2.1rem,6.2vw,4.8rem)] leading-[0.95] md:mt-5"
            >
              They called or messaged. Then they booked someone else.
            </MaskedHeading>
            <Reveal delay={0.15}>
              <p className="section-lede mt-4 text-base md:mt-6 md:text-xl">
                When you&apos;re on a job or in the chair, enquiries sit
                unanswered — and that work goes to the next person who replies.
                Uptisement sets up a system that captures the enquiry, responds
                quickly, follows up anyone who didn&apos;t book, and shows you
                what turned into a job or appointment. The website, missed-call
                text-back and quote estimate are how it works. More booked work
                is the point.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              {/* Side-by-side on mobile so both path cards clear the sticky bar */}
              <div className="mt-5 grid grid-cols-2 gap-2 md:mt-8 md:gap-3">
                <Link
                  href="/trades/"
                  className="spotlight-card block p-3 transition hover:border-[var(--color-lilac)] md:p-5"
                >
                  <p className="font-display text-lg text-[var(--color-text)] md:text-xl">
                    I run a trade
                  </p>
                  <p className="mt-1.5 text-xs text-[var(--color-muted)] md:mt-2 md:text-sm">
                    Missed calls and quote requests that never become jobs.
                  </p>
                </Link>
                <Link
                  href="/salons/"
                  className="spotlight-card block p-3 transition hover:border-[var(--color-lilac)] md:p-5"
                >
                  <p className="font-display text-lg text-[var(--color-text)] md:text-xl">
                    I run a salon or chair
                  </p>
                  <p className="mt-1.5 text-xs text-[var(--color-muted)] md:mt-2 md:text-sm">
                    People enquire or DM, then never book.
                  </p>
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="relative z-10 max-md:pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <DemoForm id="demo-hero" compact />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-[var(--color-border)] py-8">
        <div className="container-x wrap">
          <p className="mb-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
            Serving Southern Ontario since 2023
          </p>
          <p className="mb-5 text-center text-sm text-[var(--color-muted)]">
            Businesses we&apos;ve worked with: RHR Tax, Kuzz Kreations, Miami
            Hair Spa, Chocor
          </p>
          <LogoLoop
            names={["RHR Tax", "Kuzz Kreations", "Miami Hair Spa", "Chocor"]}
            prefix="Businesses we've worked with"
          />
        </div>
      </section>

      {/* Problem */}
      <section className="section">
        <div className="container-x wrap max-w-4xl">
          <Reveal>
            <WordReveal
              as="h2"
              className="font-display text-4xl text-[var(--color-text)] md:text-5xl"
            >
              The work you already almost had.
            </WordReveal>
            <p className="section-lede text-lg">
              A homeowner calls while you&apos;re on a job. A new client DMs
              after hours and hears nothing back. Someone asks for a price and
              goes cold waiting. None of that shows up as a cancelled job — it
              just never makes the calendar. We don&apos;t put a dollar figure
              on what that costs, because it isn&apos;t the same for every shop.
              The point is you can see the enquiries, the follow-ups, and what
              got booked.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Reveal>
              <Link href="/trades/" className="spotlight-card block h-full p-6">
                <h3 className="font-display text-2xl text-[var(--color-text)]">
                  Trades
                </h3>
                <p className="mt-3 text-[var(--color-muted)]">
                  You&apos;re on a job, the phone rings in the truck, and by the
                  time you call back they&apos;ve tried the next company. After
                  hours, they look you up, can&apos;t leave a clear request or
                  get a first price, and move on.
                </p>
              </Link>
            </Reveal>
            <Reveal delay={0.06}>
              <Link href="/salons/" className="spotlight-card block h-full p-6">
                <h3 className="font-display text-2xl text-[var(--color-text)]">
                  Salons and stylists
                </h3>
                <p className="mt-3 text-[var(--color-muted)]">
                  Someone finds you at 9pm, or messages you on Instagram, and
                  the only way to book is to call during open hours. A lot of
                  them won&apos;t wait. Follow-up slips, and the chair stays
                  empty.
                </p>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How the system works */}
      <section className="section pt-0">
        <div className="container-x wrap">
          <Reveal>
            <p className="eyebrow">How the system works</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl text-[var(--color-text)] md:text-5xl">
              Capture the enquiry. Reply. Follow up. See what got booked.
            </h2>
            <p className="section-lede mt-4 max-w-3xl text-lg">
              This is the work the system does after someone reaches out. The
              website, missed-call text-back, quote estimate and reminders are
              the parts that do each step — not the thing we&apos;re selling.
            </p>
          </Reveal>
          <div className="mt-12">
            <AgenticSystemBuild steps={SYSTEM_STEPS} />
          </div>
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-3xl text-[var(--color-muted)]">
              The parts that do this: a booking-first website, missed-call
              text-back, a quote estimate you approve, follow-up, and
              appointment reminders. Start with the site and the first step that
              matches the problem. Add more later if you need them.
            </p>
            <p className="mt-4 max-w-3xl text-[var(--color-muted)]">
              Not sure which step to start with? On a 30-minute call we&apos;ll
              look at how you take enquiries today and pick the first one. Plain
              English. No pile of tools on day one.
            </p>
          </Reveal>
        </div>
      </section>

      {/* How you start */}
      <section className="section border-t border-[var(--color-border)]">
        <div className="container-x wrap">
          <Reveal>
            <h2 className="max-w-xl font-display text-4xl text-[var(--color-text)] md:text-5xl">
              How you start
            </h2>
          </Reveal>
          <ol className="bento mt-10 list-none">
            {START_STEPS.map((step, i) => (
              <Reveal
                key={step.title}
                delay={i * 0.06}
                as="li"
                className={i === 2 ? "bento-12" : "bento-4"}
              >
                <SpotlightCard className="h-full">
                  <span className="font-display text-sm font-bold text-[var(--color-lilac)]">
                    {step.n}
                  </span>
                  <h3 className="mt-2 font-display text-xl text-[var(--color-text)] md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[var(--color-muted)]">{step.body}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* What you'll see / what you do */}
      <section className="section border-t border-[var(--color-border)]">
        <div className="container-x wrap">
          <Reveal>
            <h2 className="max-w-2xl font-display text-4xl text-[var(--color-text)] md:text-5xl">
              What you&apos;ll see, and what you do
            </h2>
            <p className="section-lede mt-4 max-w-3xl text-lg">
              We do not promise a set number of extra jobs or appointments, and
              we do not offer a refund tied to results. There isn&apos;t a
              written results policy yet. What we can do is show you the numbers
              below, once the system is live.
            </p>
          </Reveal>
          <div className="bento mt-10">
            <Reveal className="bento-6">
              <SpotlightCard className="h-full">
                <h3 className="font-display text-2xl text-[var(--color-text)]">
                  What you&apos;ll see
                </h3>
                <ul className="mt-4 space-y-3 text-[var(--color-muted)]">
                  {MEASURE_SEE.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
            <Reveal className="bento-6" delay={0.06}>
              <SpotlightCard className="h-full">
                <h3 className="font-display text-2xl text-[var(--color-text)]">
                  What you provide
                </h3>
                <ul className="mt-4 space-y-3 text-[var(--color-muted)]">
                  {MEASURE_PROVIDE.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-3xl text-sm text-[var(--color-muted)]">
              We won&apos;t put percentage lifts, extra revenue, &quot;jobs
              guaranteed,&quot; or a money-back promise on this page. If a
              target is added later, this section will say how it&apos;s
              measured, what you have to do, and what happens if it&apos;s
              missed.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Work / proof */}
      <section className="section">
        <div className="container-x wrap">
          <Reveal>
            <WordReveal
              as="h2"
              className="font-display text-4xl text-[var(--color-text)] md:text-5xl"
            >
              Work so far, in their words
            </WordReveal>
            <p className="section-lede mt-4 max-w-3xl text-lg">
              These are real businesses we&apos;ve worked with, and the reviews
              are their words, shown as they wrote them. They speak to how it
              was to work with Adil, not to a measured rise in booked jobs. We
              don&apos;t have that kind of result to show yet.
            </p>
          </Reveal>
          <ParallaxStrip className="bento mt-10" distance={28}>
            <Reveal className="bento-7" stagger={0}>
              <SpotlightCard className="min-h-[12rem] h-full">
                <span className="label-pill" data-kind="Client site">
                  Client site
                </span>
                <h3 className="mt-4 font-display text-3xl text-[var(--color-text)] md:text-4xl">
                  RHR Tax
                </h3>
                <a
                  href="https://rhrtax.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-plain mt-4 inline-flex"
                >
                  rhrtax.ca →
                </a>
              </SpotlightCard>
            </Reveal>
            <Reveal className="bento-5" stagger={1}>
              <SpotlightCard className="min-h-[12rem] h-full">
                <span className="label-pill" data-kind="Site offline">
                  Site offline
                </span>
                <h3 className="mt-4 font-display text-3xl text-[var(--color-text)]">
                  Chocor
                </h3>
                <p className="mt-4 text-sm text-[var(--color-muted)]">
                  Client site — currently offline
                </p>
              </SpotlightCard>
            </Reveal>
          </ParallaxStrip>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link href="/work/" className="link-plain">
              See all work →
            </Link>
            <Link href="/#claim-demo" className="link-plain">
              Get a free demo
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section pt-0">
        <div className="container-x wrap">
          <Reveal>
            <h2 className="mb-10 font-display text-4xl text-[var(--color-text)]">
              Reviews
            </h2>
          </Reveal>
          <ParallaxStrip distance={24}>
            <CardStack reviews={REVIEWS} />
          </ParallaxStrip>
        </div>
      </section>

      {/* Demo examples — cylinder / swipe carousel */}
      <section
        id="demo-examples"
        className="section section--demo-examples border-t border-[var(--color-border)] overflow-x-clip"
      >
        <div className="container-x wrap">
          <Reveal>
            <p className="eyebrow">Demo examples</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl text-[var(--color-text)] md:text-5xl">
              See labelled demos, not case studies.
            </h2>
            <p className="section-lede mt-4 max-w-3xl text-lg">
              These are demo builds by Uptisement. They are not client results,
              and they do not show measured booking lifts.
            </p>
          </Reveal>
          <div className="mt-10">
            <DemoCylinder />
          </div>
        </div>
      </section>

      {/* Pricing — entered once via 3D flythrough (fade on mobile / reduced motion) */}
      <PricingFlythrough>
        <section className="section border-t border-[var(--color-border)]">
          <div className="container-x wrap">
            <h2 className="font-display text-4xl text-[var(--color-text)] md:text-5xl">
              What it costs
            </h2>
            <p className="section-lede mt-4 max-w-3xl text-lg">
              Prices are the same whether you run a trade or a salon. No hidden
              fees. No results-based refund, because we are not attaching a
              target to the starter.
            </p>
            <div className="mt-10 grid gap-3">
              {PRICING.map((row, i) => (
                <div
                  key={row.label}
                  className={`price-row ${i === 0 ? "price-row--featured" : ""}`}
                >
                  <div>
                    <p className="font-display text-xl text-[var(--color-text)] md:text-2xl">
                      {row.label}
                    </p>
                    {row.note ? (
                      <p className="text-sm text-[var(--color-muted)]">
                        {row.note}
                      </p>
                    ) : null}
                  </div>
                  <p className="font-display text-2xl text-[var(--color-text)] md:text-3xl">
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link href="/pricing/" className="link-plain">
                Full pricing →
              </Link>
              <Link href="/#claim-demo" className="link-plain">
                Get a free demo
              </Link>
              <a
                href={BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-book
                className="link-plain"
              >
                Book a 30-minute call →
              </a>
            </div>
          </div>
        </section>
      </PricingFlythrough>

      {/* FAQ */}
      <section className="section">
        <div className="container-x wrap max-w-3xl">
          <Reveal>
            <h2 className="font-display text-4xl text-[var(--color-text)]">
              FAQ
            </h2>
          </Reveal>
          <div className="mt-8">
            <FAQList
              items={[
                {
                  question: "Is the demo really free?",
                  answer:
                    "Yes. No card, no contract. If you don't love it, you walk away. We will not touch your live site.",
                },
                {
                  question: "How fast is it?",
                  answer:
                    "Your demo arrives within 24 hours of sending the form. After you say yes, we put the starter live within 24 hours, including two rounds of revisions.",
                },
                {
                  question: "What do I need to give you?",
                  answer:
                    "The form is enough to start the demo. To go live, we'll need your services, usual availability, and (if you want quote estimates) the ranges you're willing to approve.",
                },
                {
                  question: "Do I own my website?",
                  answer: "Yes. You own your website and your domain.",
                },
                {
                  question: "Who is this for?",
                  answer:
                    "Owner-run trades and salons in Southern Ontario. Trades: missed calls and quote requests that never become jobs. Salons and stylists: people who enquire or DM but never book. If you run something else, say so on the form and we'll tell you honestly if we can help.",
                },
                {
                  question: "Do you guarantee more booked jobs?",
                  answer:
                    "No. We show you enquiries captured, response time, follow-ups, missed calls that got a text, and what got booked. We don't promise a number, and we don't refund against a target. There isn't a results policy to point to yet.",
                },
                {
                  question: "Where are you based?",
                  answer: "Southern Ontario. The work is done remotely.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <DemoFormSection
        headline="See a free preview for your business."
        formId="demo-home-bottom"
      />
    </>
  );
}
