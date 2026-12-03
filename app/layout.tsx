import type { Metadata } from "next";
import { ClarityEvents } from "./components/ClarityEvents";
import { ClarityInit } from "./components/ClarityInit";
import { ClipPathReveal } from "./components/ClipPathReveal";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { JsonLd } from "./components/JsonLd";
import { MobileBookBar } from "./components/MobileBookBar";
import { MotionRoot } from "./components/MotionRoot";
import { ScrollProgress } from "./components/ScrollProgress";
import { SmoothScroll } from "./components/SmoothScroll";
import { ThemeProvider } from "./components/ThemeProvider";
import { geistSans, instrumentSerif } from "./lib/fonts";
import { GOOGLE_SITE_VERIFICATION, SITE_URL } from "./lib/config";
import { THEME_BOOT_SCRIPT } from "./lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Fewer lost enquiries for Ontario trades and salons — see a free demo first | Uptisement",
    template: "%s | Uptisement",
  },
  description:
    "For owner-run trades and salons in Southern Ontario. We set up a system that captures enquiries, replies fast, follows up people who didn't book, and shows you what became a job or appointment. Free demo within 24 hours. From $300, then $30/month hosting.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title:
      "Fewer lost enquiries for Ontario trades and salons — see a free demo first | Uptisement",
    description:
      "For owner-run trades and salons in Southern Ontario. We set up a system that captures enquiries, replies fast, follows up people who didn't book, and shows you what became a job or appointment. Free demo within 24 hours. From $300, then $30/month hosting.",
    siteName: "Uptisement",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Fewer lost enquiries for Ontario trades and salons — see a free demo first | Uptisement",
    description:
      "For owner-run trades and salons in Southern Ontario. Capture enquiries, reply fast, follow up, and see what got booked. Free demo within 24 hours. From $300.",
  },
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#050505" />
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <link
          rel="preload"
          href="/fonts/geist-sans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="/fonts/instrument-serif.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
      </head>
      <body className="site-shell font-body antialiased">
        <MotionRoot>
          <ThemeProvider>
            <ClarityInit />
            <ClarityEvents />
            <SmoothScroll />
            <ScrollProgress />
            <ClipPathReveal />
            <JsonLd />
            <a className="skip-link" href="#content">
              Skip to content
            </a>
            <div className="site-bg" aria-hidden="true" />
            <Header />
            <main id="content">{children}</main>
            <Footer />
            <MobileBookBar />
          </ThemeProvider>
        </MotionRoot>
      </body>
    </html>
  );
}
