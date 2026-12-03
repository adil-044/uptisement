export type DemoExample = {
  id: string;
  name: string;
  href: string;
  image: string;
  blurb: string;
  /** Short honest label — always a demo, never a client result. */
  label: string;
};

/** Public demo examples only — never framed as client results. */
export const DEMO_EXAMPLES: DemoExample[] = [
  {
    id: "emergency-hvac-ottawa",
    name: "Emergency HVAC Ottawa",
    href: "https://adil-044.github.io/emergency-hvac-ottawa/",
    image: "/demos/shots/emergency-hvac-ottawa.png",
    blurb: "Trade demo — after-hours HVAC booking path for Ottawa.",
    label: "Demo: HVAC",
  },
  {
    id: "roofer-estimator-demo",
    name: "Roofer estimator",
    href: "https://adil-044.github.io/roofer-estimator-demo/",
    image: "/demos/shots/roofer-estimator-demo.png",
    blurb: "Trade demo — rough quote estimate a homeowner can request online.",
    label: "Demo: Roofing",
  },
  {
    id: "og-barbershop-demo",
    name: "OG Barbershop Kitchener",
    href: "https://adil-044.github.io/og-barbershop-demo/",
    image: "/demos/shots/og-barbershop-demo.png",
    blurb: "Salon demo — phone-first booking for a barbershop chair.",
    label: "Demo: Barbershop",
  },
  {
    id: "john-a-atelier",
    name: "John A Barbershop London",
    href: "https://adil-044.github.io/john-a-atelier/",
    image: "/demos/shots/john-a-atelier.png",
    blurb: "Salon demo — booking-first layout for a London barbershop.",
    label: "Demo: Barbershop",
  },
  {
    id: "beaumore-demo",
    name: "Beau More Nails & Spa",
    href: "https://adil-044.github.io/beaumore-demo/",
    image: "/demos/shots/beaumore-demo.png",
    blurb: "Salon demo — nails and spa booking on a phone.",
    label: "Demo: Nails & Spa",
  },
  {
    id: "magnolia-spa-ottawa",
    name: "Magnolia Spa Ottawa",
    href: "https://adil-044.github.io/magnolia-spa-ottawa/",
    image: "/demos/shots/magnolia-spa-ottawa.png",
    blurb: "Salon demo — spa services with a clear way to book.",
    label: "Demo: Spa",
  },
];
