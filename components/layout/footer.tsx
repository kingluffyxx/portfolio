"use client"

import NextLink from "next/link"
import { useLocale, useTranslations } from 'next-intl'
import { Link } from "@/i18n/navigation"

// Slugs en dur plutôt que lib/services-data : le footer est sur toutes les pages, inutile d'embarquer tout le contenu des services
const serviceLinks = [
    { key: "showcase", fr: "site-vitrine", en: "website-design" },
    { key: "store", fr: "boutique-en-ligne", en: "online-store" },
    { key: "seoAudit", fr: "audit-seo", en: "seo-audit" },
    { key: "redesign", fr: "refonte-site", en: "website-redesign" },
] as const

const techLinks = [
    { label: "Next.js / React", fr: "developpement-nextjs", en: "nextjs-development" },
    { label: "Symfony", fr: "developpement-symfony", en: "symfony-development" },
    { label: "Laravel", fr: "developpement-laravel", en: "laravel-development" },
]

export function Footer() {
    const t = useTranslations('footer')
    const lang = useLocale() === "en" ? "en" : "fr"

    return (
        <footer className="bg-card/50 backdrop-blur-sm py-8 md:py-12 border-t">
            <div className="container">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="font-semibold text-foreground mb-3">{t('services')}</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            {serviceLinks.map((s) => (
                                <li key={s.key}><Link href={`/services/${s[lang]}`} className="hover:text-primary transition-colors">{t(s.key)}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-foreground mb-3">{t('technologies')}</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            {techLinks.map((s) => (
                                <li key={s.fr}><Link href={`/services/${s[lang]}`} className="hover:text-primary transition-colors">{s.label}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-foreground mb-3">{t('work')}</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/projets/flowsolo" className="hover:text-primary transition-colors">FlowSolo</Link></li>
                            <li><Link href="/projets/steamhunter" className="hover:text-primary transition-colors">SteamHunter</Link></li>
                            <li><Link href="/projets/artedas" className="hover:text-primary transition-colors">Artedas</Link></li>
                            <li><Link href="/realisations" className="hover:text-primary transition-colors">{t('allWork')}</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-foreground mb-3">{t('about')}</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><NextLink href="/blog" className="hover:text-primary transition-colors">{t('blog')}</NextLink></li>
                            <li><Link href="/#about" className="hover:text-primary transition-colors">{t('approach')}</Link></li>
                            <li><Link href="/parcours" className="hover:text-primary transition-colors">{t('career')}</Link></li>
                            <li><Link href="/#contact" className="hover:text-primary transition-colors">{t('contact')}</Link></li>
                            {/* Vrai lien vers la version anglaise : le sélecteur du menu est un bouton, un robot ne le suit pas */}
                            {lang === "fr" && (
                                <li><Link href="/" locale="en" hrefLang="en" className="hover:text-primary transition-colors">English</Link></li>
                            )}
                        </ul>
                    </div>
                </div>
                <div className="border-t pt-6 flex md:flex-row flex-col justify-between items-center gap-4">
                    <p className="text-muted-foreground text-sm">
                        © {new Date().getFullYear()} Xavier Adda · {t('tagline')}
                    </p>
                    <p className="text-muted-foreground text-xs">
                        {t('copyright')} <span className="font-medium">Next.js</span> {t('and')} <span className="font-medium">TailwindCSS</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}
