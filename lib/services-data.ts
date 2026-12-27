export type ServiceSlug =
  | "site-vitrine"
  | "creation-site-internet-artisan"
  | "creation-site-internet-restaurant"
  | "boutique-en-ligne"
  | "application-sur-mesure"
  | "implementation-ia"
  | "audit-seo"
  | "refonte-site"
  | "maintenance-hebergement"
  | "developpement-symfony"
  | "developpement-laravel"
  | "developpement-nextjs"

export type ServiceSlugEn =
  | "website-design"
  | "tradesperson-website"
  | "restaurant-website"
  | "online-store"
  | "custom-web-application"
  | "ai-integration"
  | "seo-audit"
  | "website-redesign"
  | "website-maintenance"
  | "symfony-development"
  | "laravel-development"
  | "nextjs-development"

import type { ProjectSlug } from "@/lib/projects-data"

export interface ServiceContent {
  h1: string
  metaTitle: string
  metaDescription: string
  tagline: string
  intro: string
  techName: string
  pricing: string
  audience: string[]
  deliverables: string[]
  process: { step: string; description: string }[]
  faqs: { q: string; a: string }[]
  // Texte de fond, affiché après « Pour qui ? » (facultatif : les pages sans ces champs ne changent pas)
  sections?: { title: string; paragraphs: string[]; link?: { href: string; label: string } }[]
  // Projets réels liés à l'expertise, avec une phrase de contexte : lien vers l'étude de cas
  projects?: { slug: ProjectSlug; note: string }[]
}

export interface ServiceData {
  slug: ServiceSlug
  slugEn: ServiceSlugEn
  related: ServiceSlug[]
  fr: ServiceContent
  en: ServiceContent
}

export const services: Record<ServiceSlug, ServiceData> = {
  "site-vitrine": {
    slug: "site-vitrine",
    slugEn: "website-design",
    related: ["creation-site-internet-artisan", "creation-site-internet-restaurant", "boutique-en-ligne", "audit-seo", "refonte-site"],
    fr: {
      techName: "Site vitrine",
      h1: "Création de site vitrine professionnel ·Freelance",
      metaTitle: "Création de Site Vitrine Pro | Xavier Adda Freelance",
      metaDescription:
        "Création de site vitrine professionnel à partir de 2 500€. Design sur-mesure, SEO inclus, livré en 2-3 semaines. Freelance Île-de-France & Remote.",
      tagline:
        "Site vitrine professionnel livré en 2-3 semaines, SEO technique inclus.",
      intro:
        "5 à 10 pages, design sur-mesure adapté à votre identité de marque, SEO technique de base (metadata, sitemap, schema, Core Web Vitals), formulaire de contact relié à votre email. Vous repartez avec un site administrable et 1 mois de support.",
      pricing: "À partir de 2 500€",
      audience: [
        "Artisans, indépendants et professions libérales",
        "TPE et PME locales cherchant à développer leur visibilité",
        "Consultants et coachs ayant besoin d'un site crédible",
        "Restaurants, hôtels, salons et commerces locaux",
      ],
      deliverables: [
        "Design sur-mesure adapté à votre identité de marque",
        "5 à 10 pages optimisées (Accueil, Services, À propos, Contact...)",
        "SEO technique complet : metadata, sitemap, schema, Core Web Vitals",
        "Formulaire de contact relié à votre email",
        "Site responsive mobile, tablette et desktop",
        "Formation à l'administration (1h) ou interface no-code",
        "1 mois de support inclus",
      ],
      process: [
        { step: "Brief", description: "Visioconférence 1h pour cerner vos besoins, votre cible et vos objectifs." },
        { step: "Maquette", description: "Présentation d'une maquette interactive sous 5 jours. 2 allers-retours inclus." },
        { step: "Développement", description: "Intégration du site avec tous les contenus et fonctionnalités validés." },
        { step: "Mise en ligne", description: "Déploiement sur votre nom de domaine + déclaration Google Search Console." },
      ],
      faqs: [
        {
          q: "Combien de temps pour livrer un site vitrine ?",
          a: "Entre 2 et 3 semaines selon la complexité et la rapidité des allers-retours. Je peux accélérer en mode express si besoin urgent.",
        },
        {
          q: "Le nom de domaine et l'hébergement sont-ils inclus ?",
          a: "L'achat du nom de domaine et l'hébergement sont en sus (environ 100-150€/an). Je peux les gérer pour vous ou vous laisser autonome.",
        },
        {
          q: "Pourrai-je modifier mon site moi-même ?",
          a: "Oui, je propose deux options : un site WordPress que vous administrez, ou un site Next.js plus performant avec une interface no-code (Sanity, Payload).",
        },
        {
          q: "Le SEO est-il vraiment inclus ?",
          a: "Oui : SEO technique complet (vitesse, schema, sitemap, meta), structure de pages optimisée et conseils contenu. Pour du SEO offensif (backlinks, contenu mensuel), prévoir un accompagnement séparé.",
        },
      ],
    },
    en: {
      techName: "Showcase website",
      h1: "Professional showcase website design, freelance",
      metaTitle: "Professional Showcase Website Design | Xavier Adda",
      metaDescription:
        "Professional showcase website from €2,500. Custom design, SEO included, delivered in 2-3 weeks. Freelance developer, Paris area and remote.",
      tagline: "Professional showcase website delivered in 2-3 weeks, technical SEO included.",
      intro:
        "5 to 10 pages, custom design matched to your brand identity, baseline technical SEO (metadata, sitemap, schema, Core Web Vitals), contact form connected to your email. You leave with a site you can edit yourself and 1 month of support.",
      pricing: "From €2,500",
      audience: [
        "Craftsmen, freelancers and independent professionals",
        "Small businesses looking to grow their visibility",
        "Consultants and coaches who need a credible website",
        "Restaurants, hotels, salons and local shops",
      ],
      deliverables: [
        "Custom design matched to your brand identity",
        "5 to 10 optimized pages (Home, Services, About, Contact...)",
        "Full technical SEO: metadata, sitemap, schema, Core Web Vitals",
        "Contact form connected to your email",
        "Responsive on mobile, tablet and desktop",
        "Admin training (1h) or no-code editor",
        "1 month of support included",
      ],
      process: [
        { step: "Brief", description: "1h video call to map out your needs, audience and goals." },
        { step: "Mockup", description: "Interactive mockup delivered within 5 days. 2 rounds of revisions included." },
        { step: "Development", description: "Build the site with all approved content and features." },
        { step: "Launch", description: "Deploy to your domain and submit to Google Search Console." },
      ],
      faqs: [
        {
          q: "How long to deliver a showcase website?",
          a: "Between 2 and 3 weeks depending on scope and how fast we iterate. Express mode is possible if you have an urgent deadline.",
        },
        {
          q: "Are the domain name and hosting included?",
          a: "Domain and hosting are extra (around €100-150 per year). I can handle them for you or let you manage them.",
        },
        {
          q: "Will I be able to edit the site myself?",
          a: "Yes. Two options: a WordPress site you administer, or a faster Next.js site with a no-code editor (Sanity, Payload).",
        },
        {
          q: "Is SEO really included?",
          a: "Yes: full technical SEO (speed, schema, sitemap, meta), optimized page structure and content guidance. For active SEO work (backlinks, monthly content), plan a separate engagement.",
        },
      ],
    },
  },

  "creation-site-internet-artisan": {
    slug: "creation-site-internet-artisan",
    slugEn: "tradesperson-website",
    related: ["site-vitrine", "creation-site-internet-restaurant", "refonte-site"],
    fr: {
      techName: "Site internet pour artisan",
      h1: "Création de site internet pour artisan",
      metaTitle: "Création site internet artisan, dès 800 € | Xavier Adda",
      metaDescription:
        "Site internet pour artisan à 800 € : 2 à 3 pages, photos de vos chantiers, formulaire de devis, référencement local inclus. Première version en 2 à 3 jours.",
      tagline:
        "Vos chantiers en photos, votre secteur, et un formulaire de demande de devis. 800 €, première version en 2 à 3 jours.",
      intro:
        "Un site d'artisan n'a pas besoin de dix pages. Il doit dire ce que vous faites, montrer vos chantiers, préciser où vous vous déplacez et permettre de vous demander un devis en une minute. C'est ce que contient cette offre : 2 à 3 pages, un formulaire de demande de devis relié à votre boîte mail, et le référencement local de base.",
      pricing: "800 €",
      audience: [
        "Plombiers, chauffagistes et électriciens",
        "Maçons, couvreurs et entreprises de rénovation",
        "Menuisiers, peintres, carreleurs et plaquistes",
        "Paysagistes et artisans qui travaillent sur une zone locale",
      ],
      sections: [
        {
          title: "Ce que doit faire le site d'un artisan",
          paragraphs: [
            "La plupart de vos clients arrivent par recommandation. Avant d'appeler, ils tapent quand même votre nom dans Google pour vérifier que l'entreprise existe, voir à quoi ressemblent vos chantiers et lire deux ou trois avis. S'ils ne trouvent rien, ou un site abandonné depuis des années, une partie d'entre eux appelle quelqu'un d'autre.",
            "Le site a donc trois rôles. Confirmer en quelques secondes que vous êtes un professionnel sérieux. Apparaître quand quelqu'un cherche votre métier dans votre commune. Vous amener des demandes de devis déjà triées, pour éviter les appels qui ne mènent à rien.",
            "Tout le reste est du décor : pas besoin d'animation, de blog ni d'espace client pour décrocher un chantier.",
          ],
        },
        {
          title: "Les 2 ou 3 pages qui suffisent",
          paragraphs: [
            "La page d'accueil dit qui vous êtes, ce que vous faites et où, avec votre numéro de téléphone visible sans avoir à chercher. Sur un téléphone, ce numéro est un bouton : on appuie, ça appelle.",
            "La page de réalisations montre de vrais chantiers, les vôtres. Des photos prises au téléphone, avant et après, avec une ligne d'explication : le type de travaux, la commune, la durée. Elles rassurent davantage que n'importe quel texte.",
            "La page de devis regroupe le formulaire, vos coordonnées, vos horaires et les communes où vous intervenez. Selon votre activité, elle peut être fusionnée avec l'accueil : on reste alors sur deux pages.",
          ],
          link: { href: "/realisations/artisan-btp", label: "Voir la maquette d'un site d'artisan" },
        },
        {
          title: "Un formulaire de devis qui trie les demandes",
          paragraphs: [
            "Un formulaire qui demande seulement un nom et un message vous oblige à rappeler tout le monde pour comprendre le besoin. Celui que j'installe pose les questions que vous poseriez au téléphone : le type de travaux, la commune, le délai souhaité, et un numéro pour rappeler.",
            "Vous recevez la demande par mail, complète. Vous voyez tout de suite si le chantier est dans votre secteur et dans vos cordes, et vous ne rappelez que les demandes qui en valent la peine.",
            "Les questions sont choisies avec vous. Un couvreur ne demande pas la même chose qu'un électricien.",
          ],
        },
        {
          title: "Être trouvé dans votre secteur",
          paragraphs: [
            "Un artisan ne cherche pas à être visible dans toute la France, seulement là où il se déplace. Le site indique donc clairement votre métier et les communes où vous intervenez, dans les titres comme dans le texte, parce que c'est ce que Google lit pour répondre à une recherche du type « plombier » suivie d'un nom de ville.",
            "Le référencement de base est compris dans le prix : titres et descriptions de chaque page, données d'entreprise lisibles par Google (activité, adresse, zone, horaires), plan du site, déclaration dans la Search Console, pages rapides sur mobile.",
            "Le site ne fait pas tout. Votre fiche Google, gratuite, et les avis que vos clients y laissent pèsent autant que lui dans les recherches locales. Les deux se complètent, et je ne promets pas une première place : personne ne peut la garantir.",
          ],
          link: { href: "/blog/site-internet-artisan", label: "Lire : un site internet est-il vraiment utile à un artisan ?" },
        },
        {
          title: "Ce que la loi demande sur le site d'un artisan",
          paragraphs: [
            "Un site professionnel doit afficher des mentions légales : le nom de l'entreprise, son adresse, un téléphone ou un mail, le numéro SIREN, l'immatriculation au registre national des entreprises, le numéro de TVA si vous en avez un, et le nom de l'hébergeur du site.",
            "Si vous travaillez pour des particuliers, les coordonnées de votre médiateur de la consommation doivent aussi y figurer. Et comme le formulaire recueille un nom et un téléphone, une courte page explique ce que vous faites de ces informations.",
            "L'assurance décennale, elle, est obligatoire sur vos devis et vos factures, pas sur le site. L'afficher quand même, avec vos qualifications, rassure un client qui hésite. Ces pages sont rédigées et incluses dans l'offre, à partir des informations que vous me donnez.",
          ],
        },
        {
          title: "Combien coûte un site internet d'artisan",
          paragraphs: [
            "800 € pour le site décrit sur cette page : 2 à 3 pages, le formulaire de demande de devis, le référencement de base, les mentions légales et la mise en ligne. Le prix est fixe et annoncé avant de commencer.",
            "S'y ajoutent le nom de domaine et l'hébergement, environ 100 à 150 € par an, que vous payez directement au prestataire. Ils sont à votre nom : le site vous appartient.",
            "Ce prix tient parce que le périmètre est court. Si vous avez besoin d'une page par prestation, d'une page par commune ou d'un module de prise de rendez-vous, on passe sur un site vitrine complet, à partir de 2 500 €. Je vous le dis dès le premier échange, pas en cours de route.",
          ],
          link: { href: "/services/site-vitrine", label: "Voir l'offre site vitrine complète" },
        },
        {
          title: "Ce que je peux vous montrer, et ce que je n'ai pas encore",
          paragraphs: [
            "Je n'ai pas encore de site d'artisan du bâtiment en ligne à vous montrer. Mes clients viennent d'autres métiers, et leurs avis sont publics sur ma fiche Google.",
            "Ce que je peux vous montrer : une maquette complète de site d'artisan, consultable en ligne, avec les chantiers en avant et après, la zone d'intervention et la demande de devis. Elle sert de point de départ, puis elle est adaptée à votre métier, vos photos et vos couleurs.",
          ],
          link: { href: "/realisations/artisan-btp", label: "Ouvrir la maquette artisan" },
        },
      ],
      deliverables: [
        "2 à 3 pages : accueil, réalisations, demande de devis",
        "Formulaire de demande de devis relié à votre boîte mail",
        "Bouton d'appel direct sur téléphone",
        "Galerie de vos chantiers, en avant et après",
        "Zone d'intervention et communes desservies",
        "Référencement local de base et déclaration dans Google Search Console",
        "Mentions légales et page sur les données personnelles",
        "Affichage adapté au téléphone, à la tablette et à l'ordinateur",
      ],
      process: [
        { step: "Appel", description: "Vous me décrivez votre métier, votre secteur et les chantiers que vous voulez décrocher." },
        { step: "Photos", description: "Vous m'envoyez vos photos de chantiers et la liste de vos prestations." },
        { step: "Première version", description: "Vous recevez une première version du site 2 à 3 jours après l'envoi de vos photos." },
        { step: "Validation", description: "Vous regardez le site sur votre téléphone et vous me dites ce qu'il faut corriger." },
        { step: "Mise en ligne", description: "Le site est publié sur votre nom de domaine et déclaré à Google." },
      ],
      faqs: [
        {
          q: "Combien coûte un site internet pour un artisan ?",
          a: "800 € pour un site de 2 à 3 pages avec un formulaire de demande de devis et le référencement de base. Le nom de domaine et l'hébergement s'ajoutent, environ 100 à 150 € par an.",
        },
        {
          q: "En combien de temps le site est-il prêt ?",
          a: "Vous recevez une première version 2 à 3 jours après m'avoir envoyé vos photos et la liste de vos prestations. La mise en ligne suit vos corrections : plus vous répondez vite, plus c'est rapide.",
        },
        {
          q: "Que comprend l'offre à 800 € ?",
          a: "L'accueil, la page de réalisations, la demande de devis, le bouton d'appel sur téléphone, les mentions légales, le référencement de base et la mise en ligne. Un site plus large, avec une page par prestation ou par commune, relève de l'offre site vitrine à partir de 2 500 €.",
        },
        {
          q: "Faut-il afficher ses prix sur un site d'artisan ?",
          a: "Ce n'est pas obligatoire. Un prix « à partir de » ou une fourchette pour vos prestations courantes suffit à écarter les demandes hors budget. Pour le reste, le formulaire de devis fait le travail.",
        },
        {
          q: "Quelles photos mettre sur le site ?",
          a: "Les vôtres, prises sur vos chantiers, même au téléphone. Un avant et un après valent mieux qu'une image achetée sur une banque de photos. Demandez l'accord du client quand le logement est reconnaissable.",
        },
        {
          q: "Mon site sortira-t-il sur Google dans ma commune ?",
          a: "Il est construit pour : métier et communes dans les titres, données d'entreprise lisibles par Google, pages rapides. Le résultat dépend aussi de votre fiche Google, de vos avis et de la concurrence locale, et il faut souvent plusieurs semaines. Personne ne peut garantir une position.",
        },
        {
          q: "J'ai déjà un site, mais il est vieux. Que faire ?",
          a: "S'il est introuvable sur Google, illisible sur téléphone ou impossible à mettre à jour, le refaire coûte souvent moins cher que le réparer. On garde le nom de domaine et ce qui fonctionne, on refait le reste.",
        },
        {
          q: "Travaillez-vous avec des artisans hors Île-de-France ?",
          a: "Oui. Tout se fait par téléphone, en visio et par mail, partout en France.",
        },
      ],
    },
    en: {
      techName: "Tradesperson website",
      h1: "Website design for tradespeople",
      metaTitle: "Tradesperson Website Design, from €800 | Xavier Adda",
      metaDescription:
        "Website for tradespeople at €800: 2 to 3 pages, photos of your jobs, service area, quote request form and baseline local SEO included.",
      tagline: "Your jobs in photos, your service area and a quote request form. €800, first version in 2 to 3 days.",
      intro:
        "A tradesperson's website does not need ten pages. It has to say what you do, show your jobs, state where you work and let people request a quote in a minute. That is what this offer covers: 2 to 3 pages, a quote request form connected to your inbox, and baseline local SEO.",
      pricing: "€800",
      audience: [
        "Plumbers, heating engineers and electricians",
        "Builders, roofers and renovation companies",
        "Carpenters, painters and tilers",
        "Landscapers and trades working in a local area",
      ],
      deliverables: [
        "2 to 3 pages: home, completed jobs, quote request",
        "Quote request form connected to your inbox",
        "Tap-to-call button on mobile",
        "Gallery of your jobs, before and after",
        "Service area and towns covered",
        "Baseline local SEO and Google Search Console submission",
        "Legal notice and privacy page",
        "Responsive on mobile, tablet and desktop",
      ],
      process: [
        { step: "Call", description: "You describe your trade, your area and the jobs you want to win." },
        { step: "Photos", description: "You send me photos of your jobs and the list of your services." },
        { step: "First version", description: "You get a first version of the site 2 to 3 days after sending your photos." },
        { step: "Review", description: "You check the site on your phone and tell me what to fix." },
        { step: "Launch", description: "The site goes live on your domain and is submitted to Google." },
      ],
      faqs: [
        {
          q: "How much does a website for a tradesperson cost?",
          a: "€800 for a 2 to 3 page site with a quote request form and baseline SEO. Domain and hosting are extra, around €100-150 per year.",
        },
        {
          q: "What if I need more pages?",
          a: "A larger site, with one page per service or per town, falls under the showcase website offer, from €2,500.",
        },
        {
          q: "Will my site show up on Google in my town?",
          a: "It is built for it: trade and towns in the titles, business data Google can read, fast pages. The result also depends on your Google Business Profile, your reviews and local competition. Nobody can guarantee a position.",
        },
      ],
    },
  },

  "creation-site-internet-restaurant": {
    slug: "creation-site-internet-restaurant",
    slugEn: "restaurant-website",
    related: ["site-vitrine", "creation-site-internet-artisan", "boutique-en-ligne"],
    fr: {
      techName: "Site internet pour restaurant",
      h1: "Création de site internet pour restaurant",
      metaTitle: "Création site internet restaurant, dès 800 € | Xavier Adda",
      metaDescription:
        "Site internet pour restaurant à partir de 800 € : horaires, carte lisible sur téléphone, réservation, référencement local. Première version en 2 à 3 jours.",
      tagline:
        "Vos horaires, votre carte lisible sur téléphone et la réservation. À partir de 800 €, première version en 2 à 3 jours.",
      intro:
        "Le client qui cherche où manger a son téléphone à la main et peu de patience. Il veut savoir si vous êtes ouvert, ce que vous servez, à quel prix, et comment réserver. Cette offre couvre exactement cela : 2 à 3 pages, la carte écrite en toutes lettres, un moyen de réserver et le référencement local de base.",
      pricing: "À partir de 800 €",
      audience: [
        "Restaurants traditionnels, bistrots et brasseries",
        "Pizzerias, crêperies et restauration rapide",
        "Salons de thé, cafés et bars à vin",
        "Traiteurs et tables d'hôtes",
      ],
      sections: [
        {
          title: "Ce que doit faire le site d'un restaurant",
          paragraphs: [
            "Avant de pousser votre porte, un client vérifie quatre choses : êtes-vous ouvert ce soir, que mange-t-on chez vous, combien ça coûte, et comment réserver. S'il ne trouve pas la réponse en quelques secondes, il regarde le restaurant suivant dans la liste.",
            "Le site sert à donner ces quatre réponses sans détour, sur un écran de téléphone, et à apparaître quand quelqu'un cherche un restaurant dans votre quartier.",
            "Il ne remplace ni votre fiche Google ni votre salle. Il les complète : c'est le seul endroit en ligne où vous décidez de ce qui est affiché, sans commission et sans les concurrents affichés juste à côté.",
          ],
        },
        {
          title: "Les 2 ou 3 pages qui suffisent",
          paragraphs: [
            "La page d'accueil affiche tout de suite les horaires, l'adresse, le téléphone et le bouton pour réserver, avec quelques photos de la salle et des assiettes. Sur un téléphone, le numéro est un bouton : on appuie, ça appelle.",
            "La page de la carte présente vos plats et vos prix, écrits en texte. Selon la taille de votre carte, elle peut tenir sur la page d'accueil.",
            "La page pratique regroupe l'accès, le plan, le stationnement, les moyens de paiement, les repas de groupe et la privatisation si vous en proposez.",
          ],
          link: { href: "/realisations/restaurant-bistrot", label: "Voir la maquette d'un site de restaurant" },
        },
        {
          title: "Une carte écrite, pas un fichier à télécharger",
          paragraphs: [
            "La carte en PDF ou en photo est l'erreur la plus fréquente. Sur un téléphone, il faut la télécharger, zoomer et faire défiler dans tous les sens. Beaucoup de visiteurs abandonnent avant d'avoir lu une entrée.",
            "Google lit mal ces fichiers. Une carte écrite en texte, elle, fait ressortir votre restaurant quand quelqu'un cherche un plat précis près de chez lui.",
            "Elle se corrige aussi plus vite. Un plat qui change, un prix qui bouge : vous m'envoyez la modification et la carte est à jour, sans refaire un document.",
          ],
        },
        {
          title: "Réserver sans chercher",
          paragraphs: [
            "Trois façons de faire, de la plus simple à la plus complète. Le téléphone : un bouton d'appel visible sur chaque page. Le formulaire : le client indique la date, l'heure et le nombre de couverts, vous recevez la demande par mail et vous confirmez.",
            "Troisième façon, si vous utilisez déjà un outil de réservation : le bouton du site y renvoie directement. Le client réserve comme d'habitude, vous ne changez rien à votre organisation.",
            "Le bouton d'appel et le formulaire sont compris dans l'offre. Le bon choix dépend de votre salle : un restaurant de vingt couverts n'a pas les mêmes besoins qu'une brasserie qui tourne midi et soir.",
          ],
        },
        {
          title: "Être trouvé dans votre quartier",
          paragraphs: [
            "La plupart des recherches de restaurant se font sur place, au dernier moment. Le site indique donc clairement votre type de cuisine, votre ville et votre quartier, dans les titres comme dans le texte.",
            "Le référencement de base est compris dans le prix : titres et descriptions de chaque page, données de restaurant lisibles par Google (cuisine, adresse, horaires, carte), plan du site, déclaration dans la Search Console, pages rapides sur mobile.",
            "Votre fiche Google et vos avis comptent autant que le site. Les horaires doivent être les mêmes partout : un client qui trouve porte close alors que Google annonçait une ouverture ne revient pas. Et je ne promets pas une première place, personne ne peut la garantir.",
          ],
          link: { href: "/blog/site-internet-restaurant", label: "Lire : ce qui compte vraiment sur un site de restaurant" },
        },
        {
          title: "Ce que la loi demande sur le site d'un restaurant",
          paragraphs: [
            "Comme tout site professionnel, celui d'un restaurant affiche des mentions légales : le nom de l'entreprise, son adresse, un téléphone ou un mail, le numéro SIREN et le nom de l'hébergeur.",
            "Les prix que vous publiez sont ceux que le client paiera : toutes taxes et service compris, comme sur la carte en salle.",
            "L'information sur les allergènes est obligatoire dans votre établissement. Dès que l'on peut commander en ligne, elle doit aussi être accessible avant la commande. Sur une simple carte en ligne, l'indiquer reste un service rendu au client. Ces points sont à valider avec votre comptable ou votre syndicat professionnel si votre cas sort de l'ordinaire.",
          ],
        },
        {
          title: "Combien coûte un site internet de restaurant",
          paragraphs: [
            "800 € pour le site décrit sur cette page : 2 à 3 pages, la carte en texte, le bouton d'appel et le formulaire de réservation, le référencement de base, les mentions légales et la mise en ligne. S'y ajoutent le nom de domaine et l'hébergement, environ 100 à 150 € par an, à votre nom.",
            "Le prix varie si vous avez besoin de plus. Les deux demandes les plus courantes : un tableau de bord personnalisé, pour modifier vous-même la carte, les horaires ou le plat du jour, et l'intégration d'un outil de commande en ligne, pour la vente à emporter ou la livraison.",
            "Dans ces cas, je vous donne un prix après avoir compris ce que vous utilisez déjà et ce que vous voulez gérer seul. Il est annoncé avant de commencer, jamais en cours de route.",
          ],
          link: { href: "/services/site-vitrine", label: "Voir l'offre site vitrine complète" },
        },
        {
          title: "Ce que je peux vous montrer, et ce que je n'ai pas encore",
          paragraphs: [
            "Je n'ai pas encore de site de restaurant en ligne à vous montrer. Mes clients viennent d'autres métiers, et leurs avis sont publics sur ma fiche Google.",
            "Ce que je peux vous montrer : une maquette complète de site de restaurant, consultable en ligne, avec la carte, les horaires et la réservation. Elle sert de point de départ, puis elle est adaptée à votre cuisine, vos photos et vos couleurs.",
          ],
          link: { href: "/realisations/restaurant-bistrot", label: "Ouvrir la maquette restaurant" },
        },
      ],
      deliverables: [
        "2 à 3 pages : accueil, carte, informations pratiques",
        "Carte écrite en texte, lisible sur téléphone",
        "Horaires, adresse et plan d'accès",
        "Bouton d'appel direct et formulaire de réservation",
        "Lien vers votre outil de réservation si vous en avez un",
        "Référencement local de base et déclaration dans Google Search Console",
        "Mentions légales et page sur les données personnelles",
        "Affichage adapté au téléphone, à la tablette et à l'ordinateur",
      ],
      process: [
        { step: "Appel", description: "Vous me parlez de votre restaurant, de votre clientèle et de la façon dont on réserve chez vous." },
        { step: "Carte et photos", description: "Vous m'envoyez la carte, vos horaires et quelques photos de la salle et des plats." },
        { step: "Première version", description: "Vous recevez une première version du site 2 à 3 jours après l'envoi de la carte et des photos." },
        { step: "Validation", description: "Vous regardez le site sur votre téléphone et vous me dites ce qu'il faut corriger." },
        { step: "Mise en ligne", description: "Le site est publié sur votre nom de domaine et déclaré à Google." },
      ],
      faqs: [
        {
          q: "Combien coûte la création d'un site internet pour un restaurant ?",
          a: "À partir de 800 € pour un site de 2 à 3 pages avec la carte, les horaires et la réservation. Le nom de domaine et l'hébergement s'ajoutent, environ 100 à 150 € par an. Le prix varie si vous voulez un tableau de bord personnalisé ou l'intégration d'un outil de commande en ligne.",
        },
        {
          q: "En combien de temps le site est-il prêt ?",
          a: "Vous recevez une première version 2 à 3 jours après m'avoir envoyé la carte, les horaires et les photos. La mise en ligne suit vos corrections.",
        },
        {
          q: "Puis-je changer la carte moi-même ?",
          a: "Dans l'offre de base, vous m'envoyez les changements et je mets la carte à jour. Si vous voulez la modifier seul, depuis votre téléphone ou votre ordinateur, il faut un tableau de bord personnalisé : c'est possible, avec un prix à part.",
        },
        {
          q: "Peut-on commander des plats à emporter sur le site ?",
          a: "Oui, en intégrant un outil de commande en ligne. Ce n'est pas compris dans les 800 € : le prix dépend de l'outil choisi et de ce que vous voulez proposer, retrait sur place ou livraison.",
        },
        {
          q: "Peut-on réserver une table en ligne ?",
          a: "Oui. Le formulaire de réservation est compris : vous recevez la demande par mail et vous confirmez. Si vous utilisez déjà un outil de réservation, le bouton du site y renvoie.",
        },
        {
          q: "Faut-il mettre les prix sur le site ?",
          a: "Oui. Un client qui ne trouve pas les prix suppose que c'est cher, ou va voir ailleurs. Une carte avec ses prix, à jour, évite aussi les mauvaises surprises à table.",
        },
        {
          q: "J'ai déjà une fiche Google, pourquoi un site en plus ?",
          a: "La fiche Google vous fait apparaître sur la carte. Le site donne ce qu'elle ne montre pas bien : la carte complète, l'ambiance, la privatisation, la réservation directe. Les deux se renforcent.",
        },
      ],
    },
    en: {
      techName: "Restaurant website",
      h1: "Website design for restaurants",
      metaTitle: "Restaurant Website Design, from €800 | Xavier Adda",
      metaDescription:
        "Restaurant website from €800: opening hours, a menu readable on mobile, booking and baseline local SEO. First version in 2 to 3 days.",
      tagline: "Your opening hours, a menu readable on mobile and booking. From €800, first version in 2 to 3 days.",
      intro:
        "Someone looking for a place to eat has a phone in hand and little patience. They want to know if you are open, what you serve, at what price, and how to book. This offer covers exactly that: 2 to 3 pages, the menu written as text, a way to book and baseline local SEO.",
      pricing: "From €800",
      audience: [
        "Traditional restaurants, bistros and brasseries",
        "Pizzerias, crêperies and quick-service restaurants",
        "Tea rooms, cafés and wine bars",
        "Caterers and guest tables",
      ],
      deliverables: [
        "2 to 3 pages: home, menu, practical information",
        "Menu written as text, readable on mobile",
        "Opening hours, address and map",
        "Tap-to-call button and booking form",
        "Link to your booking tool if you have one",
        "Baseline local SEO and Google Search Console submission",
        "Legal notice and privacy page",
        "Responsive on mobile, tablet and desktop",
      ],
      process: [
        { step: "Call", description: "You tell me about your restaurant, your customers and how people book." },
        { step: "Menu and photos", description: "You send me the menu, your opening hours and a few photos." },
        { step: "First version", description: "You get a first version of the site 2 to 3 days after sending the menu and photos." },
        { step: "Review", description: "You check the site on your phone and tell me what to fix." },
        { step: "Launch", description: "The site goes live on your domain and is submitted to Google." },
      ],
      faqs: [
        {
          q: "How much does a restaurant website cost?",
          a: "From €800 for a 2 to 3 page site with the menu, opening hours and booking. Domain and hosting are extra, around €100-150 per year. The price varies if you want a custom dashboard or an online ordering tool integrated.",
        },
        {
          q: "Can I update the menu myself?",
          a: "In the base offer, you send me the changes and I update the menu. Editing it yourself requires a custom dashboard, priced separately.",
        },
        {
          q: "Can customers order takeaway on the site?",
          a: "Yes, by integrating an online ordering tool. It is not included in the €800: the price depends on the tool and on what you want to offer.",
        },
      ],
    },
  },

  "boutique-en-ligne": {
    slug: "boutique-en-ligne",
    slugEn: "online-store",
    related: ["site-vitrine", "audit-seo", "maintenance-hebergement"],
    fr: {
      techName: "Boutique en ligne",
      h1: "Création de boutique en ligne ·WooCommerce & sur-mesure",
      metaTitle: "Création Boutique en Ligne E-commerce | Xavier Adda",
      metaDescription:
        "Création de boutique en ligne WooCommerce ou sur-mesure. Paiement Stripe, livraison, SEO produit. À partir de 5 000€. Freelance Île-de-France.",
      tagline: "Boutique en ligne WooCommerce ou Next.js, paiement Stripe, SEO produit.",
      intro:
        "WooCommerce pour démarrer rapidement avec un catalogue standard, ou Next.js + Stripe pour une marque premium ou un catalogue complexe. Paiement CB/Apple Pay/Google Pay, gestion stocks, livraison Mondial Relay/Colissimo, schema Product et Google Merchant Center.",
      pricing: "À partir de 5 000€",
      audience: [
        "Marques DTC lançant leur première boutique",
        "Artisans et créateurs voulant vendre en ligne",
        "Commerces locaux ouvrant un canal e-commerce",
        "Entreprises B2B avec catalogue de produits",
      ],
      deliverables: [
        "Boutique WooCommerce ou Next.js + Stripe selon vos besoins",
        "Fiches produits optimisées SEO (schema Product, images)",
        "Tunnel de paiement Stripe (CB, Apple Pay, Google Pay)",
        "Gestion stocks, taxes, livraison (Mondial Relay, Colissimo)",
        "Compte client, suivi commandes, factures PDF",
        "Sitemap produit, Google Merchant Center, Pixel Meta",
        "Formation administration (2h) + documentation",
      ],
      process: [
        { step: "Cadrage", description: "Analyse du catalogue, des besoins logistiques et fiscaux." },
        { step: "Setup", description: "Installation de la plateforme, design boutique et fiches type." },
        { step: "Catalogue", description: "Import des produits, configuration paiement et livraison." },
        { step: "Lancement", description: "Tests, formation, mise en ligne et SAV 1 mois." },
      ],
      faqs: [
        {
          q: "WooCommerce ou solution sur-mesure ?",
          a: "WooCommerce convient à 90% des projets avec un catalogue standard. Pour une marque premium, un catalogue complexe ou une volonté de différenciation forte, je recommande du sur-mesure (Next.js + Stripe).",
        },
        {
          q: "Quels sont les frais récurrents ?",
          a: "Hébergement (15-50€/mois), nom de domaine (15€/an), Stripe (1.4% + 0.25€ par transaction), et optionnellement la maintenance.",
        },
        {
          q: "Pouvez-vous migrer ma boutique existante ?",
          a: "Oui, je migre depuis Shopify, PrestaShop ou WooCommerce vers une nouvelle plateforme en préservant le SEO (redirections 301, structure URL).",
        },
      ],
    },
    en: {
      techName: "E-commerce store",
      h1: "Online store, WooCommerce and custom builds",
      metaTitle: "Online Store and E-commerce Development | Xavier Adda",
      metaDescription:
        "WooCommerce or custom online store. Stripe payments, shipping, product SEO. From €5,000. Freelance developer, Paris area and remote.",
      tagline: "Online store on WooCommerce or Next.js, Stripe payments, product SEO.",
      intro:
        "WooCommerce to launch fast with a standard catalog, or Next.js + Stripe for a premium brand or complex catalog. Card/Apple Pay/Google Pay checkout, stock management, shipping integrations (Mondial Relay/Colissimo), Product schema and Google Merchant Center.",
      pricing: "From €5,000",
      audience: [
        "DTC brands launching their first store",
        "Craftsmen and creators selling online",
        "Local shops opening an e-commerce channel",
        "B2B companies with a product catalog",
      ],
      deliverables: [
        "WooCommerce or Next.js + Stripe store depending on your needs",
        "SEO-optimized product pages (Product schema, images)",
        "Stripe checkout (card, Apple Pay, Google Pay)",
        "Stock, tax and shipping management (Mondial Relay, Colissimo)",
        "Customer account, order tracking, PDF invoices",
        "Product sitemap, Google Merchant Center, Meta Pixel",
        "Admin training (2h) and documentation",
      ],
      process: [
        { step: "Scoping", description: "Review of catalog, logistics and tax requirements." },
        { step: "Setup", description: "Install the platform, design the store and product templates." },
        { step: "Catalog", description: "Import products, configure payments and shipping." },
        { step: "Launch", description: "Tests, training, go-live and 1 month of post-launch support." },
      ],
      faqs: [
        {
          q: "WooCommerce or a custom build?",
          a: "WooCommerce fits 90% of projects with a standard catalog. For a premium brand, a complex catalog or strong differentiation, I recommend a custom build (Next.js + Stripe).",
        },
        {
          q: "What are the recurring costs?",
          a: "Hosting (€15-50/month), domain (€15/year), Stripe (1.4% + €0.25 per transaction), and optionally maintenance.",
        },
        {
          q: "Can you migrate my existing store?",
          a: "Yes. I migrate from Shopify, PrestaShop or WooCommerce to a new platform while preserving SEO (301 redirects, URL structure).",
        },
      ],
    },
  },

  "application-sur-mesure": {
    slug: "application-sur-mesure",
    slugEn: "custom-web-application",
    related: ["developpement-nextjs", "developpement-symfony", "developpement-laravel"],
    fr: {
      techName: "Application sur-mesure",
      h1: "Création d'application web sur-mesure ·Next.js & React",
      metaTitle: "Création Application Web Sur-Mesure | Xavier Adda Freelance",
      metaDescription:
        "Création d'applications web sur-mesure : SaaS, dashboards, MVP. Next.js, React, API. 11+ ans d'expérience. Freelance Île-de-France & Remote.",
      tagline:
        "Application web sur-mesure : SaaS, MVP, dashboard métier, plateforme.",
      intro:
        "Next.js + TypeScript en front, Symfony, Laravel ou Node pour l'API, PostgreSQL + Prisma. Authentification, paiements Stripe, jobs asynchrones, tests et CI/CD. Déploiement Vercel ou self-hosted Docker selon le besoin.",
      pricing: "À partir de 15 000€",
      audience: [
        "Fondateurs de startup lançant un MVP",
        "PME ayant besoin d'un outil métier interne",
        "SaaS B2B en phase de scale",
        "Entreprises modernisant un outil legacy",
      ],
      deliverables: [
        "Application Next.js 15 App Router + TypeScript strict",
        "Authentification (Better Auth, OAuth, magic link, SSO)",
        "Base de données PostgreSQL + Prisma ORM",
        "API REST ou GraphQL documentée",
        "Dashboard admin, gestion utilisateurs et permissions",
        "Intégrations (Stripe, Resend, S3, webhooks)",
        "Tests, CI/CD, monitoring et documentation",
      ],
      process: [
        { step: "Discovery", description: "2 ateliers pour cadrer le MVP et prioriser les features." },
        { step: "Sprint 0", description: "Setup technique, design system, CI/CD, premiers écrans." },
        { step: "Sprints", description: "Itérations 1-2 semaines avec démos régulières." },
        { step: "Launch", description: "Beta privée, ajustements, lancement public et accompagnement." },
      ],
      faqs: [
        {
          q: "Combien coûte un MVP ?",
          a: "Un MVP fonctionnel se situe entre 15 000 et 40 000€ selon le périmètre. Je propose un devis fixe après cadrage initial offert.",
        },
        {
          q: "Combien de temps pour un MVP ?",
          a: "Entre 6 et 12 semaines selon la complexité. Je travaille en sprints courts avec des démos régulières pour itérer rapidement.",
        },
        {
          q: "Êtes-vous disponible pour de la mission longue ?",
          a: "Oui, je peux m'engager sur 3 à 12 mois en tant que CTO fractionnel ou lead dev de votre produit.",
        },
      ],
    },
    en: {
      techName: "Custom application",
      h1: "Custom web application development, Next.js and React",
      metaTitle: "Custom Web Application Development | Xavier Adda",
      metaDescription:
        "Custom web applications: SaaS, dashboards, MVPs. Next.js, React, APIs. 11+ years of experience. Freelance, Paris area and remote.",
      tagline: "Custom web application: SaaS, MVP, internal dashboard, platform.",
      intro:
        "Next.js + TypeScript on the front, Symfony, Laravel or Node for the API, PostgreSQL + Prisma. Auth, Stripe payments, async jobs, tests and CI/CD. Deployed on Vercel or self-hosted Docker depending on your needs.",
      pricing: "From €15,000",
      audience: [
        "Startup founders launching an MVP",
        "SMBs needing an internal business tool",
        "B2B SaaS in scale-up phase",
        "Companies modernizing a legacy tool",
      ],
      deliverables: [
        "Next.js 15 App Router app with strict TypeScript",
        "Authentication (Better Auth, OAuth, magic link, SSO)",
        "PostgreSQL database with Prisma ORM",
        "Documented REST or GraphQL API",
        "Admin dashboard, user and permission management",
        "Integrations (Stripe, Resend, S3, webhooks)",
        "Tests, CI/CD, monitoring and documentation",
      ],
      process: [
        { step: "Discovery", description: "2 workshops to scope the MVP and prioritize features." },
        { step: "Sprint 0", description: "Tech setup, design system, CI/CD, first screens." },
        { step: "Sprints", description: "1-2 week iterations with regular demos." },
        { step: "Launch", description: "Private beta, adjustments, public launch and follow-up." },
      ],
      faqs: [
        {
          q: "How much does an MVP cost?",
          a: "A working MVP runs between €15,000 and €40,000 depending on scope. Fixed quote after a free initial scoping session.",
        },
        {
          q: "How long for an MVP?",
          a: "Between 6 and 12 weeks depending on complexity. Short sprints with regular demos so we can iterate fast.",
        },
        {
          q: "Are you available for long engagements?",
          a: "Yes. I can commit to 3-12 months as fractional CTO or lead developer on your product.",
        },
      ],
    },
  },

  "audit-seo": {
    slug: "audit-seo",
    slugEn: "seo-audit",
    related: ["refonte-site", "site-vitrine", "maintenance-hebergement"],
    fr: {
      techName: "Audit SEO",
      h1: "Audit SEO complet + plan d'action ·Freelance",
      metaTitle: "Audit SEO Freelance 350€ + Plan d'Action | Xavier Adda",
      metaDescription:
        "Audit SEO technique et stratégique de votre site à 350€. Core Web Vitals, schema, contenu, crawl. Plan d'action priorisé. Livré en 5 jours.",
      tagline:
        "Audit SEO technique et stratégique, plan d'action 90 jours, livré en 5 jours.",
      intro:
        "Crawl complet (Screaming Frog, PageSpeed, Search Console), audit technique (Core Web Vitals, schema, indexation), audit on-page (titles, descriptions, Hn, contenu) et analyse de 3-5 concurrents. Rapport PDF 40-60 pages et plan d'action priorisé impact × effort.",
      pricing: "350€ (forfait)",
      audience: [
        "Sites existants qui stagnent ou perdent du trafic",
        "Entreprises avant une refonte SEO",
        "Boutiques en ligne avec un catalogue mal indexé",
        "Sites locaux invisibles sur leur zone géographique",
      ],
      deliverables: [
        "Rapport d'audit PDF complet (40-60 pages)",
        "Analyse technique : Core Web Vitals, crawl, indexation",
        "Analyse on-page : titles, descriptions, hiérarchie, contenu",
        "Analyse schema markup et données structurées",
        "Analyse concurrence sur 3-5 concurrents",
        "Plan d'action priorisé sur 90 jours (impact × effort)",
        "Visioconférence 1h de restitution",
      ],
      process: [
        { step: "Brief", description: "Comprendre vos objectifs business et votre cible." },
        { step: "Crawl", description: "Analyse technique complète avec Screaming Frog, PageSpeed, Search Console." },
        { step: "Audit", description: "Rapport détaillé avec priorisation des actions." },
        { step: "Restitution", description: "Présentation, échange et remise du plan d'action." },
      ],
      faqs: [
        {
          q: "Pouvez-vous aussi implémenter les correctifs ?",
          a: "Oui, je propose un accompagnement à la mise en œuvre en sus (TJM 450€ ou forfait selon l'ampleur).",
        },
        {
          q: "L'audit couvre-t-il le SEO local ?",
          a: "Oui : Google Business Profile, schema LocalBusiness, citations NAP, et analyse de la SERP locale sur votre zone.",
        },
        {
          q: "Combien de temps pour voir des résultats SEO ?",
          a: "Les corrections techniques peuvent donner des gains en 2-4 semaines. Les gains de positionnement durables prennent 3-6 mois.",
        },
      ],
    },
    en: {
      techName: "SEO Audit",
      h1: "Full SEO audit and action plan, freelance",
      metaTitle: "Freelance SEO Audit €350 with Action Plan | Xavier Adda",
      metaDescription:
        "Technical and strategic SEO audit for €350. Core Web Vitals, schema, content, crawl. Prioritized action plan. Delivered in 5 days.",
      tagline: "Technical and strategic SEO audit, 90-day action plan, delivered in 5 days.",
      intro:
        "Full crawl (Screaming Frog, PageSpeed, Search Console), technical audit (Core Web Vitals, schema, indexing), on-page audit (titles, descriptions, headings, content) and analysis of 3-5 competitors. 40-60 page PDF report and action plan prioritized by impact and effort.",
      pricing: "€350 (flat fee)",
      audience: [
        "Existing sites that stagnate or lose traffic",
        "Companies preparing an SEO redesign",
        "Online stores with a poorly indexed catalog",
        "Local sites invisible in their area",
      ],
      deliverables: [
        "Complete PDF audit report (40-60 pages)",
        "Technical analysis: Core Web Vitals, crawl, indexing",
        "On-page analysis: titles, descriptions, hierarchy, content",
        "Schema markup and structured data analysis",
        "Competitive analysis on 3-5 competitors",
        "Prioritized 90-day action plan (impact x effort)",
        "1h video call to walk through the report",
      ],
      process: [
        { step: "Brief", description: "Understand your business goals and audience." },
        { step: "Crawl", description: "Full technical analysis with Screaming Frog, PageSpeed, Search Console." },
        { step: "Audit", description: "Detailed report with prioritized actions." },
        { step: "Review", description: "Walkthrough, Q&A and handover of the action plan." },
      ],
      faqs: [
        {
          q: "Can you also implement the fixes?",
          a: "Yes. I offer hands-on implementation as a separate engagement (€450/day or flat fee depending on scope).",
        },
        {
          q: "Does the audit cover local SEO?",
          a: "Yes: Google Business Profile, LocalBusiness schema, NAP citations, and local SERP analysis for your area.",
        },
        {
          q: "How long until I see SEO results?",
          a: "Technical fixes can show gains in 2-4 weeks. Sustained ranking improvements take 3-6 months.",
        },
      ],
    },
  },

  "refonte-site": {
    slug: "refonte-site",
    slugEn: "website-redesign",
    related: ["audit-seo", "site-vitrine", "boutique-en-ligne"],
    fr: {
      techName: "Refonte de site",
      h1: "Refonte de site internet ·design, performance & SEO",
      metaTitle: "Refonte Site Internet Freelance | Xavier Adda",
      metaDescription:
        "Refonte de site internet : nouveau design, performance, SEO préservé et amélioré. Migration sans perte de trafic. Freelance Île-de-France.",
      tagline:
        "Refonte de site avec préservation du SEO existant et amélioration des Core Web Vitals.",
      intro:
        "Cartographie du site existant (pages, contenus, trafic, positions Google), plan de migration avec mapping URL et redirections 301, refonte sur environnement de staging, bascule contrôlée et monitoring 30 jours.",
      pricing: "Sur devis (à partir de 4 000€)",
      audience: [
        "Sites WordPress / Drupal / Joomla vieillissants",
        "Sites lents (Core Web Vitals au rouge)",
        "Sites avec un fort trafic SEO à préserver",
        "E-commerce changeant de plateforme",
      ],
      deliverables: [
        "Audit du site existant (contenu, SEO, technique)",
        "Plan de migration avec mapping URL et redirections 301",
        "Nouveau design responsive et moderne",
        "Migration de tout le contenu sans perte",
        "Amélioration Core Web Vitals (cible 95+ Lighthouse)",
        "Monitoring post-migration (Search Console, GA4)",
        "Garantie : aucune perte de trafic SEO (sinon corrigée gratuitement)",
      ],
      process: [
        { step: "Audit", description: "Cartographie du site existant : pages, contenus, trafic, positions Google." },
        { step: "Plan", description: "Stratégie de migration avec mapping et plan de redirections." },
        { step: "Build", description: "Refonte sur environnement de staging, validation page par page." },
        { step: "Migration", description: "Bascule contrôlée, monitoring 30 jours et corrections." },
      ],
      faqs: [
        {
          q: "Allez-vous garder mon contenu existant ?",
          a: "Oui, je migre l'intégralité du contenu (textes, images, pages). On profite de la refonte pour améliorer ce qui peut l'être, mais rien n'est supprimé sans validation.",
        },
        {
          q: "Mes URLs vont-elles changer ?",
          a: "Idéalement non. Si elles doivent changer (mauvaise structure), je mets en place des redirections 301 pour préserver le SEO.",
        },
        {
          q: "Combien de temps pour une refonte ?",
          a: "4 à 8 semaines pour un site vitrine, 8 à 16 semaines pour un e-commerce ou une app.",
        },
      ],
    },
    en: {
      techName: "Website redesign",
      h1: "Website redesign, design, performance and SEO",
      metaTitle: "Freelance Website Redesign | Xavier Adda",
      metaDescription:
        "Website redesign: new design, performance, SEO preserved and improved. Migration without traffic loss. Freelance, Paris area and remote.",
      tagline: "Website redesign that preserves existing SEO and improves Core Web Vitals.",
      intro:
        "Mapping of the existing site (pages, content, traffic, Google rankings), migration plan with URL mapping and 301 redirects, rebuild on staging, controlled cutover and 30 days of monitoring.",
      pricing: "Custom quote (from €4,000)",
      audience: [
        "Aging WordPress / Drupal / Joomla sites",
        "Slow sites (Core Web Vitals in the red)",
        "Sites with significant SEO traffic to preserve",
        "E-commerce stores changing platform",
      ],
      deliverables: [
        "Audit of the existing site (content, SEO, technical)",
        "Migration plan with URL mapping and 301 redirects",
        "New responsive, modern design",
        "Full content migration with no loss",
        "Improved Core Web Vitals (target 95+ Lighthouse)",
        "Post-migration monitoring (Search Console, GA4)",
        "Guarantee: no SEO traffic loss (or fixed for free)",
      ],
      process: [
        { step: "Audit", description: "Map the existing site: pages, content, traffic, Google rankings." },
        { step: "Plan", description: "Migration strategy with mapping and redirect plan." },
        { step: "Build", description: "Rebuild on staging, page-by-page validation." },
        { step: "Migration", description: "Controlled cutover, 30 days of monitoring and fixes." },
      ],
      faqs: [
        {
          q: "Will you keep my existing content?",
          a: "Yes. I migrate all content (text, images, pages). We improve what can be improved, but nothing is deleted without your approval.",
        },
        {
          q: "Will my URLs change?",
          a: "Ideally no. If they have to change (bad structure), I set up 301 redirects to preserve SEO.",
        },
        {
          q: "How long for a redesign?",
          a: "4 to 8 weeks for a showcase site, 8 to 16 weeks for e-commerce or an app.",
        },
      ],
    },
  },

  "maintenance-hebergement": {
    slug: "maintenance-hebergement",
    slugEn: "website-maintenance",
    related: ["site-vitrine", "audit-seo", "refonte-site"],
    fr: {
      techName: "Maintenance & hébergement",
      h1: "Maintenance & hébergement de site internet",
      metaTitle: "Maintenance Site Internet & Hébergement | Xavier Adda",
      metaDescription:
        "Maintenance technique, mises à jour, sauvegardes, sécurité et hébergement performant pour votre site internet. À partir de 80€/mois.",
      tagline:
        "Hébergement performant, mises à jour, sauvegardes quotidiennes et monitoring 24/7.",
      intro:
        "Hébergement Vercel, OVH ou Hostinger selon le projet. Mises à jour mensuelles WordPress, thèmes et plugins. Sauvegardes quotidiennes externalisées, certificat SSL, monitoring uptime avec alertes, et support par email sous 24h.",
      pricing: "À partir de 80€/mois",
      audience: [
        "Tous les sites WordPress (très exposés aux failles)",
        "Sites e-commerce (interruption = perte de CA)",
        "Sites SEO-dépendants ne pouvant pas tomber",
        "Entreprises sans équipe technique interne",
      ],
      deliverables: [
        "Hébergement haute performance (Vercel, OVH, Hostinger)",
        "Mises à jour WordPress, thèmes, plugins (mensuelles)",
        "Sauvegardes quotidiennes externalisées",
        "Certificat SSL et renouvellement automatique",
        "Monitoring uptime 24/7 et alertes",
        "Support technique par email (réponse 24h)",
        "Rapport mensuel d'activité",
      ],
      process: [
        { step: "Onboarding", description: "Audit de l'existant, migration vers infra performante." },
        { step: "Setup", description: "Configuration monitoring, sauvegardes et alertes." },
        { step: "Maintenance", description: "Cycle mensuel de mises à jour et vérifications." },
        { step: "Reporting", description: "Rapport mensuel et point trimestriel d'optimisation." },
      ],
      faqs: [
        {
          q: "Que se passe-t-il si mon site plante ?",
          a: "Monitoring 24/7 m'alerte automatiquement. J'interviens sous 4h en heures ouvrées, 24h le weekend. Sauvegarde restorable en quelques minutes.",
        },
        {
          q: "Y a-t-il un engagement de durée ?",
          a: "Non, mensuel sans engagement. Vous pouvez arrêter à tout moment avec préavis d'un mois.",
        },
        {
          q: "Pouvez-vous reprendre mon site existant ?",
          a: "Oui, audit de l'existant offert, puis migration sur infra performante (avec ou sans changement de prestataire).",
        },
      ],
    },
    en: {
      techName: "Maintenance & Hosting",
      h1: "Website maintenance and hosting",
      metaTitle: "Website Maintenance and Hosting | Xavier Adda",
      metaDescription:
        "Technical maintenance, updates, backups, security and reliable hosting for your website. From €80/month.",
      tagline: "Reliable hosting, updates, daily backups and 24/7 monitoring.",
      intro:
        "Hosting on Vercel, OVH or Hostinger depending on the project. Monthly WordPress, theme and plugin updates. Daily off-site backups, SSL certificate, uptime monitoring with alerts, and email support within 24h.",
      pricing: "From €80/month",
      audience: [
        "All WordPress sites (highly exposed to vulnerabilities)",
        "E-commerce sites (downtime = lost revenue)",
        "SEO-dependent sites that cannot go down",
        "Companies without an internal tech team",
      ],
      deliverables: [
        "High-performance hosting (Vercel, OVH, Hostinger)",
        "Monthly WordPress, theme and plugin updates",
        "Daily off-site backups",
        "SSL certificate with auto-renewal",
        "24/7 uptime monitoring and alerts",
        "Email support (24h response)",
        "Monthly activity report",
      ],
      process: [
        { step: "Onboarding", description: "Audit of the existing setup, migration to reliable infrastructure." },
        { step: "Setup", description: "Configure monitoring, backups and alerts." },
        { step: "Maintenance", description: "Monthly cycle of updates and checks." },
        { step: "Reporting", description: "Monthly report and quarterly optimization review." },
      ],
      faqs: [
        {
          q: "What happens if my site goes down?",
          a: "24/7 monitoring alerts me automatically. I respond within 4h on business hours, 24h on weekends. Backups can be restored in minutes.",
        },
        {
          q: "Is there a minimum commitment?",
          a: "No, monthly with no commitment. You can cancel any time with one month notice.",
        },
        {
          q: "Can you take over my existing site?",
          a: "Yes. Free audit of the existing setup, then migration to reliable infrastructure (with or without changing provider).",
        },
      ],
    },
  },

  "developpement-symfony": {
    slug: "developpement-symfony",
    slugEn: "symfony-development",
    related: ["application-sur-mesure", "developpement-laravel", "developpement-nextjs"],
    fr: {
      techName: "Symfony",
      h1: "Développeur Symfony freelance ·Île-de-France & Remote",
      metaTitle: "Développeur Symfony Freelance | Xavier Adda",
      metaDescription:
        "Développeur Symfony freelance avec 11+ ans d'expérience. APIs, migrations Symfony 3→7, audit. Île-de-France & Remote. TJM 450€.",
      tagline: "APIs robustes, migrations de version et applications métier sur Symfony 5, 6 et 7.",
      intro:
        "Je conçois et maintiens des applications Symfony depuis 2017. APIs REST/GraphQL, migrations legacy (Symfony 3.4 → 6.4 en production) et applications métier. En mission longue ou en renfort ponctuel.",
      pricing: "TJM 450€",
      audience: [
        "Startups ayant besoin d'un backend solide",
        "ESN cherchant un renfort Symfony senior",
        "PME avec un monolithe legacy à moderniser",
      ],
      deliverables: [
        "APIs REST/GraphQL documentées (OpenAPI)",
        "Migrations de version Symfony progressives sans downtime",
        "Architecture hexagonale, DDD léger, tests PHPUnit",
        "Intégration CI/CD",
        "Documentation et passation",
      ],
      process: [
        { step: "Cadrage", description: "Atelier de découverte pour cerner le besoin et l'existant." },
        { step: "Architecture", description: "Proposition d'architecture et roadmap." },
        { step: "Développement", description: "Sprints courts avec démos régulières." },
        { step: "Mise en prod", description: "Déploiement, monitoring, documentation." },
      ],
      faqs: [
        { q: "Versions anciennes ?", a: "Oui, j'ai migré Symfony 3.4 → 6.4 en prod sur 4 ans sans interruption." },
        { q: "Disponibilité ?", a: "TJM ou forfait, temps plein/partiel, télétravail ou Île-de-France." },
        { q: "Intégration équipe ?", a: "Oui, je m'adapte à vos process (Scrum, Kanban) et outils." },
      ],
    },
    en: {
      techName: "Symfony development",
      h1: "Freelance Symfony developer, Paris area and remote",
      metaTitle: "Freelance Symfony Developer | Xavier Adda",
      metaDescription:
        "Freelance Symfony developer with 11+ years of experience. APIs, Symfony 3 to 7 migrations, audits. Paris area and remote. €450/day.",
      tagline: "Robust APIs, version migrations and business apps on Symfony 5, 6 and 7.",
      intro:
        "I have been designing and maintaining Symfony applications since 2017. REST/GraphQL APIs, legacy migrations (Symfony 3.4 to 6.4 in production) and business apps. Long-term engagements or short reinforcement.",
      pricing: "€450/day",
      audience: [
        "Startups needing a solid backend",
        "IT services firms looking for a senior Symfony developer",
        "SMBs with a legacy monolith to modernize",
      ],
      deliverables: [
        "Documented REST/GraphQL APIs (OpenAPI)",
        "Progressive Symfony version migrations with no downtime",
        "Hexagonal architecture, light DDD, PHPUnit tests",
        "CI/CD integration",
        "Documentation and handover",
      ],
      process: [
        { step: "Scoping", description: "Discovery workshop to map the need and existing code." },
        { step: "Architecture", description: "Architecture proposal and roadmap." },
        { step: "Development", description: "Short sprints with regular demos." },
        { step: "Production", description: "Deployment, monitoring, documentation." },
      ],
      faqs: [
        { q: "Older versions?", a: "Yes, I migrated Symfony 3.4 to 6.4 in production over 4 years with no downtime." },
        { q: "Availability?", a: "Day rate or flat fee, full-time or part-time, remote or Paris area." },
        { q: "Team integration?", a: "Yes, I adapt to your process (Scrum, Kanban) and tools." },
      ],
    },
  },

  "developpement-laravel": {
    slug: "developpement-laravel",
    slugEn: "laravel-development",
    related: ["application-sur-mesure", "developpement-symfony", "developpement-nextjs"],
    fr: {
      techName: "Laravel",
      h1: "Développeur Laravel freelance ·Île-de-France & Remote",
      metaTitle: "Développeur Laravel Freelance | Xavier Adda",
      metaDescription:
        "Développeur et expert Laravel freelance pour SaaS, MVP et APIs. 11+ ans d'expérience PHP. Île-de-France et remote. TJM 450€.",
      tagline: "MVP rapides, SaaS scalables et APIs Laravel.",
      intro:
        "Expert Laravel avec 11+ ans de PHP : pour itérer vite sur un MVP ou consolider un SaaS en croissance : auth, abonnements Stripe, dashboards, jobs asynchrones, APIs.",
      pricing: "TJM 450€",
      audience: [
        "Fondateurs voulant lancer un MVP en quelques semaines",
        "SaaS B2B avec backend solide",
        "Agences cherchant un renfort Laravel senior",
      ],
      deliverables: [
        "MVP fonctionnel en 4-8 semaines",
        "Intégration Stripe / paiements / webhooks",
        "Queues, jobs et événements asynchrones",
        "Tests Pest / PHPUnit",
        "Déploiement Forge / Vapor / VPS",
      ],
      process: [
        { step: "Cadrage", description: "Définition du MVP et des user stories." },
        { step: "Sprint 0", description: "Setup projet, CI/CD, DB, auth." },
        { step: "Sprints", description: "Itérations 1-2 semaines avec démos." },
        { step: "Lancement", description: "Déploiement et suivi post-lancement." },
      ],
      faqs: [
        { q: "Coût MVP ?", a: "15-40k€ selon périmètre. Devis fixe après cadrage." },
        { q: "Hébergement ?", a: "Je gère Forge, Vapor ou VPS, avec maintenance optionnelle." },
      ],
    },
    en: {
      techName: "Laravel development",
      h1: "Freelance Laravel developer, Paris area and remote",
      metaTitle: "Freelance Laravel Developer | Xavier Adda",
      metaDescription:
        "Freelance Laravel developer for SaaS, MVP and APIs. 11+ years of PHP experience. Paris area and remote. €450/day.",
      tagline: "Fast MVPs, scalable SaaS and Laravel APIs.",
      intro:
        "Laravel to iterate fast on an MVP or consolidate a growing SaaS: auth, Stripe subscriptions, dashboards, async jobs, APIs.",
      pricing: "€450/day",
      audience: [
        "Founders looking to launch an MVP in weeks",
        "B2B SaaS with a solid backend",
        "Agencies looking for a senior Laravel developer",
      ],
      deliverables: [
        "Working MVP in 4-8 weeks",
        "Stripe / payments / webhooks integration",
        "Queues, jobs and async events",
        "Pest / PHPUnit tests",
        "Deployment on Forge / Vapor / VPS",
      ],
      process: [
        { step: "Scoping", description: "Define the MVP and user stories." },
        { step: "Sprint 0", description: "Project setup, CI/CD, DB, auth." },
        { step: "Sprints", description: "1-2 week iterations with demos." },
        { step: "Launch", description: "Deployment and post-launch follow-up." },
      ],
      faqs: [
        { q: "MVP cost?", a: "€15-40k depending on scope. Fixed quote after scoping." },
        { q: "Hosting?", a: "I handle Forge, Vapor or VPS, with optional maintenance." },
      ],
    },
  },

  "developpement-nextjs": {
    slug: "developpement-nextjs",
    slugEn: "nextjs-development",
    related: ["application-sur-mesure", "developpement-symfony", "developpement-laravel"],
    fr: {
      techName: "Next.js",
      h1: "Développeur Next.js freelance ·Île-de-France & Remote",
      metaTitle: "Développeur Next.js Freelance · Alternative à une agence | Xavier Adda",
      metaDescription:
        "Développeur Next.js / React freelance : l'alternative directe et plus abordable à une agence Next.js. SSR, App Router, performance et SEO. 11+ ans d'expérience. Île-de-France & Remote.",
      tagline: "Applications React/Next.js performantes, App Router, SSR, SEO et Core Web Vitals.",
      intro:
        "Next.js (App Router) pour les SaaS, dashboards, landing pages SEO. Optimisation Core Web Vitals, SSG/SSR adapté, intégration APIs (Symfony, Laravel, headless CMS).",
      pricing: "TJM 450€",
      audience: [
        "Startups SaaS construites sur Next.js",
        "Marques cherchant un site marketing performant SEO",
        "Équipes WordPress migrant vers headless",
        "Ceux qui cherchent une agence Next.js mais préfèrent un contact direct, moins cher",
      ],
      sections: [
        {
          title: "Agence Next.js ou développeur freelance : ce qui change pour vous",
          paragraphs: [
            "Si vous cherchez une agence Next.js, vous cherchez surtout quelqu'un qui sait livrer un site ou une application rapide, bien référencée et facile à faire évoluer. Une agence y répond avec une équipe : un commercial, un chef de projet, un ou plusieurs développeurs. J'y réponds seul, et c'est moi qui écris le code.",
            "Vous parlez donc à la personne qui développe. Une question technique reçoit une réponse dans la journée, sans intermédiaire. Le devis ne contient ni marge de structure ni gestion de projet facturée à part.",
            "Une agence reste le bon choix quand le projet demande plusieurs développeurs en parallèle ou une astreinte garantie par contrat. Pour un site marketing, un portail de contenu ou la première version d'une application, un développeur senior suffit le plus souvent.",
          ],
          link: { href: "/blog/freelance-ou-agence-nextjs", label: "Lire le comparatif complet : freelance ou agence Next.js" },
        },
        {
          title: "Ce que je construis avec Next.js",
          paragraphs: [
            "Des sites de contenu avec un back-office. Next.js affiche les pages, Payload CMS permet à votre équipe de publier sans développeur. C'est la base du portail du CRSE Île-de-France et du site de Copresen.",
            "Des applications avec comptes utilisateurs, tableaux de bord et API. FlowSolo, mon application de productivité, tourne sur Next.js 15, PostgreSQL et Prisma.",
            "Des sites vitrines et des pages marketing qui doivent bien se placer sur Google : pages générées à l'avance, images optimisées, données structurées. Le site que vous lisez est lui-même en Next.js.",
          ],
        },
        {
          title: "Combien coûte un projet Next.js",
          paragraphs: [
            "Je travaille au forfait quand le projet est défini, ou à la journée (450 €) pour renforcer une équipe ou pour une mission longue.",
            "Le prix dépend surtout de trois choses : le nombre de types de pages à concevoir, la présence d'un back-office ou d'un espace membre, et les services à brancher (paiement, e-mails, outils internes). Un site vitrine démarre à 2 500 €. Une application se chiffre après un premier échange.",
            "Vous recevez un devis détaillé sous 48 h, avec ce qui est inclus et ce qui ne l'est pas.",
          ],
        },
      ],
      projects: [
        { slug: "crse-idf", note: "Portail institutionnel en Next.js et Payload CMS, lancé par l'ARS Île-de-France en avril 2026 : 74 articles, espace membre et back-office." },
        { slug: "copresen", note: "Site d'un collectif de soignants en Next.js et Payload CMS, avec ressources téléchargeables et back-office en français." },
        { slug: "flowsolo", note: "Application de productivité en Next.js 15, PostgreSQL et Prisma, conçue et mise en production en solo." },
      ],
      deliverables: [
        "Next.js 15+ en App Router et TypeScript strict",
        "Score Lighthouse 95+ sur mobile",
        "SEO technique : sitemap, schema, metadata, hreflang",
        "Intégration shadcn/ui, TailwindCSS",
        "Déploiement Vercel ou self-hosted Docker",
      ],
      process: [
        { step: "Audit", description: "Analyse de l'existant ou maquette." },
        { step: "Setup", description: "Initialisation Next.js, design system, CI/CD." },
        { step: "Build", description: "Développement itératif avec previews Vercel." },
        { step: "Optim", description: "Core Web Vitals, SEO et accessibilité." },
      ],
      faqs: [
        { q: "Pourquoi choisir Next.js pour un site ou une application ?", a: "Next.js prépare les pages côté serveur ou à l'avance : elles s'affichent vite et Google lit tout leur contenu sans exécuter de JavaScript. Le même projet sert le site public, l'espace connecté et les API, ce qui évite de maintenir deux bases de code." },
        { q: "Peut-on migrer un site WordPress vers Next.js ?", a: "Oui, de deux façons. Soit WordPress reste votre outil de rédaction et Next.js affiche les pages (mode headless), soit le site est réécrit avec un autre back-office comme Payload CMS. Dans les deux cas, les anciennes adresses sont redirigées pour garder le référencement." },
        { q: "Travaillez-vous à distance, partout en France ?", a: "Oui. Je suis en Île-de-France et je travaille à distance avec des clients partout en France. Les points se font en visio, et vous suivez l'avancement sur une version de test en ligne, mise à jour à chaque livraison." },
        { q: "Qui maintient le site après la livraison ?", a: "Moi, si vous le souhaitez : mises à jour de Next.js et des dépendances, correctifs et évolutions. Le code vous appartient et il est documenté, un autre développeur peut donc le reprendre." },
        { q: "Freelance ou agence Next.js ?", a: "Une agence Next.js facture la structure (chef de projet, marge, intermédiaires). En freelance senior, vous avez le développeur en direct, un devis plus clair et souvent 30 à 50% moins cher. Pour un site ou une app Next.js, c'est le plus souvent suffisant." },
      ],
    },
    en: {
      techName: "Next.js development",
      h1: "Freelance Next.js developer, Paris area and remote",
      metaTitle: "Freelance Next.js Developer | Xavier Adda",
      metaDescription:
        "Freelance Next.js / React developer. SSR, App Router, performance and SEO. 11+ years of experience. Paris area and remote.",
      tagline: "High-performance React/Next.js apps, App Router, SSR, SEO and Core Web Vitals.",
      intro:
        "Next.js (App Router) for SaaS, dashboards, SEO landing pages. Core Web Vitals optimization, fitting SSG/SSR strategy, API integration (Symfony, Laravel, headless CMS).",
      pricing: "€450/day",
      audience: [
        "SaaS startups built on Next.js",
        "Brands looking for a fast SEO-focused marketing site",
        "WordPress teams migrating to headless",
      ],
      deliverables: [
        "Next.js 15+ on App Router with strict TypeScript",
        "Lighthouse 95+ on mobile",
        "Technical SEO: sitemap, schema, metadata, hreflang",
        "shadcn/ui and Tailwind CSS integration",
        "Deployment on Vercel or self-hosted Docker",
      ],
      process: [
        { step: "Audit", description: "Review existing code or mockups." },
        { step: "Setup", description: "Next.js init, design system, CI/CD." },
        { step: "Build", description: "Iterative development with Vercel previews." },
        { step: "Optim", description: "Core Web Vitals, SEO and accessibility." },
      ],
      faqs: [
        { q: "Why Next.js?", a: "SSR, SSG, routing, images, fonts, SEO and edge without config." },
        { q: "WordPress migration?", a: "Yes, headless (WP CMS + Next.js front) or full rewrite." },
      ],
    },
  },
  "implementation-ia": {
    slug: "implementation-ia",
    slugEn: "ai-integration",
    related: ["application-sur-mesure", "site-vitrine", "boutique-en-ligne"],
    fr: {
      h1: "Intégration d'IA dans votre site ou application",
      metaTitle: "Intégration IA pour site web et application | Xavier Adda Freelance",
      metaDescription:
        "Intégration de fonctionnalités IA (ChatGPT, Claude, RAG, chatbot) dans votre site ou application. Cas d'usage concrets, coûts maîtrisés.",
      techName: "Intégration IA",
      tagline:
        "Chatbot, recherche intelligente, génération de contenu : j'intègre l'IA dans votre site ou app sans usine à gaz.",
      intro:
        "OpenAI, Anthropic, Mistral. Vous avez une idée précise (chatbot de support, recherche en langage naturel, génération de devis, résumé de documents) et vous voulez l'intégrer proprement à votre stack existante. Je m'occupe du choix du modèle, du prompt engineering, du contrôle des coûts et du déploiement.",
      pricing: "Sur devis",
      audience: [
        "TPE et PME voulant ajouter une fonctionnalité IA concrète",
        "Sites e-commerce cherchant à automatiser le support client",
        "Plateformes de contenu voulant améliorer la recherche",
        "Équipes marketing pour générer ou résumer du contenu à grande échelle",
      ],
      deliverables: [
        "Fonctionnalité IA intégrée à votre site ou application existante",
        "Choix du modèle adapté au cas d'usage (OpenAI, Claude, Mistral, open source)",
        "Prompt engineering et tests sur vos cas réels",
        "Monitoring des coûts (tokens consommés, alertes de dépassement)",
        "Garde-fous : modération, fallback humain, limite de débit",
        "Documentation technique et formation à la maintenance",
        "1 mois de support inclus",
      ],
      process: [
        {
          step: "Cadrage",
          description:
            "Cas d'usage précis, données disponibles, contraintes de budget. Sélection du modèle adapté.",
        },
        {
          step: "Prototype",
          description:
            "Version fonctionnelle sous 1 semaine, testée sur vos vrais contenus pour valider la qualité.",
        },
        {
          step: "Intégration",
          description:
            "Branchement à votre stack, monitoring des coûts, garde-fous pour la production.",
        },
        {
          step: "Mise en ligne",
          description:
            "Déploiement, formation de votre équipe et 1 mois de support technique inclus.",
        },
      ],
      faqs: [
        {
          q: "Quel modèle choisir entre OpenAI, Claude et Mistral ?",
          a: "Ça dépend du cas d'usage. Claude est très bon pour les longs textes et l'analyse, GPT-4o pour le multimodal, Mistral pour des coûts réduits et la souveraineté française. Je benchmark sur vos vrais cas avant de décider, pas sur des promesses marketing.",
        },
        {
          q: "Combien ça coûte par mois en API ?",
          a: "Très variable. Un chatbot de support avec 500 requêtes/jour tourne autour de 30 à 80€/mois sur Claude Haiku. Je dimensionne au plus juste et mets en place du caching pour réduire la facture.",
        },
        {
          q: "Mes données sont-elles utilisées pour entraîner les modèles ?",
          a: "Non. OpenAI et Anthropic ne s'entraînent pas sur les données API par défaut. Pour les données sensibles, on peut basculer sur du Mistral hébergé en France ou un modèle open source auto-hébergé.",
        },
        {
          q: "Un chatbot IA, ça remplace un humain ?",
          a: "Non. Il prend en charge 60 à 80% des questions répétitives. Pour le reste, il transfère poliment à un humain. C'est un assistant, pas un remplaçant.",
        },
      ],
    },
    en: {
      h1: "AI integration for your website or application",
      metaTitle: "AI Integration for Websites and Apps | Xavier Adda",
      metaDescription:
        "Integrating AI features (ChatGPT, Claude, RAG, chatbots) into your website or app. Concrete use cases, controlled costs.",
      techName: "AI Integration",
      tagline:
        "Chatbot, smart search, content generation. I integrate AI into your site or app without overengineering.",
      intro:
        "OpenAI, Anthropic, Mistral. You have a specific idea (support chatbot, natural language search, quote generation, document summarization) and you want it cleanly integrated into your existing stack. I handle model selection, prompt engineering, cost control and deployment.",
      pricing: "Quote on request",
      audience: [
        "Small businesses wanting to add a concrete AI feature",
        "E-commerce sites looking to automate customer support",
        "Content platforms wanting to improve search",
        "Marketing teams generating or summarizing content at scale",
      ],
      deliverables: [
        "AI feature integrated into your existing website or application",
        "Model selection matched to the use case (OpenAI, Claude, Mistral, open source)",
        "Prompt engineering and testing on your real cases",
        "Cost monitoring (token consumption, budget alerts)",
        "Safeguards: moderation, human fallback, rate limiting",
        "Technical documentation and maintenance training",
        "1 month of support included",
      ],
      process: [
        {
          step: "Scoping",
          description:
            "Specific use case, available data, budget constraints. Model selection.",
        },
        {
          step: "Prototype",
          description:
            "Working version within a week, tested on your real content to validate quality.",
        },
        {
          step: "Integration",
          description:
            "Wired into your stack, cost monitoring, safeguards for production.",
        },
        {
          step: "Launch",
          description:
            "Deployment, team training and 1 month of technical support included.",
        },
      ],
      faqs: [
        {
          q: "Which model: OpenAI, Claude or Mistral?",
          a: "It depends on the use case. Claude is strong for long texts and analysis, GPT-4o for multimodal, Mistral for lower costs and French data sovereignty. I benchmark on your real cases before deciding, not on marketing promises.",
        },
        {
          q: "How much does it cost per month in API fees?",
          a: "Highly variable. A support chatbot with 500 requests per day runs around €30 to €80 per month on Claude Haiku. I size it precisely and add caching to reduce the bill.",
        },
        {
          q: "Will my data be used to train the models?",
          a: "No. OpenAI and Anthropic do not train on API data by default. For sensitive data, we can switch to Mistral hosted in France or a self-hosted open source model.",
        },
        {
          q: "Does an AI chatbot replace a human?",
          a: "No. It handles 60 to 80% of repetitive questions. For the rest, it politely hands off to a human. It is an assistant, not a replacement.",
        },
      ],
    },
  },
}

export const serviceSlugs = Object.keys(services) as ServiceSlug[]
export const serviceSlugsEn = (Object.values(services) as ServiceData[]).map(
  (s) => s.slugEn,
)

// Services mis en avant sur la home (ordre)
export const featuredServices: ServiceSlug[] = [
  "site-vitrine",
  "boutique-en-ligne",
  "application-sur-mesure",
  "implementation-ia",
  "audit-seo",
  "refonte-site",
  "maintenance-hebergement",
]

export function getServiceByLocaleSlug(
  slug: string,
  locale: "fr" | "en",
): ServiceData | undefined {
  return Object.values(services).find((s) =>
    locale === "fr" ? s.slug === slug : s.slugEn === slug,
  )
}

export function getLocalizedSlugs(locale: "fr" | "en"): string[] {
  return Object.values(services).map((s) => (locale === "fr" ? s.slug : s.slugEn))
}
