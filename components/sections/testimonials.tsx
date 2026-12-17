"use client"

import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { useLocale } from "next-intl"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { GoogleG, Stars } from "@/components/google-rating"
import { googleProfileUrl, googleRating, googleReviews } from "@/lib/google-reviews"
import {
  projects,
  projectSlugs,
  getLocalizedProject,
  type Locale,
  type ProjectSlug,
} from "@/lib/projects-data"

type Item = {
  key: string
  quote: string
  author: string
  context?: string
  authorUrl?: string
  source?: "google"
  date?: string
  translated?: boolean
  projectSlug?: ProjectSlug
  excerpt?: boolean
}

export function Testimonials() {
  const locale = useLocale()
  const loc: Locale = locale === "en" ? "en" : "fr"
  const localePath = loc === "en" ? "/en" : ""
  const { elementRef, isVisible } = useScrollAnimation()

  const t =
    loc === "en"
      ? {
          title: "What my clients say",
          subtitle: "Reviews from my Google Business profile and recommendations from clients, all verifiable.",
          reviewsCount: `${googleRating.count} reviews on Google`,
          seeOnGoogle: "See them on Google",
          google: "Google review",
          translated: "Translated from French",
          stars: "Rated 5 out of 5",
          project: "View the project",
          fullReview: "Read the full review",
        }
      : {
          title: "Ce que disent mes clients",
          subtitle: "Les avis de ma fiche Google et les recommandations de mes clients, tous vérifiables.",
          reviewsCount: `${googleRating.count} avis sur Google`,
          seeOnGoogle: "Les voir sur Google",
          google: "Avis Google",
          translated: "Traduit de l'anglais",
          stars: "Note : 5 sur 5",
          project: "Voir le projet",
          fullReview: "Lire l'avis complet",
        }

  const fromGoogle: Item[] = googleReviews.map((r) => ({
    key: `google-${r.author}`,
    quote: r.text[loc],
    author: r.author,
    context: r.context[loc],
    source: "google",
    date: new Date(r.date).toLocaleDateString(loc === "fr" ? "fr-FR" : "en-US", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }),
    translated: r.lang !== loc,
    projectSlug: r.projectSlug,
  }))

  // Un client qui a laissé un avis Google n'apparaît qu'une fois : son témoignage reste sur la page projet.
  const reviewedOnGoogle = new Set(googleReviews.map((r) => r.projectSlug))
  const fromProjects: Item[] = projectSlugs
    .filter((slug) => !reviewedOnGoogle.has(slug))
    .flatMap((slug) => {
      const tm = getLocalizedProject(projects[slug], loc).testimonial
      if (!tm) return []
      // ponytail: avis long = on garde le dernier paragraphe (la recommandation), le texte complet est sur la page projet
      const paragraphs = tm.quote.split("\n\n")
      return [
        {
          key: slug,
          quote: paragraphs.length > 1 ? `[…] ${paragraphs.at(-1)}` : tm.quote,
          excerpt: paragraphs.length > 1,
          author: tm.author ?? "",
          context: tm.role,
          authorUrl: tm.authorUrl,
          projectSlug: slug,
        },
      ]
    })

  const items = [...fromGoogle, ...fromProjects]
  const rating = googleRating.value.toLocaleString(loc === "fr" ? "fr-FR" : "en-US", {
    minimumFractionDigits: 1,
  })

  return (
    <section id="testimonials" className="py-12 md:py-24 lg:py-32 container" ref={elementRef}>
      <div className="mx-auto max-w-6xl">
        <div
          className={`mb-10 md:mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between scroll-animate ${
            isVisible ? "scroll-animate-visible" : ""
          }`}
        >
          <div className="max-w-xl">
            <h2 className="font-bold text-3xl leading-[1.1] sm:text-4xl md:text-5xl tracking-tight">
              {t.title}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">{t.subtitle}</p>
          </div>

          <a
            href={googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group card-raised bg-card rounded-xl p-5 flex items-center gap-4 self-start md:self-auto md:shrink-0"
          >
            <GoogleG className="w-9 h-9 shrink-0" />
            <div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-3xl leading-none tabular-nums">{rating}</span>
                <Stars label={t.stars} />
              </div>
              <div className="mt-1.5 flex items-center gap-1 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {t.reviewsCount} · {t.seeOnGoogle}
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
              </div>
            </div>
          </a>
        </div>

        <div
          className={`grid gap-6 md:grid-cols-2 lg:grid-cols-3 scroll-animate ${
            isVisible ? "scroll-animate-visible" : ""
          }`}
          style={{ transitionDelay: "0.1s" }}
        >
          {items.map((item, i) => {
            const featured = i === 0
            // la carte mise en avant prend 2 cases : la dernière carte comble sa ligne pour ne pas laisser de trou
            const cells = items.length + 1
            const fillLast = `${cells % 2 ? "md:col-span-2" : ""} ${["lg:col-span-1", "lg:col-span-3", "lg:col-span-2"][cells % 3]}`
            return (
              <figure
                key={item.key}
                className={`flex flex-col rounded-xl bg-card card-raised p-6 md:p-8 ${
                  featured ? "md:col-span-2" : i === items.length - 1 ? fillLast : ""
                }`}
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <Stars label={t.stars} />
                  {item.source === "google" && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <GoogleG className="w-3.5 h-3.5" />
                      {t.google}
                    </span>
                  )}
                </div>

                <blockquote
                  className={`whitespace-pre-line leading-relaxed text-pretty ${
                    featured
                      ? "text-lg md:text-2xl md:leading-snug text-foreground font-medium"
                      : "text-[0.95rem] text-foreground/90 max-w-prose"
                  }`}
                >
                  {/* espace fine insécable avant ! ? : ; pour ne pas laisser la ponctuation seule en début de ligne */}
                  {item.quote.replace(/ ([!?:;])/g, " $1")}
                </blockquote>
                {item.translated && (
                  <p className="mt-3 text-xs text-muted-foreground">{t.translated}</p>
                )}

                <figcaption className="mt-auto pt-6 flex items-center gap-3 text-sm">
                  <span
                    aria-hidden
                    className="grid place-items-center size-10 shrink-0 rounded-full bg-primary/15 font-semibold text-primary"
                  >
                    {item.author.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-foreground">
                      {item.authorUrl ? (
                        <a
                          href={item.authorUrl}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="underline underline-offset-4 decoration-foreground/25 hover:decoration-primary"
                        >
                          {item.author}
                        </a>
                      ) : (
                        item.author
                      )}
                    </span>
                    <span className="block text-muted-foreground">
                      {[item.context, item.date].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                </figcaption>

                {item.projectSlug && (
                  <Link
                    href={`${localePath}/projets/${item.projectSlug}`}
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                  >
                    {item.excerpt ? t.fullReview : t.project}
                    <ArrowRight className="w-4 h-4" aria-hidden />
                  </Link>
                )}
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
