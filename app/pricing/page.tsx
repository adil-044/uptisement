import type { Metadata } from "next";
import { BookLink } from "@/app/components/BookLink";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { FAQList } from "@/app/components/FAQList";
import { HaloButton } from "@/app/components/HaloButton";
import { MaskedHeading } from "@/app/components/MaskedHeading";
import { RelatedGuides } from "@/app/components/RelatedGuides";
import { Reveal } from "@/app/components/Reveal";
import { SpotlightCard } from "@/app/components/SpotlightCard";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Free demo. Starter $300, one time. Hosting $30 a month. Missed-call text-back, quote estimates, reminders and review asks priced on a 30-minute call. No results-based refund on the starter.",
  alternates: { canonical: "/pricing/" },
};

type PriceRow = {
  title: string;
  body: string | null;
  /** Optional Remy aside, shown after the factual body. */
  remy?: string | null;
  highlight?: boolean;
  span: string;
};

const ROWS: PriceRow[] = [
  {
    title: "Free demo — $0",
    body: "A preview built around your services, with a way for people to book or request work. In your inbox within 24 hours. We will not touch your live site.",
    highlight: true,
    span: "bento-7",
  },
  {
    title: "Starter — $300, one time",
    body: "We put it live for your business after you approve the demo, including two rounds of revisions. A complete site is delivered within 24 hours of you saying yes. There is no results-based refund on the starter, because we are not attaching a target to it.",
    span: "bento-5",
  },
  {
    title: "Hosting — $30/month",
    body: "Keeps the site up (up to 5 pages) and gives you access to manage it. Month to month. Cancel with 30 days' notice.",
    remy: null,
    span: "bento-5",
  },
  {
    title:
      "Missed-call text-back, quote estimates, reminders, and review asks — priced on a 30-minute call",
    body: "Based on what you actually need. Start with one if you want it.",
    span: "bento-7",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="section pb-8 pt-32 md:pt-40">
        <div className="container-x wrap max-w-3xl">
          <p className="eyebrow">Pricing</p>
          <MaskedHeading className="mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02]">
            What it costs. See a preview first.
          </MaskedHeading>
          <Reveal delay={0.1}>
            <p className="section-lede mt-4">
              Prices are the same whether you run a trade or a salon. No hidden
              fees. No results-based refund, because we are not attaching a
              target to the starter.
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
          {ROWS.map((row, i) => (
            <Reveal key={row.title} stagger={i} className={row.span}>
              <SpotlightCard
                className={`h-full ${row.highlight ? "compare-card--highlight" : ""}`}
              >
                <h2 className="font-display text-2xl text-[var(--color-text)] md:text-3xl">
                  {row.title}
                </h2>
                {row.body ? (
                  <p className="mt-4 text-[var(--color-muted)]">{row.body}</p>
                ) : null}
                {row.remy ? <p className="remy-note mt-5">{row.remy}</p> : null}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x wrap max-w-3xl">
          <Reveal>
            <h2 className="font-display text-3xl text-[var(--color-text)]">
              Hosting cancellation
            </h2>
            <p className="section-lede mt-4">
              Applies to websites and ecommerce stores. Month to month — no
              contract.
            </p>
          </Reveal>
          <ul className="mt-6 space-y-4 text-[var(--color-muted)]">
            <li>
              Cancel any time with 30 days&apos; notice by email or text.
            </li>
            <li>
              You keep everything. You own your site and domain, so on
              cancelling we hand over the site files and domain access. For
              stores, that includes an export of products, orders and customer
              data.
            </li>
            <li>
              No partial-month refunds. Hosting runs to the end of the paid
              month, then stops.
            </li>
            <li>
              Missed payments: we send a reminder, the site stays up for a
              14-day grace period, and after that it&apos;s paused (not
              deleted). Paying the balance restores it.
            </li>
            <li>
              Data is kept for 30 days after cancelling, then deleted, so
              there&apos;s time to grab anything.
            </li>
          </ul>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x wrap max-w-3xl">
          <Reveal>
            <h2 className="font-display text-3xl text-[var(--color-text)]">
              FAQ
            </h2>
          </Reveal>
          <div className="mt-6">
            <FAQList
              items={[
                {
                  question: "Is the demo really free?",
                  answer:
                    "Yes. No card, no contract. If you don’t love it, you walk away. We will not touch your live site.",
                },
                {
                  question: "How fast is the demo?",
                  answer:
                    "Your demo arrives within 24 hours of sending the form.",
                },
                {
                  question: "How do I pay, and when?",
                  answer:
                    "We’ll go over payment on a 30-minute call, based on your project.",
                },
                {
                  question: "How long after I say yes until the site is live?",
                  answer:
                    "After you approve the demo, we put the starter live within 24 hours, including two rounds of revisions.",
                },
                {
                  question: "What’s included in the starter?",
                  answer:
                    "It depends on your business. Book a 30-minute call and Adil will walk you through the starting site.",
                },
                {
                  question: "What’s included in hosting?",
                  answer:
                    "Hosting is $30 a month. It covers hosting for a website of up to 5 pages, plus admin access so you can log in and manage your site yourself.",
                },
                {
                  question: "Can I cancel hosting?",
                  answer:
                    "Yes. Hosting is month to month — no contract. Cancel any time with 30 days’ notice by email or text. You keep your site and domain; we hand over the files and access. No partial-month refunds. Full details are in Hosting cancellation above.",
                },
                {
                  question: "Do I own my website?",
                  answer: "Yes. You own your website and your domain.",
                },
                {
                  question: "What happens after I go live?",
                  answer:
                    "You can add missed-call text-back, quote estimates, reminders, or review asks later if you want them. For anything else after launch, book a 30-minute call and we’ll talk it through.",
                },
                {
                  question: "Who is this for?",
                  answer:
                    "Owner-run trades and salons in Southern Ontario. Trades: missed calls and quote requests that never become jobs. Salons and stylists: people who enquire or DM but never book. If you run something else, say so on the form and we’ll tell you honestly if we can help.",
                },
                {
                  question: "Do you guarantee more booked jobs?",
                  answer:
                    "No. We show you enquiries captured, response time, follow-ups, missed calls that got a text, and what got booked. We don’t promise a number, and we don’t refund against a target. There isn’t a results policy to point to yet.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <RelatedGuides
        heading="Before you compare prices"
        intro="Guides to what websites and hosting cost in Canada and what to check before you sign with anyone, including us."
        items={[
          {
            title:
              "What should website hosting and maintenance cost per month in Canada?",
            href: "/blog/website-hosting-maintenance-cost-canada/",
            description:
              "The monthly costs you can't avoid (domain, hosting and SSL), what a maintenance package should include, and red flags.",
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

      <DemoFormSection />
    </>
  );
}
