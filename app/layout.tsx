import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.SITE_URL ?? "https://asma-atlas.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Asma — the Arabic names of the stars",
    template: "%s — Asma",
  },
  description:
    "A chart of seventy-eight bright stars and the Arabic names they still carry: what each name means, where it sits, and when it is above Cairo.",
  keywords: ["star names", "Arabic astronomy", "star atlas", "astronomy", "Cairo night sky"],
  authors: [{ name: "Ahmed Adel" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Asma — the Arabic names of the stars",
    description: "Seventy-eight bright stars, the Arabic names they still carry, and when each one is above Cairo.",
    url: "/",
    siteName: "Asma",
    type: "website",
    locale: "en_EG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Asma — the Arabic names of the stars",
    description: "Seventy-eight bright stars and the Arabic names they still carry.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070908",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Asma",
      description: "An atlas of the Arabic names of the stars.",
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Ahmed Adel",
      url: "https://github.com/AhmedDula",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
