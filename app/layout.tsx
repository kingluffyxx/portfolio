import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://xavieradda.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Création de sites internet & SEO · Xavier Adda Freelance",
    template: "%s",
  },
  description:
    "Freelance création de sites internet professionnels, boutiques en ligne et applications sur-mesure. SEO inclus, livré rapidement. 11+ ans d'expérience. Île-de-France & Remote.",
  keywords: [
    "création site internet",
    "freelance création site web",
    "création site WordPress",
    "création boutique en ligne",
    "freelance SEO",
    "audit SEO",
    "création site Next.js",
    "développeur freelance",
    "refonte site web",
    "site vitrine professionnel",
    "WooCommerce",
    "Xavier Adda",
    "Île-de-France",
    "Paris",
  ],
  authors: [{ name: "Xavier Adda", url: siteUrl }],
  creator: "Xavier Adda",
  publisher: "Xavier Adda",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: "en_US",
    url: siteUrl,
    siteName: "Xavier Adda - Portfolio",
    title: "Création de sites internet & SEO · Xavier Adda Freelance",
    description:
      "Création de sites internet, boutiques en ligne et applications sur-mesure. SEO inclus. Freelance avec 11+ ans d'expérience. Île-de-France & Remote.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Création de sites internet & SEO · Xavier Adda Freelance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Création de sites internet & SEO · Xavier Adda Freelance",
    description:
      "Création de sites internet, e-commerce et applications. SEO inclus. Freelance 11+ ans d'expérience.",
    images: ["/opengraph-image"],
    creator: "@xavier_adda",
  },
  verification: {
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "fr-FR": siteUrl,
      "en-US": `${siteUrl}/en`,
      "x-default": siteUrl,
    },
  },
  category: "technology",
};

// Pas de <html> ici : chaque famille de pages ([locale], blog, ressources, 404) pose le sien
// via components/root-document.tsx, avec sa langue. Plus de getLocale() qui rendait tout le site dynamique.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
