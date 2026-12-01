import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/content/site";
import NotFound from "./(frontend)/not-found";
import "./(frontend)/globals.css";

// Shown for URLs that match no route at all. The site and the Payload admin have separate
// root layouts, so this page brings its own <html>, fonts and site chrome.
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const heading = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading", display: "swap", weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
      <body>
        <SiteHeader />
        <main id="main">
          <NotFound />
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
