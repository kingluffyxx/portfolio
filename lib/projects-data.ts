export type ProjectSlug = "flowsolo" | "steamhunter" | "artedas" | "rexchange" | "mygreatdating" | "caliaze" | "ilearnromanian" | "theredmaster" | "crse-idf" | "copresen" | "pns"
export type Locale = "fr" | "en"

/** Locale-sensitive prose for a project */
export interface ProjectContent {
  title: string
  tagline: string
  description: string
  longDescription: string
  context: string
  highlights: string[]
  results: string[]
  statusLabel: string
  testimonial?: { quote: string; author?: string; role?: string; authorUrl?: string }
}

export interface ProjectData {
  slug: ProjectSlug
  /** Locale-neutral */
  image: string
  tags: string[]
  stack: { category: string; items: string[] }[]
  links: { live?: string; code?: string; android?: string; ios?: string }
  status: "live" | "development"
  datePublished: string
  fr: ProjectContent
  en: ProjectContent
}

export function getLocalizedProject(p: ProjectData, locale: Locale): ProjectContent {
  return locale === "en" ? p.en : p.fr
}

export const projects: Record<ProjectSlug, ProjectData> = {
  flowsolo: {
    slug: "flowsolo",
    image: "/images/projects/flowsolo.jpg",
    tags: ["Next.js 15", "TypeScript", "TailwindCSS", "PostgreSQL", "Prisma", "Better Auth"],
    stack: [
      { category: "Frontend", items: ["Next.js 15", "TypeScript", "TailwindCSS", "shadcn/ui"] },
      { category: "Backend", items: ["Next.js API Routes", "Prisma ORM", "PostgreSQL"] },
      { category: "Auth", items: ["Better Auth"] },
      { category: "Infra", items: ["Vercel", "Neon"] },
    ],
    links: { live: "https://flowsolo.app" },
    status: "live",
    datePublished: "2026-01-15",
    fr: {
      title: "FlowSolo : application de productivité pour solopreneurs",
      tagline:
        "Plateforme PARA/Second Brain : tâches, objectifs, time-tracking et analytiques unifiés.",
      description:
        "FlowSolo centralise l'organisation professionnelle des solopreneurs avec la méthodologie PARA et le concept de Second Brain.",
      longDescription:
        "FlowSolo est une application de productivité complète conçue spécifiquement pour les solopreneurs et entrepreneurs indépendants. Basée sur la méthodologie PARA (Projects, Areas, Resources, Archives) de Tiago Forte et le concept de Second Brain, elle centralise toute votre organisation professionnelle en un seul espace de travail. L'application intègre une gestion avancée de tâches avec tableaux Kanban personnalisables, un système de suivi d'objectifs avec visualisation de progression, un timer Pomodoro intégré et des analytiques de productivité pour comprendre et optimiser votre efficacité.",
      context:
        "Produit personnel construit en solo, du design à la mise en production. Objectif : valider la méthodologie Second Brain appliquée aux solopreneurs.",
      highlights: [
        "Tableaux Kanban et vues multiples",
        "Timer Pomodoro et suivi du temps",
        "Suivi d'objectifs avec progression visuelle",
        "Analytiques de productivité",
        "MCP server connectable à Claude / ChatGPT",
      ],
      results: [
        "Application 100% fonctionnelle déployée sur Vercel",
        "Architecture scalable supportant la croissance utilisateur",
        "Integration MCP pour exposer la productivité aux assistants IA",
      ],
      statusLabel: "En ligne",
    },
    en: {
      title: "FlowSolo: productivity app for solopreneurs",
      tagline:
        "PARA/Second Brain platform: tasks, goals, time tracking and analytics in one place.",
      description:
        "FlowSolo centralizes work organization for solopreneurs with the PARA method and the Second Brain concept.",
      longDescription:
        "FlowSolo is a complete productivity app built for solopreneurs and independent founders. Based on Tiago Forte's PARA method (Projects, Areas, Resources, Archives) and the Second Brain concept, it brings your work organization into a single workspace. It includes advanced task management with customizable Kanban boards, goal tracking with progress visualization, a built-in Pomodoro timer and productivity analytics to understand and improve your efficiency.",
      context:
        "Personal product built solo, from design to production. Goal: validate the Second Brain method applied to solopreneurs.",
      highlights: [
        "Kanban boards and multiple views",
        "Pomodoro timer and time tracking",
        "Goal tracking with visual progress",
        "Productivity analytics",
        "MCP server connectable to Claude / ChatGPT",
      ],
      results: [
        "Fully functional app deployed on Vercel",
        "Scalable architecture ready for user growth",
        "MCP integration to expose productivity data to AI assistants",
      ],
      statusLabel: "Live",
    },
  },
  steamhunter: {
    slug: "steamhunter",
    image: "/images/projects/steamhunter.webp",
    tags: ["React Native", "Expo", "TypeScript", "Steam API", "EAS"],
    stack: [
      { category: "Mobile", items: ["React Native", "Expo SDK", "TypeScript"] },
      { category: "API", items: ["Steam Web API"] },
      { category: "Build", items: ["EAS Build", "EAS Submit"] },
    ],
    links: {
      live: "https://steamhunter.app",
      android:
        "https://play.google.com/store/apps/details?id=com.kingluffyxx.steamhunter",
    },
    status: "live",
    datePublished: "2026-03-01",
    fr: {
      title: "SteamHunter : application mobile de suivi des succès Steam",
      tagline:
        "Suivi de progression, statistiques avancées et compétition entre amis pour les joueurs Steam.",
      description:
        "Application mobile React Native pour suivre, comparer et défier ses amis sur les succès Steam.",
      longDescription:
        "SteamHunter est une application mobile complète pour les joueurs Steam. Développée avec React Native et Expo, elle permet de suivre sa progression de succès avec un système de rareté, comparer ses stats avec ses amis, surveiller les jeux et leurs succès complétés, et participer à des challenges communautaires.",
      context:
        "Projet produit pour prendre en main la stack mobile (React Native + Expo) et explorer la monétisation via store.",
      highlights: [
        "Suivi temps réel des succès Steam",
        "Système de rareté et de progression",
        "Comparaison avec les amis",
        "Notifications push",
        "Disponible sur Google Play",
      ],
      results: [
        "Publié sur Google Play Store",
        "Pipeline CI/CD EAS pour déploiements OTA",
        "Architecture offline-first",
      ],
      statusLabel: "En ligne",
    },
    en: {
      title: "SteamHunter: mobile app for tracking Steam achievements",
      tagline:
        "Progress tracking, deep stats and friendly competition for Steam players.",
      description:
        "React Native mobile app to track, compare and challenge friends on Steam achievements.",
      longDescription:
        "SteamHunter is a full-featured mobile app for Steam players. Built with React Native and Expo, it tracks achievement progress with a rarity system, compares stats with friends, monitors games and completed achievements, and supports community challenges.",
      context:
        "Product project to get hands-on with the mobile stack (React Native + Expo) and explore store monetization.",
      highlights: [
        "Real-time Steam achievement tracking",
        "Rarity and progression system",
        "Friend comparison",
        "Push notifications",
        "Available on Google Play",
      ],
      results: [
        "Published on Google Play Store",
        "EAS CI/CD pipeline for OTA deployments",
        "Offline-first architecture",
      ],
      statusLabel: "Live",
    },
  },
  artedas: {
    slug: "artedas",
    image: "/images/projects/artedas.jpg",
    tags: ["Laravel", "Blade", "TailwindCSS", "Vite", "SEO"],
    stack: [
      { category: "Backend", items: ["Laravel", "PHP"] },
      { category: "Frontend", items: ["Blade", "TailwindCSS", "Vite"] },
      { category: "Prestation", items: ["Refonte", "Intégration", "SEO"] },
    ],
    links: { live: "https://www.artedas.fr" },
    status: "live",
    datePublished: "2026-06-15",
    fr: {
      title: "Artedas : migration d'un framework PHP maison vers Laravel",
      tagline:
        "Migration d'un site de 10 ans bâti sur un framework PHP maison vers Laravel et refonte du front à partir de la maquette client.",
      description:
        "Reprise complète du site d'Artedas France, partenaire exclusif de Cadence : migration du back d'un framework PHP maison vers Laravel et refonte du front sur maquette fournie.",
      longDescription:
        "Artedas France est, depuis plus de 25 ans, le partenaire exclusif de Cadence en France, leader mondial des outils de conception de circuits imprimés (CAO électronique). Le site existant, en production depuis plus de 10 ans, reposait sur un framework PHP maison de l'époque PHP 4, devenu difficile à maintenir et à faire évoluer. Mission freelance : migrer l'ensemble des fonctionnalités back vers Laravel (catalogue solutions et produits, espace client premium avec gestion des licences, téléchargements, mises à jour et tickets de support, formulaires commerciaux et prise de rendez-vous) et refondre entièrement le front à partir d'une maquette fournie par le client, intégrée en Blade + TailwindCSS avec un build Vite.",
      context:
        "Prestation client en freelance : reprise d'un site legacy bâti sur un framework PHP maison (10+ ans), réécriture du back sur Laravel et intégration pixel-perfect du front depuis la maquette du client.",
      highlights: [
        "Migration d'un framework PHP maison vers Laravel",
        "Intégration front sur maquette client (Blade + Tailwind)",
        "Catalogue solutions et produits structuré",
        "Espace client premium (licences, téléchargements, MAJ)",
        "Plateforme de tickets de support",
        "Formulaires commerciaux et prise de rendez-vous",
      ],
      results: [
        "Framework PHP maison legacy remplacé par une base Laravel maintenable",
        "Front refondu conforme à la maquette client",
        "Site en production sur artedas.fr",
      ],
      statusLabel: "En ligne",
      testimonial: {
        quote:
          "J'ai eu l'occasion de travailler avec Xavier dans le cadre du développement de la nouvelle version du site web de notre entreprise.\n\nXavier a pris en charge la mise en place du projet avec beaucoup de professionnalisme. Il a développé rapidement les différentes pages tout en assurant une excellente qualité d'exécution, aussi bien sur la gestion du responsive que de l'intégration avec notre base de données.\n\nIl a également porté une attention particulière aux performances du site, notamment en optimisant les images et le chargement des pages, ce qui a permis d'obtenir un résultat fluide et efficace.\n\nAu-delà de ses compétences techniques, j'ai particulièrement apprécié sa capacité à transmettre ses connaissances. Lors de la livraison du projet, il a pris le temps de m'expliquer en détail l'architecture du projet, ainsi que les différentes commandes et bonnes pratiques permettant d'optimiser son déploiement et son fonctionnement.\n\nXavier est un développeur sérieux, réactif et compétent, avec une excellente maîtrise et un véritable souci de la qualité. Je le recommande sans hésitation à toute entreprise recherchant un développeur freelance fiable et efficace.",
        author: "Aurélien Jouanisson",
        role: "Ingénieur DevOps, Artedas France",
        authorUrl: "https://www.linkedin.com/in/aur%C3%A9lien-jouanisson-5729b5a8/",
      },
    },
    en: {
      title: "Artedas: migrating a custom PHP framework to Laravel",
      tagline:
        "Migrated a 10-year-old site built on a custom PHP framework to Laravel and rebuilt the front-end from the client's mockup.",
      description:
        "Full rebuild of the Artedas France website, Cadence's exclusive partner: custom PHP framework back-end migrated to Laravel and front-end redesigned from a provided mockup.",
      longDescription:
        "For over 25 years, Artedas France has been the exclusive partner of Cadence in France, the world leader in PCB design tools (EDA). The existing website, in production for more than 10 years, ran on a custom in-house PHP framework from the PHP 4 era that had become hard to maintain and evolve. Freelance mission: migrate all back-end features to Laravel (solutions and products catalog, premium client area with license management, downloads, updates and support tickets, sales forms and booking) and fully rebuild the front-end from a client-provided mockup, integrated with Blade + TailwindCSS and a Vite build.",
      context:
        "Freelance client work: taking over a legacy site built on a custom PHP framework (10+ years), rewriting the back-end on Laravel and pixel-perfect integration of the front-end from the client's mockup.",
      highlights: [
        "Custom PHP framework migrated to Laravel",
        "Front-end built from client mockup (Blade + Tailwind)",
        "Structured solutions and products catalog",
        "Premium client area (licenses, downloads, updates)",
        "Support ticketing platform",
        "Sales forms and booking",
      ],
      results: [
        "Legacy custom PHP framework replaced by a maintainable Laravel base",
        "Front-end rebuilt to match the client mockup",
        "Live in production on artedas.fr",
      ],
      statusLabel: "Live",
      testimonial: {
        quote:
          "I had the opportunity to work with Xavier on the development of the new version of our company website.\n\nXavier handled the project setup with great professionalism. He quickly built the different pages while ensuring excellent execution quality, both in responsive handling and in the integration with our database.\n\nHe also paid particular attention to the site's performance, notably by optimizing images and page loading, which delivered a smooth and efficient result.\n\nBeyond his technical skills, I especially appreciated his ability to share his knowledge. On delivery, he took the time to explain the project architecture in detail, along with the various commands and best practices to optimize its deployment and operation.\n\nXavier is a serious, responsive and skilled developer, with excellent mastery and a genuine concern for quality. I recommend him without hesitation to any company looking for a reliable and efficient freelance developer.",
        author: "Aurélien Jouanisson",
        role: "DevOps Engineer, Artedas France",
        authorUrl: "https://www.linkedin.com/in/aur%C3%A9lien-jouanisson-5729b5a8/",
      },
    },
  },
  rexchange: {
    slug: "rexchange",
    image: "/images/projects/rexchange-home.jpg",
    tags: ["WordPress", "WooCommerce", "PHP", "Sass", "Vite"],
    stack: [
      { category: "Backend", items: ["WordPress", "WooCommerce", "PHP"] },
      { category: "Frontend", items: ["Thème sur mesure", "Sass", "Vite"] },
      { category: "Prestation", items: ["Boutique en ligne", "Reprise de projet", "Mise en production"] },
    ],
    links: { live: "https://rexchange.ch/fr/shop/" },
    status: "live",
    datePublished: "2026-10-12",
    fr: {
      title: "Rex Change : boutique en ligne de métaux précieux",
      tagline:
        "Boutique WooCommerce de pièces et de lingots d'or et d'argent, intégrée au site d'un comptoir d'échange genevois.",
      description:
        "Travail sur la boutique de Rex Change, comptoir d'échange à Genève : catalogue de métaux précieux, prix de vente et de rachat suivant le cours, en francs suisses et en deux langues.",
      longDescription:
        "Rex Change est un comptoir d'échange genevois (devises, métaux précieux, crypto) ouvert aux particuliers et aux professionnels. Son site WordPress avait été confié à un précédent prestataire, qui avait arrêté le développement en cours de route, boutique comprise. Ma mission portait sur la boutique : la remettre en état et la terminer sur le site existant. Le catalogue présente les pièces et les lingots par métal, avec sur chaque produit un prix d'achat et un prix de rachat calculés à partir du cours du marché, en francs suisses, en français et en anglais. Le thème sur mesure se charge uniquement de l'affichage (Sass compilé avec Vite), la logique reste dans WooCommerce et ses extensions. La boutique a été préparée sur un site de test avant la mise en production, puis le code et sa documentation ont été remis à l'équipe interne qui reprend le site.",
      context:
        "Prestation client en freelance : reprise d'un développement abandonné et livraison de la boutique WooCommerce sur le site WordPress existant du client.",
      highlights: [
        "Catalogue de pièces et de lingots, classés par métal",
        "Prix d'achat et prix de rachat sur chaque produit, selon le cours",
        "Prix en francs suisses, boutique en français et en anglais",
        "Commande avec retrait au comptoir à Genève",
        "Thème sur mesure limité à l'affichage, logique dans WooCommerce",
        "Passation du code et de la documentation à l'équipe interne",
      ],
      results: [
        "Boutique en ligne sur rexchange.ch, 22 produits publiés",
        "Développement abandonné par un précédent prestataire, repris et livré",
        "Site remis à l'équipe interne du client avec sa documentation",
      ],
      statusLabel: "En ligne",
    },
    en: {
      title: "Rex Change: an online shop for precious metals",
      tagline:
        "WooCommerce shop for gold and silver coins and bars, built into the website of a Geneva exchange office.",
      description:
        "Work on the Rex Change shop, an exchange office in Geneva: a precious metals catalog with buy and buyback prices that follow the market, in Swiss francs and in two languages.",
      longDescription:
        "Rex Change is an exchange office in Geneva (currencies, precious metals, crypto) serving individuals and businesses. Its WordPress site had been handed to a previous contractor who stopped development halfway, shop included. My mission was the shop: bring it back into shape and finish it on the existing site. The catalog shows coins and bars by metal, each product with a buy price and a buyback price based on the market rate, in Swiss francs, in French and English. The custom theme only handles display (Sass built with Vite), the logic stays in WooCommerce and its extensions. The shop was prepared on a test site before going to production, then the code and its documentation were handed over to the in-house team taking over the site.",
      context:
        "Freelance client work: taking over an abandoned build and delivering the WooCommerce shop on the client's existing WordPress site.",
      highlights: [
        "Catalog of coins and bars, sorted by metal",
        "Buy price and buyback price on every product, based on the market rate",
        "Prices in Swiss francs, shop in French and English",
        "Orders with pickup at the Geneva counter",
        "Custom theme limited to display, logic in WooCommerce",
        "Handover of the code and documentation to the in-house team",
      ],
      results: [
        "Shop live on rexchange.ch, 22 products published",
        "Build abandoned by a previous contractor, taken over and delivered",
        "Site handed over to the client's in-house team with its documentation",
      ],
      statusLabel: "Live",
    },
  },

  mygreatdating: {
    slug: "mygreatdating",
    image: "/images/projects/mygreatdating.jpg",
    tags: ["Symfony", "PHP", "Twig", "SEO", "Let's Encrypt"],
    stack: [
      { category: "Backend", items: ["Symfony", "PHP", "Twig"] },
      { category: "Infra", items: ["Apache", "Debian", "IONOS", "Let's Encrypt"] },
      { category: "Prestation", items: ["Maintenance", "Administration serveur", "SEO"] },
    ],
    links: { live: "https://www.mygreatdating.com/" },
    status: "live",
    datePublished: "2026-02-02",
    fr: {
      title: "MyGreatDating : maintenance d'un site de rencontre avec coaching",
      tagline:
        "Administration et interventions techniques à la demande sur un site de rencontre en Symfony, du référencement de la page d'accueil au certificat de sécurité.",
      description:
        "Maintenance de MyGreatDating, site de rencontre avec coaching amoureux intégré : référencement de la page d'accueil, partage sur les réseaux sociaux et sécurité HTTPS du domaine.",
      longDescription:
        "MyGreatDating est un site de rencontre qui associe la mise en relation à un accompagnement par des coachs. Le site, développé en Symfony avant mon arrivée, tourne sur un serveur privé chez IONOS. Depuis février 2026, j'interviens à la demande de sa fondatrice comme administrateur et développeur : chaque demande est cadrée par écrit, réalisée sans toucher au reste du site, puis vérifiée en production, preuve à l'appui. J'ai retravaillé le titre et la description de la page d'accueil pour Google, ajouté les balises Open Graph pour que le lien s'affiche avec son titre, son texte et son image quand on le partage sur les réseaux sociaux, et validé le domaine auprès de Facebook Business Manager. J'ai ensuite remplacé le certificat de sécurité par un certificat Let's Encrypt qui couvre le domaine et tous ses sous-domaines, et qui se renouvelle tout seul.",
      context:
        "Prestation client en freelance : maintenance et administration à la demande d'un site existant, depuis février 2026.",
      highlights: [
        "Titre et description de la page d'accueil retravaillés pour Google",
        "Balises Open Graph : titre, texte et image au partage sur les réseaux sociaux",
        "Domaine validé auprès de Facebook Business Manager",
        "Certificat Let's Encrypt pour le domaine et tous ses sous-domaines",
        "Renouvellement automatique du certificat, sans intervention",
        "Chaque modification vérifiée en production, sans toucher au reste du site",
      ],
      results: [
        "Certificat renouvelé automatiquement fin novembre 2026, valable jusqu'en février 2027",
        "Balise de vérification Facebook en ligne moins de 20 minutes après la demande",
        "Cliente suivie depuis février 2026, avis Google 5 étoiles",
      ],
      statusLabel: "En ligne",
    },
    en: {
      title: "MyGreatDating: maintaining a dating site with coaching",
      tagline:
        "On-demand administration and technical work on a Symfony dating site, from homepage SEO to the security certificate.",
      description:
        "Maintenance of MyGreatDating, a dating site with built-in relationship coaching: homepage SEO, social media sharing and HTTPS security for the domain.",
      longDescription:
        "MyGreatDating is a dating site that pairs matchmaking with support from coaches. The site, built with Symfony before I joined, runs on a private server at IONOS. Since February 2026, I have worked on request for its founder as administrator and developer: each request is scoped in writing, carried out without touching the rest of the site, then checked in production with proof. I reworked the homepage title and description for Google, added Open Graph tags so the link shows its title, text and image when shared on social media, and verified the domain with Facebook Business Manager. I then replaced the security certificate with a Let's Encrypt certificate that covers the domain and all its subdomains and renews on its own.",
      context:
        "Freelance client work: on-demand maintenance and administration of an existing site, since February 2026.",
      highlights: [
        "Homepage title and description reworked for Google",
        "Open Graph tags: title, text and image when shared on social media",
        "Domain verified with Facebook Business Manager",
        "Let's Encrypt certificate for the domain and all its subdomains",
        "Automatic certificate renewal, no manual step",
        "Every change checked in production, without touching the rest of the site",
      ],
      results: [
        "Certificate renewed automatically in late November 2026, valid until February 2027",
        "Facebook verification tag live less than 20 minutes after the request",
        "Client since February 2026, 5-star Google review",
      ],
      statusLabel: "Live",
    },
  },

  caliaze: {
    slug: "caliaze",
    image: "/images/projects/caliaze.jpg",
    tags: ["Laravel", "Livewire", "Stripe", "Tailwind CSS", "PHP"],
    stack: [
      { category: "Backend", items: ["Laravel 13", "PHP 8.4", "Livewire 4", "Laravel Cashier"] },
      { category: "Frontend", items: ["Tailwind CSS 4", "Vite", "Blade"] },
      { category: "Paiement", items: ["Stripe"] },
      { category: "Données", items: ["Ciqual 2025", "Open Food Facts", "Nutri-Score"] },
      { category: "Infra", items: ["Infomaniak", "Préproduction", "PHPUnit"] },
    ],
    links: { live: "https://caliaze.fr/" },
    status: "live",
    datePublished: "2026-11-30",
    fr: {
      title: "Caliaze : refonte d'une application de coaching nutritionnel en Laravel 13",
      tagline:
        "Un site de nutrition en Laravel 5.3 repris de zéro : nouveau socle, sécurité remise à niveau, espace membre complet et abonnements Stripe.",
      description:
        "Refonte de jmmanger.fr, devenu Caliaze : passage de Laravel 5.3 à Laravel 13, espace membre avec bilan, menus et scan des produits, abonnements Stripe et reprise des anciennes adresses.",
      longDescription:
        "Caliaze est une application de coaching nutritionnel pour le grand public : un bilan, des repères personnalisés, des menus et des listes d'aliments, à partir d'une base de plus de 3 500 aliments. Le site existait depuis des années sous le nom jmmanger.fr, en Laravel 5.3 avec Bootstrap 3 et jQuery. Sa créatrice voulait le remettre à jour sans perdre ses contenus ni ses visiteurs. J'ai reconstruit le socle en Laravel 13 et PHP 8.4, avec Livewire et Tailwind CSS, puis livré l'espace membre : inscription avec vérification de l'adresse mail, bilan nutritionnel, listes, repas, menus, garde-manger, pesées, scan des codes-barres avec la caméra du téléphone et saisie des aliments à la voix. Les abonnements, qui ouvrent le 1er janvier 2027, passent par Stripe. Les données des aliments viennent de la table Ciqual 2025 et le Nutri-Score est recalculé selon la méthode officielle. La cliente écrit elle-même une partie des pages et les dépose dans un dépôt Git : chaque dépôt est relu, intégré, testé en préproduction, puis mis en ligne après une sauvegarde de la base. Le nouveau site a remplacé l'ancien le 30 novembre 2026, avec une redirection de toutes les anciennes adresses.",
      context:
        "Prestation client en freelance : refonte d'une application existante, livrée par étapes validées une par une. Mission en cours.",
      highlights: [
        "Socle passé de Laravel 5.3 à Laravel 13 et PHP 8.4",
        "Espace membre complet : bilan, listes, repas, menus, garde-manger, pesées",
        "Scan des codes-barres au téléphone et saisie des aliments à la voix",
        "Abonnements Stripe, résiliés automatiquement à la suppression du compte",
        "Sécurité : adresse mail vérifiée, limites d'envoi sur les formulaires, code à 6 chiffres pour l'administration",
        "Données Ciqual 2025 et Nutri-Score recalculé selon la méthode officielle",
        "Préproduction, sauvegarde de la base avant chaque mise en ligne",
      ],
      results: [
        "Nouveau site en ligne depuis le 30 novembre 2026, à la place de l'ancien",
        "2 733 anciennes adresses redirigées vers leur nouvelle page",
        "406 tests automatisés passés avant chaque mise en ligne",
        "Avis Google 5 étoiles de la cliente",
      ],
      statusLabel: "En ligne",
    },
    en: {
      title: "Caliaze: rebuilding a nutrition coaching app on Laravel 13",
      tagline:
        "A Laravel 5.3 nutrition site rebuilt from scratch: new foundation, security brought up to standard, full member area and Stripe subscriptions.",
      description:
        "Rebuild of jmmanger.fr, now Caliaze: move from Laravel 5.3 to Laravel 13, member area with assessment, menus and product scanning, Stripe subscriptions and old URLs preserved.",
      longDescription:
        "Caliaze is a nutrition coaching app for the general public: an assessment, personal targets, menus and food lists, built on a database of more than 3,500 foods. The site had existed for years as jmmanger.fr, on Laravel 5.3 with Bootstrap 3 and jQuery. Its creator wanted to bring it up to date without losing her content or her visitors. I rebuilt the foundation on Laravel 13 and PHP 8.4, with Livewire and Tailwind CSS, then delivered the member area: sign-up with email verification, nutrition assessment, lists, meals, menus, pantry, weigh-ins, barcode scanning with the phone camera and voice entry of foods. Subscriptions, which open on January 1, 2027, go through Stripe. Food data comes from the Ciqual 2025 table and the Nutri-Score is recalculated with the official method. The client writes part of the pages herself and pushes them to a Git repository: each push is reviewed, merged, tested on staging, then released after a database backup. The new site replaced the old one on November 30, 2026, with every old URL redirected.",
      context:
        "Freelance client work: rebuild of an existing application, delivered in steps validated one by one. Ongoing engagement.",
      highlights: [
        "Foundation moved from Laravel 5.3 to Laravel 13 and PHP 8.4",
        "Full member area: assessment, lists, meals, menus, pantry, weigh-ins",
        "Barcode scanning on the phone and voice entry of foods",
        "Stripe subscriptions, cancelled automatically when the account is deleted",
        "Security: verified email address, rate limits on forms, 6-digit code for the admin area",
        "Ciqual 2025 data and Nutri-Score recalculated with the official method",
        "Staging environment, database backup before every release",
      ],
      results: [
        "New site live since November 30, 2026, in place of the old one",
        "2,733 old URLs redirected to their new page",
        "406 automated tests passed before every release",
        "5-star Google review from the client",
      ],
      statusLabel: "Live",
    },
  },

  // TODO Xavier : confirmer/compléter — URL live, image (public/images/projects/theredmaster.jpg),
  // stack réelle, et idéalement le nom + LinkedIn de l'auteur de l'avis (authenticité).
  theredmaster: {
    slug: "theredmaster",
    image: "/images/projects/theredmaster.jpg",
    tags: ["Portfolio", "Design", "SEO"],
    stack: [
      { category: "Prestation", items: ["Intégration", "Responsive", "SEO"] },
    ],
    links: {},
    status: "live",
    datePublished: "2026-08-31",
    fr: {
      title: "The Red Master : portfolio d'un designer illustration & motion design",
      tagline:
        "Portfolio sur-mesure pour un designer spécialisé en illustration et motion design, pensé pour mettre en valeur ses réalisations.",
      description:
        "Création du portfolio de The Red Master, designer spécialisé en illustration et motion design : un site épuré, dynamique et parfaitement responsive pour présenter son travail.",
      longDescription:
        "The Red Master est un designer spécialisé en illustration et motion design. L'objectif du projet : un portfolio en ligne qui met son travail en avant sans le parasiter, avec une navigation claire, un rendu soigné et une expérience fluide aussi bien sur mobile que sur ordinateur. Le site a été finalisé et livré, épuré et fonctionnel sur tous les écrans.",
      context:
        "Prestation freelance : conception et intégration du portfolio d'un designer, avec un soin particulier sur la mise en valeur des visuels, le responsive et les performances.",
      highlights: [
        "Portfolio pensé pour un designer illustration & motion design",
        "Mise en avant des réalisations visuelles",
        "Design épuré et dynamique",
        "Parfaitement responsive (mobile et ordinateur)",
      ],
      results: [
        "Site épuré, dynamique et fonctionnel sur mobile comme sur PC",
        "Portfolio finalisé et livré au client",
      ],
      statusLabel: "En ligne",
      testimonial: {
        quote:
          "Je remercie Xavier pour ses compétences techniques qui ont permis la finalisation de mon portfolio, ses compétences m'ont permis d'avoir un site épuré, dynamique et fonctionnel aussi bien en format mobile que PC.",
        author: "The Red Master",
        role: "Designer illustration & motion design",
      },
    },
    en: {
      title: "The Red Master: portfolio for an illustration & motion designer",
      tagline:
        "Custom portfolio for a designer specialized in illustration and motion design, built to showcase their work.",
      description:
        "Building The Red Master's portfolio, a designer specialized in illustration and motion design: a clean, dynamic and fully responsive site to present their work.",
      longDescription:
        "The Red Master is a designer specialized in illustration and motion design. The goal of the project: an online portfolio that highlights their work without getting in the way, with clear navigation, a polished look and a smooth experience on both mobile and desktop. The site was finalized and delivered, clean and functional on every screen.",
      context:
        "Freelance work: design and integration of a designer's portfolio, with particular care given to showcasing the visuals, responsiveness and performance.",
      highlights: [
        "Portfolio built for an illustration & motion designer",
        "Showcase of visual work",
        "Clean and dynamic design",
        "Fully responsive (mobile and desktop)",
      ],
      results: [
        "Clean, dynamic and functional site on both mobile and desktop",
        "Portfolio finalized and delivered to the client",
      ],
      statusLabel: "Live",
      testimonial: {
        quote:
          "I want to thank Xavier for his technical skills, which made it possible to finalize my portfolio. His skills gave me a clean, dynamic and functional site, on mobile as well as on desktop.",
        author: "The Red Master",
        role: "Illustration & motion designer",
      },
    },
  },

  ilearnromanian: {
    slug: "ilearnromanian",
    image: "/images/projects/ilearnromanian.jpg",
    tags: ["WordPress", "Elementor", "WooCommerce", "SEO", "Design"],
    stack: [
      { category: "CMS", items: ["WordPress", "Elementor"] },
      { category: "E-commerce", items: ["WooCommerce"] },
      { category: "SEO", items: ["Schema.org", "Open Graph", "Métadonnées"] },
      { category: "Infra", items: ["Hostinger"] },
    ],
    links: { live: "https://ilearnromanian.com" },
    status: "live",
    datePublished: "2026-05-01",
    fr: {
      title: "I Learn Romanian : refonte et SEO d'une plateforme de cours de roumain",
      tagline:
        "Refonte graphique et optimisation SEO d'une plateforme de cours de roumain en ligne (240+ étudiants, 42 pays).",
      description:
        "Refonte complète d'un site WordPress pour une tutrice de roumain certifiée : nouveau design, SEO, migration d'hébergement et réservation de cours en ligne.",
      longDescription:
        "I Learn Romanian est la plateforme d'une tutrice de roumain certifiée qui enseigne à plus de 240 étudiants répartis dans 42 pays. Le site WordPress existant avait besoin d'une refonte complète : nouvelle identité visuelle aux couleurs du drapeau roumain, optimisation SEO technique, migration d'hébergement et mise en place d'un système de réservation de cours en ligne. Mission freelance couvrant le design et l'intégration sous WordPress / Elementor, l'intégration WooCommerce pour la réservation et le paiement des cours, l'optimisation SEO (Schema.org, Open Graph, métadonnées) et la migration de l'hébergement de DreamHost vers Hostinger pour de meilleures performances.",
      context:
        "Prestation freelance récurrente : refonte d'un site WordPress existant, nouvelle identité visuelle, optimisation SEO, migration d'hébergement et mise en place de la réservation de cours en ligne. Collaboration toujours en cours.",
      highlights: [
        "Refonte graphique avec identité visuelle aux couleurs du drapeau roumain",
        "Optimisation SEO : Schema.org, Open Graph, métadonnées",
        "Migration d'hébergement DreamHost → Hostinger",
        "Intégration WooCommerce et système de réservation de cours",
      ],
      results: [
        "Nouveau design en ligne, cohérent avec l'identité de la marque",
        "Réservation et paiement des cours opérationnels",
        "Hébergement migré vers Hostinger, site plus rapide",
        "Site en production sur ilearnromanian.com",
      ],
      statusLabel: "En ligne",
      testimonial: {
        quote:
          "Travailler avec Xavier a été une expérience formidable ! Non seulement il est professionnel et a fait un travail remarquable sur mon site, mais il est aussi très réactif et résout les problèmes très rapidement, garantissant une expérience fluide sur ma plateforme, pour moi comme pour mes clients. Il a résolu chaque problème et chaque demande que j'ai eus, a communiqué de façon excellente et s'est assuré que tout soit livré à la hauteur de mes exigences. Je collabore toujours avec lui et je continuerai, parce qu'il est le meilleur ! Je le recommande de tout cœur à quiconque cherche une personne professionnelle, créative, excellente en communication et fiable. Merci pour tout ton travail formidable, Xav !",
        author: "Sefora Geantă",
        role: "Fondatrice & tutrice, I Learn Romanian",
        authorUrl: "https://www.linkedin.com/in/sefora-geant%C4%83/",
      },
    },
    en: {
      title: "I Learn Romanian: redesign and SEO of an online Romanian courses platform",
      tagline:
        "Visual redesign and SEO optimization of an online Romanian courses platform (240+ students, 42 countries).",
      description:
        "Full redesign of a WordPress site for a certified Romanian tutor: new design, SEO, hosting migration and online lesson booking.",
      longDescription:
        "I Learn Romanian is the platform of a certified Romanian tutor teaching more than 240 students across 42 countries. The existing WordPress site needed a full overhaul: a new visual identity in the colors of the Romanian flag, technical SEO optimization, a hosting migration and an online lesson booking system. Freelance mission covering design and integration on WordPress / Elementor, WooCommerce integration for booking and paying for lessons, SEO optimization (Schema.org, Open Graph, metadata) and migrating hosting from DreamHost to Hostinger for better performance.",
      context:
        "Ongoing freelance work: redesign of an existing WordPress site, new visual identity, SEO optimization, hosting migration and online lesson booking. Collaboration still active.",
      highlights: [
        "Visual redesign with an identity in the colors of the Romanian flag",
        "SEO optimization: Schema.org, Open Graph, metadata",
        "Hosting migration DreamHost → Hostinger",
        "WooCommerce integration and lesson booking system",
      ],
      results: [
        "New design live, consistent with the brand identity",
        "Lesson booking and payment fully operational",
        "Hosting migrated to Hostinger, faster site",
        "Live in production on ilearnromanian.com",
      ],
      statusLabel: "Live",
      testimonial: {
        quote:
          "Working with Xavier has been an amazing experience! Not only he is professional and did an amazing job with my website, but he is also very responsive and troubleshoots the issues very quickly ensuring both me and my clients have a smooth experience on my platform. He has solved every single problem or request I had, communicated extremely well, and made sure everything was completed up to my standards. I am still collaborating with him and I will continue to do so because he is the best! I wholeheartedly recommend him to anyone who needs someone professional, creative, great at communication and reliable. Thank you for all your amazing work Xav!",
        author: "Sefora Geantă",
        role: "Founder & tutor, I Learn Romanian",
        authorUrl: "https://www.linkedin.com/in/sefora-geant%C4%83/",
      },
    },
  },

  // TODO Xavier : ajouter un screenshot pour chaque projet dans public/images/projects/
  // (crse-idf.jpg, copresen.jpg, pns.jpg) — placeholders en attendant.
  "crse-idf": {
    slug: "crse-idf",
    image: "/images/projects/crse-idf.jpg",
    tags: ["Next.js", "Payload CMS", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    stack: [
      { category: "CMS & Back", items: ["Payload CMS 3", "Next.js 15", "PostgreSQL"] },
      { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
      { category: "Infra", items: ["Vercel", "Resend", "Cloudflare Turnstile", "Matomo"] },
    ],
    links: { live: "https://crse-idf.fr" },
    status: "live",
    datePublished: "2026-03-05",
    fr: {
      title: "CRSE Île-de-France : portail de ressources en santé environnementale",
      tagline:
        "Plateforme institutionnelle en Next.js et Payload CMS qui réunit formations, vidéos, outils et dispositifs en santé environnementale pour les professionnels de santé franciliens.",
      description:
        "Développement puis maintenance du portail du Centre de Ressources Santé Environnement d'Île-de-France, lancé officiellement par l'ARS Île-de-France en avril 2026 : site public, espace membre et back-office.",
      longDescription:
        "Le CRSE Île-de-France aide les professionnels de santé à intégrer la santé environnementale dans leur pratique (air intérieur, alimentation, contaminants...). Le portail réunit des formations, des vidéos en libre accès, des outils et guides et les dispositifs existants, classés par thématique et par profession de santé. Les pages publiques sont construites par blocs de contenu sur mesure, et un espace membre permet de s'inscrire, de vérifier son adresse e-mail et d'enregistrer ses favoris. L'équipe du CRSE gère articles, ressources, événements, intervenants et thématiques depuis le back-office Payload, sans passer par un développeur. Les formulaires sont protégés contre les robots par Cloudflare Turnstile, les e-mails partent par Resend et l'audience est mesurée par un Matomo auto-hébergé. Depuis octobre 2026, je suis l'interlocuteur direct du CRSE pour la maintenance du site.",
      context:
        "Prestation freelance : conception, développement puis maintenance d'une plateforme institutionnelle de ressources avec CMS headless, pour le CRSE Île-de-France, en lien avec l'ARS Île-de-France.",
      highlights: [
        "Pages publiques construites par blocs de contenu sur mesure",
        "Contenus classés par thématique et par profession de santé",
        "Espace membre : inscription, vérification de l'e-mail, favoris",
        "Back-office Payload : articles, ressources, événements, intervenants",
        "Formulaires protégés contre les robots (Turnstile), e-mails par Resend",
        "Mesure d'audience par un Matomo auto-hébergé",
      ],
      results: [
        "Plateforme lancée officiellement par l'ARS Île-de-France en avril 2026",
        "74 articles en ligne, classés en 23 thématiques et 13 professions de santé",
        "Maintenance du site reconduite pour 2027",
      ],
      statusLabel: "En ligne",
    },
    en: {
      title: "CRSE Île-de-France: an environmental health resource portal",
      tagline:
        "Institutional platform built with Next.js and Payload CMS that brings together training, videos, tools and support services in environmental health for healthcare professionals in the Paris region.",
      description:
        "Development and then maintenance of the portal for the Environmental Health Resource Centre of Île-de-France, officially launched by the Île-de-France regional health agency in April 2026: public site, member area and back-office.",
      longDescription:
        "CRSE Île-de-France helps healthcare professionals bring environmental health into their practice (indoor air, food, contaminants...). The portal brings together training, free videos, tools and guides and existing support services, sorted by topic and by health profession. Public pages are built from custom content blocks, and a member area lets people sign up, verify their email address and save favourites. The CRSE team manages articles, resources, events, speakers and topics from the Payload back-office, without going through a developer. Forms are protected against bots by Cloudflare Turnstile, emails go out through Resend and audience is measured with a self-hosted Matomo. Since October 2026, I have been the CRSE's direct contact for the site's maintenance.",
      context:
        "Freelance work: design, development and then maintenance of an institutional resource platform with a headless CMS, for CRSE Île-de-France, in connection with the Île-de-France regional health agency.",
      highlights: [
        "Public pages built from custom content blocks",
        "Content sorted by topic and by health profession",
        "Member area: sign-up, email verification, favourites",
        "Payload back-office: articles, resources, events, speakers",
        "Forms protected against bots (Turnstile), emails through Resend",
        "Audience measured with a self-hosted Matomo",
      ],
      results: [
        "Platform officially launched by the Île-de-France regional health agency in April 2026",
        "74 articles online, sorted into 23 topics and 13 health professions",
        "Site maintenance renewed for 2027",
      ],
      statusLabel: "Live",
    },
  },

  copresen: {
    slug: "copresen",
    image: "/images/projects/copresen.jpg",
    tags: ["Next.js", "Payload CMS", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    stack: [
      { category: "CMS & Back", items: ["Payload CMS", "Next.js", "PostgreSQL"] },
      { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
      { category: "Infra", items: ["Vercel", "Resend"] },
    ],
    links: { live: "https://copresen.fr" },
    status: "live",
    datePublished: "2026-03-22",
    fr: {
      title: "Copresen : le site du Lab des intrapreneurs soignants",
      tagline:
        "Site de communication et de prévention en santé environnementale d'un collectif de soignants, propulsé par Next.js et Payload CMS.",
      description:
        "Développement du site de Copresen, le Lab des intrapreneurs soignants : un groupe de professionnels de santé dédié aux recherches-actions en santé environnementale. Le site diffuse livret, MOOC, vidéos et ressources de prévention.",
      longDescription:
        "Copresen réunit des professionnels de santé autour de la prévention des expositions environnementales. Le site met en avant leurs productions : un livret d'accueil du soignant éco-responsable, un MOOC de prévention des risques environnementaux, des vidéos de recommandations pour les futurs parents, ainsi que des articles et outils de communication. Construit sur Next.js et Payload CMS, il s'appuie sur un back-office en français entièrement personnalisé et un front composé de blocs de mise en page sur-mesure. Il inclut un système de ressources téléchargeables avec questionnaire administrable, un formulaire de contact avec stockage des messages, la gestion des intervenants et une base d'espace membre. SEO, recherche, redirections et prévisualisation des brouillons sont intégrés.",
      context:
        "Prestation freelance (projet en plusieurs phases) : développement du site du collectif, étroitement lié à l'écosystème CRSE Île-de-France mais avec sa propre identité et ses propres contenus.",
      highlights: [
        "CMS headless avec admin en français et page builder à blocs",
        "Mise en avant du livret, du MOOC et des vidéos de prévention",
        "Ressources téléchargeables avec questionnaire pré-téléchargement",
        "Formulaire de contact avec stockage en base et notifications (Resend)",
        "SEO, recherche, redirections et prévisualisation des brouillons",
        "Tâches planifiées pour la publication programmée",
      ],
      results: [
        "Site en production sur copresen.fr",
        "Contenus de prévention centralisés et éditables en autonomie",
      ],
      statusLabel: "En ligne",
    },
    en: {
      title: "Copresen: the website of the healthcare intrapreneurs' Lab",
      tagline:
        "Communication and prevention website in environmental health for a collective of healthcare professionals, powered by Next.js and Payload CMS.",
      description:
        "Development of the Copresen website, the healthcare intrapreneurs' Lab: a group of healthcare professionals dedicated to action research in environmental health. The site distributes a booklet, a MOOC, videos and prevention resources.",
      longDescription:
        "Copresen brings together healthcare professionals around the prevention of environmental exposures. The site showcases their work: an eco-responsible caregiver welcome booklet, a MOOC on environmental risk prevention, prevention videos for future parents, plus articles and communication tools. Built on Next.js and Payload CMS, it relies on a fully customized French back-office and a front-end composed of bespoke layout blocks. It includes downloadable resources gated by an editable questionnaire, a contact form storing messages in the database, speaker management and a member-area foundation. SEO, search, redirects and draft preview are built in.",
      context:
        "Freelance work (multi-phase project): development of the collective's website, closely tied to the CRSE Île-de-France ecosystem but with its own identity and content.",
      highlights: [
        "Headless CMS with a French admin and block-based page builder",
        "Showcase of the booklet, the MOOC and prevention videos",
        "Downloadable resources with a pre-download questionnaire",
        "Contact form with database storage and notifications (Resend)",
        "SEO, search, redirects and draft preview",
        "Scheduled tasks for programmed publishing",
      ],
      results: [
        "Live in production on copresen.fr",
        "Prevention content centralized and editable autonomously",
      ],
      statusLabel: "Live",
    },
  },

  pns: {
    slug: "pns",
    image: "/images/projects/pns.jpg",
    tags: ["Symfony", "PHP 8", "MariaDB", "Doctrine", "Twig"],
    stack: [
      { category: "Backend", items: ["Symfony 3.4", "PHP 8.3", "Doctrine"] },
      { category: "Frontend", items: ["Twig", "Bootstrap", "Assetic"] },
      { category: "Infra", items: ["MariaDB", "Brevo", "Hostinger"] },
    ],
    links: { live: "https://www.pns-mooc.com/fr/" },
    status: "live",
    datePublished: "2025-02-01",
    fr: {
      title: "PNS : plateforme de MOOC en Pédagogie Numérique en Santé",
      tagline:
        "Plateforme e-learning (LMS) bilingue pour créer et diffuser des MOOC de formation en santé, en ligne sur pns-mooc.com.",
      description:
        "Plateforme de MOOC dédiée à la formation en santé : parcours composés de modules et de cours, quiz, attestations de réussite et back-office complet. Site bilingue FR/EN.",
      longDescription:
        "PNS (Pédagogie Numérique en Santé) est une plateforme de MOOC permettant de créer et diffuser des formations en ligne pour les professionnels et étudiants en santé. Chaque MOOC se compose de modules et de cours, avec teasers, partenaires, équipes et comités scientifiques. Les apprenants s'inscrivent, suivent les modules, passent des quiz (avec système de chances) et obtiennent une attestation de réussite au-delà d'un seuil paramétrable. Un MOOC peut être public, protégé par mot de passe ou réservé aux administrateurs. Le back-office permet de gérer l'ensemble des contenus, médias et utilisateurs, et l'interface est entièrement traduite FR/EN. La plateforme est en ligne sur pns-mooc.com.",
      context:
        "Prestation freelance : maintenance et évolution d'une plateforme LMS/MOOC en production (Symfony 3.4 sur PHP 8.3), dont son passage chez un nouvel hébergeur.",
      highlights: [
        "Création et diffusion de MOOC (modules, cours, sessions)",
        "Quiz et questionnaires avec correction et système de chances",
        "Attestations de réussite (seuil paramétrable)",
        "Gestion des accès (public, protégé par mot de passe, admin)",
        "Back-office d'administration des contenus et utilisateurs",
        "Site bilingue FR/EN (fichiers de traduction XLIFF)",
      ],
      results: [
        "Plateforme MOOC en ligne sur pns-mooc.com",
      ],
      statusLabel: "En ligne",
    },
    en: {
      title: "PNS: a MOOC platform for digital education in health",
      tagline:
        "Bilingual e-learning platform (LMS) to build and deliver health-training MOOCs, live on pns-mooc.com.",
      description:
        "A MOOC platform dedicated to health training: learning paths made of modules and courses, quizzes, completion certificates and a full back-office. Bilingual FR/EN.",
      longDescription:
        "PNS (Digital Education in Health) is a MOOC platform to create and deliver online training for health professionals and students. Each MOOC is made of modules and courses, with teasers, partners, teams and scientific committees. Learners sign up, follow the modules, take quizzes (with an attempts system) and earn a completion certificate above a configurable threshold. A MOOC can be public, password-protected or admin-only. The back-office manages all content, media and users, and the interface is fully translated FR/EN. The platform is live on pns-mooc.com.",
      context:
        "Freelance work: maintenance and evolution of an LMS/MOOC platform in production (Symfony 3.4 on PHP 8.3), including its move to a new host.",
      highlights: [
        "Create and deliver MOOCs (modules, courses, sessions)",
        "Quizzes and questionnaires with grading and an attempts system",
        "Completion certificates (configurable threshold)",
        "Access management (public, password-protected, admin)",
        "Back-office for content and user administration",
        "Bilingual FR/EN site (XLIFF translation files)",
      ],
      results: [
        "MOOC platform live on pns-mooc.com",
      ],
      statusLabel: "Live",
    },
  },
}

export const projectSlugs = Object.keys(projects) as ProjectSlug[]
