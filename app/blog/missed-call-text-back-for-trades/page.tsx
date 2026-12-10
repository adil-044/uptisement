import type { Metadata } from "next";
import Link from "next/link";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { FAQList } from "@/app/components/FAQList";
import { JsonLd } from "@/app/components/JsonLd";
import { Reveal } from "@/app/components/Reveal";
import { FOUNDER, PHONE_DISPLAY, PHONE_TEL, SITE_NAME, SITE_URL } from "@/app/lib/config";
import { getPost } from "@/app/lib/posts";

const post = getPost("missed-call-text-back-for-trades")!;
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
    question: "What is missed-call text-back?",
    answer:
      "It's a system that automatically texts anyone whose call you don't answer, from your business number, so they can reply with what they need instead of calling the next company. The reply comes to your phone and you call back when you're free.",
  },
  {
    question: "Is missed-call text-back legal in Canada?",
    answer:
      "A single text replying to someone who just called you is generally treated as a response to their inquiry, which Canada's anti-spam regulations exempt from the consent and unsubscribe rules. Promotions, repeated follow-ups and adding callers to a marketing list are where you need consent. Put your business name in the text and honour STOP. This isn't legal advice.",
  },
  {
    question: "Can my phone do it for free?",
    answer:
      "Partly. iPhone's Respond with Text and Samsung's Quick decline messages let you send a preset text while the phone is ringing, but you have to tap it yourself. If you can't touch the phone on the job, you need an automatic setup.",
  },
  {
    question: "Will the texts get delivered?",
    answer:
      "Usually, but not always. Canadian carriers filter business texts, so keep the message plain, skip link shorteners and test it on phones from different carriers before relying on it.",
  },
  {
    question: "How do I know if missed-call text-back is working?",
    answer:
      "Count missed calls before you start, then track texts sent, replies and jobs booked from those replies for four to six weeks. You have to tag the booked jobs yourself. If replies aren't becoming jobs, change the message or cancel.",
  },
  {
    question: "How much does Uptisement charge for missed-call text-back?",
    answer:
      "It's priced on a 30-minute call, because the setup depends on your phone, carrier and how you book work. The website starter is $300 and hosting is $30 a month, month to month.",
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

export default function MissedCallTextBackForTradesPostPage() {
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
              Missed-call text-back for trades: is it worth it, and is it legal in
              Canada?
            </h1>
            <p className="mt-5 text-sm text-[var(--color-muted)]">
              By Adil Khatri, founder of Uptisement · Published{" "}
              <time dateTime="2026-12-07">December 7, 2026</time>
            </p>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-x wrap max-w-3xl blog-prose">
            <Reveal>
              <p>
                <strong>Short answer:</strong> Missed-call text-back sends an
                automatic text to anyone whose call you don&apos;t answer, so they
                hear from you in seconds instead of moving on to the next company.
                For an owner-run trade that misses calls on the job, it&apos;s often
                worth it, and in Canada a reply to someone who just called you is
                generally treated as a response to their inquiry. It&apos;s not
                worth it if you&apos;re booked out for weeks or someone already
                answers your phone. The only way to know is to count missed calls,
                replies and booked jobs for a few weeks.
              </p>
              <p>
                You&apos;re under a sink, on a roof or driving between jobs, and
                the phone rings. By the time you call back, the homeowner has
                already called someone else. I run Uptisement, and setting up
                missed-call text-back for trades is part of what we do, so I have a
                stake here. Below: how it works, what your phone can already do for
                free, when it isn&apos;t worth it, what Canada&apos;s anti-spam
                rules say, and how to tell whether it&apos;s actually booking jobs.
              </p>
            </Reveal>

            <Reveal>
              <h2>What missed-call text-back actually does</h2>
              <p>
                When a call goes unanswered, a system notices the missed call and
                sends the caller a text from your business number. Something like:
              </p>
              <blockquote>
                &quot;Hi, it&apos;s [your name] from [your business]. Sorry I
                missed you, I&apos;m on a job. Text me what you need and your town,
                and I&apos;ll call you back today.&quot;
              </blockquote>
              <p>
                The caller replies, the reply comes to your phone, and you answer
                when your hands are free. It doesn&apos;t answer the phone for you
                and it doesn&apos;t quote jobs. It keeps the person talking to you
                instead of the next number on Google.
              </p>
              <p>Setups usually work one of two ways:</p>
              <ul>
                <li>
                  <strong>A business number from the text-back service.</strong> You
                  put that number on your website, Google Business Profile and
                  truck, and it rings through to your cell. When you don&apos;t pick
                  up, the service sends the text.
                </li>
                <li>
                  <strong>Forwarding unanswered calls from your existing cell.</strong>{" "}
                  Your carrier&apos;s conditional call forwarding sends calls you
                  don&apos;t answer to the service&apos;s number, which sends the
                  text. Rogers publishes the codes for this on its{" "}
                  <a
                    href="https://www.rogers.com/support/mobility/use-call-forwarding"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    call forwarding support page
                  </a>{" "}
                  (for example, forwarding calls you don&apos;t answer or calls when
                  you&apos;re busy) and notes that conditional forwarding won&apos;t
                  work while voicemail is active. Bell&apos;s{" "}
                  <a
                    href="https://support.bell.ca/mobility/rate_plans_features/how_to_use_call_forwarding_on_my_mobile_phone"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    call forwarding help page
                  </a>{" "}
                  says call forwarding is a paid feature on some plans. Check with
                  your carrier before you change anything, and test it.
                </li>
              </ul>
            </Reveal>

            <Reveal>
              <h2>What your phone can already do for free</h2>
              <p>Before paying for anything, know what&apos;s built in.</p>
              <ul>
                <li>
                  <strong>iPhone:</strong> while a call is ringing you can tap
                  Message and send a preset reply like &quot;On a job, will call
                  you back.&quot; Apple calls this{" "}
                  <a
                    href="https://support.apple.com/guide/iphone/answer-or-decline-incoming-calls-iph3c9947bf/ios"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Respond with Text
                  </a>
                  , and you can edit the presets in your Phone settings. A declined
                  call goes to voicemail.
                </li>
                <li>
                  <strong>Samsung Galaxy:</strong> Quick decline messages do the
                  same thing. You swipe up on the incoming call and pick a message.
                </li>
                <li>
                  <strong>Your voicemail greeting:</strong> tell callers they can
                  text this number or send a request on your website, and give your
                  callback time.
                </li>
              </ul>
              <p>
                The catch: the phone options only work when you can touch the phone
                while it&apos;s ringing. On a ladder or under a furnace, you
                can&apos;t. That gap is the whole reason missed-call text-back
                exists. If you can almost always decline with a text, the free
                option may be all you need.
              </p>
            </Reveal>

            <Reveal>
              <h2>When missed-call text-back isn&apos;t worth it</h2>
              <p>Be honest with yourself here. It probably won&apos;t change much if:</p>
              <ul>
                <li>
                  <strong>You&apos;re booked out for weeks</strong> and you&apos;re
                  already turning work away.
                </li>
                <li>
                  <strong>Most of your calls are repeat customers</strong> who leave
                  a voicemail and wait for you.
                </li>
                <li>
                  <strong>Someone already answers your phone</strong> during the
                  day, and after-hours calls aren&apos;t jobs you want.
                </li>
                <li>
                  <strong>You only miss a call or two a week.</strong>
                </li>
              </ul>
              <p>
                Owners don&apos;t all agree on this either. In an r/Plumbing thread
                about missed and after-hours calls, some owners said they check
                voicemail first thing in the morning and call back, and that if a
                caller moves on, more calls are coming. If that&apos;s your
                business, keep your money.
              </p>
              <p>
                Where it tends to matter is a one- or two-person trade that does
                mostly new-customer work (repairs, installs, quotes), where the
                person calling is also calling two other companies.
              </p>
            </Reveal>

            <Reveal>
              <h2>How much are missed calls costing you? Do your own math</h2>
              <p>
                I&apos;m not going to give you an industry statistic, because your
                numbers are the only ones that matter. Look at your phone&apos;s
                call log for the last two or four weeks and count:
              </p>
              <ol>
                <li>
                  <strong>Missed calls from numbers you don&apos;t know</strong>,
                  not counting spam.
                </li>
                <li>
                  <strong>How many you called back, and how many you reached.</strong>
                </li>
                <li>
                  <strong>Roughly how many of those were real jobs you wanted.</strong>
                </li>
              </ol>
              <p>
                Then: real jobs missed in a month × your average job value. If
                that&apos;s one small job a month, a text-back tool is a
                nice-to-have. If it&apos;s several installs, it pays for itself
                fast. Either way, you now have a starting number to measure against.
              </p>
            </Reveal>

            <Reveal>
              <h2>Is missed-call text-back legal in Canada?</h2>
              <p>
                Short version, and this isn&apos;t legal advice: a single reply to
                someone who just called you is generally fine. Promotions and
                repeated follow-ups are where Canada&apos;s anti-spam law (CASL)
                comes in.
              </p>
              <p>
                CASL normally requires consent, your identity and an unsubscribe
                option in commercial texts. But the regulations under CASL (the{" "}
                <a
                  href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-2013-221/section-3.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Electronic Commerce Protection Regulations, section 3(b)
                </a>
                ) say those rules don&apos;t apply to a message &quot;sent in
                response to a request, inquiry or complaint or is otherwise
                solicited by the person to whom the message is sent.&quot; In my
                reading, someone calling your business is making an inquiry, so a
                text back about their call fits that.
              </p>
              <p>Where it gets risky:</p>
              <ul>
                <li>
                  <strong>Adding a promotion</strong> to the text-back (&quot;10%
                  off duct cleaning this month&quot;).
                </li>
                <li>
                  <strong>A string of automatic follow-ups</strong> days later to
                  people who never replied.
                </li>
                <li>
                  <strong>Adding callers to a marketing list</strong> without asking.
                </li>
              </ul>
              <p>
                The federal government&apos;s{" "}
                <a
                  href="https://www.ised-isde.canada.ca/site/canada-anti-spam-legislation/en/texting-good-client-relations"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  &quot;Texting for good client relations&quot;
                </a>{" "}
                guidance recommends putting your business name in every text and
                respecting &quot;STOP&quot; when someone sends it. Do both even on
                the first reply. It costs you nothing.
              </p>
            </Reveal>

            <Reveal>
              <h2>Will the texts actually arrive?</h2>
              <p>
                Not always, and nobody selling a tool should promise you they will.
                Canadian carriers filter business texts. Twilio, one of the big text
                providers, says in its{" "}
                <a
                  href="https://www.twilio.com/en-us/guidelines/ca/sms"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Canada SMS guidelines
                </a>{" "}
                that mobile carriers &quot;enforce strict filtering&quot; on
                application-to-person messages and recommends short codes or
                verified toll-free numbers for the best delivery. In practice:
              </p>
              <ul>
                <li>
                  <strong>Keep the text plain.</strong> Your name, your business, and
                  a question. No link shorteners.
                </li>
                <li>
                  <strong>Test it on Rogers, Bell and Telus phones</strong> (yours, a
                  family member&apos;s, a friend&apos;s) before you rely on it.
                </li>
                <li>
                  <strong>Check the service&apos;s delivery reports</strong>, if it
                  has them, in the first few weeks.
                </li>
              </ul>
            </Reveal>

            <Reveal>
              <h2>What a good missed-call text says</h2>
              <p>Keep it short and human:</p>
              <ul>
                <li>
                  <strong>Who you are:</strong> your first name and business name.
                </li>
                <li>
                  <strong>Why you missed it:</strong> &quot;on a job&quot; is enough.
                </li>
                <li>
                  <strong>What to send:</strong> what they need and their town, so
                  you can decide if it&apos;s yours before you call.
                </li>
                <li>
                  <strong>When you&apos;ll call back:</strong> &quot;today,&quot;
                  &quot;by 6 p.m.,&quot; or &quot;first thing tomorrow.&quot; Only
                  promise what you&apos;ll actually do.
                </li>
              </ul>
              <p>
                Don&apos;t send a booking link in the first text unless you really
                take bookings online. For most trades, the job is won on the
                callback.
              </p>
            </Reveal>

            <Reveal>
              <h2>How to tell if it&apos;s working</h2>
              <p>
                This is the part most tools skip. Run it for four to six weeks and
                track:
              </p>
              <ul>
                <li>
                  <strong>Missed calls</strong> (from your call log or the
                  service&apos;s log).
                </li>
                <li>
                  <strong>Texts sent</strong> and <strong>replies received</strong>.
                </li>
                <li>
                  <strong>Jobs booked from those replies.</strong> You have to tag
                  these yourself, because no software knows which callback became a
                  job. A note in your calendar or job app works.
                </li>
                <li>
                  <strong>How fast you called back</strong>, on average.
                </li>
              </ul>
              <p>
                Compare it with the call-log count you took before you started. If
                replies are turning into booked jobs you would have lost, keep it.
                If nobody replies, change the text or the timing before you give up
                on it. If you&apos;re still booked out and nothing changed, cancel.
              </p>
            </Reveal>

            <Reveal>
              <h2>The website side</h2>
              <p>
                Text-back fixes calls you miss. Your website has to fix the people
                who never call. That means a tap-to-call number at the top of every
                page and a short request form that reaches your phone right away.
                Our{" "}
                <Link href="/blog/hvac-website-design-checklist/">
                  HVAC website checklist
                </Link>{" "}
                covers that part, and most of it applies to any trade. If most of
                your calls start on Google Maps, see{" "}
                <Link href="/blog/google-business-profile-vs-website/">
                  Google Business Profile vs website
                </Link>{" "}
                for how to check where those enquiries leak.
              </p>
            </Reveal>

            <Reveal>
              <h2>How we set it up at Uptisement</h2>
              <p>
                Missed-call text-back is one of the first things we set up for
                trades. The missed call is logged, the text goes out in seconds, and
                the reply comes back to you so you can take the job. It&apos;s
                priced on a 30-minute call, because the setup depends on your phone,
                carrier and how you book work. See how the whole system works for{" "}
                <Link href="/trades/">trades</Link>, or check{" "}
                <Link href="/pricing/">pricing</Link>: the website starter is $300,
                hosting is $30 a month, and you own your site and domain.
              </p>
              <p>
                What we can&apos;t do is answer your callbacks for you. The system
                gets the reply to you fast; you still have to call back and book the
                job, and tag which ones booked so we can both see if it&apos;s
                working.
              </p>
              <p>
                If you&apos;d like to see it before deciding,{" "}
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
