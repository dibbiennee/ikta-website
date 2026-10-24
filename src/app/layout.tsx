import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import CookieBanner from "@/components/CookieBanner";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  metadataBase: new URL("https://iktaworld.com"),
  title: {
    default: "IKTA Italia | Federazione Kick Boxing, Muay Thai, MMA e Krav Maga",
    template: "%s | IKTA",
  },
  description:
    "Federazione di sport da combattimento: Kick Boxing, Muay Thai, MMA, Krav Maga, BJJ e Boxe. Formazione certificata, gare ufficiali e titoli omologati.",
  keywords: [
    "IKTA",
    "federazione kick boxing",
    "thai boxe",
    "muay thai federazione",
    "sport da combattimento",
    "arti marziali",
    "kick boxing",
    "formazione istruttori",
    "MMA",
    "krav maga",
    "BJJ",
    "federazione muay thai",
    "federazione MMA Italia",
  ],
  authors: [{ name: "IKTA" }],
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://iktaworld.com",
    siteName: "IKTA World",
    title: "IKTA Italia | Federazione Kick Boxing, Muay Thai, MMA e Krav Maga",
    description:
      "Federazione internazionale di sport da combattimento: Kick Boxing, Muay Thai, MMA, Krav Maga, BJJ e Boxe. 50+ palestre affiliate, formazione certificata e gare ufficiali.",
  },
  twitter: {
    card: "summary_large_image",
    title: "IKTA Italia | Federazione Kick Boxing, Muay Thai, MMA",
    description:
      "Federazione internazionale di sport da combattimento. 50+ palestre affiliate, formazione certificata, gare ufficiali e titoli omologati.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SportsOrganization",
              "name": "IKTA - Intercontinental Kick Thai Boxing Association",
              "alternateName": "IKTA Italia",
              "url": "https://iktaworld.com",
              "description": "Federazione internazionale di sport da combattimento: Kick Boxing, Muay Thai, MMA, Krav Maga, BJJ, Boxe, Kung Fu Sanda e Karate.",
              "foundingDate": "2012",
              "sport": ["Kick Boxing", "Muay Thai", "MMA", "Krav Maga", "Brazilian Jiu Jitsu", "Boxe", "Kung Fu Sanda", "Karate"],
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Via Ticino 15",
                "addressLocality": "Civitavecchia",
                "addressRegion": "RM",
                "addressCountry": "IT",
              },
              "telephone": "+393384012397",
              "sameAs": [
                "https://www.instagram.com/iktaitalia",
                "https://it.wikipedia.org/wiki/I.K.T.A._Intercontinental_Kick_Thai_Boxing_Association_Italia",
              ],
              "memberOf": {
                "@type": "SportsOrganization",
                "name": "IKTA World",
              },
              "logo": "https://iktaworld.com/logo-ikta.png",
            }),
          }}
        />
        {/* Statistiche Umami di Satoshi Web: senza cookie, nessun dato personale */}
        <script defer src="https://satoshi-analytics.vercel.app/s.js" data-website-id="5f67864f-a6d5-4a48-9616-b321e2f48420"></script>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Skip Navigation Link - Accessibilita WCAG */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#1e40af] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium focus:shadow-lg"
        >
          Salta al contenuto principale
        </a>
        <ScrollToTop />
        <Header />
        <main id="main-content">
          {children}
        </main>
        <Footer />
        <CookieBanner />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
