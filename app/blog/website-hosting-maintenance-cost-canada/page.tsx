import type { Metadata } from "next";
import Link from "next/link";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { FAQList } from "@/app/components/FAQList";
import { JsonLd } from "@/app/components/JsonLd";
import { Reveal } from "@/app/components/Reveal";
import { FOUNDER, PHONE_DISPLAY, PHONE_TEL, SITE_NAME, SITE_URL } from "@/app/lib/config";
import { getPost } from "@/app/lib/posts";

const post = getPost("website-hosting-maintenance-cost-canada")!;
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
    question: "How much does a website cost per month in Canada?",
    answer:
      "For a simple small-business site, the unavoidable costs (domain, hosting and SSL) can be as low as about $11 to $30 a month based on published Canadian prices. Business email, booking tools and maintenance plans add to that. Basic professional care plans typically run about $100 to $250 a month.",
  },
  {
    question: "How much does it cost to maintain a website for a small business?",
    answer:
      "It depends on how the site is built. A builder site that you edit yourself can need little beyond the subscription. A WordPress site with plugins needs regular updates, and Canadian guides put basic care plans at about $100 to $250 a month, or about $75 to $150 an hour for one-off work.",
  },
  {
    question: "What should website hosting cost in Canada?",
    answer:
      "Published Canadian shared hosting starts at about $5 to $10 a month, and one Ontario agency puts basic hosting at about $10 to $30 a month. Site-builder plans include hosting, for example Squarespace Basic at CA$21 a month billed yearly. SSL should be included at no extra charge.",
  },
  {
    question: "Is a monthly website maintenance fee worth it?",
    answer:
      "It can be, if the fee comes with a written list of work, like updates, backups, monitoring and some edit time, and the site brings you leads. If you can edit your own site and your platform handles updates, you may only need hosting.",
  },
  {
    question: "What should a monthly website maintenance package include?",
    answer:
      "At minimum: hosting with SSL, backups you could restore, software updates, a check that the site is up, regular tests of your contact and booking forms, and a stated amount of edit time with a turnaround. Ask for a short monthly note saying what was checked, fixed and changed.",
  },
  {
    question:
      "Can a website maintenance package guarantee more customers or a higher Google ranking?",
    answer:
      "No. Maintenance keeps the site working, so enquiries can reach you, but jobs and bookings also depend on your prices, reviews and how fast you reply. Google's own guidance says no one can guarantee a #1 ranking on Google.",
  },
  {
    question: "What does Uptisement hosting include?",
    answer:
      "Hosting is $30 a month for a website of up to 5 pages, plus admin access so you can manage your site yourself. It's month to month with no contract, you can cancel with 30 days' notice, and you keep your site and domain.",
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

export default function WebsiteHostingMaintenanceCanadaPostPage() {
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
              What should website hosting and maintenance cost per month in Canada?
            </h1>
            <p className="mt-5 text-sm text-[var(--color-muted)]">
              By Adil Khatri, founder of Uptisement · Published{" "}
              <time dateTime="2026-11-29">November 29, 2026</time>
              {" "}· Updated{" "}
              <time dateTime="2026-12-09">December 9, 2026</time>
            </p>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-x wrap max-w-3xl blog-prose">
            <Reveal>
              <p>
                <strong>Short answer:</strong> For a simple small-business site in Canada, the costs you can&apos;t avoid (domain, hosting and SSL) can be as low as about $11 to $30 a month, going by prices Canadian hosts and site builders publish. Professional maintenance plans are a separate, optional layer: Canadian guides put basic care plans at roughly $100 to $250 a month. Whatever you pay, the monthly fee should come with a written list of what it covers, and you should own your domain and site.
              </p>
              <p>
                The website cost per month in Canada is the number most quotes skip past, yet it&apos;s the bill you keep paying for years. I run Uptisement, so I have a stake here too. Below is every recurring cost line by line, what a monthly website maintenance package should include and how to tell if it&apos;s doing its job, the red flags, and the questions to ask first. If you want the one-time build price instead, I covered that in{" "}
                <Link href="/blog/website-cost-small-business-ontario/">
                  how much a website costs for a small business in Ontario
                </Link>
                .
              </p>
            </Reveal>

            <Reveal>
              <h2>Website cost per month in Canada, line by line</h2>
              <p>
                These are published prices I read in November 2026 from Canadian registrars, hosts, platforms and maintenance providers. They are typical figures, not quotes. Some include tax and some don&apos;t, so check before you compare.
              </p>
              <div className="blog-table-wrap" role="region" aria-label="Website cost per month in Canada" tabIndex={0}>
                <table className="legal-table">
                  <thead>
                    <tr>
                      <th scope="col">Cost</th>
                      <th scope="col">What it is</th>
                      <th scope="col">Typical published price</th>
                      <th scope="col">Do you need it?</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Domain renewal</td>
                      <td>Your web address (.ca or .com)</td>
                      <td>About $12–$20 a year (roughly $1–$2 a month)</td>
                      <td>Yes</td>
                    </tr>
                    <tr>
                      <td>Hosting</td>
                      <td>The server your site lives on</td>
                      <td>Shared hosting from about $5–$10 a month; site-builder plans from CA$21 a month billed yearly</td>
                      <td>Yes</td>
                    </tr>
                    <tr>
                      <td>SSL certificate</td>
                      <td>The padlock and https://</td>
                      <td>Free with most reputable hosts</td>
                      <td>Yes, but it shouldn&apos;t cost extra</td>
                    </tr>
                    <tr>
                      <td>Business email</td>
                      <td>you@yourbusiness.ca</td>
                      <td>Google Workspace Business Starter: CA$9.20 per user a month</td>
                      <td>Optional, but common</td>
                    </tr>
                    <tr>
                      <td>Booking and plugins</td>
                      <td>Booking software, premium plugins, apps</td>
                      <td>Booking tools from $0 to about $85 a month per location; plugin licences vary</td>
                      <td>Depends on your site</td>
                    </tr>
                    <tr>
                      <td>Maintenance and updates</td>
                      <td>Software updates, backups, monitoring</td>
                      <td>Basic care plans about $100–$250 a month</td>
                      <td>Optional, depends on the site</td>
                    </tr>
                    <tr>
                      <td>Edits and changes</td>
                      <td>New prices, hours, photos, staff</td>
                      <td>About $75–$150 an hour when billed hourly</td>
                      <td>As needed</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                The first three rows are the floor. Most of the gap between a $30 bill and a $300 bill lives in the last three.
              </p>
            </Reveal>

            <Reveal>
              <h2>Each recurring cost, explained</h2>

              <h3>Domain renewal</h3>
              <p>
                Your domain renews every year. Canadian registrar CanSpace lists .ca domains from $11.99 a year, and its 2026 cost guide puts a .ca renewal at $12.99 a year and a .com at around $19.99. Rebel.ca shows .ca at $11.99 for the first year. First-year prices are often promotional, so always check the renewal price.
              </p>
              <p>
                The bigger issue is whose name the domain is in. Register it in your own name and keep the login. Whoever holds it holds your web address and usually your email. Here&apos;s{" "}
                <Link href="/blog/do-i-own-my-website-and-domain/">
                  how to check whether you own your website and domain
                </Link>
                .
              </p>

              <h3>Hosting</h3>
              <p>
                Hosting is where your site&apos;s files live. A basic site for a plumber or a salon doesn&apos;t need much. CanSpace lists shared hosting from $4.99 a month. Fat Dog Media, an Ontario agency, puts basic hosting at about $10 to $30 a month.
              </p>
              <p>
                On a site builder, the plan is your hosting. Squarespace&apos;s official price list shows its Basic plan at CA$21 a month billed yearly (CA$30 paid monthly) and Core at CA$32 a month billed yearly (CA$45 monthly). If you sell online, Shopify&apos;s Canadian pricing page lists Basic at $49 CAD a month paid monthly, or $37 a month paid yearly, before card processing fees.
              </p>

              <h3>SSL certificate</h3>
              <p>
                SSL is what puts the padlock in the browser. Let&apos;s Encrypt, a nonprofit certificate authority, issues certificates for free, and most reputable hosts include one. CanSpace notes some hosts still charge $50 to $150 a year for it. For a normal business site, a separate SSL fee is worth questioning.
              </p>

              <h3>Business email</h3>
              <p>
                An address at your own domain looks more established on a quote than a Gmail address. Google Workspace&apos;s Canadian pricing page lists Business Starter at CA$9.20 per user a month, before tax. Remember it&apos;s per person: three staff inboxes cost three times as much.
              </p>

              <h3>Booking tools and plugins</h3>
              <p>
                This line grows quietly. For appointment businesses, Square Appointments&apos; Canadian page lists a free plan, Plus at $35 a month per location and Premium at $85. Fresha lists CA$29.95 a month for one-person businesses, or CA$19.95 per bookable team member a month for teams, plus payment fees. On WordPress, CanSpace puts premium plugin licences at about $20 to $200 a year each.
              </p>
              <p>
                If you already pay for a booking tool, your website shouldn&apos;t charge you again for booking. It should send people straight to the tool you use.
              </p>

              <h3>Maintenance and updates</h3>
              <p>
                Maintenance means software updates, backups, watching for downtime and fixing what breaks. Canadian Webmaster&apos;s 2026 guide puts basic care plans at about $100 to $250 a month, business plans at $250 to $500, and online-store plans at $500 to $800 or more. A Mississauga provider, Cressoft, publishes plans at $100, $200 and $350 a month.
              </p>
              <p>
                A WordPress site with lots of plugins needs regular updates. Squarespace, Wix and Shopify update their own software, so there&apos;s less to maintain.
              </p>

              <h3>Edits and changes</h3>
              <p>
                New prices, holiday hours, a new stylist. Some plans include edit time. Otherwise it&apos;s billed by the hour: Canadian Webmaster says around $75 to $150 an hour is common, and Growth Boss, an Ontario agency, gives the same range. If you can log in and change your own hours and prices, this line can be close to zero.
              </p>
            </Reveal>

            <Reveal>
              <h2>What a monthly &quot;hosting and maintenance&quot; fee should actually cover</h2>
              <p>
                &quot;Hosting,&quot; &quot;maintenance&quot; and &quot;care plan&quot; can mean very different things, so judge the list, not the label. A fair monthly fee should state in writing:
              </p>
              <ul>
                <li>
                  <strong>Hosting</strong> for your site, with SSL included.
                </li>
                <li>
                  <strong>Backups</strong>, how often they run, and whether they&apos;re stored off the server.
                </li>
                <li>
                  <strong>Updates and fixes:</strong> who updates the software, and who fixes it if something breaks.
                </li>
                <li>
                  <strong>Monitoring:</strong> whether anyone checks that the site and your contact or booking form still work.
                </li>
                <li>
                  <strong>Edits:</strong> how many hours or changes are included each month, and the rate for extra work.
                </li>
                <li>
                  <strong>Response time</strong> when the site is down.
                </li>
                <li>
                  <strong>Cancellation terms:</strong> notice period, and what you get when you leave.
                </li>
              </ul>
              <p>
                One Ontario extra: under the AODA, businesses and non-profits with 50 or more employees must make public websites meet WCAG 2.0 Level AA. Most small trades and salons are below that size, but it&apos;s still worth asking whether new pages are checked.
              </p>
            </Reveal>

            <Reveal>
              <h2>
                What a monthly website maintenance package should include (and
                what you should get for it)
              </h2>
              <p>
                A list of tasks is only half the answer. For a trade or a salon,
                the website has one job: turn people who find you into calls,
                quote requests and bookings. So a monthly website maintenance
                package is worth paying for when each item on it protects that
                job, and you can check it.
              </p>
              <p>
                Here&apos;s what to expect, what it should get you, how to check
                it, and what you have to do on your side.
              </p>
              <ol>
                <li>
                  <strong>
                    Your contact form, quote form and booking link are tested.
                  </strong>
                  <ul>
                    <li>
                      <strong>What you get:</strong> enquiries that actually
                      reach you. A form that quietly stops sending, or a booking
                      button that points to an old link, costs you work and you
                      never find out.
                    </li>
                    <li>
                      <strong>How to check:</strong> once a month, send a test
                      enquiry yourself from your phone and confirm it lands
                      where it should. Ask your provider to tell you when they
                      last tested each form and booking link.
                    </li>
                    <li>
                      <strong>Your part:</strong> tell them where enquiries
                      should go (which email, which phone), and tell them when
                      you change booking tools, so the button points to the
                      right place.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>
                    The phone number works as a tap-to-call button on a phone.
                  </strong>
                  <ul>
                    <li>
                      <strong>What you get:</strong> fewer missed calls from
                      people who found you on their phone and couldn&apos;t
                      reach you in one tap.
                    </li>
                    <li>
                      <strong>How to check:</strong> open your site on your own
                      phone, tap the number, and make sure it dials the right
                      line.
                    </li>
                    <li>
                      <strong>Your part:</strong> when someone calls, ask
                      &quot;how did you hear about us?&quot; and jot it down.
                      That&apos;s the simplest way to know whether calls come
                      from the website.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>
                    Hours, prices, services and service areas stay current.
                  </strong>
                  <ul>
                    <li>
                      <strong>What you get:</strong> fewer wasted calls about
                      work you don&apos;t do or towns you don&apos;t cover, and
                      fewer people turning up on the wrong day.
                    </li>
                    <li>
                      <strong>How to check:</strong> every page should match
                      what you&apos;d say on the phone today. Ask how quickly
                      changes are made after you send them, and get that
                      turnaround in writing.
                    </li>
                    <li>
                      <strong>Your part:</strong> send changes when they happen
                      (new price, holiday hours, a new stylist, a town
                      you&apos;ve stopped covering), or make them yourself if
                      you have admin access.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>The site stays up and loads on a phone.</strong>
                  <ul>
                    <li>
                      <strong>What you get:</strong> people can reach you at
                      the moment they&apos;re looking, which is often from a
                      phone on mobile data.
                    </li>
                    <li>
                      <strong>How to check:</strong> ask whether anyone is told
                      when the site goes down, and whether they&apos;ll tell you
                      how long it was down. Now and then, open the site on your
                      phone with Wi-Fi off.
                    </li>
                    <li>
                      <strong>Your part:</strong> tell your provider straight
                      away if a customer says the site isn&apos;t loading.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Backups you could actually restore.</strong>
                  <ul>
                    <li>
                      <strong>What you get:</strong> a bad update or a mistake
                      doesn&apos;t take your site offline for days.
                    </li>
                    <li>
                      <strong>How to check:</strong> ask how often backups run,
                      where they&apos;re kept, and when a restore was last
                      tested.
                    </li>
                    <li>
                      <strong>Your part:</strong> nothing, apart from asking
                      the question before you sign.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>A short monthly note in plain words.</strong>
                  <ul>
                    <li>
                      <strong>What you get:</strong> you know what you paid
                      for. It should say what was checked, what was fixed, what
                      changed, and how many form enquiries and booking clicks
                      came through, if those are tracked.
                    </li>
                    <li>
                      <strong>How to check:</strong> if there&apos;s no note,
                      ask for one. If the provider can&apos;t tell you what they
                      did this month, that&apos;s the answer.
                    </li>
                    <li>
                      <strong>Your part:</strong> add what only you know: how
                      many of those enquiries became booked jobs or
                      appointments. That&apos;s the number that tells you if the
                      site pays for itself.
                    </li>
                  </ul>
                </li>
              </ol>
              <p>
                If you&apos;d like to see how often people find you on Google
                and click through,{" "}
                <a
                  href="https://support.google.com/webmasters/answer/9128668"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Search Console
                </a>{" "}
                is a free Google service that shows the searches your site
                appears for. Your provider can set it up in your name so you
                keep access.
              </p>

              <h3>What a maintenance package can&apos;t honestly promise</h3>
              <p>
                A maintenance package keeps the site working. It can&apos;t
                promise a set number of jobs or bookings, because those also
                depend on your prices, your reviews, how fast you reply and your
                area. Be careful with anyone who guarantees rankings:{" "}
                <a
                  href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google&apos;s own guide to hiring an SEO
                </a>{" "}
                says no one can guarantee a #1 ranking on Google.
              </p>

              <h3>How this works with Uptisement</h3>
              <p>
                Our $30 a month is listed as hosting for a site of up to 5 pages
                plus admin access, so you can change your own hours, prices and
                photos. It&apos;s month to month, you can cancel with 30
                days&apos; notice, and you own your site and domain. We host
                online stores too. If you want more than hosting after launch,
                such as missed-call text-back, reminders or review asks, those
                are priced on a 30-minute call, so you&apos;ll know what&apos;s
                included before you pay. Details are on our{" "}
                <Link href="/pricing/">pricing page</Link>.
              </p>
            </Reveal>

            <Reveal>
              <h2>Red flags in a monthly website fee</h2>
              <ul>
                <li>
                  <strong>No written list of what&apos;s included.</strong> If nobody can tell you what you pay for each month, ask before you sign.
                </li>
                <li>
                  <strong>The domain is in their name.</strong> It should be in yours.
                </li>
                <li>
                  <strong>You can&apos;t leave with your site.</strong> If cancelling means losing your website, you&apos;re renting it, not owning it.
                </li>
                <li>
                  <strong>Paying twice.</strong> Paying a developer for &quot;hosting&quot; on top of a Squarespace or Shopify subscription that already includes it, or paying for backups your host already runs.
                </li>
                <li>
                  <strong>A separate SSL charge</strong> on an ordinary business site.
                </li>
                <li>
                  <strong>Long contracts for a simple site.</strong> A five-page site for a trade or salon rarely needs a multi-year commitment.
                </li>
                <li>
                  <strong>&quot;Low upfront, high monthly&quot; with no end date.</strong> Work out the total over three years and compare it with paying for the build upfront.
                </li>
              </ul>
              <p>
                On Reddit, an HVAC owner quoted $180 a month for &quot;maintenance and hosting&quot; asked what happens if he cancels. Another owner paying $60 a month was told to check whether he actually owns his site. Those are the right questions.
              </p>
            </Reveal>

            <Reveal>
              <h2>Questions to ask before you agree to a monthly fee</h2>
              <ol>
                <li>What exactly does the monthly fee cover, in writing?</li>
                <li>Is my domain registered in my name, and do I have the login?</li>
                <li>Can I edit my own text, prices and hours?</li>
                <li>How many edits are included, and what do extra edits cost?</li>
                <li>Is there a contract, and what&apos;s the notice period to cancel?</li>
                <li>When I cancel, do I get my site files and domain access?</li>
                <li>Are prices before or after HST?</li>
              </ol>
            </Reveal>

            <Reveal>
              <h2>What Uptisement&apos;s $30 a month covers</h2>
              <p>
                Here&apos;s what our <Link href="/pricing/">pricing page</Link> says:
              </p>
              <ul>
                <li>
                  <strong>$30 a month</strong> covers hosting for a website of up to 5 pages, plus admin access so you can log in and manage your site yourself.
                </li>
                <li>
                  <strong>Month to month, no contract.</strong> Cancel any time with 30 days&apos; notice by email or text.
                </li>
                <li>
                  <strong>You own your site and domain.</strong> When you cancel, we hand over the site files and domain access. For online stores, that includes an export of products, orders and customer data.
                </li>
                <li>
                  <strong>No partial-month refunds.</strong> Hosting runs to the end of the paid month, then stops.
                </li>
                <li>
                  <strong>Missed payments</strong> get a reminder and a 14-day grace period. After that the site is paused, not deleted, and paying the balance restores it.
                </li>
                <li>
                  <strong>Data is kept for 30 days</strong> after cancelling, then deleted.
                </li>
              </ul>
              <p>
                We host online stores too. For store hosting, or anything else after launch, book a 30-minute call. The $30 is listed as hosting plus admin access, so if you use a paid booking tool or business email, budget for those on their own. To see how this stacks up against DIY builders, agencies and freelancers, see our <Link href="/compare/">comparison page</Link>.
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

            <Reveal>
              <h2>See your site before you pay</h2>
              <p>
                If you run a <Link href="/trades/">trade business</Link> or a{" "}
                <Link href="/salons/">salon, spa or barbershop</Link> in Ontario, the simplest way to judge what you&apos;d get is to see it.{" "}
                <Link href="/#claim-demo">Claim a free demo</Link> and get a personalised preview of your website within 24 hours, or call{" "}
                <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>.
              </p>
            </Reveal>
          </div>
        </section>
      </article>

      <DemoFormSection />
    </>
  );
}
