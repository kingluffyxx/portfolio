import { Inter, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import { BotIdClient } from "botid/client";
import { Analytics } from "@vercel/analytics/next";

// <html> commun à toutes les familles de pages ([locale], blog, ressources, 404).
// La langue arrive en prop : pas de getLocale() qui rendrait chaque page dynamique.

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://xavieradda.dev";

// Inter alimente --font-geist-sans (le texte courant) sans toucher aux consommateurs.
const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Satoshi (Fontshare) = font d'affichage auto-hébergée, appliquée aux titres via globals.css.
const satoshi = localFont({
  variable: "--font-display",
  display: "swap",
  src: [
    { path: "../public/fonts/satoshi/Satoshi-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/satoshi/Satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/satoshi/Satoshi-700.woff2", weight: "700", style: "normal" },
    // ponytail: pas de 900, aucun titre ne l'utilise (titres en 500, 600 et 700)
  ],
});

// Geist Mono ne sert qu'aux blocs de code et au prompt : chargée quand elle apparaît, pas préchargée
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

// JSON-LD structured data for SEO
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Xavier Adda",
  url: siteUrl,
  image: `${siteUrl}/opengraph-image`,
  jobTitle: "Développeur web freelance & consultant SEO",
  email: "mailto:xavier.adda@gmail.com",
  worksFor: {
    "@type": "Organization",
    name: "Freelance",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Soisy-sous-Montmorency",
    addressRegion: "Île-de-France",
    addressCountry: "FR",
  },
  sameAs: [
    "https://github.com/kingluffyxx",
    "https://www.linkedin.com/in/xavier-adda/",
  ],
  knowsAbout: [
    "SEO",
    "Référencement naturel",
    "Création de site web",
    "Création de site vitrine",
    "Création de boutique en ligne",
    "Audit SEO",
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Symfony",
    "Laravel",
    "PHP",
    "PostgreSQL",
    "MySQL",
    "TailwindCSS",
  ],
};

const professionalServiceLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#service`,
  name: "Xavier Adda · Création de sites internet & SEO",
  description:
    "Freelance création de sites internet, e-commerce, intégration IA et SEO. Île-de-France et remote international. Devis sous 48h, 11+ ans d'expérience.",
  url: siteUrl,
  image: `${siteUrl}/opengraph-image`,
  provider: { "@id": `${siteUrl}/#person` },
  priceRange: "€€",
  areaServed: [
    { "@type": "Country", name: "France" },
    { "@type": "AdministrativeArea", name: "Île-de-France" },
    { "@type": "Place", name: "Remote" },
  ],
  serviceType: [
    "Création de site internet",
    "Création de site vitrine",
    "Création de boutique en ligne",
    "Audit SEO",
    "Référencement naturel",
    "Refonte de site web",
    "Intégration d'IA",
    "Développement Next.js",
    "Développement Symfony",
    "Développement Laravel",
  ],
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "EUR",
    lowPrice: "350",
    highPrice: "40000",
    offerCount: "10",
  },
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "Xavier Adda · Freelance",
  inLanguage: ["fr-FR", "en-US"],
  publisher: { "@id": `${siteUrl}/#person` },
};

const jsonLd = [personLd, professionalServiceLd, websiteLd];

export function RootDocument({
  lang,
  children,
}: Readonly<{
  lang: string;
  children: React.ReactNode;
}>) {
  return (
    <html lang={lang} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${satoshi.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <BotIdClient
            protect={[
              { path: "/api/contact", method: "POST" },
              { path: "/api/booking-calendar/book", method: "POST" },
            ]}
          />
          <div className="relative flex flex-col min-h-screen">{children}</div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
