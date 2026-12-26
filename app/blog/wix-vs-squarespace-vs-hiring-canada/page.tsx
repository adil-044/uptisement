import type { Metadata } from "next";
import Link from "next/link";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { FAQList } from "@/app/components/FAQList";
import { JsonLd } from "@/app/components/JsonLd";
import { Reveal } from "@/app/components/Reveal";
import { FOUNDER, SITE_NAME, SITE_URL } from "@/app/lib/config";
import { getPost } from "@/app/lib/posts";

const post = getPost("wix-vs-squarespace-vs-hiring-canada")!;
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
    question: "Is Wix or Squarespace cheaper in Canada in 2026?",
    answer:
      "For a basic brochure site without online booking, Squarespace Basic (CA$21/mo billed annually or CA$30/mo monthly, with applicable VAT/GST noted as included where required) is straightforward to budget in CAD. Wix's Light plan is listed at US$17/mo annual reference before tax, with final CAD pricing shown at checkout. Once you need online booking and payments, Wix Core (US$29/mo reference, before tax) includes scheduling inside one plan, whereas Squarespace requires adding Acuity Scheduling separately (starting at US$16/mo annual or US$20/mo monthly, before tax).",
  },
  {
    question:
      "Does Squarespace include appointment booking for salons or trades?",
    answer:
      "No. A Squarespace website subscription covers the website itself, while appointment booking runs through Acuity Scheduling as a separate USD subscription (Starter at US$16/mo annual for 1 calendar; Standard at US$27/mo annual for up to 6 calendars, before tax). You can also link out from a Squarespace button to an external booking tool you already pay for.",
  },
  {
    question: "Can I move my Wix or Squarespace website to another host later?",
    answer:
      "With Wix, no—Wix's Help Center states that a Wix site must remain hosted and operated on Wix's servers, though you can transfer your domain away. With Squarespace, you can export a partial .xml file containing basic pages, text, and images, but design settings, custom CSS, and calendar or store pages do not export, so moving still means rebuilding the layout.",
  },
  {
    question:
      "Is Wix or Squarespace better for local Google rankings (SEO)?",
    answer:
      "Both Wix and Squarespace let you edit page titles, meta descriptions, headings, clean URLs, and image alt text, so neither platform automatically outranks the other. For an Ontario trade or salon, local rankings depend far more on clear service and location pages, a complete Google Business Profile, consistent business details, real customer reviews, and a fast mobile page that answers what the buyer actually searched.",
  },
  {
    question:
      "When is it worth paying someone instead of using Wix or Squarespace?",
    answer:
      "Paying someone makes sense when your time is worth more on billable jobs than spent troubleshooting a builder, when you need enquiry capture (clear quote forms, booking links, or missed-call follow-up) wired cleanly from day one, or when you want to own your site files and domain without platform lock-in.",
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

export default function WixVsSquarespaceVsHiringCanadaPostPage() {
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
              Wix vs Squarespace vs Hiring Someone: What Actually Works for
              Canadian Service Businesses
            </h1>
            <p className="mt-5 text-sm text-[var(--color-muted)]">
              By Adil Khatri, founder of Uptisement · Published{" "}
              <time dateTime="2026-12-26">December 26, 2026</time>
            </p>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-x wrap max-w-3xl blog-prose">
            <Reveal>
              <p>
                <strong>Short answer:</strong> If you have time to build and
                maintain your own site and only need a simple brochure, Wix or
                Squarespace can get you online for a modest monthly subscription.
                If you run an Ontario trade or salon business where the real job
                of the site is turning local searches and enquiries into booked
                appointments—and you do not want to spend weekends wiring up
                booking tools or get locked into a host you cannot export
                from—hiring someone to build an enquiry-to-booking setup is
                usually the cleaner path.
              </p>
              <p>
                When people search for the{" "}
                <strong>best website builder for small business in Canada</strong>
                , the top comparisons focus on template counts and drag-and-drop
                editors. For a plumber, HVAC tech, electrician, or salon owner,
                that misses the expensive part of the decision: how much total
                money you pay once booking and payments are included, how many of
                your own hours disappear into setup, and whether you actually own
                a site you can take with you if you ever leave.
              </p>
            </Reveal>

            <Reveal>
              <h2>Real 2026 Canadian costs side by side</h2>
              <p>
                Comparing{" "}
                <strong>website builder for small business cost</strong> fairly
                means looking at the plan that actually lets a service business
                take bookings or payments—not just the lowest entry tier. All
                figures below come from each provider&apos;s published pricing
                pages checked in December 2026.
              </p>
              <div
                className="blog-table-wrap"
                role="region"
                aria-label="Real 2026 Canadian costs side by side"
                tabIndex={0}
              >
                <table className="legal-table">
                  <thead>
                    <tr>
                      <th scope="col">Option</th>
                      <th scope="col">Published pricing (Dec 2026)</th>
                      <th scope="col">Booking / scheduling included?</th>
                      <th scope="col">Site portability if you leave</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>Squarespace</strong>
                      </td>
                      <td>
                        CA$21/mo annual (CA$252/yr) or CA$30/mo monthly on Basic;
                        Core CA$32/mo annual (CA$45/mo monthly); Plus CA$46/mo
                        annual (CA$59/mo monthly); Advanced CA$109/mo annual
                        (CA$139/mo monthly). Squarespace notes prices include
                        applicable VAT/GST where required by region.
                      </td>
                      <td>
                        <strong>No.</strong> Acuity Scheduling is a separate USD
                        subscription: Starter US$16/mo annual (US$20/mo monthly,
                        1 calendar) or Standard US$27/mo annual (US$34/mo
                        monthly, up to 6 calendars), before applicable taxes.
                      </td>
                      <td>
                        Partial{" "}
                        <code>.xml</code> export (layout pages, one blog page,
                        text and image blocks). Design settings, custom CSS, and
                        calendar/store pages do not export.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Wix</strong>
                      </td>
                      <td>
                        Published on wix.com/plans in USD for reference only
                        (annual billing, before tax): Free $0 (Wix-branded, no
                        custom domain), Light US$17/mo, Core US$29/mo, Business
                        US$39/mo, Business Elite US$159/mo. Verify your exact CAD
                        total at checkout.
                      </td>
                      <td>
                        <strong>Core tier and up.</strong> Light does not list
                        &quot;Accept payments&quot; or &quot;Scheduling and
                        services&quot;; Core (US$29/mo reference) adds both.
                      </td>
                      <td>
                        <strong>No.</strong> Wix states your site must stay
                        hosted and operated on Wix&apos;s servers. You can move
                        your domain, not the site.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Freelancer or agency</strong>
                      </td>
                      <td>
                        Varies widely by scope; see our{" "}
                        <Link href="/blog/website-cost-small-business-ontario/">
                          Ontario small business website cost breakdown
                        </Link>{" "}
                        and{" "}
                        <Link href="/blog/website-hosting-maintenance-cost-canada/">
                          Canadian hosting and maintenance cost guide
                        </Link>
                        .
                      </td>
                      <td>Depends on the quote and tools chosen.</td>
                      <td>
                        Depends on your contract and platform—check before
                        paying.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Uptisement</strong>
                      </td>
                      <td>
                        Free personalised demo in 24 hours (no card, no
                        contract). Starter: $300 CAD one-time (live within 24
                        hours of demo approval, 2 rounds of revisions). Hosting:
                        $30 CAD/month for up to 5 pages + admin access
                        (ecommerce hosting available).
                      </td>
                      <td>
                        Core site and enquiry intake included; add-on
                        enquiry-capture systems (missed-call text-back, quote
                        estimates, reminders, review asks) are priced on a
                        30-minute call.
                      </td>
                      <td>
                        <strong>Yes.</strong> You own your site and domain.
                        Cancel with 30 days&apos; notice and receive your site
                        files and domain access.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>
                A quick note on Wix website cost in Canada and Canadian taxes
              </h3>
              <p>
                On{" "}
                <a
                  href="https://www.wix.com/plans"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Wix&apos;s pricing page
                </a>
                , Wix explicitly notes:{" "}
                <em>
                  &quot;Prices and currency vary by location. USD prices
                  displayed for reference only. Displayed prices are for yearly
                  subscriptions, paid in full at the time of purchase... Prices
                  do not include applicable taxes, which are determined according
                  to your billing address.&quot;
                </em>{" "}
                Always check the final CAD total on Wix&apos;s checkout screen
                before paying rather than relying on third-party conversion
                tables.
              </p>
              <p>
                According to{" "}
                <a
                  href="https://support.wix.com/en/article/about-tax-in-canada"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Wix&apos;s Canadian tax documentation
                </a>
                , Wix collects GST/HST/PST/QST depending on your province, and
                GST/HST-registered Canadian businesses can enter their GST/HST
                number in payment details for a tax exemption (BC PST still
                applies).
              </p>

              <h3>
                Squarespace pricing in Canada plus the Acuity Scheduling add-on
              </h3>
              <p>
                <a
                  href="https://www.squarespace.com/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Squarespace&apos;s published Canadian pricing
                </a>{" "}
                is listed directly in CAD (starting at CA$21/mo billed annually
                or CA$30/mo billed monthly for Basic, and CA$32/mo annual or
                CA$45/mo monthly for Core).
              </p>
              <p>
                The catch for salons and appointment-based service businesses is
                that a Squarespace website plan does not include{" "}
                <a
                  href="https://acuityscheduling.com/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Acuity Scheduling
                </a>
                . Acuity is billed separately in USD—starting at US$16/mo annual
                (US$20/mo monthly) for Starter (1 calendar) and US$27/mo annual
                (US$34/mo monthly) for Standard (up to 6 calendars)—before
                applicable taxes. If you have multiple stylists or techs and need
                online booking inside Squarespace, add that second subscription
                into your real monthly budget.
              </p>
            </Reveal>

            <Reveal>
              <h2>Where DIY builders quietly stall local service businesses</h2>
              <p>
                When comparing{" "}
                <strong>Squarespace vs Wix for small business</strong>, the
                editor is rarely what breaks down. Three operational gaps usually
                cost service owners more than the monthly plan:
              </p>
              <ol>
                <li>
                  <strong>
                    Booking and payments sit on higher tiers or separate bills.
                  </strong>{" "}
                  On Wix, you have to step up from Light (US$17/mo reference) to
                  Core (US$29/mo reference) to get &quot;Accept payments&quot;
                  and &quot;Scheduling and services.&quot; On Squarespace, you
                  pay for the site plan in CAD and Acuity Scheduling separately
                  in USD.
                </li>
                <li>
                  <strong>
                    A template does not follow up on missed enquiries.
                  </strong>{" "}
                  Neither Wix nor Squarespace automatically texts back a
                  homeowner when you miss a call on a ladder, chases an unbooked
                  salon DM, or runs a consistent Google review ask after a
                  completed job. You still have to choose, connect, and maintain
                  those workflows yourself.
                </li>
                <li>
                  <strong>Owner hours have a real cost.</strong> Even with a
                  clean template, someone still has to write clear service
                  descriptions, list service areas and hours, resize real job or
                  salon photos, connect DNS records, set up forms, and test
                  everything on a phone. Every weekend spent wrestling with
                  layout blocks is a weekend not spent on billable work or
                  resting.
                </li>
              </ol>
            </Reveal>

            <Reveal>
              <h2>Ownership and lock-in: what happens if you leave?</h2>
              <p>
                Before you build on any platform, check what happens if you
                outgrow it in a year. We cover the full ownership checklist in{" "}
                <Link href="/blog/do-i-own-my-website-and-domain/">
                  Do I own my website and domain?
                </Link>
                , and the two big builders are clear in their own help docs:
              </p>
              <ul>
                <li>
                  <strong>Wix:</strong> In its Help Center article on{" "}
                  <a
                    href="https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    exporting or embedding a Wix site elsewhere
                  </a>
                  , Wix states:{" "}
                  <em>
                    &quot;In order for your site to work properly, it needs to be
                    hosted and operated on Wix&apos;s servers.&quot;
                  </em>{" "}
                  You can keep your domain with another registrar or{" "}
                  <a
                    href="https://support.wix.com/en/article/transferring-your-wix-domain-away-from-wix-2477749"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    transfer a Wix domain away
                  </a>
                  , but if you leave Wix, you rebuild the site from scratch.
                </li>
                <li>
                  <strong>Squarespace:</strong>{" "}
                  <a
                    href="https://support.squarespace.com/hc/en-us/articles/206566687-Exporting-your-site"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Squarespace&apos;s export guide
                  </a>{" "}
                  explains that exporting produces a WordPress-formatted{" "}
                  <code>.xml</code> file covering layout pages, one blog page,
                  text blocks, and image blocks. Style settings, custom CSS,
                  page-specific headers and footers, store/calendar/portfolio
                  pages, product/audio/video blocks, and drafts do not export
                  (products export separately as a <code>.csv</code>).
                </li>
                <li>
                  <strong>Uptisement:</strong> You own your site and your domain
                  from day one. Under the terms on our{" "}
                  <Link href="/pricing/">pricing page</Link>, you can cancel any
                  time with 30 days&apos; notice by email or text, and we hand
                  over your site files and domain access (plus product, order,
                  and customer exports for stores). There are no partial-month
                  refunds, there is a 14-day grace period on missed payments, and
                  data is kept for 30 days after cancelling.
                </li>
              </ul>
            </Reveal>

            <Reveal>
              <h2>Which option fits your business?</h2>
              <p>
                There is no single winner for every Canadian small business. Use
                this filter to pick cleanly:
              </p>
              <ul>
                <li>
                  <strong>Pick Squarespace if</strong> you want a structured,
                  clean-looking brochure or portfolio site, you have the time to
                  write and maintain it yourself, you prefer billing in CAD for
                  the website plan, and you either do not need online scheduling
                  or are fine paying separately for Acuity or linking out to your
                  existing booking app.
                </li>
                <li>
                  <strong>Pick Wix if</strong> you want an all-in-one DIY
                  dashboard with scheduling and payments inside the same platform
                  (on Core or higher), you enjoy editing layouts yourself, and
                  you are comfortable staying hosted on Wix long-term.
                </li>
                <li>
                  <strong>
                    Pick a built-for-you enquiry system (or Uptisement) if
                  </strong>{" "}
                  you run a trade business or salon where missed calls, slow
                  replies, and clunky booking flows cost you real jobs, you want
                  your site live fast without spending your own evenings building
                  it, and you want to own your site files and domain outright.
                  You can see how the full options stack up on our{" "}
                  <Link href="/compare/">compare page</Link>, or look
                  specifically at how we structure setups for{" "}
                  <Link href="/trades/">Ontario trades</Link> and{" "}
                  <Link href="/salons/">Ontario salons</Link>.
                </li>
              </ul>
            </Reveal>

            <Reveal>
              <h2>
                How to measure whether your choice worked (a 30-day check)
              </h2>
              <p>
                No website builder—and no agency—can guarantee a specific
                percentage jump in bookings. Results depend on your market, your
                pricing, and how fast you respond when someone reaches out.
                Whichever path you choose, judge it with two plain numbers over
                your first 30 days live:
              </p>
              <ol>
                <li>
                  <strong>Enquiries and booked jobs per week:</strong> Keep a
                  simple tally (a notebook or spreadsheet works) of phone calls,
                  form submissions, and online bookings that came through the
                  site each week, and how many turned into paid work.
                </li>
                <li>
                  <strong>Owner hours spent:</strong> Track how many hours you
                  spent building, fixing, or updating the site in that 30-day
                  window.
                </li>
              </ol>
              <p>
                On every path—Wix, Squarespace, or hiring someone—your side of
                the bargain stays the same: real photos of your work or space, an
                accurate list of services, hours, and service areas, and fast
                replies when a customer reaches out.
              </p>
            </Reveal>

            <Reveal>
              <h2>Frequently asked questions</h2>
              <div className="mt-2">
                <FAQList
                  items={FAQ_ITEMS.map((item) => ({
                    question: item.question,
                    answer: item.answer,
                  }))}
                />
              </div>
            </Reveal>

            <Reveal>
              <h2>
                Want to see what your site could look like before paying
                anything?
              </h2>
              <p>
                If you want to compare a DIY builder against a done-for-you setup
                without risking a dollar, request a{" "}
                <Link href="/#claim-demo">free personalised demo</Link>. We
                build it within 24 hours with no card, no contract, and without
                touching your current live site—if you like it, the $300 Starter
                puts it live within 24 hours of approval with two rounds of
                revisions, and $30/month covers hosting for up to 5 pages plus
                admin access.
              </p>
            </Reveal>
          </div>
        </section>
      </article>

      <DemoFormSection />
    </>
  );
}
