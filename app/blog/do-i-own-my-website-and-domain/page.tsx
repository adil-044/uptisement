import type { Metadata } from "next";
import Link from "next/link";
import { DemoFormSection } from "@/app/components/DemoFormSection";
import { FAQList } from "@/app/components/FAQList";
import { JsonLd } from "@/app/components/JsonLd";
import { Reveal } from "@/app/components/Reveal";
import { FOUNDER, PHONE_DISPLAY, PHONE_TEL, SITE_NAME, SITE_URL } from "@/app/lib/config";
import { getPost } from "@/app/lib/posts";

const post = getPost("do-i-own-my-website-and-domain")!;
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
    question: "Do I own my website if someone else built it?",
    answer:
      "Not automatically. In Canada, the person who creates a work is usually its first copyright owner, and a transfer of copyright only counts if it's in writing and signed. Ask for a written agreement that the site, the domain and your content are yours.",
  },
  {
    question: "How do I find out who owns my website domain?",
    answer:
      "For a .ca, search CIRA's WHOIS lookup. For a .com, use ICANN's lookup at lookup.icann.org to find the registrar. Then log in to the registrar account and check the registrant name and email.",
  },
  {
    question: "Do I own my Wix or Squarespace website?",
    answer:
      "Wix says the content you build belongs to you, but the site has to run on Wix's servers, so it can't be moved to another host. Squarespace exports only some content. On both, a domain bought through the platform can be transferred to another provider.",
  },
  {
    question: "What happens to my domain if I stop paying my web designer?",
    answer:
      "It depends on whose name it's in. If you're the registrant, you can get the transfer code and move it. If the designer is the registrant, they control it, so get it moved into your name before you cancel.",
  },
  {
    question: "Do I keep my site and domain with Uptisement?",
    answer:
      "Yes. You own your website and your domain. Hosting is month to month with 30 days' notice, and when you cancel we hand over the site files and domain access.",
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

export default function DoIOwnMyWebsiteAndDomainPostPage() {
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
              Do you own your website and domain? What to check before you sign
            </h1>
            <p className="mt-5 text-sm text-[var(--color-muted)]">
              By Adil Khatri, founder of Uptisement · Published{" "}
              <time dateTime="2026-11-30">November 30, 2026</time>
            </p>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-x wrap max-w-3xl blog-prose">
            <Reveal>
              <p>
                <strong>Short answer:</strong> You own your domain only if you are listed as its registrant, and you can only take your site with you if the contract and the platform allow it. Paying for a website doesn&apos;t settle either one. Before you sign, get the domain registered in your name, your own logins to everything, and a written promise of what you get back if you stop paying.
              </p>
              <p>
                &quot;If I stop paying the web guy, do I lose my site?&quot; It&apos;s a fair worry for any trade or salon owner. I run Uptisement, so I have a stake here too. Below: what owning your website means piece by piece, how to check who owns your domain, what you can take with you from Wix, Squarespace or an agency, and a checklist to use before you sign.
              </p>
            </Reveal>

            <Reveal>
              <h2>A website is several things, and you can own some and not others</h2>
              <p>
                &quot;Do I own my website?&quot; is really five questions. Each piece can sit in a different person&apos;s name.
              </p>
              <div
                className="blog-table-wrap"
                role="region"
                aria-label="Website ownership pieces"
                tabIndex={0}
              >
                <table className="legal-table">
                  <thead>
                    <tr>
                      <th scope="col">Piece</th>
                      <th scope="col">What it is</th>
                      <th scope="col">Who should control it</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Domain</td>
                      <td>Your web address, like yourbusiness.ca, and usually your email too</td>
                      <td>You, as the registrant</td>
                    </tr>
                    <tr>
                      <td>Hosting</td>
                      <td>The server or platform account your site runs on</td>
                      <td>Your account, or a written promise to hand over files</td>
                    </tr>
                    <tr>
                      <td>Site files and design</td>
                      <td>The pages, code and layout</td>
                      <td>You, by written agreement</td>
                    </tr>
                    <tr>
                      <td>Content and photos</td>
                      <td>Your text, prices, logo and photos of your work</td>
                      <td>You</td>
                    </tr>
                    <tr>
                      <td>Google and other accounts</td>
                      <td>Google Business Profile, analytics, booking tools, email</td>
                      <td>You, as owner or admin</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>The domain</h3>
              <p>
                This matters most. Your domain is your address on Google, your truck and your business cards, and it usually runs your email. The person or company listed as the <strong>registrant</strong> holds it. The registrar is just the company it&apos;s registered through.
              </p>
              <p>
                If a designer registers your domain in their own name, they hold it, even if you paid for it. Getting it back then depends on their cooperation. On Reddit&apos;s r/SmallBusinessCanada, one reply put it simply: don&apos;t let anyone but you buy the domain.
              </p>

              <h3>Hosting</h3>
              <p>
                If your site is hosted in your designer&apos;s account, it stays up only while that account is paid. That&apos;s fine by itself. What matters is what the contract says happens when you leave.
              </p>

              <h3>Site files and design</h3>
              <p>
                Under Canada&apos;s Copyright Act, the author of a work is its first owner. An assignment of copyright is only valid if it&apos;s in writing and signed by the owner. So if a freelancer or agency builds your site, paying the invoice doesn&apos;t by itself make the design and code yours. The contract has to say so. (This is general information, not legal advice.)
              </p>

              <h3>Content and photos</h3>
              <p>
                Your own text, logo and photos you took are yours. Stock photos, fonts and paid themes are usually licensed, often in the name of whoever bought them. Keep your own copies of your photos and logo.
              </p>

              <h3>Google Business Profile and other accounts</h3>
              <p>
                Your Google Business Profile, analytics and booking tools are separate from the website. Google lets a Business Profile have several owners and managers but only one primary owner. Owners can add or remove people and delete the profile; managers can&apos;t. Make sure you&apos;re the primary owner, and that your designer is a manager at most.
              </p>
            </Reveal>

            <Reveal>
              <h2>How to check who owns your domain</h2>
              <p>It takes about five minutes.</p>
              <p>
                <strong>For a .ca domain:</strong> search your domain on CIRA&apos;s WHOIS lookup (CIRA runs the .ca registry). For individuals, CIRA hides personal details by default. The result shows the domain&apos;s status, creation and expiry dates, and the registrar. Details of a corporation registrant are shown by default. So if your business is incorporated and the result shows someone else&apos;s company name, that&apos;s a problem.
              </p>
              <p>
                <strong>For a .com:</strong> use ICANN&apos;s lookup tool at lookup.icann.org. ICANN says the &quot;Registrar&quot; field shows who your registrar is.
              </p>
              <p>
                <strong>Then log in.</strong> The surest check is to log in to the registrar account and read the registrant name and email. No login? Ask your designer which registrar they used and whose name is on it.
              </p>
            </Reveal>

            <Reveal>
              <h2>Red flags in a website contract</h2>
              <ul>
                <li>
                  <strong>The domain is registered &quot;for you&quot; in their name.</strong> It should be registered in yours from day one.
                </li>
                <li>
                  <strong>Nothing on who owns the design and code.</strong> Under Canadian copyright law, silence usually favours whoever built it.
                </li>
                <li>
                  <strong>&quot;We keep the site if you cancel.&quot;</strong> If leaving means losing your website, you&apos;re renting it.
                </li>
                <li>
                  <strong>No admin login for you.</strong> You should be able to log in to your own site, not just ask for changes.
                </li>
                <li>
                  <strong>Your Google Business Profile is owned by the agency.</strong> You should be the primary owner.
                </li>
                <li>
                  <strong>Exit fees or long notice periods</strong> that aren&apos;t spelled out up front.
                </li>
                <li>
                  <strong>&quot;We&apos;ll give you the files&quot;</strong> with no detail: the full site, or a few images?
                </li>
              </ul>
            </Reveal>

            <Reveal>
              <h2>Pre-signing checklist</h2>
              <p>Before you sign with anyone, get these answered in writing:</p>
              <ol>
                <li>Will the domain be registered in my name, or my company&apos;s name, with my email as the contact?</li>
                <li>Will I have my own login to the registrar, the hosting or platform, and the site&apos;s admin?</li>
                <li>Who owns the design, code and content when the project is paid for?</li>
                <li>If I cancel, what exactly do I get: site files, domain access, and data like bookings, orders or customer lists?</li>
                <li>How much notice do I need to give, and is there a contract term or exit fee?</li>
                <li>If I miss a payment, is the site paused or deleted, and how long do I have?</li>
                <li>Am I the primary owner of my Google Business Profile, analytics and booking accounts?</li>
                <li>Are any photos, fonts or themes licensed in someone else&apos;s name?</li>
              </ol>
              <p>Vague answers? Ask again before you pay.</p>
            </Reveal>

            <Reveal>
              <h2>What happens if you leave Wix, Squarespace or an agency</h2>

              <h3>Do I own my Wix website?</h3>
              <p>
                Wix&apos;s help centre says the content you build on Wix belongs to you. It also says your site needs to be hosted and operated on Wix&apos;s servers to work. So you can&apos;t export a Wix site to another host. You keep your words and photos, but the site has to be rebuilt elsewhere. If you bought your domain through Wix, you can transfer it away: Wix sends a transfer code to the domain&apos;s registrant email, and you give it to your new provider.
              </p>

              <h3>Do I own my Squarespace website?</h3>
              <p>
                Squarespace lets you export some content as a WordPress-format file, but not everything. Its help page says one blog page, layout pages, text and image blocks export, while store pages, product blocks, video blocks, style settings and custom CSS don&apos;t. Squarespace domains can be transferred to another provider with a transfer code, and Squarespace says the transfer can take up to 15 days. Transferring the domain doesn&apos;t move your site. And a free domain stays free only while it&apos;s registered with Squarespace.
              </p>

              <h3>Leaving an agency or freelancer</h3>
              <p>
                This depends on your contract and whose accounts everything is in. If the domain is in your name and you have the login, you can point it at a new site whenever you&apos;re ready. If it&apos;s in theirs, you need them to transfer it.
              </p>
            </Reveal>

            <Reveal>
              <h2>How domain transfers work in Canada</h2>
              <ul>
                <li>
                  <strong>You need a transfer code</strong> (also called an auth code or EPP code). For a .ca, CIRA&apos;s rules say your registrar must give it to you within five calendar days and remove any registrar lock. For a .com, ICANN says the same five-day limit applies.
                </li>
                <li>
                  <strong>60-day locks.</strong> A .ca can&apos;t change registrar within 60 days of being registered or of a previous transfer. For a .com, ICANN says registrars may refuse a transfer within 60 days of registration or a previous transfer, and changing the registrant&apos;s name, organisation or email triggers a 60-day lock unless your registrar lets you opt out. If you plan to move the domain, transfer it first and change the contact details after.
                </li>
                <li>
                  <strong>A .ca needs a Canadian connection.</strong> CIRA&apos;s Canadian Presence Requirements limit who can hold a .ca, such as Canadian citizens, permanent residents and Canadian corporations.
                </li>
                <li>
                  <strong>A transfer fee doesn&apos;t make it theirs.</strong> ICANN says a registrar can charge for a transfer, but can&apos;t deny one because that fee hasn&apos;t been paid.
                </li>
              </ul>
              <p>
                A tip from Squarespace&apos;s own help page: if the domain is locked, you can point it to your new site while you wait for the lock to end.
              </p>
            </Reveal>

            <Reveal>
              <h2>How Uptisement handles ownership</h2>
              <p>
                Here&apos;s what our <Link href="/pricing/">pricing page</Link> says:
              </p>
              <ul>
                <li>
                  <strong>You own your website and your domain.</strong>
                </li>
                <li>
                  <strong>Hosting is month to month, no contract.</strong> Cancel any time with 30 days&apos; notice by email or text.
                </li>
                <li>
                  <strong>When you cancel, we hand over the site files and domain access.</strong> For online stores, that includes an export of products, orders and customer data.
                </li>
                <li>
                  <strong>No partial-month refunds.</strong> Hosting runs to the end of the paid month, then stops.
                </li>
                <li>
                  <strong>Missed payments</strong> get a reminder and a 14-day grace period. After that the site is paused, not deleted, and paying the balance restores it.
                </li>
                <li>
                  <strong>Data is kept for 30 days</strong> after cancelling, then deleted, so there&apos;s time to grab anything.
                </li>
                <li>
                  <strong>Hosting is $30 a month</strong> for a website of up to 5 pages, plus admin access so you can log in and manage your site yourself.
                </li>
              </ul>
              <p>
                To compare monthly fees, see{" "}
                <Link href="/blog/website-hosting-maintenance-cost-canada/">
                  what website hosting and maintenance should cost per month in Canada
                </Link>
                . For the build price, see{" "}
                <Link href="/blog/website-cost-small-business-ontario/">
                  how much a website costs for a small business in Ontario
                </Link>
                .
              </p>
              <p>
                Running an HVAC company? See{" "}
                <Link href="/blog/hvac-website-design-checklist/">
                  what to put on your website so the phone rings
                </Link>
                .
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
                <Link href="/salons/">salon, spa or barbershop</Link> in Ontario, you can see what you&apos;d get before you commit to anything.{" "}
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
