import type { Metadata } from "next";
import Link from "next/link";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { FAQList } from "@/app/components/FAQList";
import { JsonLd } from "@/app/components/JsonLd";
import { Reveal } from "@/app/components/Reveal";
import { FOUNDER, PHONE_DISPLAY, PHONE_TEL, SITE_NAME, SITE_URL } from "@/app/lib/config";
import { getPost } from "@/app/lib/posts";

const post = getPost("google-business-profile-vs-website")!;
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
    question: "Do I need a website if I have a Google Business Profile?",
    answer:
      "Not always. If you're booked out, your calls get answered and your booking button works, the profile alone can be enough. If your profile shows calls and website clicks that aren't turning into booked jobs, or people can't book after hours, a website built to catch those enquiries is worth having.",
  },
  {
    question: "Does Google still offer free websites with a Business Profile?",
    answer:
      "No. Google turned off websites made with Business Profiles on March 5, 2024, redirected visitors to the profile until June 10, 2024, and removed business.site and negocio.site addresses from the website field. The Business Profile itself is still free.",
  },
  {
    question: "Does a website help my Google Maps ranking?",
    answer:
      "Google doesn't promise that. Its local ranking help page says results are mainly based on relevance, distance and prominence, and that prominence is partly based on how many websites link to your business and how many reviews you have. A website's main job is turning Maps visitors into booked work.",
  },
  {
    question: "How can I see how many people clicked through from my Business Profile?",
    answer:
      "Open your profile's Performance report on Google Search to see website clicks, calls, directions and, where available, bookings. To see what those visitors did on your site, add campaign tags to the website link on your profile and check those visits in Google Analytics.",
  },
  {
    question: "Can customers message me or request a quote through my Business Profile?",
    answer:
      "Google ended Business Profile chat on July 31, 2024, and says customers can no longer request quotes through a profile. Where it's available, you can add a text message or WhatsApp option to your profile, but those messages still need a fast reply from you.",
  },
  {
    question: "How much does Uptisement charge for a website?",
    answer:
      "The starter is $300 one time, including two rounds of revisions, and hosting is $30 a month for a site of up to 5 pages, month to month. You own your site and domain. Missed-call text-back, quote estimates, reminders and review asks are priced on a 30-minute call.",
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

export default function GoogleBusinessProfileVsWebsitePostPage() {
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
              Google Business Profile vs website: does a trade or salon need
              both?
            </h1>
            <p className="mt-5 text-sm text-[var(--color-muted)]">
              By Adil Khatri, founder of Uptisement · Published{" "}
              <time dateTime="2026-12-10">December 10, 2026</time>
            </p>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-x wrap max-w-3xl blog-prose">
            <Reveal>
              <p>
                <strong>Short answer:</strong> Keep your Google Business Profile,
                because it&apos;s free and it&apos;s where a lot of local customers
                find you. If your calls get answered, your booking button works and
                you&apos;re already full, the profile alone can be enough. If people
                tap &quot;Website&quot; and land somewhere useless, can&apos;t book
                after hours, or call while you&apos;re on a job, those enquiries leak
                before they become booked work, and the free numbers Google already
                gives you will show which one you are.
              </p>
              <p>
                &quot;Most of my customers find me on Google Maps. Do I even need a
                website?&quot; It&apos;s a fair question, and most of the answers
                online come from people who sell websites. I&apos;m one of them: I
                run Uptisement, and we build the booking and follow-up side for
                Ontario trades and salons. So instead of telling you that you need
                one, here&apos;s how to check for yourself: what the profile can and
                can&apos;t do, where Maps enquiries leak, how to measure each leak
                with free tools, and when the profile alone really is enough.
              </p>
            </Reveal>

            <Reveal>
              <h2>
                What your Business Profile does well, and what it can&apos;t do
              </h2>
              <p>
                Google&apos;s{" "}
                <a
                  href="https://business.google.com/ca-en/business-profile/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Business Profile page
                </a>{" "}
                says creating a profile and listing your business on Google is free.
                It puts your name, phone number, hours, photos and reviews in front
                of people searching on Google Search and Maps, and for a lot of
                trades and salons it&apos;s the first place a new customer sees you.
              </p>
              <p>
                How high you show up isn&apos;t something you can buy. Google&apos;s{" "}
                <a
                  href="https://support.google.com/business/answer/7091"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  local ranking help page
                </a>{" "}
                says there&apos;s no way to request or pay for a better local
                ranking, that local results are mainly based on relevance, distance
                and prominence, and that prominence is partly based on how many
                websites link to your business and how many reviews you have.
              </p>
              <p>What the profile can&apos;t do:</p>
              <ul>
                <li>
                  <strong>Take a request when you can&apos;t answer.</strong> Google
                  turned off Business Profile chat and call history on July 31, 2024,
                  and its{" "}
                  <a
                    href="https://support.google.com/business/answer/14919056"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    help page on the change
                  </a>{" "}
                  says customers can no longer request quotes through a Business
                  Profile. You can add a{" "}
                  <a
                    href="https://support.google.com/business/answer/15013580"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    text message or WhatsApp chat option
                  </a>{" "}
                  where it&apos;s available, but someone still has to answer it.
                </li>
                <li>
                  <strong>
                    Explain each service, the towns you cover, or what a job usually
                    involves.
                  </strong>{" "}
                  A listing has room for a description, photos and hours. It
                  doesn&apos;t have room for the questions people ask before they
                  book.
                </li>
                <li>
                  <strong>Belong to you.</strong> It&apos;s Google&apos;s page, and
                  Google changes the features. The free websites are the clearest
                  example.
                </li>
              </ul>
            </Reveal>

            <Reveal>
              <h2>Google&apos;s free Business Profile websites are gone</h2>
              <p>
                If you&apos;re searching for a free Google Business Profile website,
                Google no longer offers one. Its help page on the change (read from
                the{" "}
                <a
                  href="https://web.archive.org/web/20240327045907/https://support.google.com/business/answer/14368911"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Internet Archive copy saved March 27, 2024
                </a>
                ) said: &quot;As of March 5, 2024, websites made with Google Business
                Profiles are no longer available.&quot; Visitors were redirected to
                the Business Profile only until June 10, 2024. After that, they got a
                &quot;Page not found&quot; error, and addresses ending in
                business.site and negocio.site were removed from the website field on
                profiles.
              </p>
              <p>
                If an old business.site address is still on your truck, your cards or
                another directory, it leads nowhere. Replace it with a page you
                control, or with your phone number.
              </p>
            </Reveal>

            <Reveal>
              <h2>
                Where Google Maps enquiries leak before they become booked jobs
              </h2>
              <p>
                Someone finds you on Maps. They can call, tap Website, ask for
                directions or, if you&apos;ve set it up, book. Each of those can fail
                quietly:
              </p>
              <ol>
                <li>
                  <strong>The call you can&apos;t answer.</strong> You&apos;re on a
                  roof or halfway through a colour. Google counts the tap on Call,
                  not whether you picked up, so the profile looks busy while the
                  caller tries the next name on the list. Our post on{" "}
                  <Link href="/blog/missed-call-text-back-for-trades/">
                    missed-call text-back for trades
                  </Link>{" "}
                  covers what to do about that one.
                </li>
                <li>
                  <strong>The Website tap that lands somewhere useless.</strong> A
                  slow page, a home page that doesn&apos;t say what you do or where,
                  an old business.site address, or a form that goes to an inbox
                  nobody checks. Google&apos;s{" "}
                  <a
                    href="https://support.google.com/business/answer/3038177"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    guidelines for representing your business
                  </a>{" "}
                  say the website you list should represent your business, and you
                  shouldn&apos;t use a URL that redirects people to a different
                  landing page. Our{" "}
                  <Link href="/blog/hvac-website-design-checklist/">
                    HVAC website checklist
                  </Link>{" "}
                  covers what that page needs, and most of it applies to any trade.
                </li>
                <li>
                  <strong>The booking link that&apos;s dead or awkward.</strong> For
                  salons, this is the big one: a Book button that opens an app page
                  with old services, no times showing, or a booking tool you stopped
                  using. If you&apos;re weighing your booking app against a website,
                  see{" "}
                  <Link href="/blog/salon-website-vs-booking-app/">
                    salon website vs booking app</Link>.
                </li>
                <li>
                  <strong>The message nobody answers.</strong> A text from the chat
                  option, an Instagram DM after someone checked your photos, a
                  voicemail asking for a price. If it sits until tomorrow,
                  they&apos;ve often booked somewhere else.
                </li>
                <li>
                  <strong>After hours.</strong> Someone looks you up at 9 p.m. and
                  the only option is to call during business hours. Some will call
                  tomorrow. Some won&apos;t.
                </li>
              </ol>
              <p>
                None of these show up as a problem on your profile. They show up as
                fewer booked jobs than the profile&apos;s numbers suggest.
              </p>
            </Reveal>

            <Reveal>
              <h2>How to measure the leaks with free tools</h2>
              <p>
                You don&apos;t need to buy anything to see where you stand. Give it
                four weeks.
              </p>
              <p>
                <strong>Step 1: Read your Business Profile performance.</strong> On
                Google Search, go to your profile and click Performance, then pick a
                date range. Google&apos;s{" "}
                <a
                  href="https://support.google.com/business/answer/9918094"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  performance help page
                </a>{" "}
                lists calls (taps on the call button), website clicks (clicks on the
                website link on your profile), directions requests, messages, and
                bookings. Bookings are only counted when they&apos;re managed through
                a connected booking provider, and Google&apos;s{" "}
                <a
                  href="https://support.google.com/business/answer/7475773"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  bookings help page
                </a>{" "}
                says performance data isn&apos;t available for custom booking links.
                Only the metrics that apply to your business appear. Write down
                calls, website clicks and bookings for the last month.
              </p>
              <p>
                Two cautions: a call tap isn&apos;t a connected call, and one person
                can tap Call, Website and Directions, so don&apos;t add them up and
                call it customers.
              </p>
              <p>
                <strong>Step 2: Tag the website link on your profile.</strong> Add
                campaign tags to the link so your website&apos;s stats can show which
                visits came from your profile. For example:
              </p>
              <p>
                <code>
                  https://yourbusiness.ca/?utm_source=google&amp;utm_medium=organic&amp;utm_campaign=business-profile
                </code>
              </p>
              <p>
                It&apos;s still your own page, just tagged, so it isn&apos;t a
                redirect. Google Analytics, which Google says is{" "}
                <a
                  href="https://marketingplatform.google.com/about/analytics/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  free of charge
                </a>
                , shows tagged visits in its Traffic acquisition report, as described
                in Google&apos;s{" "}
                <a
                  href="https://support.google.com/analytics/answer/10917952"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  campaign URL help page
                </a>
                . If your site uses a different stats tool, most read the same tags.
                Then check how many of those visits sent a form, tapped to call or
                booked.
              </p>
              <p>
                <strong>Step 3: Count what got booked.</strong> This is the part only
                you can do. For every new enquiry, note where it came from (a call
                from Maps, a website form, the booking app, a text or DM) and whether
                it became a booked job or appointment. A note on your phone or a
                column in your job app is enough. No software knows which callback
                turned into a job.
              </p>
              <p>
                <strong>Step 4: Compare the three.</strong> Look for the biggest gap:
              </p>
              <ul>
                <li>
                  <strong>
                    Lots of call taps, but your call log shows many missed calls from
                    unknown numbers:
                  </strong>{" "}
                  the leak is the phone.
                </li>
                <li>
                  <strong>
                    Lots of website clicks, but almost no forms, calls or bookings
                    from tagged visits:
                  </strong>{" "}
                  the leak is the page.
                </li>
                <li>
                  <strong>
                    Bookings far below what the Book button suggests, or no bookings
                    data at all:
                  </strong>{" "}
                  check that the booking link works on a phone and shows real times.
                </li>
                <li>
                  <strong>Enquiries come in, but few become jobs:</strong> the leak is
                  reply speed and follow-up.
                </li>
              </ul>
              <p>
                That gap is your answer to &quot;do I need a website,&quot; and
                it&apos;s a number you can check again after you change something.
              </p>
            </Reveal>

            <Reveal>
              <h2>When a Business Profile alone is enough</h2>
              <p>
                Say it plainly: plenty of businesses don&apos;t need a website right
                now.
              </p>
              <ul>
                <li>
                  <strong>You&apos;re booked out for weeks</strong> and turning work
                  away, mostly through referrals and repeat customers.
                </li>
                <li>
                  <strong>
                    Your salon is fully booked through a booking app
                  </strong>{" "}
                  that&apos;s connected to your profile, the Book button shows your
                  real services and times, and new clients rarely ask questions before
                  booking.
                </li>
                <li>
                  <strong>Someone answers nearly every call</strong> during the hours
                  people call, and you don&apos;t want after-hours work.
                </li>
                <li>
                  <strong>Your numbers show almost no leak:</strong> few missed calls,
                  few website clicks, and enquiries turning into jobs.
                </li>
              </ul>
              <p>
                If that&apos;s you, keep your money. Keep your hours, services and
                photos current, and ask every customer for reviews the right way:
                Google&apos;s{" "}
                <a
                  href="https://support.google.com/contributionpolicy/answer/7400114"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  review policy
                </a>{" "}
                doesn&apos;t allow offering anything in exchange for a review,
                discouraging negative reviews, or asking only the customers you expect
                to leave good ones. I go through the rules and how to track your asks
                in{" "}
                <Link href="/blog/how-to-get-more-google-reviews/">
                  how to get more Google reviews without breaking Google&apos;s
                  rules
                </Link>
                .
              </p>
            </Reveal>

            <Reveal>
              <h2>When you need both</h2>
              <ul>
                <li>
                  <strong>
                    Website clicks are a big share of your profile&apos;s actions,
                  </strong>{" "}
                  but you can&apos;t tell what happens after the tap, or the tagged
                  visits aren&apos;t turning into requests.
                </li>
                <li>
                  <strong>You miss calls on the job</strong> and many of them are new
                  customers.
                </li>
                <li>
                  <strong>
                    People want to book or request work after hours,
                  </strong>{" "}
                  and right now they can&apos;t.
                </li>
                <li>
                  <strong>
                    You do several services or cover several towns,
                  </strong>{" "}
                  or do quote-based work where people compare two or three companies
                  before calling.
                </li>
                <li>
                  <strong>
                    Your profile&apos;s website field points to a dead business.site
                    address,
                  </strong>{" "}
                  a social page that hasn&apos;t been updated, or nothing.
                </li>
              </ul>
            </Reveal>

            <Reveal>
              <h2>What the website has to do if you build one</h2>
              <p>
                A Maps visitor already knows your name and rating. They tap Website to
                answer a few questions fast: do you do my job, do you cover my town,
                and how do I book or ask for a price right now? So the page needs:
              </p>
              <ul>
                <li>
                  <strong>What you do and where,</strong> on the first screen.
                </li>
                <li>
                  <strong>A tap-to-call number</strong> at the top of every page.
                </li>
                <li>
                  <strong>A way to request work or book after hours</strong> that
                  actually works on a phone.
                </li>
                <li>
                  <strong>A request that reaches your phone right away,</strong> not
                  an inbox you check on Fridays.
                </li>
              </ul>
              <p>
                For trades, that usually means a short request form plus missed-call
                text-back. For salons, a clear booking button on the first screen and
                a follow-up for people who enquired or DMed but didn&apos;t book. A
                brochure that only lists services doesn&apos;t fix any of the leaks
                above.
              </p>
            </Reveal>

            <Reveal>
              <h2>How we handle this at Uptisement</h2>
              <p>
                We build the booking-first site and the follow-up around it for
                owner-run trades and salons in Southern Ontario. See how it works for{" "}
                <Link href="/trades/">trades</Link> and for{" "}
                <Link href="/salons/">salons</Link>. You see a free demo first, within
                24 hours. If you go ahead, the starter is $300 one time, including two
                rounds of revisions, and goes live within 24 hours of your approval.
                Hosting is $30 a month for a site of up to 5 pages, with admin access
                so you can manage it yourself, month to month with 30 days&apos;
                notice to cancel. You own your site and domain. Missed-call text-back,
                quote estimates, reminders and review asks are priced on a 30-minute
                call. Full details are on our{" "}
                <Link href="/pricing/">pricing</Link> page.
              </p>
              <p>
                We don&apos;t promise a number of extra jobs. What we show you once
                it&apos;s live: enquiries captured, time to the first response,
                follow-ups sent, missed calls that got a text, and which leads booked.
                Your part is replying to people who are ready to book and putting the
                job in your calendar, so we can both see whether it&apos;s working.
              </p>
              <p>
                If you want to see what it would look like for your business first,{" "}
                <Link href="/#claim-demo">get a free demo</Link> within 24 hours or
                call <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>.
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
