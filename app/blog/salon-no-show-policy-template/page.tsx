import type { Metadata } from "next";
import Link from "next/link";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { FAQList } from "@/app/components/FAQList";
import { JsonLd } from "@/app/components/JsonLd";
import { Reveal } from "@/app/components/Reveal";
import { FOUNDER, SITE_NAME, SITE_URL } from "@/app/lib/config";
import { getPost } from "@/app/lib/posts";

const post = getPost("salon-no-show-policy-template")!;
const CANONICAL = `/blog/${post.slug}/`;
const CANONICAL_ABS = `${SITE_URL}${CANONICAL}`;
const OG_IMAGE_ABS = `${SITE_URL}${post.ogImage}`;

export const metadata: Metadata = {
  title: {
    absolute: post.title,
  },
  description: post.description,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "article",
    url: CANONICAL_ABS,
    title: post.title,
    description: post.description,
    siteName: SITE_NAME,
    locale: "en_CA",
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified,
    authors: [FOUNDER],
    images: [
      {
        url: OG_IMAGE_ABS,
        width: 1200,
        height: 630,
        alt: post.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: post.title,
    description: post.description,
    images: [OG_IMAGE_ABS],
  },
};

const FAQ_ITEMS = [
  {
    question: "Can a salon charge a no-show fee in Ontario?",
    answer:
      "Yes, provided the fee and cancellation terms are clearly disclosed and agreed to before the appointment is booked. For online bookings over $50 in Ontario, the Consumer Protection Act requires clear pre-checkout disclosure of prices, potential additional charges, and cancellation terms, plus a written copy the client can keep within 15 days. (General information only, not legal advice.)",
  },
  {
    question: "How much notice should a salon cancellation policy require?",
    answer:
      "Most Ontario hair and nail salons use 24 hours for standard cuts, fills and quick services, and 48 hours for multi-hour colour, extensions or spa packages that are harder to refill on short notice. Whichever window you pick, send your first reminder ahead of that cutoff so clients have time to reschedule.",
  },
  {
    question: "Should I take a deposit or hold a card on file?",
    answer:
      "A card hold works well for everyday services because regulars don't feel nickelled upfront, while a deposit (applied to the final bill) makes more sense for long, high-ticket bookings or first-time clients where a no-show wipes out half your day. Either way, show the exact amount and refund/transfer rule before checkout.",
  },
  {
    question: "Will a card-on-file no-show fee survive a chargeback?",
    answer:
      'Only if you can prove the client saw and agreed to the fee before booking. Payment processors like Square ask for clearly stated cancellation/no-show terms, proof of pre-booking acknowledgement (such as an "I agree" checkbox at checkout), and records of your appointment notifications and cancellation communications.',
  },
  {
    question: "Do appointment reminder texts violate CASL in Canada?",
    answer:
      "Purely factual appointment confirmations and reminders (date, time, cancellation window, reschedule link) are different from marketing blasts. To stay out of trouble with Canada's anti-spam law (CASL), keep reminders strictly about the booked visit and don't bundle promotional offers or retail discounts into them unless you have proper consent and an unsubscribe option.",
  },
] as const;

const articleLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.headline,
  description: post.description,
  datePublished: post.datePublished,
  dateModified: post.dateModified,
  author: {
    "@type": "Person",
    name: FOUNDER,
    jobTitle: "Founder",
    url: `${SITE_URL}/about/`,
  },
  publisher: {
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/brand/logo-icon.png`,
    },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": CANONICAL_ABS,
  },
  image: OG_IMAGE_ABS,
  inLanguage: "en-CA",
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: `${SITE_URL}/blog/`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: post.headline,
      item: CANONICAL_ABS,
    },
  ],
};

export default function SalonNoShowPolicyTemplatePostPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd} />

      <article>
        <section className="section pb-8 pt-32 md:pt-40">
          <div className="container-x wrap max-w-3xl">
            <p className="eyebrow">
              <Link href="/blog/" className="link-plain">
                Blog
              </Link>
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.08] text-[var(--color-text)]">
              Salon no-show policy template for Ontario salons (and how to
              enforce it without losing chargebacks)
            </h1>
            <p className="mt-5 text-sm text-[var(--color-muted)]">
              By Adil Khatri, founder of Uptisement · Published{" "}
              <time dateTime="2026-12-24">December 24, 2026</time>
            </p>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-x wrap max-w-3xl blog-prose">
            <Reveal>
              <p>
                <strong>Short answer:</strong> A usable salon no-show policy
                states three things in plain language before the client confirms
                their booking: your notice window (usually 24 or 48 hours), the
                exact fee or deposit rule if they miss or cancel late, and how to
                reschedule in one tap. In Ontario, hiding that policy in an
                Instagram highlight or a confirmation email fails twice — online
                bookings over $50 carry specific pre-checkout disclosure rules,
                and payment processors require proof that the client agreed to
                the fee before booking if they dispute the charge. Pair a short
                visible policy with factual 48-hour and 24-hour reminders that
                include a reschedule link, so clients free up the chair in time
                for someone else instead of forcing an awkward fee conversation.
              </p>
              <p>
                Most salon no-show policy templates online hand you a wall of
                stiff legal-sounding text and stop there. That leaves Ontario
                hair salons, nail salons, barbers and spas with the same
                empty-chair problem: clients either never saw the policy when
                they booked, forgot the appointment, or disputed the no-show
                charge on their credit card and won. I run Uptisement, and we
                build booking flows and reminder setups for Ontario salons, so
                I&apos;m not neutral. Here are the templates you can adapt
                today, the Ontario and payment-processor rules that actually
                matter, and a 4-week way to track whether your empty slots are
                dropping.
              </p>
            </Reveal>

            <Reveal>
              <h2>
                Why a buried salon no-show policy doesn&apos;t protect your
                chair
              </h2>
              <p>
                An empty two-hour balayage or full-set nail slot isn&apos;t just
                a missed appointment — it&apos;s time you turned other clients
                away from and can&apos;t sell back at 2:00 PM on a Saturday.
              </p>
              <p>
                When a salon cancellation and no-show policy fails, it&apos;s
                usually for one of three reasons:
              </p>
              <ul>
                <li>
                  <strong>Clients only see it after they book</strong> (in an
                  Instagram Story highlight, on a sign at the front desk, or at
                  the bottom of a confirmation email). That doesn&apos;t stop
                  forgetfulness, and it doesn&apos;t hold up in a card dispute.
                </li>
                <li>
                  <strong>Rescheduling feels like a chore.</strong> If a client
                  realizes on Thursday night they can&apos;t make Friday
                  morning, and their only option is to call during business
                  hours or send an awkward DM, many of them simply avoid it
                  until it&apos;s too late.
                </li>
                <li>
                  <strong>The policy is only enforced inconsistently.</strong>{" "}
                  Waiving the fee for regulars while charging new clients — or
                  never setting up a deposit or card hold in the first place —
                  turns the policy into decoration.
                </li>
              </ul>
              <p>
                The goal isn&apos;t to collect no-show fees. The goal is to have
                fewer empty chairs, and to get enough notice when plans change
                that you can fill the slot from your waitlist.
              </p>
            </Reveal>

            <Reveal>
              <h2>Copy-paste salon no-show policy templates</h2>
              <p>
                Adapt the notice window, grace period and fee to fit your
                services. Shorter cuts and nail fills usually work with a
                24-hour window; long colour appointments, extensions or
                multi-hour spa packages often need 48 hours and a booking
                deposit.
              </p>

              <h3>
                1. Short version (put this right above the &quot;Confirm
                booking&quot; button)
              </h3>
              <blockquote>
                <strong>Cancellation &amp; no-show policy:</strong> Please give
                us at least [24 / 48] hours&apos; notice to cancel or
                reschedule using the link in your confirmation message.
                Cancellations with less than [24 / 48] hours&apos; notice or
                missed appointments may be charged [50% of the booked service /
                a $XX fee] to the card on file. By confirming this booking, you
                agree to these terms.
              </blockquote>
              <p>
                Keep this short enough to read on a phone screen without
                scrolling, paired with a required &quot;I agree&quot; checkbox
                before the booking goes through.
              </p>

              <h3>
                2. Full salon cancellation and no-show policy (for your booking
                page and website)
              </h3>
              <blockquote>
                <p>
                  <strong>Booking, Cancellation &amp; No-Show Policy</strong>
                </p>
                <p>
                  We reserve your appointment time specifically for you. If your
                  plans change, please reschedule or cancel at least{" "}
                  <strong>[24 / 48] hours</strong> before your start time using
                  the link in your confirmation email or text, or by
                  calling/texting us at <strong>[phone number]</strong>.
                </p>
                <ul>
                  <li>
                    <strong>
                      Late cancellations (under [24 / 48] hours&apos; notice):
                    </strong>{" "}
                    Charged{" "}
                    <strong>[50% of the scheduled service / $XX]</strong> to the
                    card on file (or your booking deposit is forfeited).
                  </li>
                  <li>
                    <strong>No-shows:</strong> If you miss your appointment
                    without notice, we charge{" "}
                    <strong>
                      [50% / 100% of the scheduled service / $XX]
                    </strong>{" "}
                    to the card on file.
                  </li>
                  <li>
                    <strong>Late arrivals:</strong> Please let us know if
                    you&apos;re running behind. Arrivals more than{" "}
                    <strong>[10 / 15] minutes</strong> late may need to be
                    shortened or rescheduled so we stay on time for the next
                    client, and may be treated as a late cancellation.
                  </li>
                  <li>
                    <strong>
                      Deposits (for [colour / extensions / multi-hour
                      services]):
                    </strong>{" "}
                    A <strong>[dollar amount or %]</strong> deposit is collected
                    when you book and applied to your total at checkout.
                    Deposits are refundable or transferable to a new date if you
                    give at least <strong>[24 / 48] hours&apos;</strong> notice.
                  </li>
                  <li>
                    <strong>Emergencies:</strong> If a genuine emergency or
                    illness comes up, reach out as soon as you can so we can
                    work with you.
                  </li>
                </ul>
              </blockquote>

              <h3>3. Factual reminder and missed-appointment text scripts</h3>
              <p>
                Keep reminder texts short and strictly about the appointment
                (more on Canada&apos;s anti-spam rules below).
              </p>
              <p>
                <strong>
                  48-hour reminder (sent before your cancellation window
                  closes):
                </strong>
              </p>
              <blockquote>
                Hi [First name], reminder of your [service] at [Salon name] on
                [Day, Date] at [Time]. Need to move it? Reschedule or cancel
                free up to [24 / 48] hours ahead here: [link].
              </blockquote>
              <p>
                <strong>Missed appointment / no-show follow-up:</strong>
              </p>
              <blockquote>
                Hi [First name], we missed you at [Salon name] for your [Time]
                appointment today. Per the cancellation policy agreed at
                booking, a [fee / deposit] applies for missed appointments. If
                you&apos;d like to rebook, you can pick a new time here: [link].
              </blockquote>
            </Reveal>

            <Reveal>
              <h2>
                Ontario rules to know before charging a deposit or no-show fee
              </h2>
              <p>
                <em>
                  General information only — not legal advice. If you have a
                  specific legal question or high-value dispute, check with an
                  Ontario lawyer.
                </em>
              </p>
              <p>
                Most salon no-show policy guides online are written for US
                salons. If you operate in Ontario, two Canadian rules are worth
                knowing before you turn on deposits, card holds or automated
                reminder texts.
              </p>

              <h3>
                1. Online bookings over $50 (Ontario Consumer Protection Act)
              </h3>
              <p>
                Under Ontario&apos;s rules for online shopping and Internet
                agreements (summarized on{" "}
                <a
                  href="https://www.ontario.ca/page/safe-online-shopping"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ontario.ca&apos;s guide to safe online shopping
                </a>
                ), when a customer completes an online agreement for more than
                $50, the business must clearly disclose key details{" "}
                <strong>before</strong> the customer finishes the transaction.
                Those required disclosures include:
              </p>
              <ul>
                <li>Your business name and contact information</li>
                <li>A fair and accurate description of the service</li>
                <li>
                  An itemized price, including taxes, plus any additional
                  charges that apply or may apply
                </li>
                <li>
                  Payment terms, and your cancellation, return, exchange or
                  refund rights and obligations
                </li>
                <li>
                  The date and where or how the service will be provided, plus
                  any other restrictions or conditions
                </li>
              </ul>
              <p>
                The customer must also get a clear chance to accept, decline or
                correct errors before confirming, and you must send a copy of
                the agreement they can keep (such as a confirmation email)
                within 15 days. Putting your salon deposit policy and no-show
                fee directly on the pre-checkout confirmation screen — not
                hidden on a separate FAQ page — lines up with both Ontario&apos;s
                rules and card-network dispute rules.
              </p>

              <h3>
                2. Appointment reminder texts and Canada&apos;s anti-spam law
                (CASL)
              </h3>
              <p>
                Under Canada&apos;s anti-spam legislation (see the{" "}
                <a
                  href="https://crtc.gc.ca/eng/contact/spam/q23.htm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CRTC&apos;s CASL guidance on commercial electronic messages
                </a>
                ), commercial messages that encourage someone to buy something
                require express or implied consent (such as an existing business
                relationship) and a clear unsubscribe mechanism.
              </p>
              <p>
                The practical takeaway for salons is simple:{" "}
                <strong>
                  keep appointment confirmations and reminders strictly
                  factual.
                </strong>{" "}
                Include the client&apos;s name, service, date, time, your
                cancellation window and a reschedule link. Don&apos;t tack a
                &quot;20% off retail products this week!&quot; promo onto the
                bottom of a reminder text. Mixing promotions into reminders
                turns a transactional appointment notice into a marketing
                message.
              </p>
            </Reveal>

            <Reveal>
              <h2>
                Why card-on-file no-show fees lose chargebacks (and how to avoid
                it)
              </h2>
              <p>
                Plenty of hair and nail salon owners turn on a cancellation
                policy in their booking software, charge their first no-show
                fee, and then get blindsided when the client files a credit-card
                dispute and the processor reverses the charge.
              </p>
              <p>
                Two specific traps show up in Square&apos;s own Canadian
                documentation (other booking processors follow similar
                card-network rules):
              </p>
              <ol>
                <li>
                  <strong>
                    Your policy might not even be showing to clients.
                  </strong>{" "}
                  On Square Appointments Canada&apos;s{" "}
                  <a
                    href="https://squareup.com/help/ca/en/article/5493-set-a-custom-cancellation-policy-with-square-appointments"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    custom cancellation policy setup
                  </a>
                  , the default Free-tier{" "}
                  <strong>&quot;No requirement to book&quot;</strong> setting
                  means clients{" "}
                  <strong>
                    do not see your cancellation policy during booking or in
                    their appointment notifications
                  </strong>
                  . To hold a card in case of a no-show (available on paid
                  Plus/Premium tiers), you have to enable card-on-file no-show
                  protection; Square notes you can charge the fee up to 14 days
                  after the missed appointment, and the card is held for that
                  single appointment unless the client opts in to save it for
                  future visits.
                </li>
                <li>
                  <strong>
                    A posted policy is not enough to win a dispute.
                  </strong>{" "}
                  On Square&apos;s page for{" "}
                  <a
                    href="https://squareup.com/help/article/8561-respond-to-disputes-for-canceled-goods-or-services"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    responding to disputes for cancelled goods or services
                  </a>
                  , the evidence listed under cancelled appointments or
                  reservations requires clearly stated cancellation and no-show
                  fees{" "}
                  <strong>
                    plus proof that the customer acknowledged them before
                    booking
                  </strong>{" "}
                  (such as an &quot;I agree&quot; checkbox at checkout or a
                  signed agreement with the policy on the same page), along with
                  records of all cancellation emails or texts and any written
                  cancellation confirmation.
                </li>
              </ol>
              <p>
                If your booking flow takes requests by Instagram DM or a plain
                contact form with no checkbox and no saved timestamp of
                agreement, you&apos;re relying on goodwill rather than
                enforceable proof. If you&apos;re weighing whether to keep
                everything inside a booking app or connect it to your own site,
                I compared the trade-offs in{" "}
                <Link href="/blog/salon-website-vs-booking-app/">
                  salon website vs booking app
                </Link>
                .
              </p>
            </Reveal>

            <Reveal>
              <h2>
                Preventing the empty chair: reminders, 1-tap rescheduling, and a
                4-week tracker
              </h2>
              <p>
                Even a watertight no-show fee is a fallback. Most missed
                appointments happen because someone forgot, or because
                rescheduling felt inconvenient until the morning of the booking.
              </p>
              <p>
                Three operational habits do the heavy lifting before a fee ever
                comes up:
              </p>
              <ol>
                <li>
                  <strong>
                    Send the first reminder <em>before</em> your cancellation
                    window closes.
                  </strong>{" "}
                  If your window is 24 hours, send a reminder at 48 hours so a
                  client whose week blew up can move their slot guilt-free while
                  you still have two days to refill it. Follow with a brief
                  24-hour reminder.
                </li>
                <li>
                  <strong>
                    Put a 1-tap reschedule link in every reminder.
                  </strong>{" "}
                  Every extra step (calling during salon hours, waiting for a DM
                  reply) increases the odds a client simply ghosts.
                </li>
                <li>
                  <strong>Keep a short waitlist for peak slots.</strong> Thursday
                  evenings and Saturdays are the easiest slots to refill if you
                  get 24 to 48 hours&apos; notice.
                </li>
              </ol>

              <h3>Measure it yourself over 4 weeks (no vendor promises)</h3>
              <p>
                You&apos;ll see booking-app ads claiming reminders cut no-shows
                by a fixed percentage. Ignore generic percentages — every
                salon&apos;s client mix is different, and nobody can guarantee
                your exact number. Track four counts on a simple sheet for two
                weeks before changing your setup, and four weeks after:
              </p>
              <ol>
                <li>
                  <strong>Total booked appointments</strong> that week
                </li>
                <li>
                  <strong>No-shows</strong> (didn&apos;t show, no notice)
                </li>
                <li>
                  <strong>Late cancellations</strong> (inside your 24h or 48h
                  window)
                </li>
                <li>
                  <strong>Cancelled slots you refilled</strong> before the
                  appointment time
                </li>
              </ol>
              <p>
                That tells you in plain numbers whether your policy and
                reminders are actually keeping chairs full, not just generating
                awkward fee conversations. Your contribution matters as much as
                the software: setting a clear notice window, keeping your
                service durations accurate, and following up on waitlist
                openings when a slot frees up.
              </p>
            </Reveal>

            <Reveal>
              <h2>Where Uptisement fits</h2>
              <p>
                If your salon&apos;s bookings are scattered across Instagram
                DMs, phone tags and a booking page that doesn&apos;t show your
                cancellation terms before checkout, that&apos;s the exact leak
                we fix for Ontario salons.
              </p>
              <p>
                At Uptisement, we start with a free personalised preview of your
                site and booking flow within 24 hours. A starter website is $300
                one-time with 2 rounds of revisions, hosting is $30/month for up
                to 5 pages with admin access (cancel with 30 days&apos; notice;
                ecommerce hosting is available too), and you own your site and
                domain — full details are on{" "}
                <Link href="/pricing/">our pricing page</Link>. Automated
                appointment reminders, follow-ups and Google review asks
                (covered in{" "}
                <Link href="/blog/how-to-get-more-google-reviews/">
                  how to get more Google reviews without breaking the rules
                </Link>
                ) are scoped on a 30-minute call so you only pay for what fits
                your booking volume.
              </p>
              <p>
                See{" "}
                <Link href="/salons/">how it works for Ontario salons</Link>, or{" "}
                <Link href="/#claim-demo">claim a free preview</Link> to see
                what your booking and reminder flow could look like before you
                spend anything.
              </p>
            </Reveal>

            <Reveal>
              <h2>FAQ</h2>
              <div className="mt-2">
                <FAQList
                  items={FAQ_ITEMS.map((item) => ({
                    question: item.question,
                    answer: item.answer,
                  }))}
                />
              </div>
            </Reveal>
          </div>
        </section>
      </article>

      <DemoFormSection />
    </>
  );
}
