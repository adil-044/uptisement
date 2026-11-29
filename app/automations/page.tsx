import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Automations moved",
  description:
    "Our automations now live on our Services page. You will be redirected shortly.",
  alternates: { canonical: "/services/" },
  robots: {
    index: false,
    follow: true,
  },
};

export default function AutomationsRedirectPage() {
  return (
    <section className="section pb-16 pt-32 md:pt-40">
      {/* React 19 hoists this into <head> in the static export */}
      <meta httpEquiv="refresh" content="0; url=/services/" />
      <script
        dangerouslySetInnerHTML={{
          __html: "window.location.replace('/services/')",
        }}
      />
      <div className="container-x wrap max-w-3xl">
        <h1 className="font-display text-4xl text-[var(--color-text)]">
          Our automations now live on our Services page
        </h1>
        <p className="mt-4 text-[var(--color-muted)]">
          <Link href="/services/" className="underline underline-offset-2">
            Continue to Services
          </Link>
        </p>
      </div>
    </section>
  );
}
