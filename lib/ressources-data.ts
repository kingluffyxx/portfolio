// Ressources gratuites envoyées en DM sur Instagram (/ressources/[slug]).
// Une ressource = une adresse : les visites de chaque page mesurent ce que rapporte le post qui l'envoie.

export type Resource = {
  slug: string
  title: string
  description: string
  date: string
  kind: "prompt" | "pdf"
  // prompt : mode d'emploi ; pdf : sommaire
  points: string[]
  prompt?: string
  file?: string
  pages?: number
}

const optiPrompt = `Tu es un développeur web senior. Audite mon site sur les 24 points ci-dessous (si tu as accès au code, lis-le ; sinon je te donne l'adresse du site).
Pour chaque point, réponds : OK, À corriger, À vérifier à la main ou Sans objet (le point ne concerne pas mon site, par exemple pas de base de données). Explique en une phrase simple pourquoi, puis propose la correction. Ne modifie rien avant que je valide.
Si tu n'as que l'adresse du site, sépare ce que tu as vérifié de ce que tu ne peux pas voir d'où tu es. Ne devine pas.
Commence par un résumé en 3 lignes : le nombre de points OK, à corriger et à vérifier, puis le plus gros problème.

Images
1. Images en WebP ou AVIF
2. Images pas plus grandes que leur taille d'affichage
3. Images sous l'écran chargées seulement au scroll (lazy loading)

Chargement
4. Squelettes de chargement au lieu d'écrans blancs
5. Bulle de chat et outils de suivi (Analytics, pixels) chargés après le contenu
6. Scripts, extensions et dépendances inutilisés à supprimer
7. Polices hébergées sur le site, en nombre limité
8. Compression gzip ou Brotli activée
9. Cache du navigateur configuré
10. Fichiers servis par un CDN
11. Pages générées à l'avance ou côté serveur
12. Serveur dans la même région que la base de données
13. Index sur les données souvent recherchées
14. Longues listes paginées

Google
15. Titre et description uniques pour chaque page
16. Texte alternatif (alt) sur chaque image
17. Sitemap présent et envoyé dans la Search Console
18. Redirections 301 pour les adresses qui ont changé
19. Aucun lien cassé

Visiteurs
20. Bouton principal visible sans scroller sur téléphone
21. Formulaire de contact testé, les messages arrivent bien

Sécurité et suivi
22. HTTPS partout, avec redirection de http vers https
23. Mises à jour faites et sauvegardes automatiques en place
24. Score PageSpeed Insights sur mobile et test sur un téléphone lent

Les points 17, 21 et 24 se vérifient à la main : explique-moi comment faire, étape par étape.
Termine par les 5 corrections qui auront le plus d'effet sur mon site, dans l'ordre.`

export const resources: Resource[] = [
  {
    slug: "opti",
    title: "Le prompt pour vérifier ton site en 24 points",
    description:
      "Colle-le dans ton outil d'IA : il passe ton site sur les 24 réglages du Reel (images, chargement, Google, sécurité) et te dit quoi corriger en premier.",
    date: "2026-11-21",
    kind: "prompt",
    points: [
      "Ouvre l'outil d'IA qui a accès au code de ton site (Claude Code, Cursor, Codex). Sans accès au code, ChatGPT ou Claude avec l'adresse de ton site marchent aussi, en moins précis.",
      "Colle le prompt et envoie-le.",
      "Lis le rapport, puis demande les corrections une par une, en commençant par les 5 du résumé.",
    ],
    prompt: optiPrompt,
  },
  {
    slug: "checklist-prestataire",
    title: "Travailler avec un prestataire web : la checklist",
    description:
      "Du devis à la maintenance, ce qu'il faut vérifier à chaque étape pour garder la main sur ton site, tes comptes et ton budget.",
    date: "2026-11-04",
    kind: "pdf",
    points: [
      "Avant le devis : écris ton besoin",
      "Lire un devis",
      "Le contrat et la cession de droits",
      "Les comptes à ton nom",
      "Payer par étapes",
      "Pendant le projet",
      "Avant de payer le solde",
      "À la livraison",
      "Après la mise en ligne",
      "Si ton prestataire code avec l'IA",
    ],
    file: "/ressources/checklist-prestataire.pdf",
    pages: 13,
  },
  {
    slug: "checklist-freelance",
    title: "Se lancer comme prestataire web : la checklist",
    description:
      "Le premier rendez-vous, le devis, le contrat, l'acompte, la facture et les impayés, avec les règles françaises à jour.",
    date: "2026-11-04",
    kind: "pdf",
    points: [
      "Le premier rendez-vous",
      "Le devis",
      "Le contrat et la cession de droits",
      "L'acompte et l'échéancier",
      "Les comptes du client",
      "Pendant le projet",
      "La recette",
      "Facturer",
      "Quand le client ne paie pas",
      "Coder avec l'IA",
    ],
    file: "/ressources/checklist-freelance.pdf",
    pages: 13,
  },
]

export function getResourceBySlug(slug: string) {
  return resources.find((r) => r.slug === slug)
}
