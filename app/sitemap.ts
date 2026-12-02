import { MetadataRoute } from "next"
import { templates } from "@/lib/templates-data"
import { blogPosts } from "@/lib/blog-data"
import { services } from "@/lib/services-data"
import { projectSlugs } from "@/lib/projects-data"
import { resources } from "@/lib/ressources-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://xavieradda.dev"
  // Pas de lastModified sans vraie date (Google ignore une date de build répétée partout)
  const latest = (dates: string[]) => new Date([...dates].sort().at(-1)!)

  const dual = (path: string) => ({
    fr: path === "/" ? siteUrl : `${siteUrl}${path}`,
    en: path === "/" ? `${siteUrl}/en` : `${siteUrl}/en${path}`,
  })

  const withAlternates = (
    path: string,
    extra: Omit<MetadataRoute.Sitemap[number], "url" | "alternates">,
  ): MetadataRoute.Sitemap => {
    const urls = dual(path)
    return [
      {
        ...extra,
        url: urls.fr,
        alternates: {
          languages: {
            "fr-FR": urls.fr,
            "en-US": urls.en,
            "x-default": urls.fr,
          },
        },
      },
      {
        ...extra,
        url: urls.en,
        alternates: {
          languages: {
            "fr-FR": urls.fr,
            "en-US": urls.en,
            "x-default": urls.fr,
          },
        },
      },
    ]
  }

  const entries: MetadataRoute.Sitemap = [
    ...withAlternates("/", {
      changeFrequency: "monthly",
      priority: 1,
    }),
    ...withAlternates("/realisations", {
      changeFrequency: "monthly",
      priority: 0.9,
    }),
    ...withAlternates("/parcours", {
      changeFrequency: "yearly",
      priority: 0.5,
    }),
  ]

  for (const slug of projectSlugs) {
    entries.push(
      ...withAlternates(`/projets/${slug}`, {
        changeFrequency: "monthly",
        priority: 0.8,
      }),
    )
  }

  for (const service of Object.values(services)) {
    const frUrl = `${siteUrl}/services/${service.slug}`
    const enUrl = `${siteUrl}/en/services/${service.slugEn}`
    const languages = {
      "fr-FR": frUrl,
      "en-US": enUrl,
      "x-default": frUrl,
    }
    entries.push(
      {
        url: frUrl,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages },
      },
      {
        url: enUrl,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages },
      },
    )
  }

  // Mockups : FR uniquement (les demos visuelles restent en FR)
  for (const template of templates) {
    if (!template.fr.mockup) continue
    entries.push({
      url: `${siteUrl}/realisations/${template.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  }

  // Blog : FR-only (hors routing locale)
  entries.push({
    url: `${siteUrl}/blog`,
    lastModified: latest(blogPosts.map((p) => p.updated ?? p.date)),
    changeFrequency: "weekly",
    priority: 0.9,
  })
  for (const post of blogPosts) {
    entries.push({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.updated ? new Date(post.updated) : new Date(post.date),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  }

  // Ressources : FR-only (hors routing locale)
  entries.push({
    url: `${siteUrl}/ressources`,
    lastModified: latest(resources.map((r) => r.date)),
    changeFrequency: "weekly",
    priority: 0.7,
  })
  for (const r of resources) {
    entries.push({
      url: `${siteUrl}/ressources/${r.slug}`,
      lastModified: new Date(r.date),
      changeFrequency: "monthly",
      priority: 0.6,
    })
  }

  // Politique de confidentialité : FR-only (exigée par Meta pour l'app Instagram)
  entries.push({
    url: `${siteUrl}/confidentialite`,
    lastModified: new Date("2026-12-02"),
    changeFrequency: "yearly",
    priority: 0.2,
  })

  return entries
}
