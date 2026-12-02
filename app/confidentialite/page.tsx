import Link from "next/link"
import type { Metadata } from "next"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://xavieradda.dev"

export const metadata: Metadata = {
  title: "Politique de confidentialité · Xavier Adda",
  description:
    "Ce que reçoivent les réponses automatiques d'Instagram de @xavieradda.dev, à quoi ça sert et comment demander la suppression de tes données.",
  alternates: { canonical: `${siteUrl}/confidentialite` },
}

export default function ConfidentialitePage() {
  return (
    <article className="container py-12 md:py-20 max-w-3xl">
      <header className="mb-10">
        <p className="text-xs tracking-[0.25em] uppercase font-semibold text-primary mb-4">
          ● Mise à jour le 2 décembre 2026
        </p>
        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl leading-[1.1] tracking-tight mb-6">
          Politique de confidentialité
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          Elle concerne les réponses automatiques de mon compte Instagram
          @xavieradda.dev, quand tu commentes un mot-clé ou que tu m&apos;écris
          en DM.
        </p>
      </header>

      <div className="grid gap-10 text-muted-foreground leading-relaxed">
        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Qui s&apos;en occupe</h2>
          <p>
            Xavier Adda, développeur web freelance. C&apos;est moi qui décide de
            ce qui est fait de ces données, et personne d&apos;autre n&apos;y a
            accès.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Ce que je reçois</h2>
          <p>
            Quand tu commentes un mot-clé ou que tu m&apos;écris, Instagram me
            transmet ton nom d&apos;utilisateur et l&apos;identifiant de ton
            compte, le texte de ton commentaire ou de ton message, les boutons
            sur lesquels tu appuies, et si tu es abonné à @xavieradda.dev quand
            un message te le demande. Je ne reçois ni ton mot de passe, ni ton
            e-mail, ni tes autres messages.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">À quoi ça sert</h2>
          <p>
            Uniquement à t&apos;envoyer ce que tu as demandé (un lien, un PDF,
            une ressource) et à te répondre. Je ne vends pas ces données, je ne
            les partage avec personne et je ne m&apos;en sers pas pour de la
            publicité.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Où c&apos;est stocké</h2>
          <p>
            Les messages sont gérés avec BrightBean Chat, un logiciel open
            source que j&apos;héberge sur mon propre serveur, chez Hetzner, en
            Finlande (Union européenne). Certaines automatisations tournent
            encore sur le service en ligne de BrightBean (brightbean.xyz), le
            temps de tout passer sur mon serveur.
          </p>
          <p className="mt-3">
            Je garde ces données jusqu&apos;à ce que tu me demandes de les
            supprimer.
          </p>
        </section>

        <section id="suppression">
          <h2 className="font-bold text-2xl text-foreground mb-3">Supprimer tes données</h2>
          <p>
            Écris-moi en DM sur Instagram, à{" "}
            <a
              href="https://www.instagram.com/xavieradda.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              @xavieradda.dev
            </a>
            , ou passe par le{" "}
            <Link href="/#contact" className="text-primary hover:underline">
              formulaire de contact
            </Link>
            , en précisant ton nom d&apos;utilisateur Instagram. Je supprime
            tout ce qui te concerne sous 30 jours et je te confirme quand
            c&apos;est fait.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Tes droits</h2>
          <p>
            Tu peux me demander à tout moment de voir, corriger ou supprimer
            tes données, de la même façon. Si ma réponse ne te convient pas, tu
            peux t&apos;adresser à la{" "}
            <a
              href="https://www.cnil.fr/fr/plaintes"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              CNIL
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  )
}
