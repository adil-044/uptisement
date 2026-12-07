import type { Metadata } from "next";
import Link from "next/link";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { FAQList } from "@/app/components/FAQList";
import { JsonLd } from "@/app/components/JsonLd";
import { Reveal } from "@/app/components/Reveal";
import { FOUNDER, PHONE_DISPLAY, PHONE_TEL, SITE_NAME, SITE_URL } from "@/app/lib/config";
import { getPost } from "@/app/lib/posts";

const post = getPost("hvac-website-design-checklist")!;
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
    question: "What should an HVAC website include?",
    answer:
      "A tap-to-call phone number on every page, a headline that says what you do and where, one page per main service, the towns you serve, proof like your TSSA registration, reviews and real photos, and a short request form. Keep it fast on a phone.",
  },
  {
    question: "How many pages does an HVAC website need?",
    answer:
      "Enough to cover your main services and where you work. A small HVAC company can start with a homepage, a few service pages and a contact or request page, then add a page when there's a service or town it wants more work from.",
  },
  {
    question: "What is the best website builder for a small HVAC business?",
    answer:
      "It depends on who'll do the work. DIY builders like Wix or Squarespace suit an owner who'll build and edit the site, WordPress suits someone with a developer, and hiring someone suits an owner whose time is better spent on jobs. Make sure you own the domain either way.",
  },
  {
    question: "Should I put my TSSA registration number on my website?",
    answer:
      "Yes, if you do gas work. TSSA encourages homeowners to check a contractor's registration before hiring, and your trucks already have to show your name and registration number. Putting it on your site as text makes it easy to check.",
  },
  {
    question: "Should HVAC companies put prices on their website?",
    answer:
      "Exact prices are hard because most jobs need a look first. Explaining what affects the price, like the system's age, the fuel type and the size of the home, helps people know what to expect before they call.",
  },
  {
    question: "How fast can Uptisement build an HVAC website?",
    answer:
      "After you approve your free demo, we deliver a complete website within 24 hours, including 2 rounds of revisions. You own the website and the domain, and hosting is $30 a month for up to 5 pages, with admin access so you can make changes yourself.",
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

export default function HvacWebsiteDesignChecklistPostPage() {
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
              HVAC website design: what to put on it so the phone rings
            </h1>
            <p className="mt-5 text-sm text-[var(--color-muted)]">
              By Adil Khatri, founder of Uptisement · Published{" "}
              <time dateTime="2026-12-03">December 3, 2026</time>
            </p>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-x wrap max-w-3xl blog-prose">
            <Reveal>
              <p>
                <strong>Short answer:</strong> A good HVAC website answers three questions in the first few seconds on a phone: do you fix my problem, do you come to my town, and how do I reach you right now. That means a tap-to-call number at the top, one page per service, a list of the towns you cover, and proof you&apos;re real: your TSSA registration, real photos and recent reviews. Big sliders, stock photos and cloned city pages cost money and rarely move the phone.
              </p>
              <p>
                Nobody shops for a furnace company the way they shop for a couch. The furnace quits on a cold January night, or the AC dies in a July heat wave, and the homeowner searches on their phone, looks at two or three companies, and calls the one that looks real and easy to reach. I run Uptisement, so I have a stake here too. Below: what an HVAC website needs, what&apos;s a waste of money, how to pick a builder, and a checklist.
              </p>
            </Reveal>

            <Reveal>
              <h2>How homeowners actually use an HVAC website</h2>
              <p>
                Most people find a heating and cooling company in Google&apos;s map results, from a neighbour or from a truck, then check the website before calling. The site&apos;s job is to clear up their doubts fast.
              </p>
              <p>
                Owners on Reddit say the same. In an r/smallbusiness thread about what makes home-service websites work, one reply said a single page with your services, your area, local job photos and a tap-to-call button beats a five-page brochure, and that the job is won or lost on whether someone picks up.
              </p>
              <p>
                So design for one person: a homeowner on a phone, maybe in a cold house, deciding in under a minute who to call.
              </p>
            </Reveal>

            <Reveal>
              <h2>The HVAC website checklist</h2>

              <h3>The top of the page on a phone</h3>
              <p>Before anyone scrolls, your homepage should show:</p>
              <ul>
                <li>
                  <strong>What you do and where</strong>, in plain words. &quot;Furnace, AC and heat pump service in Brantford, Paris and Simcoe&quot; beats &quot;Your comfort is our business.&quot;
                </li>
                <li>
                  <strong>A tap-to-call phone number</strong> in the header of every page. Tapping it should start a call.
                </li>
                <li>
                  <strong>One main button:</strong> call, book, or request a visit. Pick one.
                </li>
                <li>
                  <strong>One line of proof:</strong> your TSSA registration, years in business, or your Google rating, if it&apos;s real and current.
                </li>
                <li>
                  <strong>A real photo</strong> of you, your crew or your truck, not a stock photo of a smiling tech.
                </li>
              </ul>

              <h3>One page per service you want more of</h3>
              <p>
                Furnace repair, furnace installation, AC repair, heat pumps, water heaters and maintenance plans are different searches by different customers. Give each service you want more of its own page: what the job involves, the signs a homeowner needs it (&quot;no heat,&quot; &quot;AC running but not cooling&quot;), the brands you install and service, and how to book. If you don&apos;t want a certain kind of job, don&apos;t build a page for it.
              </p>

              <h3>Your service area, as real towns</h3>
              <p>
                List the towns you actually drive to, by name. If you go to customers&apos; homes and don&apos;t serve them at a shop, Google&apos;s Business Profile rules say to hide your address and set a service area by city or postal code instead. Google allows up to 20 service areas and says the whole area shouldn&apos;t be more than about two hours&apos; drive from your base. Match your website&apos;s town list to it.
              </p>

              <h3>Proof that you&apos;re licensed and real</h3>
              <p>
                In Ontario, a business that installs, repairs or services gas appliances like furnaces, boilers and gas water heaters has to be registered with TSSA (the Technical Standards and Safety Authority) and employ certified gas technicians. TSSA encourages homeowners to check a contractor&apos;s registration with its online lookup tool before hiring, and it prosecutes unregistered gas work.
              </p>
              <p>
                So put your TSSA registration number on your site as text, not inside an image. Ontario&apos;s gas regulation already requires your field vehicles to show your name and registration number, so this just puts the same number where online customers can see it. Add your insurance, your techs&apos; certificates, manufacturer programs you belong to and your labour warranty, as long as each one is real and current.
              </p>
              <p>
                Back it up with recent Google reviews, photos of your own installs and a short &quot;about&quot; section with your name and years in the trade.
              </p>

              <h3>Emergency calls and after-hours</h3>
              <p>
                No heat in January is an emergency to the person calling. If you take emergency calls, say exactly how: your hours, any after-hours fee, and which number to call. If you don&apos;t, say that too, and offer an online request you&apos;ll answer first thing in the morning.
              </p>
              <p>
                Don&apos;t put &quot;24/7 emergency service&quot; on your site unless someone really answers at 2 a.m. In an r/smallbusiness thread on wasted marketing spend, a copywriter who works with HVAC and plumbing shops argued that a 24/7 promise that ends in voicemail does more damage than never making it. One owner replied that they stopped advertising 24/7 and their calls improved.
              </p>
              <p>
                A short &quot;no heat? check these first&quot; list (thermostat, breaker, furnace filter) also earns trust.
              </p>

              <h3>Furnace season and AC season</h3>
              <p>
                Your website shouldn&apos;t look the same in January and July. Put the season&apos;s main service at the top: furnace repair and tune-ups through the heating season, AC and heat pump service as summer comes. A seasonal banner you can change yourself in two minutes is worth more than a redesign.
              </p>

              <h3>A way to reach you that isn&apos;t a phone call</h3>
              <p>
                Lots of people can&apos;t call from work, and you can&apos;t answer from under a furnace. Give them a short request form: name, phone, town, what&apos;s wrong, and when they&apos;re free. For replacement quotes, asking for the system&apos;s age and fuel type saves you a call. Whatever they send should reach your phone right away, not an inbox you check on Friday.
              </p>
              <p>
                If you miss calls on the job, see{" "}
                <Link href="/blog/missed-call-text-back-for-trades/">
                  Missed-call text-back for trades
                </Link>
                .
              </p>

              <h3>The technical basics</h3>
              <p>Your web person should handle these:</p>
              <ul>
                <li>
                  <strong>Fast on a phone,</strong> even on a weak signal. Test your own site from your truck.
                </li>
                <li>
                  <strong>HTTPS</strong> (the padlock), so browsers don&apos;t warn people away.
                </li>
                <li>
                  <strong>A unique page title and description</strong> for each page, with the service and town in it.
                </li>
                <li>
                  <strong>Local business structured data.</strong> Schema.org has an HVACBusiness type for heating and cooling companies, which helps search engines read your name, phone, area and hours.
                </li>
                <li>
                  <strong>The same name, phone and service area</strong> on your site, your Google Business Profile and your trucks.
                </li>
                <li>
                  <strong>
                    <Link href="/blog/do-i-own-my-website-and-domain/">
                      The domain in your name
                    </Link>{" "}
                    and your own login,
                  </strong>{" "}
                  so you don&apos;t lose the site if your web person disappears.
                </li>
              </ul>
            </Reveal>

            <Reveal>
              <h2>What&apos;s a waste of money on an HVAC website</h2>
              <div
                className="blog-table-wrap"
                role="region"
                aria-label="What's a waste of money on an HVAC website"
                tabIndex={0}
              >
                <table className="legal-table">
                  <thead>
                    <tr>
                      <th scope="col">Often sold to HVAC companies</th>
                      <th scope="col">Why it rarely helps</th>
                      <th scope="col">Do this instead</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Homepage sliders and video backgrounds</td>
                      <td>Slow on phones, and most people never see slide two</td>
                      <td>One real photo and a clear headline</td>
                    </tr>
                    <tr>
                      <td>Stock photos of smiling techs</td>
                      <td>It looks like everyone else</td>
                      <td>Phone photos of your own crew, trucks and installs</td>
                    </tr>
                    <tr>
                      <td>Dozens of near-identical city pages</td>
                      <td>
                        Google&apos;s spam policies list city pages that funnel visitors to one page as &quot;doorway abuse&quot;
                      </td>
                      <td>
                        A real service area list, and a town page only where you have real jobs and reviews
                      </td>
                    </tr>
                    <tr>
                      <td>A &quot;24/7&quot; badge nobody answers</td>
                      <td>Breaks trust on the first late call</td>
                      <td>Honest hours and a clear after-hours plan</td>
                    </tr>
                    <tr>
                      <td>Long contact forms</td>
                      <td>People give up halfway</td>
                      <td>Four or five fields and a tap-to-call button</td>
                    </tr>
                    <tr>
                      <td>A big redesign every few years</td>
                      <td>Slow pages and a hidden phone number cost calls, not an old look</td>
                      <td>Fix speed, the phone number and service pages first</td>
                    </tr>
                    <tr>
                      <td>Long contracts you can&apos;t leave</td>
                      <td>You end up renting your own site</td>
                      <td>Month-to-month hosting and the domain in your name</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal>
              <h2>HVAC website examples: what the good ones have in common</h2>
              <p>
                Look at a handful of strong heating and cooling sites and the same patterns show up. The headline names the services and the towns. The phone number sits in the top corner of every page. Services are split into cards that each lead to their own page. Reviews show up near the top. Photos are of the company&apos;s own people and work. There&apos;s an obvious &quot;no heat&quot; path in winter, and licensing and warranty details are in plain text.
              </p>
            </Reveal>

            <Reveal>
              <h2>What&apos;s the best website builder for a small HVAC business?</h2>
              <p>
                There isn&apos;t one best builder, just a best fit for how much of the work you want to do.
              </p>
              <ul>
                <li>
                  <strong>DIY builders (Wix, Squarespace and similar)</strong> suit an owner with free evenings. The tool is easy; writing good service pages is the real work. A site on a hosted builder generally can&apos;t move to another host if you leave.
                </li>
                <li>
                  <strong>WordPress</strong> gives the most control and can move anywhere, but someone has to keep it updated and secure.
                </li>
                <li>
                  <strong>The website that comes with your scheduling software</strong> ties into booking, but check whether the site and domain come with you if you switch.
                </li>
                <li>
                  <strong>Hiring someone</strong> makes sense when your time is worth more on jobs. Ask who owns the domain and the site, and what the monthly fee covers.
                </li>
              </ul>
              <p>
                The checklist matters more than the tool. For what each option typically costs, see{" "}
                <Link href="/blog/website-cost-small-business-ontario/">
                  how much a website costs for a small business in Ontario
                </Link>
                , and for the monthly side,{" "}
                <Link href="/blog/website-hosting-maintenance-cost-canada/">
                  what hosting and maintenance should cost per month in Canada
                </Link>
                .
              </p>
            </Reveal>

            <Reveal>
              <h2>Quick checklist for your HVAC website</h2>
              <ol>
                <li>Headline says what you do and which towns you serve.</li>
                <li>Tap-to-call number in the header of every page.</li>
                <li>One main button: call, book or request a visit.</li>
                <li>A page for each service you want more of.</li>
                <li>The real towns you serve, matching your Google Business Profile.</li>
                <li>TSSA registration number, insurance and warranty in plain text.</li>
                <li>Recent reviews and real photos of your own work.</li>
                <li>Honest hours and a clear after-hours plan.</li>
                <li>A seasonal banner you can change yourself.</li>
                <li>A short request form that reaches your phone right away.</li>
                <li>Fast on a phone, with HTTPS.</li>
                <li>A unique title and description on every page, plus HVACBusiness structured data.</li>
                <li>The domain in your name and your own login.</li>
              </ol>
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
              <h2>See your HVAC site before you pay</h2>
              <p>
                If you run a heating and cooling company or another{" "}
                <Link href="/trades/">trade business</Link> in Ontario, you can see your site before you commit.{" "}
                <Link href="/#claim-demo">Claim a free demo</Link> and get a personalised preview within 24 hours, or call{" "}
                <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>. Hosting details and cancellation terms are on the{" "}
                <Link href="/pricing/">pricing page</Link>.
              </p>
            </Reveal>
          </div>
        </section>
      </article>

      <DemoFormSection />
    </>
  );
}
