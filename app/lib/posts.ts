export type BlogPost = {
  slug: string;
  title: string;
  /** Visible H1 on the post page. */
  headline: string;
  description: string;
  excerpt: string;
  datePublished: string;
  dateModified: string;
  dateDisplay: string;
  author: string;
  ogImage: string;
  ogImageAlt: string;
};

export const POSTS: BlogPost[] = [
  {
    slug: "salon-no-show-policy-template",
    title: "Salon No-Show Policy Template for Ontario Salons",
    headline:
      "Salon no-show policy template for Ontario salons (and how to enforce it without losing chargebacks)",
    description:
      "Copy-paste salon no-show policy templates for Ontario salons, plus Ontario online-booking rules, Square card-on-file traps, and a 4-week no-show tracker.",
    excerpt:
      "Copy-paste cancellation and no-show policy templates for Ontario salons, plus Ontario online-booking disclosures, Square card-on-file chargeback traps, and a 4-week tracker.",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    dateDisplay: "December 24, 2026",
    author: "Adil Khatri",
    ogImage: "/blog/og/salon-no-show-policy-template.png",
    ogImageAlt:
      "Salon no-show policy template for Ontario salons — Uptisement",
  },
  {
    slug: "how-to-get-more-google-reviews",
    title: "How to Get More Google Reviews Without Breaking the Rules",
    headline:
      "How to get more Google reviews without breaking Google's rules (for Ontario trades and salons)",
    description:
      "Ask every customer when the job ends, with Google's own review link. What Google and Canada's Competition Bureau don't allow, and how to track your asks.",
    excerpt:
      "Ask every customer the same way when the work is done, with Google's own link. What Google and Canada's Competition Bureau don't allow, and how to count whether the ask is really happening.",
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    dateDisplay: "December 17, 2026",
    author: "Adil Khatri",
    ogImage: "/blog/og/how-to-get-more-google-reviews.png",
    ogImageAlt:
      "How to get more Google reviews without breaking Google's rules — Uptisement",
  },
  {
    slug: "salon-website-vs-booking-app",
    title: "Salon Website vs Booking App in Canada: Where Clients Leak",
    headline:
      "Salon website vs booking app: where your new clients leak before they book",
    description:
      "DMs and price questions that never book, and marketplace fees on clients who could book direct. Track where salon bookings leak and run your own numbers.",
    excerpt:
      "Keep your booking app. Whether your salon also needs a website depends on where new clients leak, from unanswered DMs to marketplace fees, and you can count that yourself in four weeks.",
    datePublished: "2026-12-13",
    dateModified: "2026-12-13",
    dateDisplay: "December 13, 2026",
    author: "Adil Khatri",
    ogImage: "/blog/og/salon-website-vs-booking-app.png",
    ogImageAlt:
      "Salon website vs booking app: where your new clients leak before they book — Uptisement",
  },
  {
    slug: "google-business-profile-vs-website",
    title: "Google Business Profile vs Website for Trades & Salons",
    headline:
      "Google Business Profile vs website: does a trade or salon need both?",
    description:
      "Found on Google Maps but not booked? Where Business Profile enquiries leak, how to measure it with free Google tools, and when you don't need a website.",
    excerpt:
      "Keep your Google Business Profile. Whether you also need a website depends on where Maps enquiries leak before they become booked jobs, and you can measure that for free.",
    datePublished: "2026-12-10",
    dateModified: "2026-12-17",
    dateDisplay: "December 10, 2026",
    author: "Adil Khatri",
    ogImage: "/blog/og/google-business-profile-vs-website.png",
    ogImageAlt:
      "Google Business Profile vs website: does a trade or salon need both? — Uptisement",
  },
  {
    slug: "missed-call-text-back-for-trades",
    title: "Missed Call Text Back for Trades: Worth It in Ontario?",
    headline:
      "Missed-call text-back for trades: is it worth it, and is it legal in Canada?",
    description:
      "What missed-call text-back does, what your phone does free, when it isn't worth it, what CASL says, and how to tell if it's booking jobs for your trade.",
    excerpt:
      "Missed-call text-back sends an automatic text to anyone whose call you don't answer, so they hear from you in seconds instead of moving on to the next company.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-10",
    dateDisplay: "December 7, 2026",
    author: "Adil Khatri",
    ogImage: "/blog/og/missed-call-text-back-for-trades.png",
    ogImageAlt:
      "Missed-call text-back for trades: is it worth it, and is it legal in Canada? — Uptisement",
  },
  {
    slug: "hvac-website-design-checklist",
    title: "HVAC Website Design Checklist for Ontario | Uptisement",
    headline: "HVAC website design: what to put on it so the phone rings",
    description:
      "What an HVAC website needs so the phone rings: a checklist for Ontario heating and cooling companies, what's a waste of money, and how to pick a builder.",
    excerpt:
      "A good HVAC website answers three questions in the first few seconds on a phone: do you fix my problem, do you come to my town, and how do I reach you right now.",
    datePublished: "2026-12-03",
    dateModified: "2026-12-07",
    dateDisplay: "December 3, 2026",
    author: "Adil Khatri",
    ogImage: "/blog/og/hvac-website-design-checklist.png",
    ogImageAlt:
      "HVAC website design: what to put on it so the phone rings — Uptisement",
  },
  {
    slug: "do-i-own-my-website-and-domain",
    title: "Do I Own My Website and Domain? What to Check | Uptisement",
    headline:
      "Do you own your website and domain? What to check before you sign",
    description:
      "Do you lose your site if you stop paying your web designer? How to check who owns your domain, hosting and design, plus contract red flags and a checklist.",
    excerpt:
      "You own your domain only if you are listed as its registrant, and you can only take your site with you if the contract and the platform allow it.",
    datePublished: "2026-11-30",
    dateModified: "2026-12-04",
    dateDisplay: "November 30, 2026",
    author: "Adil Khatri",
    ogImage: "/blog/og/do-i-own-my-website-and-domain.png",
    ogImageAlt:
      "Do you own your website and domain? What to check before you sign — Uptisement",
  },
  {
    slug: "website-hosting-maintenance-cost-canada",
    title: "Monthly Website Maintenance Packages & Hosting Cost in Canada",
    headline:
      "What should website hosting and maintenance cost per month in Canada?",
    description:
      "What monthly website maintenance packages and hosting cost in Canada, line by line: what a package should include, how to check it works, and red flags.",
    excerpt:
      "For a simple small-business site in Canada, the costs you can't avoid (domain, hosting and SSL) can be as low as about $11 to $30 a month, going by prices Canadian hosts and site builders publish.",
    datePublished: "2026-11-29",
    dateModified: "2026-12-09",
    dateDisplay: "November 29, 2026",
    author: "Adil Khatri",
    ogImage: "/blog/og/website-hosting-maintenance-cost-canada.png",
    ogImageAlt:
      "What should website hosting and maintenance cost per month in Canada? — Uptisement",
  },
  {
    slug: "website-cost-small-business-ontario",
    title: "Small Business Website Cost in Ontario (2026) | Uptisement",
    headline:
      "How much does a website cost for a small business in Ontario? (2026)",
    description:
      "What a small business website costs in Ontario in 2026: agency, freelancer and DIY prices, hosting and domain costs, and what trades and salons need.",
    excerpt:
      "Most Ontario small businesses that hire a web design firm pay roughly $500 to $4,000 for a starter website, going by the prices Ontario firms publish themselves, plus hosting every month and a domain every year.",
    datePublished: "2026-11-28",
    dateModified: "2026-12-04",
    dateDisplay: "November 28, 2026",
    author: "Adil Khatri",
    ogImage: "/blog/og/website-cost-small-business-ontario.png",
    ogImageAlt:
      "How much does a website cost for a small business in Ontario? — Uptisement",
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug);
}
