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
    slug: "do-i-own-my-website-and-domain",
    title: "Do I Own My Website and Domain? What to Check | Uptisement",
    headline:
      "Do you own your website and domain? What to check before you sign",
    description:
      "Do you lose your site if you stop paying your web designer? How to check who owns your domain, hosting and design, plus contract red flags and a checklist.",
    excerpt:
      "You own your domain only if you are listed as its registrant, and you can only take your site with you if the contract and the platform allow it.",
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    dateDisplay: "November 30, 2026",
    author: "Adil Khatri",
    ogImage: "/blog/og/do-i-own-my-website-and-domain.png",
    ogImageAlt:
      "Do you own your website and domain? What to check before you sign — Uptisement",
  },
  {
    slug: "website-hosting-maintenance-cost-canada",
    title: "Website Cost Per Month in Canada: Hosting & Upkeep | Uptisement",
    headline:
      "What should website hosting and maintenance cost per month in Canada?",
    description:
      "What a website costs per month in Canada, line by line: domain, hosting, SSL, email, booking tools and maintenance, plus red flags and questions to ask.",
    excerpt:
      "For a simple small-business site in Canada, the costs you can't avoid (domain, hosting and SSL) can be as low as about $11 to $30 a month, going by prices Canadian hosts and site builders publish.",
    datePublished: "2026-11-29",
    dateModified: "2026-11-30",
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
    dateModified: "2026-11-30",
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
