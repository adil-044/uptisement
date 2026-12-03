import type { Metadata } from "next";
import {
  CompareMatrix,
  type CompareRow,
} from "@/app/components/CompareMatrix";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { MaskedHeading } from "@/app/components/MaskedHeading";
import { Reveal } from "@/app/components/Reveal";
import { SpotlightCard } from "@/app/components/SpotlightCard";

export const metadata: Metadata = {
  title: {
    absolute: "Compare Uptisement | DIY, agencies and freelancers",
  },
  description:
    "Compare a lost-enquiry system for Ontario trades and salons with DIY, a generic agency package, or a freelancer who hands over a site and leaves. Free demo first. From $300.",
  alternates: { canonical: "/compare/" },
};

const ROWS: CompareRow[] = [
  {
    criterion: "Price",
    group: "cost",
    uptisement:
      "Free demo. Starter $300, one time. Hosting $30/month. Missed-call text-back, quote estimates, reminders and review asks priced on a 30-minute call.",
    diy: "You pay the platform. Plans and add-ons vary.",
    agency:
      "Typically a much larger project fee, sometimes plus a monthly retainer. Varies.",
    freelancer: "Varies widely.",
  },
  {
    criterion: "Time to launch",
    group: "time",
    uptisement:
      "A free demo within 24 hours. After you approve it, the starter goes live within 24 hours, including two rounds of revisions.",
    diy: "You build it yourself. It takes as long as you spend on it.",
    agency: "Varies, often weeks or more.",
    freelancer: "Varies.",
  },
  {
    criterion: "Free demo first",
    group: "time",
    uptisement:
      "Yes. A personalised preview built around your services, free, within 24 hours. We will not touch your live site.",
    diy: "No. You set it up yourself.",
    agency:
      "Uncommon. You usually get a proposal or a discovery call, not a preview of your site.",
    freelancer: "Uncommon. Varies.",
  },
  {
    criterion: "Built around lost enquiries",
    group: "ownership",
    uptisement:
      "Yes. Capture the enquiry, reply, follow up, and see what got booked. The website and automations are the parts that do that.",
    diy: "Possible, if you set up booking, follow-up and tracking yourself.",
    agency: "Varies. Often sold as a website package or a marketing retainer.",
    freelancer: "Often a site handoff. Follow-up and tracking usually left to you.",
  },
  {
    criterion: "Missed-call text-back, quotes, reminders",
    group: "ownership",
    uptisement:
      "Available. Missed-call text-back, quote estimates, follow-up, review asks and booking reminders, priced on a 30-minute call.",
    diy: "You add them yourself, or buy platform add-ons.",
    agency: "Varies. Sometimes part of a larger package.",
    freelancer: "Varies.",
  },
  {
    criterion: "Who does the work",
    group: "ownership",
    uptisement: "Uptisement sets it up for you. You work directly with Adil.",
    diy: "You build it yourself.",
    agency: "A team.",
    freelancer: "One freelancer.",
  },
  {
    criterion: "Support",
    group: "other",
    uptisement: "You work directly with Adil.",
    diy: "Platform help articles and platform support, not someone who already knows your business.",
    agency: "Varies. Often tied to a retainer.",
    freelancer: "Varies. Often winds down when the project ends.",
  },
  {
    criterion: "Promised results",
    group: "other",
    uptisement:
      "None. We track enquiries, response time, follow-ups, missed-call texts and what got booked. No promised target, and no results-based refund.",
    diy: "Depends on what you build and measure.",
    agency: "Varies. Some packages promise lifts; ask how they're measured.",
    freelancer: "Usually none after handoff.",
  },
];

const NOT_FIT = [
  "If you enjoy building and want to design the site yourself, a DIY builder is a better match.",
  "If you need a large custom web app, a national brand campaign, or a big in-house team around you, a larger agency is a better match.",
  "If you already have a freelancer or agency you trust for a wider scope of work, you may not need us.",
  "If you need a live website tomorrow, we can’t promise that. We can send a demo within 24 hours. Going live happens after you approve it.",
];

export default function ComparePage() {
  return (
    <>
      <section className="section pb-8 pt-40 md:pt-48">
        <div className="container-x wrap max-w-3xl">
          <p className="eyebrow">Compare us</p>
          <MaskedHeading className="mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02]">
            How we compare.
          </MaskedHeading>
          <Reveal delay={0.1}>
            <p className="section-lede">
              You can chase lost enquiries yourself, hire a generic agency
              package, or work with a freelancer who hands over a site and
              leaves. Uptisement is a fourth option: a system that captures the
              enquiry, replies fast, follows up people who didn&apos;t book, and
              shows you what became a job or appointment — with a free demo
              first.
            </p>
            <p className="mt-4 text-[var(--color-muted)]">
              This is a straight comparison. No named local companies, and no
              made-up numbers for anyone else.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x wrap">
          <CompareMatrix rows={ROWS} />
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x wrap max-w-3xl">
          <Reveal>
            <h2 className="font-display text-3xl text-[var(--color-text)] md:text-4xl">
              When we’re not the right fit
            </h2>
            <p className="mt-3 text-[var(--color-muted)]">
              We’re not the right fit for everyone, and that’s fine.
            </p>
          </Reveal>
          <div className="bento mt-8">
            {NOT_FIT.map((line, i) => (
              <Reveal key={line} delay={i * 0.05} className="bento-6">
                <SpotlightCard className="h-full">
                  <p className="text-[var(--color-muted)]">{line}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <p className="mt-8 text-[var(--color-text)]">
              If you just need fewer lost enquiries for a trade or salon, and
              maybe one follow-up step later, we&apos;re built for that. The
              free demo is the easiest way to see if it feels right.
            </p>
          </Reveal>
        </div>
      </section>

      <DemoFormSection headline="See a preview for your business." />
    </>
  );
}
