import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight, FileText, SquareTerminal } from "lucide-react"
import { resources } from "@/lib/ressources-data"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://xavieradda.dev"

export const metadata: Metadata = {
  title: "Ressources gratuites · Prompts et checklists",
  description:
    "Les prompts et checklists que j'envoie sur Instagram, rangés au même endroit. Gratuits, sans inscription.",
  alternates: { canonical: `${siteUrl}/ressources` },
  openGraph: {
    title: "Ressources gratuites · Xavier Adda",
    description: "Prompts et checklists pour ton site, gratuits et sans inscription.",
    url: `${siteUrl}/ressources`,
    type: "website",
  },
  robots: { index: true, follow: true },
}

export default function RessourcesIndexPage() {
  const sorted = [...resources].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  return (
    <article className="container py-16 md:py-24 max-w-4xl">
      <header className="mb-12 max-w-3xl">
        <p className="text-xs tracking-[0.25em] uppercase font-semibold text-primary mb-4">
          ● Ressources gratuites
        </p>
        <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tighter mb-6">
          Prompts et{" "}
          <span className="bg-clip-text bg-linear-to-r from-primary to-accent text-transparent">
            checklists.
          </span>
        </h1>
        <p className="text-xl text-muted-foreground">
          Ce que j&apos;envoie en DM sur Instagram, rangé au même endroit.
          Gratuit, sans inscription.
        </p>
      </header>

      <div className="grid gap-4">
        {sorted.map((r) => {
          const Icon = r.kind === "pdf" ? FileText : SquareTerminal
          return (
            <Link
              key={r.slug}
              href={`/ressources/${r.slug}`}
              className="group flex items-start gap-4 p-5 md:p-6 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/15 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-primary" aria-hidden />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-primary font-semibold mb-1">
                  {r.kind === "pdf"
                    ? `PDF · ${r.pages} pages`
                    : r.kind === "prompt" ? "Prompt"
                    : r.kind === "outils" ? "Outils"
                    : r.kind === "guide" ? "Guide" : "Commandes"}
                </p>
                <h2 className="font-semibold text-lg leading-snug mb-1 group-hover:text-primary transition-colors">
                  {r.title}
                </h2>
                <p className="text-sm text-muted-foreground">{r.description}</p>
              </div>
              <ArrowRight
                className="w-4 h-4 mt-1 text-muted-foreground group-hover:text-primary transition-colors shrink-0"
                aria-hidden
              />
            </Link>
          )
        })}
      </div>
    </article>
  )
}
