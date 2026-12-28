import { Mark } from "@/components/mark";
import { site, whatsapp } from "@/content/site";
import { company } from "@/lib/about";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";
import "./brand.css";

const display = localFont({
  src: "./fonts/BigShoulders-Bold.ttf",
  weight: "700",
  variable: "--font-display",
  fallback: ["Arial Narrow", "sans-serif"],
});
const body = localFont({
  src: [
    { path: "./fonts/InstrumentSans-Regular.ttf", weight: "400" },
    { path: "./fonts/InstrumentSans-Bold.ttf", weight: "700" },
  ],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title.text, template: "%s | CloudAGI" },
  description: site.description.text,
  alternates: { canonical: "/" },
  openGraph: { siteName: "CloudAGI", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { colorScheme: "light", themeColor: "#c5d6c8" };

const nav = [
  { href: "/#help", label: "What we do" },
  { href: "/work", label: "Work" },
  { href: "/resources", label: "Free tools" },
  { href: "/notes", label: "Notes" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  const hello = whatsapp("Hi CloudAGI, I'd like to talk about my business.");
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="bar">
            <Link href="/" className="wordmark">
              <Mark />
              CloudAGI
            </Link>
            <nav aria-label="Main">
              <ul>
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href}>{n.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <a className="btn btn-small" href={hello}>
              Message us
            </a>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="bar">
            <div>
              <p className="foot-name">{site.footer.text}</p>
              <p>{site.channels.text}</p>
            </div>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/join">Work with us</Link>
              </li>
              <li>
                <Link href="/notes">Notes</Link>
              </li>
              <li>
                <a href="/lab">Linux in your browser</a>
              </li>
              <li>
                <Link href="/facts">Facts behind this site</Link>
              </li>
            </ul>
          </div>
        </footer>
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: our own fixed company facts
          dangerouslySetInnerHTML={{ __html: JSON.stringify(company) }}
        />
      </body>
    </html>
  );
}
