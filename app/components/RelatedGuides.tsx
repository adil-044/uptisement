import Link from "next/link";

export type RelatedGuide = {
  title: string;
  href: string;
  description: string;
};

type Props = {
  heading: string;
  intro: string;
  items: RelatedGuide[];
};

/** Internal-link block to related blog guides. Server component only. */
export function RelatedGuides({ heading, intro, items }: Props) {
  return (
    <section className="section pt-0">
      <div className="container-x wrap max-w-3xl">
        <h2 className="font-display text-2xl text-[var(--color-text)] md:text-3xl">
          {heading}
        </h2>
        <p className="section-lede mt-3">{intro}</p>
        <ul className="mt-6 divide-y divide-[var(--color-border)]">
          {items.map((item) => (
            <li key={item.href} className="py-6 first:pt-0 last:pb-0">
              <Link
                href={item.href}
                className="font-display text-lg text-[var(--color-text)] transition hover:text-[var(--color-accent-text)] md:text-xl"
              >
                {item.title}
              </Link>
              <p className="mt-2 text-[var(--color-muted)]">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
