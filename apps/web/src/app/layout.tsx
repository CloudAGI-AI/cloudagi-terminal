import { Todo } from "@/components/todo";
import { site } from "@/content/site";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "CloudAGI: AI work, priced per finished unit", template: "%s | CloudAGI" },
  description: site.description.text,
  openGraph: { siteName: "CloudAGI", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f9f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const nav = [
  { href: "/work", label: "Work" },
  { href: "/notes", label: "Notes" },
  { href: "/join", label: "Work with us" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="bar">
            <Link href="/" className="wordmark">
              <span className="mark" aria-hidden="true">
                ◈
              </span>
              cloudagi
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
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="bar">
            <p>
              {site.footer.text} <Todo>legal name and city</Todo>
            </p>
            <ul>
              <li>
                <Link href="/facts">Facts behind this site</Link>
              </li>
              <li>
                <Link href="/notes">Notes</Link>
              </li>
              <li>
                <Link href="/join">Work with us</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
