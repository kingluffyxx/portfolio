import type { Locale, ProjectSlug } from "@/lib/projects-data"

// Avis publiés sur la fiche Google « xavier adda ». Texte original recopié tel quel,
// la traduction est affichée avec une mention, comme le fait Google.
export interface GoogleReview {
  author: string
  context: Record<Locale, string>
  date: string // AAAA-MM-JJ, à formater avec timeZone: "UTC"
  lang: Locale
  text: Record<Locale, string>
  projectSlug?: ProjectSlug
  company?: boolean // auteur = entreprise (données structurées : Organization au lieu de Person)
}

export const googleProfileUrl = "https://www.google.com/maps?cid=627100266136395799"

export const googleReviews: GoogleReview[] = [
  {
    author: "Philippe Corentin",
    context: { fr: "Pédagogie Numérique en Santé", en: "Pédagogie Numérique en Santé" },
    date: "2026-12-12",
    lang: "fr",
    text: {
      fr: "Nous travaillons avec Xavier Adda depuis 2018. Il a toujours fait preuve d'un grand professionnalisme, d'une grande disponibilité, et nous avons toujours été très satisfaits de son travail. Nous sommes une plate-forme de e-learning (Pédagogie Numérique en Santé), avec un grand nombre d'inscrits, et il a assuré l'ensemble de la création, et de l'entretien du site et ses fonctionnalités.",
      en: "We have been working with Xavier Adda since 2018. He has always shown great professionalism and availability, and we have always been very satisfied with his work. We are an e-learning platform (Pédagogie Numérique en Santé) with a large number of registered users, and he handled the entire creation and upkeep of the site and its features.",
    },
    projectSlug: "pns",
  },
  {
    author: "Rex Change",
    context: { fr: "Boutique de métaux précieux", en: "Precious metals store" },
    date: "2026-12-11",
    lang: "fr",
    text: {
      fr: "Xavier a été très efficace pour notre site web ! A l’écoute, réactif et très pro, nous recommandons !\nMerci pour tout 🙏🏻",
      en: "Xavier was very efficient with our website! Attentive, responsive and very professional, we recommend him!\nThanks for everything 🙏🏻",
    },
    projectSlug: "rexchange",
    company: true,
  },
  {
    author: "PROSEFORA",
    context: { fr: "Sefora Geantă, I Learn Romanian", en: "Sefora Geantă, I Learn Romanian" },
    date: "2026-12-12",
    lang: "en",
    text: {
      en: "Very professional and high quality experience. Amazing communication, very quick responses, and website errors and bugs solved within minutes. My website looks amazing and my business is doing even better because of Xavier. He knows what he's doing!\nI wholeheartedly recommend him!",
      fr: "Une expérience très professionnelle et de grande qualité. Une communication formidable, des réponses très rapides, et les erreurs et bugs du site résolus en quelques minutes. Mon site est superbe et mon activité marche encore mieux grâce à Xavier. Il sait ce qu'il fait !\nJe le recommande de tout cœur !",
    },
    projectSlug: "ilearnromanian",
    company: true,
  },
  {
    author: "Aurélien Jouanisson",
    context: { fr: "Artedas France", en: "Artedas France" },
    date: "2026-12-15",
    lang: "fr",
    text: {
      fr: "J'ai travaillé avec Xavier sur la refonte de notre site web : développement rapide, responsive soigné, intégration base de données et des optimisations de performances mesurables.\n\nAu-delà de sa maîtrise technique, j'ai beaucoup apprécié sa pédagogie à la livraison pour expliquer l'architecture et les bonnes pratiques de déploiement. Un développeur sérieux, réactif et fiable que je recommande sans hésitation.",
      en: "I worked with Xavier on the redesign of our website: fast development, careful responsive work, database integration and measurable performance improvements.\n\nBeyond his technical skills, I really appreciated how clearly he explained the architecture and deployment best practices at delivery. A serious, responsive and reliable developer I recommend without hesitation.",
    },
    projectSlug: "artedas",
  },
  {
    author: "Bayogo Sékou (The Red Master)",
    context: { fr: "Designer illustration & motion design", en: "Illustration & motion designer" },
    date: "2026-12-15",
    lang: "fr",
    text: {
      fr: "Je suis très heureux du résultat du travail effectué sur mon site.\nPlusieurs points ont pu être modifiés dans une optique d'amélioration tout en gardant mon identité.\nUn grand merci !",
      en: "I am very happy with the result of the work done on my site.\nSeveral things were changed with improvement in mind while keeping my identity.\nMany thanks!",
    },
    projectSlug: "theredmaster",
  },
  {
    author: "Jocelyne Hazan",
    context: { fr: "MyGreatDating", en: "MyGreatDating" },
    date: "2026-12-17",
    lang: "fr",
    text: {
      fr: "J'ai fais appel à Xavier plusieurs fois en tant qu'administrateur, tech ou dev, j'ai été très contente de ses prestations rapides, efficaces en plus d'être chaleureux et très humain.\nJe le recommande sans hésiter !\nBravo !!!",
      en: "I've called on Xavier several times as an administrator, tech or dev, and I was very happy with his quick, efficient work, on top of him being warm and very human.\nI recommend him without hesitation!\nWell done!!!",
    },
    projectSlug: "mygreatdating",
  },
  {
    author: "Isabelle Veyan",
    context: { fr: "Caliaze", en: "Caliaze" },
    date: "2026-12-23",
    lang: "fr",
    text: {
      fr: "Xavier Adda m'assiste dans la réactualisation de mon site. Il a refait le socle en Laravel 13, remis la sécurité à niveau et livré l'espace membre complet. Il travaille consciencieusement, documente ce qu'il livre, contrôle son travail et veille à la cohésion de nos actions. C'est précieux. Je le recommande sans réserve.",
      en: "Xavier Adda is assisting me with the update of my site. He rebuilt the foundation in Laravel 13, brought security back up to standard and delivered the complete member area. He works conscientiously, documents what he delivers, checks his work and makes sure our actions stay consistent. That is precious. I recommend him without reservation.",
    },
    projectSlug: "caliaze",
  },
]

// ponytail: toutes les notes sont à 5, champ `rating` à ajouter au premier avis qui ne l'est pas
export const googleRating = { value: 5, count: googleReviews.length }
