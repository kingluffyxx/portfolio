import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowLeft, ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ressources/copy-button"
import { resources, getResourceBySlug } from "@/lib/ressources-data"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://xavieradda.dev"

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }))
}

type Params = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const r = getResourceBySlug(slug)
  if (!r) return {}

  const url = `${siteUrl}/ressources/${r.slug}`
  return {
    title: r.title,
    description: r.description,
    alternates: { canonical: url },
    openGraph: { title: r.title, description: r.description, url, type: "article" },
    robots: { index: true, follow: true },
  }
}

export default async function RessourcePage({ params }: Params) {
  const { slug } = await params
  const r = getResourceBySlug(slug)
  if (!r) notFound()

  return (
    <article className="container py-12 md:py-20 max-w-3xl">
      <Button asChild variant="ghost" size="sm" className="mb-8 -ml-3">
        <Link href="/ressources">
          <ArrowLeft className="mr-2 w-4 h-4" />
          Toutes les ressources
        </Link>
      </Button>

      <header className="mb-10">
        <p className="text-xs tracking-[0.25em] uppercase font-semibold text-primary mb-4">
          ● {r.kind === "pdf"
            ? `PDF gratuit · ${r.pages} pages`
            : r.kind === "prompt" ? "Prompt gratuit"
            : r.kind === "outils" ? "Outils gratuits et open source"
            : r.kind === "guide" ? "Guide gratuit" : "Commandes gratuites"}
        </p>
        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl leading-[1.1] tracking-tight mb-6">
          {r.title}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          {r.description}
        </p>
      </header>

      {r.example && (
        <Button asChild variant="outline" size="lg" className="mb-12">
          <Link href={r.example.href}>
            {r.example.label}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      )}

      {r.file && (
        <Button asChild size="lg" className="mb-12">
          <a href={r.file} download>
            <Download className="mr-2 w-4 h-4" />
            Télécharger le PDF
          </a>
        </Button>
      )}

      <section className="mb-12">
        <h2 className="font-bold text-2xl mb-5">
          {r.kind === "pdf" ? "Ce qu'il y a dedans" : "Comment l'utiliser"}
        </h2>
        {r.kind !== "pdf" ? (
          <ol className="grid gap-4">
            {r.points.map((p, i) => (
              <li key={p} className="flex gap-4">
                <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="text-muted-foreground leading-relaxed">{p}</span>
              </li>
            ))}
          </ol>
        ) : (
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-muted-foreground">
            {r.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="text-primary" aria-hidden>●</span>
                {p}
              </li>
            ))}
          </ul>
        )}
      </section>

      {r.prompt && (
        <section className="mb-12 rounded-2xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-border">
            <h2 className="font-semibold">Le prompt</h2>
            <CopyButton text={r.prompt} />
          </div>
          <pre className="p-5 text-sm leading-relaxed whitespace-pre-wrap font-mono select-all max-h-[32rem] overflow-y-auto">
            {r.prompt}
          </pre>
        </section>
      )}

      {r.commands && (
        <section className="mb-12 grid gap-4">
          {r.commands.map((c, i) => (
            <div key={c.name} className="rounded-2xl border border-border bg-card p-5">
              <h2 className="font-bold text-xl font-mono">
                {i + 1}. {c.name}
              </h2>
              <a
                href={c.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
              >
                par {c.by}, sur GitHub
              </a>
              <p className="mt-3 mb-4 text-muted-foreground leading-relaxed">{c.what}</p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-lg border border-border bg-muted/50">
                <pre className="flex-1 min-w-0 text-sm font-mono whitespace-pre-wrap [overflow-wrap:anywhere] select-all">
                  {c.command}
                </pre>
                <CopyButton text={c.command} label="Copier" />
              </div>
            </div>
          ))}
        </section>
      )}

      {r.tools && (
        <section className="mb-12 grid gap-4">
          {r.tools.map((t, i) => (
            <div key={t.name} className="rounded-2xl border border-border bg-card p-5">
              <p className="text-xs tracking-[0.2em] uppercase font-semibold text-primary mb-1">
                {i + 1}. {t.role}
              </p>
              <h2 className="font-bold text-xl">{t.name}</h2>
              <p className="mt-2 mb-3 text-muted-foreground leading-relaxed">{t.what}</p>
              <a
                href={t.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
              >
                {t.linkLabel ?? "Voir sur GitHub"}
              </a>
            </div>
          ))}
        </section>
      )}

      <section className="p-6 md:p-8 rounded-2xl border border-primary/30 bg-linear-to-br from-primary/8 via-card to-accent/4">
        <p className="font-semibold text-lg mb-2">Tu préfères qu&apos;un dev s&apos;en occupe ?</p>
        <p className="text-sm text-muted-foreground mb-5">
          Je suis Xavier, développeur web freelance depuis 2015. Je partage
          mes conseils sur les sites et l&apos;IA sur Instagram.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="sm">
            <Link href="/#contact">
              Discuter d&apos;un projet
              <ArrowRight className="ml-2 w-3.5 h-3.5" />
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline">
            <a href="https://www.instagram.com/xavieradda.dev/" target="_blank" rel="noopener noreferrer">
              Suivre @xavieradda.dev
            </a>
          </Button>
        </div>
      </section>
    </article>
  )
}
