export type DemoExample = {
  id: string;
  name: string;
  href: string;
  image: string;
  blurb: string;
  label: "Demo by Uptisement";
};

/** Public demo examples only — never framed as client results. */
export const DEMO_EXAMPLES: DemoExample[] = [
  {
    id: "window-protect",
    name: "Window Protect",
    href: "https://windowprotect-demo.vercel.app",
    image: "/demos/shots/window-protect.png",
    blurb: "Trade demo — booking-first layout for window and door work.",
    label: "Demo by Uptisement",
  },
  {
    id: "kvstylez",
    name: "Kvstylez",
    href: "https://kvstylezz-demo.vercel.app",
    image: "/demos/shots/kvstylez.png",
    blurb: "Salon demo — phone-first booking for a chair and suite.",
    label: "Demo by Uptisement",
  },
  {
    id: "roofing",
    name: "Trade roofing",
    href: "/demos/roofing.html",
    image: "/demos/shots/roofing.png",
    blurb: "Fictional roofer concept — urgency layout with a clear book path.",
    label: "Demo by Uptisement",
  },
  {
    id: "estimator",
    name: "Quote estimate",
    href: "/demos/estimator.html",
    image: "/demos/shots/estimator.png",
    blurb: "Demo of a rough price range a customer can request online.",
    label: "Demo by Uptisement",
  },
];
