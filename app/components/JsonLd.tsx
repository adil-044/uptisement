import {
  AREA,
  EMAIL,
  FOUNDER,
  GBP_URL,
  INSTAGRAM_URL,
  PHONE_E164,
  SITE_NAME,
  SITE_URL,
  SINCE_YEAR,
  TAGLINE,
} from "@/app/lib/config";

const DESCRIPTION =
  "For owner-run trades and salons in Southern Ontario. A system that captures enquiries, replies fast, follows up people who didn't book, and shows you what became a job or appointment. Free demo within 24 hours. From $300, then $30/month hosting.";

type Props = {
  /** Page-specific schema. When omitted, renders the site-wide graph. */
  data?: unknown;
};

/*
 * TODO(Adil): add a fuller `address` (addressLocality) once a public business
 * location is confirmed. Do not add placeholder values.
 */
export function JsonLd({ data }: Props) {
  const sameAs = [INSTAGRAM_URL, GBP_URL].filter(Boolean);

  const payload =
    data ??
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: SITE_NAME,
          description: TAGLINE,
          publisher: { "@id": `${SITE_URL}/#business` },
        },
        {
          "@type": ["Organization", "LocalBusiness"],
          "@id": `${SITE_URL}/#business`,
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          logo: `${SITE_URL}/brand/logo-icon.png`,
          image: `${SITE_URL}/brand/logo-lockup-light.png`,
          email: EMAIL,
          telephone: PHONE_E164,
          slogan: TAGLINE,
          description: DESCRIPTION,
          foundingDate: String(SINCE_YEAR),
          address: {
            "@type": "PostalAddress",
            addressRegion: "ON",
            addressCountry: "CA",
          },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Ontario, Canada",
          },
          knowsAbout: [
            "Enquiry capture",
            "Missed-call text-back",
            "Quote estimates",
            "Booking follow-up",
            "Appointment reminders",
            "Booking-first websites",
          ],
          priceRange: "From $300",
          founder: {
            "@type": "Person",
            name: FOUNDER,
          },
          ...(GBP_URL ? { hasMap: GBP_URL } : {}),
          sameAs,
          disambiguatingDescription: AREA,
        },
      ],
    };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
