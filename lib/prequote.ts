// Pré-devis du formulaire de contact : chaque réponse décide des questions suivantes.
// Tout l'arbre est ici. Pour changer une question, modifier `flow` ou les blocs dessous.
import type { ServiceSlug } from "@/lib/services-data";

type Text = { fr: string; en: string };
type Option = Text & { v: string };

export type Question = {
  id: string;
  /** Libellé de la ligne dans le mail reçu, toujours en français. */
  mail: string;
  title: Text;
  /** choice : un clic et on avance. multi : plusieurs réponses. text / long : champ libre. */
  kind: "choice" | "multi" | "text" | "long";
  options?: Option[];
  placeholder?: Text;
  optional?: boolean;
};

export type Answers = Record<string, string | string[] | undefined>;

const o = (v: string, fr: string, en: string): Option => ({ v, fr, en });
const t = (fr: string, en: string): Text => ({ fr, en });

const PROJECT: Question = {
  id: "project",
  mail: "Projet",
  title: t("Quel est votre projet ?", "What is your project?"),
  kind: "choice",
  options: [
    o("artisan", "Un site pour mon activité d'artisan", "A website for my trade business"),
    o("restaurant", "Un site pour mon restaurant", "A website for my restaurant"),
    o("vitrine", "Un site pour une autre activité", "A website for another business"),
    o("boutique", "Une boutique en ligne", "An online store"),
    o("refonte", "Refaire un site existant", "Redo an existing website"),
    o("application", "Une application sur mesure", "A custom application"),
    o("mission", "Une mission freelance (développeur)", "A freelance contract (developer)"),
    o("autre", "Autre chose", "Something else"),
  ],
};

/** Prix affiché en fin de formulaire : celui de la page du service, jamais recopié ici. */
export const PRICE_SLUG: Record<string, ServiceSlug> = {
  artisan: "creation-site-internet-artisan",
  restaurant: "creation-site-internet-restaurant",
  vitrine: "site-vitrine",
  boutique: "boutique-en-ligne",
  refonte: "refonte-site",
  application: "application-sur-mesure",
  mission: "developpement-symfony",
};

const city: Question = {
  id: "city",
  mail: "Ville ou zone",
  title: t("Dans quelle ville ou quelle zone travaillez-vous ?", "Which city or area do you work in?"),
  kind: "text",
  placeholder: t("Lyon et 30 km autour", "Lyon and 30 km around"),
};

const have: Question = {
  id: "have",
  mail: "Déjà en main",
  title: t("Qu'avez-vous déjà ?", "What do you already have?"),
  kind: "multi",
  optional: true,
  options: [
    o("logo", "Un logo", "A logo"),
    o("photos", "Des photos", "Photos"),
    o("textes", "Des textes de présentation", "Presentation texts"),
    o("domaine", "Un nom de domaine", "A domain name"),
    o("google", "Une fiche Google", "A Google Business profile"),
  ],
};

const BRANCH: Record<string, Question[]> = {
  artisan: [
    {
      id: "trade",
      mail: "Métier",
      title: t("Quel est votre métier ?", "What is your trade?"),
      kind: "text",
      placeholder: t("Plombier, électricien, couvreur...", "Plumber, electrician, roofer..."),
    },
    city,
    {
      id: "goal",
      mail: "Attente principale",
      title: t("Qu'attendez-vous du site en premier ?", "What do you expect from the website first?"),
      kind: "choice",
      options: [
        o("devis", "Recevoir des demandes de devis", "Receive quote requests"),
        o("google", "Être trouvé sur Google dans ma zone", "Be found on Google in my area"),
        o("chantiers", "Montrer mes chantiers", "Show my work"),
        o("credible", "Rassurer les clients qui me cherchent", "Reassure clients who look me up"),
      ],
    },
    have,
  ],
  restaurant: [
    {
      id: "restaurantType",
      mail: "Type de restaurant",
      title: t("Quel type de restaurant ?", "What kind of restaurant?"),
      kind: "choice",
      options: [
        o("traditionnel", "Restaurant traditionnel", "Traditional restaurant"),
        o("bistrot", "Bistrot ou brasserie", "Bistro or brasserie"),
        o("pizzeria", "Pizzeria", "Pizzeria"),
        o("rapide", "Restauration rapide", "Fast food"),
        o("monde", "Cuisine du monde", "World cuisine"),
        o("cafe", "Café ou salon de thé", "Café or tea room"),
        o("autre", "Autre", "Other"),
      ],
    },
    city,
    {
      id: "needs",
      mail: "Besoins",
      title: t("Que doit permettre le site ?", "What should the website allow?"),
      kind: "multi",
      options: [
        o("carte", "Afficher la carte et les prix", "Show the menu and prices"),
        o("reservation", "Réserver une table en ligne", "Book a table online"),
        o("commande", "Commander en ligne (à emporter, livraison)", "Order online (takeaway, delivery)"),
        o("autonomie", "Modifier la carte moi-même", "Update the menu myself"),
        o("evenements", "Annoncer des événements ou un plat du jour", "Announce events or a daily special"),
      ],
    },
    have,
  ],
  vitrine: [
    {
      id: "activity",
      mail: "Activité",
      title: t("Quelle est votre activité ?", "What is your business?"),
      kind: "text",
      placeholder: t("Coach sportif, cabinet d'avocat, agence immobilière...", "Fitness coach, law firm, real estate agency..."),
    },
    {
      id: "goal",
      mail: "Attente principale",
      title: t("Qu'attendez-vous du site en premier ?", "What do you expect from the website first?"),
      kind: "choice",
      options: [
        o("contacts", "Recevoir des demandes de contact", "Receive contact requests"),
        o("rdv", "Faire prendre rendez-vous en ligne", "Let people book appointments online"),
        o("google", "Être trouvé sur Google", "Be found on Google"),
        o("credible", "Présenter mon activité avec sérieux", "Present my business professionally"),
      ],
    },
    {
      id: "pages",
      mail: "Taille du site",
      title: t("Quelle taille de site imaginez-vous ?", "How big a website do you have in mind?"),
      kind: "choice",
      options: [
        o("petit", "2 à 3 pages", "2 to 3 pages"),
        o("moyen", "5 à 10 pages", "5 to 10 pages"),
        o("grand", "Plus de 10 pages", "More than 10 pages"),
        o("inconnu", "Je ne sais pas", "I don't know"),
      ],
    },
    have,
  ],
  boutique: [
    {
      id: "products",
      mail: "Produits vendus",
      title: t("Que vendez-vous ?", "What do you sell?"),
      kind: "text",
      placeholder: t("Bijoux faits main, pièces auto, vin...", "Handmade jewellery, car parts, wine..."),
    },
    {
      id: "catalog",
      mail: "Taille du catalogue",
      title: t("Combien de produits ?", "How many products?"),
      kind: "choice",
      options: [
        o("petit", "Moins de 20", "Fewer than 20"),
        o("moyen", "20 à 100", "20 to 100"),
        o("grand", "Plus de 100", "More than 100"),
      ],
    },
    {
      id: "selling",
      mail: "Vente en ligne actuelle",
      title: t("Vendez-vous déjà en ligne ?", "Do you already sell online?"),
      kind: "choice",
      options: [
        o("non", "Non, pas encore", "No, not yet"),
        o("marketplace", "Oui, sur une place de marché (Etsy, Amazon...)", "Yes, on a marketplace (Etsy, Amazon...)"),
        o("site", "Oui, sur mon propre site", "Yes, on my own website"),
      ],
    },
  ],
  refonte: [
    {
      id: "url",
      mail: "Site actuel",
      title: t("Quelle est l'adresse du site actuel ?", "What is the address of the current website?"),
      kind: "text",
      placeholder: t("monsite.fr", "mywebsite.com"),
    },
    {
      id: "problems",
      mail: "Ce qui ne va pas",
      title: t("Qu'est-ce qui ne va pas aujourd'hui ?", "What is wrong with it today?"),
      kind: "multi",
      options: [
        o("design", "Le design a vieilli", "The design looks dated"),
        o("lent", "Il est lent", "It is slow"),
        o("google", "Il est mal placé sur Google", "It ranks poorly on Google"),
        o("mobile", "Il passe mal sur téléphone", "It works badly on phones"),
        o("modifier", "Je n'arrive pas à le modifier", "I cannot update it"),
        o("contacts", "Il ne m'apporte aucun contact", "It brings me no leads"),
      ],
    },
    {
      id: "keep",
      mail: "Contenu actuel",
      title: t("Que fait-on du contenu actuel ?", "What do we do with the current content?"),
      kind: "choice",
      options: [
        o("garder", "On le garde tel quel", "Keep it as is"),
        o("retravailler", "On le garde en le retravaillant", "Keep it and rework it"),
        o("zero", "On repart de zéro", "Start from scratch"),
      ],
    },
  ],
  application: [
    {
      id: "purpose",
      mail: "But de l'application",
      title: t("À quoi doit servir l'application, en une phrase ?", "What should the application do, in one sentence?"),
      kind: "long",
      placeholder: t("Suivre les interventions de mes techniciens et facturer à la fin du mois.", "Track my technicians' jobs and invoice at the end of the month."),
    },
    {
      id: "users",
      mail: "Utilisateurs",
      title: t("Qui va s'en servir ?", "Who will use it?"),
      kind: "choice",
      options: [
        o("equipe", "Mon équipe, en interne", "My team, internally"),
        o("clients", "Mes clients", "My customers"),
        o("public", "Le grand public", "The general public"),
      ],
    },
    {
      id: "existing",
      mail: "Existant",
      title: t("D'où part-on ?", "Where do we start from?"),
      kind: "choice",
      options: [
        o("rien", "De rien", "From nothing"),
        o("tableur", "D'un tableur ou d'un outil à remplacer", "From a spreadsheet or a tool to replace"),
        o("reprise", "D'une application existante à reprendre", "From an existing application to take over"),
      ],
    },
  ],
  mission: [
    {
      id: "stack",
      mail: "Technologies",
      title: t("Sur quelles technologies ?", "Which technologies?"),
      kind: "multi",
      options: [
        o("symfony", "Symfony", "Symfony"),
        o("laravel", "Laravel", "Laravel"),
        o("next", "Next.js ou React", "Next.js or React"),
        o("autre", "Autre", "Other"),
      ],
    },
    {
      id: "duration",
      mail: "Durée",
      title: t("Pour quelle durée ?", "For how long?"),
      kind: "choice",
      options: [
        o("court", "Moins d'un mois", "Less than a month"),
        o("moyen", "1 à 3 mois", "1 to 3 months"),
        o("long", "Plus de 3 mois", "More than 3 months"),
      ],
    },
    {
      id: "pace",
      mail: "Rythme",
      title: t("À quel rythme ?", "At what pace?"),
      kind: "choice",
      options: [
        o("plein", "Temps plein", "Full time"),
        o("partiel", "Temps partiel", "Part time"),
      ],
    },
    {
      id: "brief",
      mail: "Mission",
      title: t("Décrivez la mission en quelques lignes", "Describe the contract in a few lines"),
      kind: "long",
      placeholder: t("Contexte, équipe, ce qu'il y a à faire.", "Context, team, what needs doing."),
    },
  ],
  autre: [
    {
      id: "brief",
      mail: "Demande",
      title: t("Décrivez votre demande", "Describe your request"),
      kind: "long",
      placeholder: t("Ce dont vous avez besoin, en quelques lignes.", "What you need, in a few lines."),
    },
  ],
};

const KNOWS: Question = {
  id: "knows",
  mail: "Idée précise",
  title: t("Savez-vous déjà précisément ce que vous voulez ?", "Do you already know exactly what you want?"),
  kind: "choice",
  options: [
    o("oui", "Oui, je peux le décrire", "Yes, I can describe it"),
    o("non", "Pas encore, j'ai besoin de conseils", "Not yet, I need advice"),
  ],
};

const BRIEF: Question = {
  id: "brief",
  mail: "Description",
  title: t("Décrivez ce que vous voulez", "Describe what you want"),
  kind: "long",
  placeholder: t(
    "Les pages, les fonctions, un site que vous aimez : tout ce qui m'aide à chiffrer.",
    "Pages, features, a website you like: anything that helps me quote.",
  ),
};

const TIMING: Question = {
  id: "timing",
  mail: "Délai",
  title: t("Pour quand ?", "When do you need it?"),
  kind: "choice",
  options: [
    o("vite", "Dès que possible", "As soon as possible"),
    o("mois", "Dans le mois", "Within a month"),
    o("trimestre", "Dans 1 à 3 mois", "In 1 to 3 months"),
    o("libre", "Pas de date", "No deadline"),
  ],
};

/** Les questions à poser, dans l'ordre, selon les réponses déjà données. */
export function flow(a: Answers): Question[] {
  const project = typeof a.project === "string" ? a.project : "";
  const questions = [PROJECT, ...(BRANCH[project] ?? [])];
  // Mission et « autre chose » ont déjà leur champ libre.
  if (project && project !== "mission" && project !== "autre") {
    questions.push(KNOWS);
    if (a.knows === "oui") questions.push(BRIEF);
  }
  if (project && project !== "autre") questions.push(TIMING);
  return questions;
}

/** Nombre d'étapes annoncé avant le choix du projet : le parcours le plus long. */
export const LONGEST =
  Math.max(...Object.keys(BRANCH).map((project) => flow({ project, knows: "oui" }).length)) + 1;

// Libellés anglais des lignes du récapitulatif affiché au visiteur (le mail reste en français).
const LABEL_EN: Record<string, string> = {
  Projet: "Project",
  "Ville ou zone": "City or area",
  "Déjà en main": "Already have",
  Métier: "Trade",
  "Attente principale": "Main goal",
  "Type de restaurant": "Restaurant type",
  Besoins: "Needs",
  Activité: "Business",
  "Taille du site": "Website size",
  "Produits vendus": "Products",
  "Taille du catalogue": "Catalogue size",
  "Vente en ligne actuelle": "Selling online",
  "Site actuel": "Current website",
  "Ce qui ne va pas": "What is wrong",
  "Contenu actuel": "Current content",
  "But de l'application": "Purpose",
  Utilisateurs: "Users",
  Existant: "Starting point",
  Technologies: "Technologies",
  Durée: "Duration",
  Rythme: "Pace",
  Mission: "Contract",
  Demande: "Request",
  "Idée précise": "Clear idea",
  Description: "Description",
  Délai: "Timing",
};

/** Les réponses données, une ligne par question, dans la langue demandée. */
export function recap(a: Answers, lang: "fr" | "en"): { label: string; value: string }[] {
  return flow(a).flatMap((q) => {
    const value = a[q.id];
    const values = (Array.isArray(value) ? value : [value]).filter(Boolean) as string[];
    if (values.length === 0) return [];
    return [
      {
        label: lang === "fr" ? q.mail : (LABEL_EN[q.mail] ?? q.mail),
        value: values.map((v) => q.options?.find((option) => option.v === v)?.[lang] ?? v).join(", "),
      },
    ];
  });
}

/** Les mêmes lignes en texte, pour le mail. */
export function summary(a: Answers): string[] {
  return recap(a, "fr").map((line) => `${line.label} : ${line.value}`);
}
