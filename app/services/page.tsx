import type { Metadata } from "next";
import Link from "next/link";
import { AutomationDiagram } from "@/app/components/AutomationDiagram";
import { BookLink } from "@/app/components/BookLink";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { HaloButton } from "@/app/components/HaloButton";
import { MaskedHeading } from "@/app/components/MaskedHeading";
import { Reveal } from "@/app/components/Reveal";
import { SpotlightCard } from "@/app/components/SpotlightCard";

export const metadata: Metadata = {
  title: "How the system works",
  description:
    "Capture the enquiry, reply fast, follow up, and see what got booked. Booking-first website, missed-call text-back, quote estimates and reminders for Ontario trades and salons. Free demo within 24 hours. From $300.",
  alternates: { canonical: "/services/" },
};

const SYSTEM_STEPS = [
  {
    title: "Capture the enquiry.",
    body: "A customer can book or request a visit on their phone, including after hours, without having to catch you on a call.",
  },
  {
    title: "Respond quickly.",
    body: "If you miss a call, they get a text in seconds with a way to continue. If they ask for a price, they can get a rough range — you approve it before it goes out.",
  },
  {
    title: "Follow up anyone who didn't book.",
    body: "Enquiries that go quiet get a follow-up, instead of sitting in a missed-call list or an Instagram inbox.",
  },
  {
    title: "Recover missed calls.",
    body: "The missed call is logged, the text goes out, and their reply comes back to you so you can take the job or appointment.",
  },
  {
    title: "Track what got booked.",
    body: "You can see enquiries captured, how fast the first reply went out, follow-ups sent, and which leads booked — and which haven't yet.",
  },
];

const COMPONENTS = [
  {
    title: "Booking-first website and hosting",
    does: "A mobile-first site built around booking or requesting work, with your services and a clear next step. Free demo first. Starter $300, one time. Hosting $30 a month.",
    who: "Owner-run trades and salons in Southern Ontario that need people to leave a clear request without catching them on a call.",
    span: "bento-12",
    highlight: true,
  },
  {
    title: "Missed-call text-back",
    does: "If you miss a call, the customer gets a text in seconds with a way to continue. Their reply comes back to you.",
    who: "Trades and other local services that take calls while they're on a job, and anyone who loses after-hours leads.",
    kind: "missed-call" as const,
    span: "bento-6",
  },
  {
    title: "Quote estimate you approve",
    does: "Customers can get a rough price range online. You approve it before it goes out.",
    who: "Trades and home-service businesses that spend too long writing the first ballpark, and lose leads while they wait.",
    kind: "instant-quotes" as const,
    span: "bento-6",
  },
  {
    title: "Follow-up and review requests",
    does: "People who didn't book get a follow-up. After a visit, happy customers can get a polite nudge to leave a Google review.",
    who: "Any local business that loses quiet enquiries, including salons, spas, barbers and trades.",
    kind: "review-requests" as const,
    span: "bento-6",
  },
  {
    title: "Booking reminders",
    does: "Clients get a reminder before their appointment, so you're not the one chasing.",
    who: "Salons, spas, barbers, and any trade that books appointments.",
    kind: "booking-reminders" as const,
    span: "bento-6",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="section pb-10 pt-32 md:pt-40">
        <div className="container-x wrap max-w-3xl">
          <p className="eyebrow">How the system works · Southern Ontario</p>
          <MaskedHeading className="mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02]">
            Capture the enquiry. Reply. Follow up. See what got booked.
          </MaskedHeading>
          <Reveal delay={0.1}>
            <p className="section-lede">
              This is the work the system does after someone reaches out. The
              website, missed-call text-back, quote estimate and reminders are
              the parts that do each step — not the thing we&apos;re selling.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/trades/" className="link-plain">
                For trades →
              </Link>
              <Link href="/salons/" className="link-plain">
                For salons →
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <HaloButton href="#claim-demo">Get a free demo</HaloButton>
              <BookLink>Book a 30-minute call →</BookLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x wrap">
          <ol className="bento list-none">
            {SYSTEM_STEPS.map((step, i) => (
              <Reveal
                key={step.title}
                delay={i * 0.05}
                as="li"
                className={i === 4 ? "bento-12" : "bento-6"}
              >
                <SpotlightCard className="h-full p-6 md:p-8">
                  <span className="font-display text-sm font-bold text-[var(--color-lilac)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-2 font-display text-2xl text-[var(--color-text)]">
                    {step.title}
                  </h2>
                  <p className="mt-3 text-[var(--color-muted)]">{step.body}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-3xl text-[var(--color-muted)]">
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
            <h2 className="font-display text-3xl text-[var(--color-text)]">
              The parts that do this
            </h2>
            <p className="section-lede mt-3 max-w-3xl">
              Start with the site and the first step that matches the problem.
              Add more later if you need them. Components beyond the starter are
              priced on a 30-minute call, based on what you actually need.
            </p>
          </Reveal>
          <div className="bento mt-8">
            {COMPONENTS.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05} className={item.span}>
                <SpotlightCard
                  className={`h-full p-6 md:p-8 ${item.highlight ? "compare-card--highlight" : ""}`}
                >
                  <h3 className="font-display text-2xl text-[var(--color-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--color-muted)]">
                    <strong className="text-[var(--color-text)]">
                      What it does.
                    </strong>{" "}
                    {item.does}
                  </p>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    <strong className="text-[var(--color-text)]">
                      Who it&apos;s for.
                    </strong>{" "}
                    {item.who}
                  </p>
                  {"kind" in item && item.kind ? (
                    <AutomationDiagram kind={item.kind} className="mt-4" />
                  ) : null}
                  {item.highlight ? (
                    <>
                      <p className="remy-note mt-5">
                        I asked Adil to write the full list of what&apos;s
                        included, but he&apos;s busy helping clients. Book a
                        30-minute call and he&apos;ll go through it with you. —
                        Remy
                      </p>
                      <p className="mt-5">
                        <Link href="/pricing/" className="link-plain">
                          See pricing →
                        </Link>
                      </p>
                    </>
                  ) : (
                    <p className="mt-3 text-sm font-semibold text-[var(--color-muted)]">
                      Price: Priced on a 30-minute call.
                    </p>
                  )}
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DemoFormSection />
    </>
  );
}
