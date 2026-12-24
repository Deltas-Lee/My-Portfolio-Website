import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Dock } from "@/components/layout/Dock";
import { DockResizer } from "@/components/layout/DockResizer";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CommandPalette } from "@/components/palette/CommandPalette";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { site } from "@/data/site";
import { themeScript } from "@/lib/theme-config";

// Variable font: weight 200-800 plus the optical-size and width axes that
// the hero name animates.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const title = `${site.name} | ${site.identity.join(" & ")}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.shortName}` },
  description: site.description,
  applicationName: `${site.shortName} portfolio`,
  authors: [{ name: site.name, url: site.contact.github }],
  creator: site.name,
  keywords: [
    "full-stack engineer",
    "flutter developer",
    "software engineer",
    "full-stack developer",
    "Angular",
    "React",
    "Next.js",
    "TypeScript",
    "C#",
    ".NET",
    "Flutter",
    "Johannesburg",
    "South Africa",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "/",
    siteName: `${site.shortName} portfolio`,
    title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#110f0d" },
    { media: "(prefers-color-scheme: light)", color: "#f4ecdf" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

/** Structured data so search engines understand who this page is about. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.shortName,
  jobTitle: site.identity[0],
  description: site.description,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Johannesburg", addressCountry: "ZA" },
  sameAs: [site.contact.github, site.contact.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "North-West University" },
  knowsAbout: [
    "Angular",
    "React",
    "Next.js",
    "TypeScript",
    "C#",
    ".NET",
    "Flutter",
    "Microservices",
    "Microfrontends",
    "PostgreSQL",
    "Microsoft Azure",
    "CI/CD",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-theme is set by the inline script before first paint, so the attribute
    // legitimately differs between server and client markup.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        <noscript>
          {/* Without JavaScript, scroll-reveal content must still be visible. */}
          <style>{`[style*="opacity: 0"],[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[80] -translate-y-20 bg-accent px-4 py-3 font-medium text-on-accent transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <Dock />
          <DockResizer />
          {/* --dock-w is 0 below lg, where there is no dock. */}
          <div className="pl-[var(--dock-w)]">
            <main id="main">{children}</main>
            <SiteFooter />
          </div>
          <CommandPalette />
        </MotionProvider>
        <div aria-hidden="true" className="page-grid">
          <div className="mx-auto grid h-full w-full max-w-[1280px] grid-cols-4 gap-x-4 px-5 sm:grid-cols-12 sm:px-8 lg:gap-x-8 lg:px-12">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className={i >= 4 ? "hidden sm:block" : undefined} />
            ))}
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
