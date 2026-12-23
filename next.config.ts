import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { withBotId } from "botid/next/config";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  // Le français n'a pas de préfixe. Sans cette règle, next-intl renvoie /fr/... en 307 (temporaire)
  // et Google garde l'adresse en /fr dans son index.
  async redirects() {
    return [
      // /fr seul à part : avec :path* la destination serait vide
      { source: "/fr", destination: "/", permanent: true },
      { source: "/fr/:path+", destination: "/:path+", permanent: true },
    ];
  },
  images: {
    qualities: [75, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default withBotId(withNextIntl(nextConfig));
