import type { Metadata } from "next";
import "./base.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Atelier 120 — Premium Industry Landing Pages and Websites",
    template: "%s · Atelier 120",
  },
  description:
    "120 individually art-directed Next.js landing pages and full websites across 12 local-business industries: salons, trades, garages, gyms, boutiques, restaurants, rentals, clinics and more.",
  openGraph: {
    type: "website",
    siteName: "Atelier 120",
    title: "Atelier 120 — Premium Industry Landing Pages and Websites",
    description: "120 individually art-directed landing pages and websites across 12 industries.",
  },
};

/*
 * Shared by the gallery and the websites, so it holds nothing but the document itself. The gallery's fonts, styles and
 * scripts live in app/(gallery)/layout.tsx; each website brings its own in src/sites.
 */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
