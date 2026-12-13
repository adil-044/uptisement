import type { Metadata } from "next";
import Link from "next/link";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { FAQList } from "@/app/components/FAQList";
import { JsonLd } from "@/app/components/JsonLd";
import { Reveal } from "@/app/components/Reveal";
import { FOUNDER, PHONE_DISPLAY, PHONE_TEL, SITE_NAME, SITE_URL } from "@/app/lib/config";
import { getPost } from "@/app/lib/posts";

const post = getPost("salon-website-vs-booking-app")!;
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
    question:
      "Do I need a website if I already use a salon booking system like Fresha?",
    answer:
      "Not always. If you're booked out, you answer DMs quickly and most new clients come from referrals, your booking app can be enough. If your tally shows price questions that never book, or marketplace fees on clients who already followed you, a website that sends people to your direct booking link is worth having.",
  },
  {
    question:
      "Does Fresha charge the new-client fee if someone books through my own link?",
    answer:
      "Fresha's pricing page lists direct booking links, Instagram and Facebook bookings as free. Its help article says that until December 31, 2026, the fee may still apply if a new client first discovered your marketplace profile, and that from January 1, 2027 the fee will be based solely on where the client books.",
  },
  {
    question: "How much is Fresha's marketplace fee in Canada?",
    answer:
      "Fresha's pricing page, viewed from Canada, lists a 20% one-time commission on brand-new clients who discover you through the Fresha marketplace, with a minimum fee of CA$6 per client. Returning clients aren't charged. Its help article says higher-value appointments are capped, so check the pricing page for current rates.",
  },
  {
    question: "Can I add a Book Now button to my Instagram profile?",
    answer:
      "Yes, if you have a business or creator account and an account with one of Meta's booking partners, such as Fresha, Appointments by Square, Booksy or Vagaro. Meta says only one action button shows at a time and the feature is being introduced gradually, so it may not be available to you yet.",
  },
  {
    question: "Will a website replace my booking app?",
    answer:
      "No, and it shouldn't. Keep the app for the calendar, reminders and deposits. The website answers the questions people ask before booking and sends them to your direct booking link.",
  },
  {
    question: "How much does Uptisement charge for a salon website?",
    answer:
      "The starter is $300 one time, including two rounds of revisions, and hosting is $30 a month for a site of up to 5 pages, month to month. You own your site and domain. Reminders, review asks and missed-call text-back are priced on a 30-minute call.",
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

export default function SalonWebsiteVsBookingAppPostPage() {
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
              Salon website vs booking app: where your new clients leak before
              they book
            </h1>
            <p className="mt-5 text-sm text-[var(--color-muted)]">
              By Adil Khatri, founder of Uptisement · Published{" "}
              <time dateTime="2026-12-13">December 13, 2026</time>
            </p>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-x wrap max-w-3xl blog-prose">
            <Reveal>
              <p>
                <strong>Short answer:</strong> Keep your booking app. A salon
                website doesn&apos;t replace Fresha, Square or whatever salon
                booking system you use in Canada. It&apos;s worth adding only if
                new clients are leaking somewhere you can see: DMs and &quot;how
                much for…?&quot; questions that never book, or marketplace fees
                on clients who could have booked with you directly. Four weeks
                of counting where each new client came from, and whether they
                booked, will tell you whether you have a leak worth fixing.
              </p>
              <p>
                Most salons already have online booking, so the real question
                isn&apos;t &quot;website or booking app?&quot; It&apos;s this:
                people are finding me, so why aren&apos;t more of them booking,
                and what am I paying for the ones who do? I run Uptisement, and
                we build the booking and follow-up side for owner-run salons in
                Ontario, so I&apos;m not neutral. Here&apos;s how to check where
                your new clients leak, what the marketplace fee costs in your
                own numbers, and when the booking app alone is enough.
              </p>
            </Reveal>

            <Reveal>
              <h2>Where new salon clients leak</h2>
              <p>
                A new client can reach you five ways: an Instagram DM, the Book
                button on your Instagram profile, your booking app&apos;s
                marketplace, Google, or a referral. Each one can fail quietly.
              </p>
              <ol>
                <li>
                  <strong>The DM that waits.</strong> Someone sees a balayage on
                  your feed and DMs &quot;how much for this?&quot; You&apos;re
                  mid-colour, and by the time you reply that night, they&apos;ve
                  booked somewhere that answered first.
                </li>
                <li>
                  <strong>
                    The price question with no answer to point to.
                  </strong>{" "}
                  Colour, extensions and corrective work depend on hair length,
                  history and time, so &quot;it depends&quot; is the honest
                  reply. If there&apos;s nowhere to send people that explains
                  what affects the price, every one of those questions becomes a
                  back-and-forth you have to win in the DMs.
                </li>
                <li>
                  <strong>
                    The Book button that only works for people who already know
                    what they want.
                  </strong>{" "}
                  Meta&apos;s{" "}
                  <a
                    href="https://www.facebook.com/help/instagram/1419650861499317"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    help page on adding an action button
                  </a>{" "}
                  says only one action button can be displayed on your profile
                  at a time, that there&apos;s a limited number of providers, and
                  that the feature is being introduced gradually. Its{" "}
                  <a
                    href="https://help.instagram.com/313280685976255/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    list of action button partners
                  </a>{" "}
                  includes Fresha, Appointments by Square, Booksy and Vagaro,
                  says the feature is only for business and creator accounts,
                  and says you need an existing account with the partner.
                  It&apos;s a good button. It just drops a nervous first-timer
                  straight into a service menu with no answers.
                </li>
                <li>
                  <strong>The marketplace booking you pay for.</strong> A
                  marketplace can bring you clients you&apos;d never have met,
                  at a price covered below. The leak isn&apos;t the fee itself.
                  It&apos;s paying it on clients who were already looking for you
                  by name.
                </li>
                <li>
                  <strong>The Google search with nowhere to land.</strong>{" "}
                  Someone searches for a service near them, finds your profile
                  and wants to know more before booking. Our post on{" "}
                  <Link href="/blog/google-business-profile-vs-website/">
                    Google Business Profile vs website
                  </Link>{" "}
                  covers how to measure what happens there with Google&apos;s
                  free tools, so I won&apos;t repeat it here.
                </li>
              </ol>
              <p>
                Referrals leak least, because the person already trusts you.
                They&apos;re the baseline the other four get compared to.
              </p>
            </Reveal>

            <Reveal>
              <h2>
                What the Fresha marketplace fee costs you, in your own numbers
              </h2>
              <p>
                Fresha is the clearest example because it publishes the rules.
                Its{" "}
                <a
                  href="https://www.fresha.com/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  pricing page</a>, viewed from Canada, lists direct booking links, Facebook
                bookings and Instagram bookings as free. For brand-new clients
                who discover your business through the Fresha marketplace, it
                lists a 20% one-time commission with a minimum fee of CA$6 per
                client. It says no fee ever applies to your returning clients.
              </p>
              <p>
                Fresha&apos;s{" "}
                <a
                  href="https://www.fresha.com/help-center/knowledge-base/billing-and-fees/101357-about-the-marketplace-new-client-fee"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  help article on the marketplace new client fee
                </a>{" "}
                adds detail that matters:
              </p>
              <ul>
                <li>
                  The fee is a percentage of the total service price of the new
                  client&apos;s first appointment, with a minimum for
                  lower-value appointments and a cap for higher-value ones. The
                  pricing page shows the current rates.
                </li>
                <li>
                  Clients already in your client list, including ones you
                  imported, aren&apos;t charged.
                </li>
                <li>
                  <strong>Until December 31, 2026,</strong> the fee may apply
                  when a new client first discovers your marketplace profile and
                  then books through your website, direct links, Instagram or
                  Facebook.
                </li>
                <li>
                  <strong>From January 1, 2027,</strong> Fresha says the fee
                  will be based solely on where a client books, whether or not
                  they found you on the marketplace first.
                </li>
                <li>
                  You can see each fee in your Business Wallet and the monthly
                  total on your Fresha invoices.
                </li>
              </ul>
              <p>
                That January change means the link you send people to matters
                even more next year.
              </p>
              <p>Now the math. Use your own numbers, not mine:</p>
              <ul>
                <li>
                  <strong>Your fee per new marketplace client:</strong> your
                  average first-visit price × 20%, or CA$6 if that&apos;s higher
                  (up to Fresha&apos;s cap). On a first visit under CA$30, the
                  minimum applies.
                </li>
                <li>
                  <strong>Your monthly cost:</strong> that fee × the number of
                  new marketplace clients on last month&apos;s Fresha invoice.
                </li>
                <li>
                  <strong>The part worth asking about:</strong> of those
                  clients, how many told you they found you on Instagram, Google
                  or through a friend? That share is the money you might keep by
                  sending people to your own booking link.
                </li>
              </ul>
              <p>
                If the answer is &quot;almost none, the marketplace really did
                find them,&quot; the fee may be a fair price for new clients,
                especially if they come back. If the answer is &quot;a lot of
                them already followed me,&quot; that&apos;s a leak you can fix.
                This is a way to read your own invoices, not financial advice,
                and other booking apps have their own rules, so check your
                provider&apos;s pricing page.
              </p>
            </Reveal>

            <Reveal>
              <h2>The four-week tally: source to booked</h2>
              <p>
                No app knows which DM turned into a client. You do. For four
                weeks, keep a note on your phone or a sheet at the front desk,
                one line per new-client enquiry: the date, where they came from,
                what they asked, whether you replied within an hour, whether
                they booked, and the first-visit price.
              </p>
              <p>
                Use five sources and stick to them:{" "}
                <strong>Instagram DM</strong>,{" "}
                <strong>Instagram Book button</strong>,{" "}
                <strong>Fresha (or other) marketplace</strong>,{" "}
                <strong>Google</strong>, <strong>Referral</strong>. When someone
                books, ask &quot;How did you hear about us?&quot; and write down
                what they say, even if the app says something else.
              </p>
              <p>Then pull two numbers from the app:</p>
              <ul>
                <li>
                  <strong>Fresha&apos;s own view of the source.</strong> The help
                  article says you can filter your reports by client source and
                  select Fresha Marketplace, and open a client&apos;s &quot;New
                  Fresha Client&quot; label to see how they found you on Fresha.
                </li>
                <li>
                  <strong>The fees charged.</strong> Business Wallet for each
                  fee, or the monthly invoice for the total.
                </li>
              </ul>
              <p>At the end of four weeks, compare:</p>
              <ul>
                <li>
                  <strong>Lots of DMs, few bookings from DMs:</strong> the leak
                  is reply speed or the price question. A page that answers
                  &quot;how much for…?&quot; and a fast next step would help
                  here.
                </li>
                <li>
                  <strong>
                    People booked on the marketplace but told you they found you
                    on Instagram or Google:
                  </strong>{" "}
                  the leak is the link they used. Point every profile and bio at
                  your direct booking link.
                </li>
                <li>
                  <strong>
                    Plenty of Google profile views or clicks, few bookings:
                  </strong>{" "}
                  follow the steps in{" "}
                  <Link href="/blog/google-business-profile-vs-website/">
                    our Business Profile post</Link>.
                </li>
                <li>
                  <strong>
                    Most new clients are referrals and they book:
                  </strong>{" "}
                  you probably don&apos;t have a leak worth paying to fix.
                </li>
              </ul>
              <p>
                That comparison is your answer, and you can run it again after
                you change something to see if the numbers moved.
              </p>
            </Reveal>

            <Reveal>
              <h2>When your salon booking system alone is enough</h2>
              <p>Plenty of salons don&apos;t need a website right now:</p>
              <ul>
                <li>
                  <strong>You&apos;re booked out</strong> and new clients mostly
                  come from referrals and regulars.
                </li>
                <li>
                  <strong>You answer DMs fast,</strong> and your tally shows they
                  turn into bookings.
                </li>
                <li>
                  <strong>
                    Your Instagram Book button and bio link work,
                  </strong>{" "}
                  show real services and times, and go to your direct booking
                  link.
                </li>
                <li>
                  <strong>
                    Your marketplace clients really did find you there,
                  </strong>{" "}
                  come back, and you&apos;re comfortable treating the fee as what
                  new clients cost.
                </li>
                <li>
                  <strong>Your services don&apos;t need explaining:</strong> cuts,
                  fades and blowouts where the price on the menu is the price.
                </li>
              </ul>
              <p>
                If that&apos;s you, keep your money. Square&apos;s{" "}
                <a
                  href="https://squareup.com/ca/en/appointments/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Canadian Appointments pricing page</a>, for example, lists a Free plan at $0 for a single location and
                a Square Online booking website on every plan, so a basic
                booking page doesn&apos;t need a paid plan. Keep your services,
                prices and photos current and your replies quick.
              </p>
            </Reveal>

            <Reveal>
              <h2>When a salon website earns its keep</h2>
              <ul>
                <li>
                  <strong>
                    Your tally shows lots of &quot;how much for…?&quot; DMs
                  </strong>{" "}
                  that never book.
                </li>
                <li>
                  <strong>
                    Your marketplace invoice shows fees on clients
                  </strong>{" "}
                  who say they followed you on Instagram or found you on Google.
                </li>
                <li>
                  <strong>
                    You do colour, extensions or treatments
                  </strong>{" "}
                  where people need to know what affects the price before
                  they&apos;ll commit.
                </li>
                <li>
                  <strong>
                    Your link in bio points to a marketplace page
                  </strong>{" "}
                  instead of your own booking link.
                </li>
              </ul>
            </Reveal>

            <Reveal>
              <h2>What the site has to do</h2>
              <p>
                The site doesn&apos;t replace your booking app. It sits in front
                of it:
              </p>
              <ul>
                <li>
                  <strong>A booking button on the first screen</strong> that goes
                  to your direct booking link, not your marketplace page.
                </li>
                <li>
                  <strong>
                    Services with &quot;from&quot; prices and what changes the
                    price,
                  </strong>{" "}
                  so &quot;how much for…?&quot; gets an answer before anyone has
                  to DM.
                </li>
                <li>
                  <strong>
                    The questions you answer in DMs every week,
                  </strong>{" "}
                  answered once: consultations, patch tests, deposits, how long
                  a colour takes.
                </li>
                <li>
                  <strong>
                    A follow-up for people who enquired but didn&apos;t book,
                  </strong>{" "}
                  so a DM that went quiet gets a clear next step instead of
                  silence.
                </li>
              </ul>
              <p>
                Then run the same four-week tally again to see whether it
                changed anything.
              </p>
            </Reveal>

            <Reveal>
              <h2>How we handle this at Uptisement</h2>
              <p>
                We build the booking-first site and the follow-up around it for
                owner-run salons, stylists, spas and barbers in Southern
                Ontario. Here&apos;s how it works{" "}
                <Link href="/salons/">for salons</Link>. You see a free demo
                first, within 24 hours. If you go ahead, the starter is $300 one
                time, including two rounds of revisions, and goes live within 24
                hours of your approval. Hosting is $30 a month for a site of up
                to 5 pages, with admin access so you can manage it yourself,
                month to month with 30 days&apos; notice to cancel. You own your
                site and domain, which is worth checking with anyone you hire
                (see{" "}
                <Link href="/blog/do-i-own-my-website-and-domain/">
                  do you own your website and domain?</Link>). Reminders, review asks and missed-call text-back are priced
                on a 30-minute call. Full details are on our{" "}
                <Link href="/pricing/">pricing</Link> page.
              </p>
              <p>
                We don&apos;t promise a set number of extra appointments. What
                we show you once it&apos;s live: enquiries captured, time to the
                first response, follow-ups sent to people who didn&apos;t book,
                missed calls that got a text, and booked vs not-yet-booked
                leads. Your part is telling us your services and usual
                availability, replying to people who are ready to book, and
                putting the appointment in your calendar, so we can both see
                whether it&apos;s working.
              </p>
              <p>
                If you want to see what it would look like for your salon
                first, <Link href="/#claim-demo">get a free demo</Link> within
                24 hours or call{" "}
                <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>.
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
