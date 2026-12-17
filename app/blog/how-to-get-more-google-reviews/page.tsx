import type { Metadata } from "next";
import Link from "next/link";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { FAQList } from "@/app/components/FAQList";
import { JsonLd } from "@/app/components/JsonLd";
import { Reveal } from "@/app/components/Reveal";
import { FOUNDER, SITE_NAME, SITE_URL } from "@/app/lib/config";
import { getPost } from "@/app/lib/posts";

const post = getPost("how-to-get-more-google-reviews")!;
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
      "Can I offer a discount, freebie or prize draw for a Google review?",
    answer:
      "No. Google's policy doesn't allow incentives \"such as payment, discounts, free goods and/or services\" in exchange for a review. That includes small discounts on a next visit and draws for reviewers.",
  },
  {
    question:
      "Is it OK to only ask customers who seem happy, or who score us 8 or higher?",
    answer:
      "No. Google doesn't allow businesses to \"selectively solicit positive reviews from customers.\" You can ask for private feedback, but every customer should get the same Google review link.",
  },
  {
    question:
      "Can my staff, my partner or my family leave us a Google review?",
    answer:
      "No. Google treats employment and family relationships as a conflict of interest. In Canada, the Competition Bureau says employees must disclose their connection to the business and should avoid star ratings when that disclosure can't be shown.",
  },
  {
    question: "Where do I find my Google review link or QR code?",
    answer:
      "In your Business Profile, go to Read reviews, then Get more reviews, and copy the link. You can save the QR code from a computer browser.",
  },
  {
    question:
      "Can I ask customers to mention the service, the town or my stylist's name?",
    answer:
      "No. Google says businesses should not request specific content, including content that names a staff member. For service businesses, Google may ask reviewers to choose the service themselves.",
  },
  {
    question: "Do more Google reviews help me show up in Google Maps?",
    answer:
      "They can. Google lists review count as part of prominence, one of the main factors in local results, along with relevance and distance. Nobody can guarantee a ranking.",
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

export default function HowToGetMoreGoogleReviewsPostPage() {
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
              How to get more Google reviews without breaking Google&apos;s
              rules (for Ontario trades and salons)
            </h1>
            <p className="mt-5 text-sm text-[var(--color-muted)]">
              By Adil Khatri, founder of Uptisement · Published{" "}
              <time dateTime="2026-12-17">December 17, 2026</time>
            </p>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-x wrap max-w-3xl blog-prose">
            <Reveal>
              <p>
                <strong>Short answer:</strong> Ask every customer the same way,
                at the moment the work is done (the furnace is running, or the
                client has seen the finished cut), and send Google&apos;s own
                review link the same day. Don&apos;t offer anything for a
                review, don&apos;t ask only the happy ones, don&apos;t give
                staff review targets or tell customers what to write, and
                don&apos;t let staff or family review you. Then count, each
                week, how many finished jobs got asked and how many reviews
                actually showed up, so you know the ask is really happening.
              </p>
              <p>
                Most advice on how to get more Google reviews stops at
                &quot;just ask.&quot; That part is true, but it skips two things
                an Ontario trade or salon owner actually runs into: the ask
                quietly stops happening on busy days, and a lot of popular
                review tactics break Google&apos;s written policy. Some also run
                into Canada&apos;s Competition Bureau. I run Uptisement, and we
                set up review asks for trades and salons as part of their
                booking and follow-up, so I&apos;m not neutral. Here&apos;s what
                Google allows, what it doesn&apos;t, and how to check your own
                numbers.
              </p>
            </Reveal>

            <Reveal>
              <h2>Why reviews decide who gets the call</h2>
              <p>
                When someone in Brantford searches &quot;furnace repair near
                me&quot; or &quot;balayage near me,&quot; they usually see three
                businesses on a map before they see any website. Google&apos;s
                own page on{" "}
                <a
                  href="https://support.google.com/business/answer/7091"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  how local results are ranked
                </a>{" "}
                says results are mainly based on relevance, distance and
                prominence, and that prominence is &quot;based on info like how
                many websites link to your business and how many reviews you
                have. More reviews and positive ratings can help your
                business&apos;s local ranking.&quot; The same page says
                &quot;there&apos;s no way to request or pay for a better local
                ranking on Google.&quot;
              </p>
              <p>
                So reviews help twice: they&apos;re part of whether you show up,
                and they&apos;re what the person compares once you do. If
                you&apos;re still working out whether your Business Profile is
                doing enough on its own, I covered that in{" "}
                <Link href="/blog/google-business-profile-vs-website/">
                  Google Business Profile vs website
                </Link>
                .
              </p>
              <p>
                What reviews can&apos;t do is guarantee a ranking or a number of
                calls. Distance and relevance still matter, and nobody outside
                Google can promise a position.
              </p>
            </Reveal>

            <Reveal>
              <h2>Why happy customers don&apos;t leave reviews</h2>
              <p>Usually it&apos;s not that they didn&apos;t like the work. It&apos;s one of these:</p>
              <ul>
                <li>
                  <strong>Nobody asked.</strong> The job ran late, the next
                  client was waiting, and the ask depended on someone
                  remembering.
                </li>
                <li>
                  <strong>They were asked, but with no link.</strong> &quot;Find
                  us on Google&quot; is a chore. Most people mean to and never
                  do.
                </li>
                <li>
                  <strong>They said yes and forgot.</strong> One home-service
                  owner on Reddit put it plainly: &quot;A lot of people say they
                  will leave a Google review, but they don&apos;t!&quot;
                </li>
              </ul>
              <p>
                The business problem underneath is that reviews depend on memory
                at the end of a busy day. Fix that, and the rest is mostly
                getting out of the customer&apos;s way.
              </p>
            </Reveal>

            <Reveal>
              <h2>Step 1: Get your Google review link and QR code</h2>
              <p>
                Google&apos;s help page on{" "}
                <a
                  href="https://support.google.com/business/answer/3474122"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  tips to get more reviews
                </a>{" "}
                gives the steps. From your Business Profile, go to{" "}
                <strong>Read reviews</strong>, then{" "}
                <strong>Get more reviews</strong>, and copy the link. The QR
                code can be saved from a computer browser (right-click it and
                choose &quot;Save image as…&quot;).
              </p>
              <p>Put the link where the customer already is:</p>
              <ul>
                <li>the invoice or receipt,</li>
                <li>
                  the thank-you text or email after the job or visit,
                </li>
                <li>
                  a small sign at the salon front desk or on the counter, not in
                  the client&apos;s face while they&apos;re still in the chair.
                </li>
              </ul>
              <p>
                Google&apos;s page also says you can send review requests through
                email, WhatsApp or a Facebook post.
              </p>
            </Reveal>

            <Reveal>
              <h2>Step 2: Ask at the right moment, the same way every time</h2>
              <p>
                <strong>Trades:</strong> ask in person at the walkthrough, when
                the customer can see the work (the heat is on, the leak is
                gone). Then send a text with the link from the truck, to the
                number they booked with, the same day.
              </p>
              <p>
                <strong>Salons:</strong> ask at checkout or as the client is
                leaving, when they&apos;ve seen the result in the mirror. Then
                send a short text with the link that day. Don&apos;t hand them
                your phone or a tablet to review on the spot.
              </p>
              <p>
                My suggestion, not a Google rule: one ask plus at most one
                reminder a few days later, then stop.
              </p>
              <p>Keep the wording short and neutral:</p>
              <blockquote>
                &quot;Thanks for having us out today. If you have a minute, a
                Google review helps other people in Brantford find us: [link].
                Either way, thanks for choosing us.&quot;
              </blockquote>
              <blockquote>
                &quot;Thanks for coming in today! If you&apos;d like to leave us
                a Google review, here&apos;s the link: [link].&quot;
              </blockquote>
              <p>
                Notice what&apos;s not in there: no &quot;5 stars,&quot; no
                &quot;mention the water heater,&quot; no &quot;mention Jess.&quot;
              </p>
            </Reveal>

            <Reveal>
              <h2>
                What Google doesn&apos;t allow (and the common advice that
                breaks it)
              </h2>
              <p>
                These quotes are from Google&apos;s{" "}
                <a
                  href="https://support.google.com/contributionpolicy/answer/7400114"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Maps user-generated content policy
                </a>
                , which applies to Business Profile reviews.
              </p>
              <ol>
                <li>
                  <strong>Incentives, including small ones.</strong> Google
                  doesn&apos;t allow businesses to &quot;offer incentives –
                  such as payment, discounts, free goods and/or services - in
                  exchange for posting any review.&quot; That covers &quot;10%
                  off your next visit,&quot; a free add-on, and monthly prize
                  draws for reviewers.
                </li>
                <li>
                  <strong>Asking only the happy ones.</strong> Merchants must
                  not &quot;discourage or prohibit negative reviews, or
                  selectively solicit positive reviews from customers.&quot; A
                  common habit is to have customers rate you 1 to 10 and only
                  send the Google link to the 8s, 9s and 10s. Under that
                  wording, that&apos;s selective asking. Software that only
                  sends the link to customers it thinks will be happy has the
                  same problem. Asking for private feedback is fine, as long as
                  every customer still gets the Google link.
                </li>
                <li>
                  <strong>Telling people what to write.</strong> Google says
                  merchants should not &quot;request that specific content be
                  included.&quot; Trade guides that suggest asking customers to
                  mention the service and the town (&quot;water heater in
                  [town]&quot;) run straight into this.
                </li>
                <li>
                  <strong>Staff targets and &quot;mention my name.&quot;</strong>{" "}
                  Google names &quot;merchants requesting that staff solicit a
                  certain number of reviews&quot; and requests for reviews
                  &quot;that include specific content, including content that
                  identifies a staff member.&quot; So no review quotas or
                  contests for staff, and no &quot;mention [stylist] in your
                  review.&quot;
                </li>
                <li>
                  <strong>Pressure on the premises.</strong> Merchants
                  &quot;should not require or pressure users to leave ratings or
                  write reviews while on the premises.&quot; Asking in person is
                  fine. Holding out a QR code so the client reviews you
                  &quot;before they stand up&quot; is the kind of pressure to
                  avoid.
                </li>
                <li>
                  <strong>Staff, owners, family and competitors.</strong> Google
                  treats &quot;current or former employment&quot; and
                  &quot;familial relationships&quot; as a conflict of interest,
                  and doesn&apos;t allow posting on a competitor&apos;s listing
                  to undermine it.
                </li>
              </ol>
              <p>
                What Google does allow: businesses may &quot;solicit or
                encourage the posting of content that does represent a genuine
                experience, without offering incentives to do so or attempting
                to influence the rating or the contents of the review.&quot;
              </p>
              <p>
                The cost of getting it wrong: Google&apos;s page on{" "}
                <a
                  href="https://support.google.com/business/answer/14114287"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Business Profile restrictions
                </a>{" "}
                lists penalties including not being able to receive new reviews
                for a set time, existing reviews being unpublished for a set
                time, and a warning shown to customers that fake reviews were
                removed.
              </p>
              <p>
                One thing that looks like content-steering but isn&apos;t: when
                someone reviews a service business, Google{" "}
                <a
                  href="https://support.google.com/business/answer/3474050"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  may ask them to choose the specific service provided
                </a>
                . That&apos;s how reviews end up naming the job without you
                asking.
              </p>
            </Reveal>

            <Reveal>
              <h2>The Canadian part: the Competition Bureau</h2>
              <p>
                Most review guides quote the US FTC. In Canada, the body to know
                is the Competition Bureau. In January 2024 it warned that{" "}
                <a
                  href="https://www.canada.ca/en/competition-bureau/news/2024/01/online-reviews-posted-by-employees-businesses-could-be-liable.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  online reviews posted by employees could make businesses
                  liable
                </a>
                : employees &quot;must disclose all connections they have with
                the business… even if they&apos;re providing their honest
                opinion,&quot; and &quot;anyone who writes or permits writing
                reviews that give a false or misleading impression to consumers
                could be liable under the Competition Act.&quot; It also says
                that if the connection can&apos;t be shown clearly, employees
                should avoid posting, and shouldn&apos;t give star ratings when
                the disclosure is &quot;impossible or separated from the overall
                rating.&quot; On Google, a star rating is always attached, so
                the practical answer for your staff is: don&apos;t.
              </p>
              <p>
                The Bureau&apos;s{" "}
                <a
                  href="https://competition-bureau.canada.ca/en/deceptive-marketing-practices-digest-volume-1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Deceptive Marketing Practices Digest
                </a>{" "}
                describes &quot;astroturfing&quot; as reviews that
                &quot;masquerade as the authentic experiences and opinions of
                impartial consumers,&quot; and names employees posting positive
                reviews and incentives to customers as examples. Its{" "}
                <a
                  href="https://www.canada.ca/en/competition-bureau/news/2022/03/five-star-fake-out.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  consumer alert on fake reviews
                </a>{" "}
                tells people to watch for a &quot;sudden spike or dip,&quot;
                only 5-star reviews, and scripts &quot;with suggested phrases
                and key words.&quot; Your customers may be reading that too.
              </p>
              <p>This is general information, not legal advice.</p>
            </Reveal>

            <Reveal>
              <h2>Replying to reviews</h2>
              <p>
                Reply to the good ones briefly and to the bad ones calmly.
                Google&apos;s ranking page says &quot;positive reviews and
                helpful replies can help your business stand out.&quot; A few
                practical points from{" "}
                <a
                  href="https://support.google.com/business/answer/3474050"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google&apos;s help on managing reviews
                </a>
                :
              </p>
              <ul>
                <li>You need a verified profile to reply.</li>
                <li>
                  Replies are public, and your personal name isn&apos;t shown.
                </li>
                <li>
                  Customers can still change their review after reading your
                  reply.
                </li>
              </ul>
              <p>
                For a negative review: thank them, state the facts without
                arguing, and offer a way to talk it through offline, such as
                your shop or salon phone number. Don&apos;t promise anything in
                exchange for changing it; that&apos;s an incentive too.
              </p>
            </Reveal>

            <Reveal>
              <h2>How to measure it yourself</h2>
              <p>
                You don&apos;t need software for this. A notebook, a phone note
                or a simple sheet works. Each week, list:
              </p>
              <ul>
                <li>
                  <strong>Date and job or client.</strong>
                </li>
                <li>
                  <strong>Finished?</strong> (yes)
                </li>
                <li>
                  <strong>Asked in person?</strong> (yes/no)
                </li>
                <li>
                  <strong>Link sent?</strong> (yes/no, and when)
                </li>
                <li>
                  <strong>Review appeared?</strong> (yes/no, and the date,
                  checked in Business Profile under Read reviews)
                </li>
              </ul>
              <p>Then work out two numbers:</p>
              <ol>
                <li>
                  <strong>Asked ÷ finished.</strong> Of the jobs or visits you
                  finished, how many got asked? Look at this one first. If it
                  isn&apos;t close to every job, the problem is the ask, not
                  your customers.
                </li>
                <li>
                  <strong>Reviews ÷ asked.</strong> Of the people you asked, how
                  many reviews actually appeared?
                </li>
              </ol>
              <p>
                Once a month, write down your total review count and the date of
                your newest review next to the three businesses that show above
                you for &quot;[your service] near me&quot; in your town. Use it
                as a comparison, not a target.
              </p>
              <p>
                Two caveats from Google: reviews are checked first and{" "}
                <a
                  href="https://support.google.com/business/answer/10313341"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  can take a few days to appear
                </a>
                , and your{" "}
                <a
                  href="https://support.google.com/business/answer/4801187"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  review score can take up to 2 weeks to update
                </a>
                . And never chase a number by bending the rules; Google watches
                for &quot;unusual volumes or patterns&quot; of reviews.
              </p>
            </Reveal>

            <Reveal>
              <h2>Where Uptisement fits</h2>
              <p>
                The part that usually breaks is the ask on busy days. For trades
                and salons we set up a review ask that goes out automatically
                when a job is marked done or a visit ends, to every customer,
                not a hand-picked list, alongside{" "}
                <Link href="/blog/missed-call-text-back-for-trades/">
                  missed-call text-back
                </Link>{" "}
                and booking reminders. You approve the wording and timing before
                anything goes out. Review asks are priced on a 30-minute call
                (see <Link href="/pricing/">pricing</Link>), and we don&apos;t
                promise a number of reviews.
              </p>
              <p>
                What you contribute: doing good work, marking jobs or visits as
                done, and still asking in person. What we contribute if you hire
                us: the automatic, consistent ask, so the first number above
                stops depending on someone&apos;s memory.
              </p>
              <p>
                If you run a trade, see{" "}
                <Link href="/trades/">how it works for trades</Link>. If you run
                a salon, see{" "}
                <Link href="/salons/">how it works for salons</Link>, and if
                you&apos;re weighing your booking app against a website, read{" "}
                <Link href="/blog/salon-website-vs-booking-app/">
                  salon website vs booking app
                </Link>
                . Or <Link href="/#claim-demo">get a free demo</Link> of what
                your booking and follow-up could look like.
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
