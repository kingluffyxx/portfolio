// Ressources gratuites envoyées en DM sur Instagram (/ressources/[slug]).
// Une ressource = une adresse : les visites de chaque page mesurent ce que rapporte le post qui l'envoie.

export type Resource = {
  slug: string
  title: string
  description: string
  date: string
  kind: "prompt" | "pdf" | "commandes" | "outils" | "guide"
  // prompt, commandes, outils et guide : mode d'emploi ; pdf : sommaire
  points: string[]
  prompt?: string
  // lien vers un exemple en ligne, affiché sous la description
  example?: { href: string; label: string }
  file?: string
  pages?: number
  commands?: { name: string; what: string; by: string; repo: string; command: string }[]
  // repo : lien GitHub par défaut ; linkLabel remplace « Voir sur GitHub » pour un autre lien
  tools?: { name: string; role: string; what: string; repo: string; linkLabel?: string }[]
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

const securitePrompt = `Tu es un développeur web senior spécialisé en sécurité. Audite mon appli sur les 20 consignes ci-dessous (si tu as accès au code, lis-le ; sinon je te décris l'appli).
Pour chaque consigne, réponds : OK, À corriger, À vérifier à la main ou Sans objet (la consigne ne concerne pas mon appli, par exemple pas d'envoi de fichiers). Explique en une phrase simple pourquoi, puis propose la correction. Ne modifie rien avant que je valide.
Sépare ce que tu as vérifié dans le code de ce que tu supposes. Ne devine pas.
Commence par un résumé en 3 lignes : le nombre de consignes OK, à corriger et à vérifier, puis la faille la plus grave.

Accès
1. Toutes les pages privées sont derrière une connexion (une page réservée, ouverte en navigation privée, renvoie vers la connexion)
2. Chaque utilisateur ne voit que ses propres données (changer un identifiant dans l'adresse ou dans une requête ne donne rien)
3. Sécurité ligne par ligne (Row Level Security) activée sur la base, si elle le permet (Supabase, PostgreSQL)

Clés secrètes
4. Aucune clé secrète dans le code : elles sont dans des variables d'environnement, et le fichier .env n'est pas dans Git
5. Aucune clé secrète envoyée au navigateur (rien de secret dans le code front ni dans une variable publique comme NEXT_PUBLIC_)

Ce que l'utilisateur envoie
6. Tout ce que l'utilisateur envoie est vérifié côté serveur, pas seulement dans le formulaire
7. Requêtes préparées ou ORM, jamais de texte collé dans une requête SQL (injection SQL)
8. Le texte écrit par les utilisateurs est échappé avant d'être affiché (XSS)

Connexion
9. Mots de passe hachés avec Argon2 ou bcrypt, jamais en clair, ni en MD5 ou SHA-1
10. Nombre de tentatives de connexion limité
11. Double authentification sur les comptes admin
12. Cookies de session en HttpOnly, Secure et SameSite

Navigateur et réseau
13. HTTPS partout, avec redirection de http vers https
14. En-têtes de sécurité posés : Content-Security-Policy, Strict-Transport-Security et X-Frame-Options (ou frame-ancestors)

API et fichiers
15. Nombre d'appels à l'API limité par utilisateur et par adresse IP
16. Fichiers envoyés filtrés : type vérifié sur le contenu du fichier, taille maximale, stockage hors d'un dossier où ils pourraient s'exécuter

Maintenance
17. Dépendances à jour, sans faille connue (npm audit ou l'équivalent de ton langage)
18. Aucun détail technique d'erreur montré aux visiteurs (requête SQL, chemin du serveur, pile d'appels)
19. Sauvegarde automatique de la base chaque jour, et restauration déjà testée

Relecture
20. Liste ce qu'un développeur doit relire à la main avant la mise en ligne : ce que tu n'as pas pu vérifier et les endroits les plus sensibles.

Termine par les 5 corrections les plus urgentes, dans l'ordre.`

const briefPrompt = `Tu es un développeur web senior. Je veux une page d'accueil pour mon activité. Avant de coder, pose-moi les questions qui manquent, puis propose-moi le texte de la page. Je le valide, et seulement après tu codes.

Qui je suis : [ton métier] à [ta ville].
Mes clients : [qui ils sont], qui viennent me voir pour [leur problème].
Ce que je propose : [tes 3 services], à [leurs prix].
Mes infos pratiques : [ton adresse], [ton téléphone], [tes horaires]. N'invente aucune info : s'il en manque une, demande-la-moi.

La page que je veux :
- en haut, une phrase qui dit pour qui je travaille et ce que je règle ;
- mes 3 services avec leur prix ;
- un bouton « [Prendre rendez-vous ou Demander un devis] » qui mène à [ton lien de réservation ou ton formulaire] ;
- [une autre partie si tu veux : avis de clients, photos, questions fréquentes].

Le style : inspire-toi de [le lien d'un site que tu aimes], surtout pour [ce que tu aimes : les couleurs, l'espace, les photos].

Ce que je ne veux pas : des phrases toutes faites comme « Bienvenue sur notre site » ou « avec passion et expertise ».`

const robotPrompt = `Tu es un développeur web senior. Je veux que le texte de mes pages soit déjà dans le code envoyé par le serveur, pour que les robots qui ne lancent pas le JavaScript (ceux de ChatGPT, Claude et Perplexity) puissent le lire.

1. Regarde avec quoi mon site est fait et, pour chaque page, dis-moi si son texte est déjà dans le HTML envoyé, sans JavaScript.
2. Propose la solution la plus simple pour mon site : pré-rendu au moment de la construction du site, ou rendu côté serveur. Attends que je valide avant de modifier quoi que ce soit.
3. Fais la correction sans changer l'apparence du site.
4. Vérifie mon fichier robots.txt : OAI-SearchBot, le robot de recherche de ChatGPT, ne doit pas être bloqué.
5. Montre-moi comment vérifier moi-même : dans Chrome avec le code source de la page (Ctrl+U), et avec une commande curl sur l'adresse en ligne.

Sépare ce que tu as vérifié de ce que tu supposes. Ne devine pas.`

const uxPrompt = `Tu es un développeur web senior. Vérifie mon site sur les 7 points ci-dessous (si tu as accès au code, lis-le ; sinon je te donne l'adresse du site).
Pour chaque point, réponds : OK, À corriger ou À vérifier à la main. Explique en une phrase simple pourquoi, puis propose la correction. Ne modifie rien avant que je valide.

1. Chaque image a sa largeur et sa hauteur réservées, pour que le texte ne saute pas pendant le chargement.
2. Pas de carrousel qui défile tout seul en haut de la page d'accueil.
3. Le numéro de téléphone et l'adresse mail sont cliquables (liens tel: et mailto:).
4. Sur téléphone, les liens et les boutons font au moins 44 pixels de haut et sont assez espacés pour le pouce.
5. Les formulaires acceptent un numéro écrit avec des espaces ou avec +33.
6. Un formulaire incomplet dit ce qui manque, à côté du champ, au lieu de griser le bouton sans explication.
7. Aucune pop-up ne s'ouvre dès l'arrivée sur la page.

Sépare ce que tu as vérifié de ce que tu supposes. Ne devine pas.
Termine par les corrections qui auront le plus d'effet, dans l'ordre.`

const boutiquePrompt = `Tu es un développeur e-commerce senior. Vérifie ma boutique en ligne sur les 4 points ci-dessous (si tu as accès au code ou au thème, lis-le ; sinon je te donne l'adresse de la boutique).
Pour chaque point, réponds : OK, À corriger ou À vérifier à la main. Explique en une phrase simple pourquoi, puis propose la correction pour ma solution (Shopify, WooCommerce, autre). Ne modifie rien avant que je valide.

1. Les photos produits ont le même fond, le même format et le même cadrage.
2. Les frais de livraison sont affichés sur la fiche produit, avant le panier.
3. La livraison annonce une date (« chez toi le jeudi 18 décembre ») et pas seulement un délai en jours ouvrés.
4. Sur téléphone, le bouton du panier reste visible en bas de l'écran quand on descend dans la fiche produit.

Sépare ce que tu as vérifié de ce que tu supposes. Ne devine pas.`

const demarquePrompt = `Tu es un développeur web senior. Vérifie mon site sur les 4 points ci-dessous (si tu as accès au code, lis-le ; sinon je te donne l'adresse du site).
Pour chaque point, réponds : OK, À corriger ou À vérifier à la main. Explique en une phrase simple pourquoi, puis propose la correction. Ne modifie rien avant que je valide.

1. Chaque page a une image de partage (balise og:image) en 1200 sur 630 pixels, pour qu'un lien envoyé sur WhatsApp ou Messenger s'affiche avec une image.
2. Le haut de la page d'accueil dit en une phrase ce que je fais, pour qui et où.
3. Le titre de chaque page (balise title) contient mon métier et ma ville, et le site a une icône d'onglet (favicon) à mon logo.
4. Mes tarifs affichent un prix de départ (« à partir de ») plutôt que « sur devis ».

Sépare ce que tu as vérifié de ce que tu supposes. Ne devine pas.`

const panierPrompt = `Tu es un développeur e-commerce senior. Vérifie mes fiches produits sur les 3 points ci-dessous (si tu as accès au code ou au thème, lis-le ; sinon je te donne l'adresse d'une fiche).
Pour chaque point, réponds : OK, À corriger ou À vérifier à la main. Explique en une phrase simple pourquoi, puis propose la correction pour ma solution (Shopify, WooCommerce, autre). Ne modifie rien avant que je valide.

1. Chaque image de la fiche a sa largeur et sa hauteur (attributs width et height, ou aspect-ratio en CSS), pour que la page ne saute pas quand elle arrive.
2. Les blocs chargés après coup (avis, étoiles, recommandations) ont une hauteur minimale réservée (min-height), pour ne pas pousser le bouton du panier.
3. Les bandeaux ajoutés en haut de page (promo, cookies, livraison offerte) s'affichent par-dessus la page (position: fixed) ou ont leur place réservée dès le départ, au lieu de pousser la fiche.

Sépare ce que tu as vérifié de ce que tu supposes. Ne devine pas.`

const clicPrompt = `Tu es un développeur web senior. Mon bouton de réservation (ou d'envoi de formulaire) met trop de temps à réagir : le client ne voit rien pendant l'envoi et tape plusieurs fois. Corrige-le sans changer le reste du site (si tu as accès au code, lis-le ; sinon je te colle le code du bouton).

1. Dès le tap, mets l'écran à jour : le bouton passe en « Réservation en cours » (ou un texte adapté).
2. Laisse le navigateur afficher ce changement avant le reste : attends l'image suivante, par exemple avec await new Promise(r => requestAnimationFrame(() => setTimeout(r))).
3. Seulement après, envoie la réservation.
4. Désactive le bouton pendant l'envoi (disabled), puis réactive-le si l'envoi échoue, avec un message d'erreur clair.
5. Si c'est possible côté serveur, refuse les doublons (même client, même créneau envoyés deux fois).

Montre-moi le code avant et après, et explique chaque changement en une phrase simple. Ne modifie rien avant que je valide.`

const clavierPrompt = `Tu es un développeur web senior. Vérifie les formulaires de mon site sur téléphone (si tu as accès au code, lis-le ; sinon je te colle le code du formulaire).
Pour chaque champ, vérifie et corrige :

1. Le type : type="tel" pour un téléphone, type="email" pour un e-mail, inputmode="numeric" pour un code ou un nombre.
2. Le remplissage automatique : autocomplete avec la bonne valeur (name, given-name, family-name, email, tel, street-address, postal-code).
3. La touche Entrée : enterkeyhint="next" sur les champs qui ne sont pas les derniers, enterkeyhint="send" sur le dernier, et un petit script qui, à l'appui sur Entrée, passe au champ suivant au lieu d'envoyer le formulaire trop tôt.

Donne-moi le code corrigé, champ par champ, et explique chaque changement en une phrase simple. Ne modifie rien avant que je valide.`

const lecturePrompt = `Tu es un développeur web senior. Vérifie la lisibilité des textes de mon site sur ordinateur (si tu as accès au code, lis-le ; sinon je te donne l'adresse).

1. Mesure la longueur des lignes des paragraphes : vise 45 à 75 caractères. Si c'est plus, limite la largeur du bloc de texte avec max-width en ch (65ch pour commencer), puis recompte : dans la plupart des polices, le zéro est plus large que la lettre moyenne, et 65ch donne souvent 70 à 90 caractères. Ajuste (souvent 55 à 60ch) pour rester entre 45 et 75.
2. Vérifie l'interligne des paragraphes : vise line-height: 1.5 à 1.7.
3. Vérifie que ces réglages ne cassent pas l'affichage sur téléphone.

Donne-moi le CSS exact à ajouter et le sélecteur à cibler, et explique chaque changement en une phrase simple. Ne modifie rien avant que je valide.`

const ratioPrompt = `Tu es un développeur web senior. Ma page équipe a des photos de formats différents. Uniformise-les sans les déformer (si tu as accès au code, lis-le ; sinon je te colle le code de la page).

1. Donne à toutes les photos le même format : aspect-ratio: 4 / 5.
2. Fais-les remplir leur cadre sans déformation : object-fit: cover.
3. Garde les visages dans le cadre : object-position: 50% 25%, à ajuster photo par photo si un visage est encore coupé.
4. Vérifie l'affichage sur téléphone et sur ordinateur.

Donne-moi le CSS exact et le sélecteur à cibler, et explique chaque changement en une phrase simple. Ne modifie rien avant que je valide.`

const formulairePrompt = `Tu es un développeur web senior. Remplace le formulaire de contact de mon site par un formulaire en 3 étapes, une question à la fois (si tu as accès au code, lis-le ; sinon je te colle le code de ma page contact).

1. Étape 1, le besoin : 3 à 5 choix cliquables adaptés à mon activité (propose-les-moi d'après mon site), plus un choix « Autre » avec un champ libre.
2. Étape 2, le délai : des choix cliquables (« Urgent », « Cette semaine », « Ce mois-ci », « Je me renseigne »).
3. Étape 3, les coordonnées : prénom, téléphone, e-mail et message facultatifs. Le numéro arrive en dernier, jamais à la première étape.
4. Une barre d'étapes en haut (« Étape 1 sur 3 »), un bouton Retour, et le passage à l'étape suivante dès le clic sur un choix.
5. Sur téléphone : type="tel" et autocomplete sur les champs, des choix assez grands pour le pouce.
6. À l'envoi : la demande m'arrive par e-mail avec les 3 réponses, et le client voit une confirmation à l'écran, plus un e-mail de confirmation s'il a donné le sien.
7. Si l'envoi échoue : un message clair, et le formulaire garde ce qui a été rempli.

Garde le design de mon site. Montre-moi le texte des choix avant de coder, et explique chaque changement en une phrase simple. Ne modifie rien avant que je valide.`

const rapidePrompt = `Tu es un développeur web senior. Mon site n'est pas forcément lent, mais il a l'air lent. Applique-lui ces 5 techniques, sans changer son design (si tu as accès au code, lis-le ; sinon je te colle le code des pages concernées).

1. Squelette de chargement (skeleton screen) à la place de la roue qui tourne, à la forme du contenu qui arrive.
2. Place réservée pour chaque image (width et height, ou aspect-ratio), et image qui arrive floue puis nette (blur-up).
3. Retour immédiat sur chaque bouton : il change d'état dès le clic (« Enregistré ✓ »).
4. Interface optimiste : l'action s'affiche tout de suite, avant la réponse du serveur, et revient en arrière avec un message si le serveur refuse.
5. Mise à jour partielle : seule la partie qui change se recharge, pas toute la page.

Respecte le réglage « réduire les animations » du téléphone (prefers-reduced-motion). Dis-moi où chaque technique s'applique sur mon site avant de coder, puis montre-moi chaque endroit modifié. Ne modifie rien avant que je valide.`

const titrePrompt = `Tu es un rédacteur web. Écris 5 titres pour le haut de la page d'accueil de mon site, à la place de « Bienvenue ».

Mon métier : [ton métier]
Ma ville et ma zone : [ta ville, ton quartier ou ta zone]
Mes clients : [qui ils sont], et ce qu'ils veulent : [leur problème ou leur envie]
Ce qui me distingue : [délai, horaires, garantie, spécialité]

Règles :
- une seule phrase de 12 mots au plus, qui dit ce que je fais et où ;
- un titre par modèle : métier + ville + promesse ; ce que je fais + pour qui ; le résultat sans ce que le client redoute ; la question du client + ma réponse ; métier + ce qui me distingue ;
- n'invente aucune info (délai, prix, zone) : utilise seulement ce que je t'ai donné, et demande-moi ce qui manque ;
- pas de « Bienvenue », ni de « avec passion », ni de « votre partenaire ».

Pour chaque titre, propose aussi le texte du bouton à mettre juste en dessous.`

const animationsPrompt = `Tu es un développeur front-end senior. Ajoute sur mon site les animations ci-dessous, sans changer le reste du design (si tu as accès au code, lis-le ; sinon je te colle le code des composants concernés).

1. Liquid heart : sur le bouton J'aime ou Favori, le cœur se remplit comme un liquide qui ondule, puis se stabilise.
2. Toggle squash & stretch : le rond de l'interrupteur s'étire pendant qu'il glisse, puis reprend sa forme ronde à l'arrivée.
3. Segmented control : dans les onglets, la pastille active se déplace, son bord avant part en premier et son bord arrière rattrape après.
4. Expanding search bar : l'icône loupe se déroule en barre de recherche et pousse les éléments voisins sur le côté.
5. Menu transform-origin : le menu déroulant s'ouvre depuis le bouton cliqué (transform-origin placé sur le bouton), en grandissant à partir de lui.
6. Skeleton : pendant le chargement, des formes grises à la taille du contenu, avec un reflet qui passe, puis un fondu vers le vrai contenu, sans saut.
7. Morphing button : au clic sur Envoyer, le bouton se transforme en barre de progression, puis redevient un bouton avec un état de réussite.
8. Hold to confirm : pour supprimer, il faut rester appuyé jusqu'à ce qu'une jauge se remplisse ; si on lâche avant, la jauge se vide et rien n'est supprimé.
9. Magnetic button : sur ordinateur, le bouton principal se penche vers la souris quand elle approche, et son texte bouge un peu plus que le bouton.
10. Velocity tilt : un élément qu'on fait glisser penche selon la vitesse du geste, puis revient droit.

Règles :
- avant de coder, dis-moi où chaque animation a sa place sur mon site, et laisse de côté celles qui n'en ont pas ;
- des animations courtes (200 à 400 ms), sur transform et opacity, pour rester fluides sur téléphone ;
- respecte le réglage « réduire les animations » du téléphone et de l'ordinateur (prefers-reduced-motion) : animations coupées ou réduites à un fondu ;
- tout reste utilisable au clavier : Hold to confirm marche aussi en gardant Entrée ou Espace appuyé.

Ne modifie rien avant que je valide.`

const page404Prompt = `Tu vas m'aider à créer la page 404 de mon site. C'est la page qui s'affiche quand quelqu'un se trompe d'adresse ou clique sur un vieux lien. Aujourd'hui, mon visiteur tombe sans doute sur une page blanche ou sur un message en anglais, sans menu pour revenir sur mon site. Je veux une page qui le remet sur le bon chemin.

Avant de commencer, pose-moi ces questions, toutes en une seule fois. Si mes réponses sont déjà à la fin de ce message, ne me les pose pas et passe directement à la page.

1. L'adresse de mon site, mon métier et ma ville.
2. Avec quoi mon site est fait : WordPress, Wix, Shopify, Squarespace, un site fait à la main, ou je ne sais pas.
3. Mes couleurs (les codes si je les ai, sinon une description) et ma police si je la connais.
4. Les liens de mon menu, dans l'ordre, et ce qu'il y a à côté (logo, bouton, numéro).
5. Mes 3 à 5 pages les plus utiles pour un visiteur perdu (par exemple les tarifs, la prise de rendez-vous, le contact).
6. Mon numéro de téléphone, si je veux qu'il apparaisse.
7. Si je tutoie ou si je vouvoie mes clients sur mon site.

Ensuite, fais-moi la page. Elle doit :

- dire clairement que la page demandée n'existe pas, en français, sans jargon technique ;
- garder l'en-tête de mon site, avec mon logo (ou mon nom) et mon menu, pour que le visiteur puisse repartir ailleurs sur le site ;
- avoir un bouton bien visible « Retour à l'accueil » ;
- proposer une recherche sur mon site si c'est possible, sinon les liens vers mes pages les plus utiles ;
- reprendre mes couleurs et ma police, pour qu'on sente qu'on est toujours chez moi ;
- être facile à lire sur téléphone, avec des boutons assez grands pour le pouce ;
- renvoyer un vrai code 404 au navigateur : une page normale avec « 404 » écrit dessus ne suffit pas, Google la prendrait pour une vraie page ;
- ne pas être indexée par Google (balise meta robots en noindex) ;
- ne jamais rediriger toute seule vers l'accueil : le visiteur doit comprendre ce qui s'est passé ;
- rester légère : un seul fichier HTML avec le CSS dedans, sans bibliothèque JavaScript ni grosse image.

Et pour qu'on se souvienne de moi, ajoute une petite touche originale liée à mon métier : une courte animation en CSS ou en SVG, et une phrase avec un peu d'humour. Par exemple, pour un plombier, une goutte qui tombe d'un tuyau qui fuit, ou pour une boulangerie, un croissant qui roule hors de l'écran. Cette touche ne doit pas cacher le message principal, et l'animation doit s'arrêter si le visiteur a demandé à son appareil de réduire les animations.

N'invente aucune information sur mon entreprise. S'il te manque une info, mets un texte entre crochets que je remplacerai.

Donne-moi :

1. Le code complet de la page, dans un seul bloc.
2. Les étapes pour l'installer sur mon site selon ce avec quoi il est fait, pour qu'elle s'affiche avec le vrai code 404.
3. Comment vérifier que ça marche : taper une adresse qui n'existe pas sur mon site, puis contrôler le code renvoyé (par exemple sur httpstatus.io, il doit afficher 404).`

export const resources: Resource[] = [
  {
    slug: "404",
    title: "Le prompt pour une belle page 404",
    description:
      "Le prompt du reel à coller dans Claude ou ChatGPT : une page d'erreur claire et à tes couleurs, avec ton menu, un bouton vers l'accueil et une petite touche liée à ton métier pour qu'on se souvienne de toi.",
    date: "2026-12-29",
    kind: "prompt",
    points: [
      "Fais d'abord le test du reel : tape sur ton site une adresse qui n'existe pas, par exemple tonsite.fr/test. Si tu tombes sur une page blanche, sur un message en anglais ou sur une page sans menu, ce prompt est pour toi.",
      "Copie le prompt ci-dessous et colle-le dans Claude ou ChatGPT. Il te pose d'abord 7 questions : ton métier, l'outil de ton site (WordPress, Wix, Shopify ou autre), tes couleurs, ton menu et tes pages les plus utiles.",
      "Réponds à tout en une fois. Il te donne ensuite le code de la page, avec une petite animation liée à ton métier, et les étapes pour l'installer sur ton site.",
      "Une fois la page installée, refais le test : ta nouvelle page doit s'afficher, et httpstatus.io doit afficher 404 pour cette adresse, pas 200. Sinon, Google la prend pour une vraie page.",
    ],
    prompt: page404Prompt,
    example: { href: "/ressources/aquarium", label: "Voir un exemple : la page 404 de ce site" },
  },
  {
    slug: "animations",
    title: "10 animations à demander à Claude par leur nom",
    description:
      "Les 10 animations du reel, avec le nom exact à donner à Claude, ce que fait chacune et où la mettre sur ton site, puis la demande à copier.",
    date: "2026-12-24",
    kind: "guide",
    points: [
      "Liquid heart : le cœur se remplit comme un verre, le liquide bouge, puis il se pose. Pour le bouton J'aime ou Favori.",
      "Toggle squash & stretch : le rond de l'interrupteur s'étire en glissant, puis arrive bien rond. Pour les réglages oui ou non (notifications, mode sombre).",
      "Segmented control : dans les onglets, l'avant de la pastille part en premier et l'arrière rattrape après. Pour choisir entre Jour, Semaine et Mois, ou entre deux formules.",
      "Expanding search bar : la loupe se déroule en barre de recherche et pousse le reste sur le côté. Pour la recherche en haut du site.",
      "Menu transform-origin : le menu sort du bouton sur lequel on a cliqué, pas de nulle part. Pour les menus déroulants et les menus « … ».",
      "Skeleton : pendant le chargement, un reflet passe sur des formes grises, puis le contenu apparaît sans coupure. Pour les listes, les fiches et les cartes qui chargent.",
      "Morphing button : le bouton d'envoi devient la barre de chargement, puis redevient un bouton. Pour Envoyer, Payer ou Réserver.",
      "Hold to confirm : pour supprimer, il faut rester appuyé, et si on lâche trop tôt, la jauge se vide. Pour Supprimer et toutes les actions qu'on ne peut pas annuler.",
      "Magnetic button : le bouton se penche vers la souris, et son texte encore plus. Pour le bouton principal de la page, sur ordinateur.",
      "Velocity tilt : la bulle penche selon la vitesse à laquelle on la tire. Pour les éléments qu'on fait glisser : cartes, bulles, curseurs.",
      "Pour les ajouter, colle la demande ci-dessous dans Claude avec le code de ton site. Il te dira où chacune a sa place avant de coder.",
    ],
    prompt: animationsPrompt,
  },
  {
    slug: "titre",
    title: "Remplace « Bienvenue » : 5 modèles de titre",
    description:
      "5 modèles de phrase à copier pour le haut de ta page d'accueil, avec un exemple pour chacun et le test des 3 secondes.",
    date: "2026-12-23",
    kind: "guide",
    points: [
      "Le rôle du titre : en arrivant, ton visiteur veut savoir ce que tu fais, où, et comment te joindre. « Bienvenue sur notre site » ne lui dit rien de tout ça.",
      "Modèle 1, métier, ville et promesse : « [Ton métier] à [ta ville], [ce que tu promets]. » Par exemple : « Électricien à Paris 16e, dépannage dans la journée. »",
      "Modèle 2, ce que tu fais et pour qui : « [Ce que tu fais] pour [tes clients], à [ta ville]. » Par exemple : « Gâteaux d'anniversaire sur commande pour les familles de Nantes. »",
      "Modèle 3, le résultat sans la crainte : « [Le résultat voulu], sans [ce que ton client redoute]. » Par exemple : « Votre salle de bain refaite en 10 jours, sans surprise sur le devis. »",
      "Modèle 4, la question du client : « [Son problème] ? [Ta réponse]. » Par exemple : « Une fuite d'eau ? Plombier à Lyon 3e, chez vous dans la journée. »",
      "Modèle 5, ce qui te distingue : « [Ton métier] à [ta ville] : [ce que les autres ne font pas]. » Par exemple : « Ostéopathe à Lille : rendez-vous sous 48 h, même le samedi. »",
      "Juste en dessous du titre, ton bouton d'appel : « Appeler », « Demander un devis » ou « Réserver ». Titre et bouton tiennent dans le premier écran, sur téléphone aussi.",
      "Le test des 3 secondes : montre ta page d'accueil à quelqu'un, puis cache-la. S'il ne sait pas dire ce que tu vends, ton titre est à refaire.",
      "Pour que Claude t'écrive 5 titres pour ton activité, remplis la demande ci-dessous et colle-la dans Claude.",
    ],
    prompt: titrePrompt,
  },
  {
    slug: "rapide",
    title: "Un site qui a l'air rapide : les 5 techniques",
    description:
      "Les 5 techniques du reel pour que ton site paraisse rapide au même temps de chargement : squelette, image floue puis nette, bouton qui réagit, interface optimiste et mise à jour partielle.",
    date: "2026-12-22",
    kind: "guide",
    points: [
      "Le squelette : pendant le chargement, montre la forme grise de la page (skeleton screen) au lieu d'une roue qui tourne. Le visiteur voit déjà où le contenu va arriver.",
      "L'image : réserve sa place (largeur et hauteur, ou aspect-ratio) et fais-la arriver floue puis nette (blur-up). Rien ne saute, et l'écran n'est jamais vide.",
      "Le bouton : il change dès le clic (« Enregistré ✓ »). Le visiteur sait tout de suite que son clic a compté, et il ne clique pas deux fois.",
      "L'interface optimiste : le cœur se remplit avant la réponse du serveur. Si le serveur refuse, il se vide avec un message.",
      "La mise à jour partielle : seule la liste qui change se recharge, pas toute la page. Le reste de l'écran ne clignote pas.",
      "Le test : ouvre ton site sur ton téléphone. Si tu vois une page blanche ou une roue qui tourne, commence par le squelette.",
      "Pour que Claude applique les 5 techniques à ton site, colle la demande ci-dessous avec son code.",
    ],
    prompt: rapidePrompt,
  },
  {
    slug: "formulaire",
    title: "Le formulaire en 3 étapes : la demande pour Claude et les 4 tests",
    description:
      "La demande à coller dans Claude pour remplacer ton formulaire de contact par une question à la fois, puis les 4 tests pour être sûr que les demandes t'arrivent.",
    date: "2026-12-21",
    kind: "guide",
    points: [
      "Le principe : une question à la fois. D'abord le besoin, en choix cliquables (une fuite, une salle de bain, un chauffe-eau). Ensuite le délai, en choix aussi. Et seulement à la fin, le prénom et le numéro.",
      "Une barre d'étapes en haut (« Étape 1 sur 3 ») montre que c'est court. Quand on a commencé, on a envie de finir.",
      "Pour que Claude le construise sur ton site, colle la demande ci-dessous avec le code de ta page contact.",
      "Test 1 : remplis ton formulaire toi-même, depuis ton téléphone, comme un client.",
      "Test 2 : le message doit arriver dans ta boîte de réception, pas dans les spams. S'il tombe dans les spams, sur WordPress, une extension d'envoi SMTP (WP Mail SMTP par exemple) règle souvent le problème.",
      "Test 3 : le client doit recevoir une confirmation. Sans elle, il croit que ça n'a pas marché, et il appelle ailleurs.",
      "Test 4 : refais ces tests une fois par mois, et après chaque mise à jour du site ou d'une extension. Une mise à jour peut casser l'envoi, et personne ne te prévient.",
    ],
    prompt: formulairePrompt,
  },
  {
    slug: "ratio",
    title: "La page équipe qui fait pro : les 3 lignes de CSS",
    description:
      "Les 3 lignes du reel pour que toutes les photos de ta page équipe aient la même forme, sans déformation et sans couper les têtes.",
    date: "2026-12-20",
    kind: "guide",
    points: [
      "Le même format pour toutes : sur chaque photo de l'équipe, mets aspect-ratio: 4 / 5. Chaque cadre prend la même forme, quelle que soit la photo envoyée.",
      "Couvrir le cadre : ajoute object-fit: cover. La photo remplit son cadre sans se déformer, le surplus est coupé.",
      "Le point de cadrage : ajoute object-position: 50% 25%. Le recadrage garde le haut de la photo, là où sont les visages, au lieu de couper les têtes.",
      "Les trois lignes à copier : .equipe img { aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 25%; } (remplace .equipe img par le sélecteur des photos de ta page).",
      "Le test : ouvre ta page équipe sur ton téléphone. Si les photos n'ont pas toutes la même forme, il manque le ratio.",
      "Pour que Claude le fasse à ta place, colle la demande ci-dessous avec l'adresse de ta page ou son code.",
    ],
    prompt: ratioPrompt,
  },
  {
    slug: "lecture",
    title: "La ligne trop longue : les 2 réglages",
    description:
      "Les 2 réglages CSS du reel pour que tes articles se lisent sans effort : la largeur maximale en ch et l'interligne.",
    date: "2026-12-19",
    kind: "guide",
    points: [
      "La longueur de ligne : le confort de lecture, c'est entre 45 et 75 caractères par ligne. Au-delà, l'œil se trompe de ligne en revenant à gauche.",
      "La largeur : sur le bloc de texte de tes articles, mets max-width: 65ch. L'unité ch vaut la largeur d'un zéro dans ta police, et la ligne garde la même longueur quelle que soit la taille de l'écran. Attention : dans la plupart des polices, le zéro est plus large que la lettre moyenne, donc 65ch donne souvent 70 à 90 caractères. Recompte une ligne après le réglage, et descends à 60ch ou 55ch si tu dépasses 75.",
      "L'interligne : ajoute line-height: 1.6 sur les paragraphes. Les lignes respirent et le texte se lit sans effort.",
      "Les deux réglages à coller : .article { max-width: 65ch; line-height: 1.6; } (remplace .article par la classe du bloc de texte de ton site, et ajuste 65ch après avoir compté).",
      "Le test : sur ordinateur, compte les caractères d'une ligne de tes articles. Au-dessus de 75, raccourcis.",
      "Pour que Claude vérifie tout ton site, colle la demande ci-dessous avec son adresse ou son code.",
    ],
    prompt: lecturePrompt,
  },
  {
    slug: "clavier",
    title: "Le formulaire sur téléphone : les 3 attributs",
    description:
      "Les 3 attributs du reel pour qu'un formulaire se remplisse presque tout seul sur téléphone : le bon clavier, le remplissage automatique et la touche Suivant.",
    date: "2026-12-18",
    kind: "guide",
    points: [
      "Le bon clavier : sur le champ du numéro, mets type=\"tel\". Le pavé numérique s'ouvre tout de suite. Pour l'e-mail, type=\"email\" ouvre le clavier avec le @.",
      "Le remplissage automatique : ajoute autocomplete=\"name\" sur le nom, autocomplete=\"email\" sur l'e-mail et autocomplete=\"tel\" sur le téléphone. Le téléphone propose les infos du client, un tap remplit les trois champs.",
      "La touche Entrée : ajoute enterkeyhint=\"next\" sur chaque champ sauf le dernier, et enterkeyhint=\"send\" sur le dernier. La touche affiche « Suivant ». Deux lignes de JavaScript l'envoient au champ d'après : à l'appui sur Entrée, empêche l'envoi et donne le focus au champ suivant.",
      "Le test : ouvre ton formulaire sur ton téléphone et touche le champ du numéro. Si le clavier des lettres s'ouvre, il manque type=\"tel\".",
      "Pour que Claude vérifie tous tes formulaires, colle la demande ci-dessous avec leur code.",
    ],
    prompt: clavierPrompt,
  },
  {
    slug: "clic",
    title: "Le bouton qui ne répond pas : le code à donner à Claude",
    description:
      "Pourquoi ton bouton met du temps à réagir, comment inverser l'ordre et bloquer le double tap, et la demande à coller dans Claude pour corriger ton code.",
    date: "2026-12-17",
    kind: "guide",
    points: [
      "Le problème : quand le site envoie la réservation avant de mettre l'écran à jour, rien ne bouge pendant l'envoi et le client tape encore. Google mesure ce délai, l'INP : au-dessus de 200 millisecondes, c'est trop lent.",
      "Inverse l'ordre : d'abord le bouton passe en « Réservation en cours », ensuite tu laisses le navigateur afficher ce changement, et après seulement tu envoies la réservation.",
      "Bloque le deuxième tap : désactive le bouton pendant l'envoi. Il n'y a plus qu'une réservation.",
      "Pour mesurer : ouvre ton site dans Chrome sur ordinateur, clic droit, Inspecter, onglet Performance. Clique sur ton bouton : l'INP s'affiche tout seul dans les mesures en direct. Au-dessus de 200 ms, ça rame.",
      "Pour corriger, colle la demande ci-dessous dans Claude avec le code de ton bouton.",
    ],
    prompt: clicPrompt,
  },
  {
    slug: "panier",
    title: "La fiche produit qui saute : les 3 réglages",
    description:
      "Les 3 réglages du reel pour que ta fiche produit ne saute plus pendant le chargement : photos, avis et bandeau promo, avec le test PageSpeed Insights.",
    date: "2026-12-16",
    kind: "guide",
    points: [
      "Les photos : donne à chaque image sa largeur et sa hauteur dans le code (width=\"900\" height=\"675\"). Le navigateur en tire le ratio et garde la place avant que la photo arrive. Sur Shopify ou WooCommerce, vérifie que ton thème les met bien.",
      "Les avis : les étoiles arrivent souvent en JavaScript, après le reste. Donne une hauteur minimale à leur bloc, par exemple .avis { min-height: 64px; } à ajuster à la hauteur réelle de tes avis : ils se glissent dans la place gardée sans pousser le bouton du panier.",
      "Le bandeau promo : s'il s'ajoute en haut de la page après le chargement, il pousse toute la fiche. Passe-le en position fixe (.promo { position: fixed; top: 0; }) pour qu'il s'affiche par-dessus, ou réserve sa place dès le départ.",
      "Le test : ouvre PageSpeed Insights (pagespeed.web.dev), colle l'adresse d'une fiche produit et regarde la ligne Cumulative Layout Shift (CLS). Au-dessus de 0,1, ta page saute.",
      "Pour tout vérifier d'un coup, colle la demande ci-dessous dans Claude avec l'adresse de ta fiche ou le code de ton thème.",
    ],
    prompt: panierPrompt,
  },
  {
    slug: "demarque",
    title: "4 astuces pour te démarquer de tes concurrents",
    description:
      "Les 4 astuces du reel, avec le test à faire sur ton site et la correction pour chacune : image de partage, phrase du haut de page, titre d'onglet et prix affiché.",
    date: "2026-12-15",
    kind: "guide",
    points: [
      "L'image de partage : envoie l'adresse de ton site dans une conversation WhatsApp avec toi-même. S'il n'y a pas d'image, ajoute une image de partage (la balise og:image) en 1200 sur 630 pixels, avec ton nom et ton métier lisibles.",
      "Ce que l'IA comprend de ton site : demande à ChatGPT « Que vend [l'adresse de ton site], et à qui ? ». S'il reste vague, écris tout en haut de ta page d'accueil, en une phrase, ce que tu fais, pour qui et où. Par exemple : « Salon de coiffure à Nantes, pour femmes, hommes et enfants ».",
      "Le titre de l'onglet : regarde l'onglet de ton navigateur sur ta page d'accueil. S'il affiche juste « Accueil », mets ton nom, ton métier et ta ville dans la balise title, par exemple « Salon Iris · Coiffure à Nantes ». C'est souvent ce titre que Google affiche. Ajoute aussi ton logo en icône d'onglet (favicon).",
      "Le prix : si tes concurrents écrivent « sur devis », affiche un prix de départ, par exemple « à partir de 25 € ». Le visiteur sait tout de suite si c'est dans son budget.",
      "Pour tout vérifier d'un coup, colle la demande ci-dessous dans Claude avec l'adresse de ton site ou son code.",
    ],
    prompt: demarquePrompt,
  },
  {
    slug: "boutique",
    title: "La checklist d'une boutique en ligne qui fait pro",
    description:
      "Les 4 points du reel à vérifier sur ta boutique, avec la correction pour chacun : photos produits, frais de livraison, date de livraison et bouton du panier.",
    date: "2026-12-14",
    kind: "guide",
    points: [
      "Les photos produits : mets-les toutes sur le même fond, au même format (carré ou 4:5) et avec le même cadrage. Si tu les prends toi-même, garde le même endroit et la même lumière pour toute la série.",
      "Les frais de livraison : affiche-les sur la fiche produit, juste sous le bouton du panier, avec le montant à partir duquel la livraison est offerte s'il y en a un. Le client ne doit pas les découvrir au moment de payer.",
      "La date de livraison : remplace « 3 à 5 jours ouvrés » par une vraie date, par exemple « chez toi le jeudi 18 décembre si tu commandes avant 14 h ». Shopify et WooCommerce ont des extensions qui la calculent toutes seules.",
      "Le bouton du panier sur téléphone : sur la fiche produit, il doit rester visible en bas de l'écran pendant que le client descend. Teste sur ton téléphone : descends jusqu'aux avis, le bouton doit toujours être là.",
      "Pour tout vérifier d'un coup, colle la demande ci-dessous dans Claude avec l'adresse de ta boutique.",
    ],
    prompt: boutiquePrompt,
  },
  {
    slug: "ux",
    title: "Les 7 détails qui changent ton site",
    description:
      "La checklist du reel : pour chaque détail, le test à faire sur ton site en moins d'une minute, et la correction. Avec une demande à coller dans Claude pour qu'il vérifie tout.",
    date: "2026-12-13",
    kind: "guide",
    points: [
      "Le texte qui saute : ouvre ton site sur ton téléphone et regarde pendant le chargement. Si le texte bouge quand une image arrive, donne à chaque image sa largeur et sa hauteur dans le code (attributs width et height) : la place est réservée avant que l'image arrive.",
      "Le carrousel qui défile tout seul : remplace-le par une seule image avec ton message principal. Si tu gardes plusieurs images, laisse le visiteur les faire défiler lui-même.",
      "Le numéro en simple texte : depuis ton téléphone, touche ton numéro sur le site. Si l'appel ne se lance pas, il faut un lien « tel: » autour du numéro, et « mailto: » autour de ton adresse mail.",
      "Les liens trop petits : essaie de toucher chaque lien du menu et du bas de page avec le pouce. Vise des boutons d'au moins 44 pixels de haut, la taille conseillée par Apple, avec de l'espace entre eux.",
      "Le formulaire qui refuse les espaces : tape ton numéro avec des espaces (06 12 34 56 78), puis avec +33. Le formulaire doit accepter les deux et retirer les espaces lui-même.",
      "Le bouton grisé sans explication : laisse un champ vide et regarde ce qui se passe. Le formulaire doit dire en clair ce qui manque, à côté du champ concerné.",
      "La pop-up dès l'arrivée : fais-la apparaître après un moment de lecture, par exemple quand le visiteur a descendu la moitié de la page. Sur téléphone, Google déconseille les pop-ups qui cachent le contenu dès l'arrivée.",
      "Pour tout vérifier d'un coup, colle la demande ci-dessous dans Claude avec l'adresse de ton site ou son code.",
    ],
    prompt: uxPrompt,
  },
  {
    slug: "robot",
    title: "Le test pour savoir si ChatGPT lit ton site",
    description:
      "Le test en 10 secondes pour voir si les robots de ChatGPT, Claude et Perplexity lisent le texte de ton site, et la demande à donner à Claude ou à ton prestataire si le texte manque.",
    date: "2026-12-12",
    kind: "guide",
    points: [
      "Ouvre ton site dans Chrome, sur ordi. Fais Ctrl+U (sur Mac : Cmd+Option+U) pour afficher le code source, puis Ctrl+F (sur Mac : Cmd+F) et tape une phrase de ta page d'accueil. Si elle n'y est pas, les robots de ChatGPT, Claude et Perplexity ne la lisent pas : ils ne lancent pas le JavaScript. Refais le test sur 2 ou 3 pages importantes.",
      "Ouvre tonsite.fr/robots.txt. Si tu y vois « User-agent: OAI-SearchBot » ou « User-agent: * » suivi de « Disallow: / », ChatGPT ne montrera pas ton site dans ses réponses. Bloquer GPTBot ne change rien à la recherche : il sert à entraîner l'IA.",
      "Si ton domaine passe par Cloudflare, regarde son réglage des robots IA : « Block » les bloque tous, recherche comprise, alors que « Disallow AI Training » ne bloque que l'entraînement.",
      "Si la phrase manque, colle la demande ci-dessous dans Claude, ou envoie-la à ton prestataire avec les mots « rendu côté serveur » ou « pré-rendu ». Une fois le site remis en ligne, refais le test.",
    ],
    prompt: robotPrompt,
  },
  {
    slug: "brief",
    title: "Le modèle de demande pour faire ton site avec l'IA",
    description:
      "Un modèle à remplir et à coller dans Claude ou ChatGPT : ton métier, tes clients, la page que tu veux et un site que tu aimes. Pour que l'IA ne devine pas ton métier, tes prix ou tes horaires.",
    date: "2026-12-11",
    kind: "prompt",
    points: [
      "Remplace tout ce qui est entre crochets. Plus tu détailles tes clients et leur problème, moins la page sera générique.",
      "Colle le lien d'un site que tu aimes vraiment, même s'il n'est pas dans ton métier.",
      "Colle le tout dans Claude ou ChatGPT. Commence par la page d'accueil : les autres pages viennent après, avec la même méthode.",
    ],
    prompt: briefPrompt,
  },
  {
    slug: "plafond",
    title: "Mettre un plafond de dépense sur ta clé IA",
    description:
      "Les étapes pour bloquer ta clé Claude, OpenAI ou Gemini au-delà d'un montant par mois. Si ta clé est volée, la facture s'arrête autour de ton plafond.",
    date: "2026-12-09",
    kind: "guide",
    points: [
      "Choisis un montant un peu au-dessus de ta dépense normale : si tu dépenses 20 $ par mois, un plafond à 50 $ suffit.",
      "Fais-le sur chaque plateforme où tu as une clé, même celles que tu n'utilises plus. Et supprime les clés dont tu ne te sers pas.",
      "Le plafond limite la facture si ta clé est volée. Pour éviter le vol, garde tes clés hors du code envoyé au navigateur et hors de GitHub.",
    ],
    tools: [
      {
        name: "Claude (Anthropic)",
        role: "Console Claude",
        what: "Ouvre la page Spend limits de la console. À côté de Monthly spend limit, clique sur Set limit (ou Adjust limit si un plafond existe déjà), puis entre ton montant par mois. Une fois le plafond atteint, les appels faits avec ta clé sont refusés.",
        repo: "https://platform.claude.com/spending/spend-limits",
        linkLabel: "Ouvrir Spend limits",
      },
      {
        name: "OpenAI (ChatGPT)",
        role: "Plateforme OpenAI",
        what: "Ouvre la page Limits de ton organisation. Dans Spend, clique sur Edit spend limit, entre ton montant par mois, active Enforce a hard limit, puis Save. Sans cette option, tu reçois une alerte mais rien n'est bloqué. Le blocage n'est pas instantané : la dépense peut dépasser un peu le plafond.",
        repo: "https://platform.openai.com/settings/organization/limits",
        linkLabel: "Ouvrir Limits",
      },
      {
        name: "Gemini (Google)",
        role: "Google AI Studio",
        what: "Ouvre l'onglet Spend d'AI Studio. Dans Monthly spend cap, entre un montant pour chaque projet qui a une clé. Le blocage arrive environ 10 minutes après le dépassement, et ce qui est consommé pendant ce temps reste à payer : garde un plafond bas.",
        repo: "https://aistudio.google.com/spend",
        linkLabel: "Ouvrir l'onglet Spend",
      },
    ],
  },
  {
    slug: "outils",
    title: "4 outils d'IA gratuits qui tournent sur ton ordi",
    description:
      "Les liens et l'installation d'Ollama, Handy, Chatterbox et Hyperframes : discuter avec une IA, dicter tes textes, faire lire un texte à voix haute et monter une vidéo. Tous gratuits et open source.",
    date: "2026-12-08",
    kind: "outils",
    points: [
      "Commence par Ollama et Handy : ce sont des applis à télécharger, sans ligne de commande.",
      "Chatterbox et Hyperframes demandent un peu plus de technique. Si tu bloques, donne le lien GitHub de l'outil à Claude Code et demande-lui de te guider pas à pas.",
      "Une fois leurs modèles téléchargés, Ollama, Handy et Chatterbox marchent sans internet.",
    ],
    tools: [
      {
        name: "Ollama",
        role: "Discuter",
        what: "Une IA comme ChatGPT qui tourne sur ton ordi, même sans internet. Télécharge l'appli sur ollama.com, ouvre-la et choisis un modèle : il se télécharge une fois, ensuite tes messages restent chez toi.",
        repo: "https://github.com/ollama/ollama",
      },
      {
        name: "Handy",
        role: "Dicter",
        what: "Tu gardes un raccourci clavier appuyé, tu parles, et ton texte s'écrit dans l'appli ouverte. Télécharge-le sur handy.computer, choisis un modèle au premier lancement et autorise le micro quand ton ordi le demande.",
        repo: "https://github.com/cjpais/Handy",
      },
      {
        name: "Chatterbox",
        role: "Faire parler",
        what: "Lit ton texte avec une voix naturelle, dans 23 langues dont le français, et peut prendre ta voix à partir de 10 secondes d'enregistrement. Il s'installe avec Python : demande à Claude Code de l'installer et de lancer l'exemple en français. Il est lent : compte 30 secondes ou plus pour lire une phrase.",
        repo: "https://github.com/resemble-ai/chatterbox",
      },
      {
        name: "Hyperframes",
        role: "Monter une vidéo",
        what: "Claude écrit ta vidéo comme une page web, puis l'exporte en MP4. Lance npx skills add heygen-com/hyperframes dans le terminal, puis décris ta vidéo à Claude Code. Sans code, l'appli Studio existe aussi en version gratuite pour Mac, Windows et Linux.",
        repo: "https://github.com/heygen-com/hyperframes",
      },
    ],
  },
  {
    slug: "securite",
    title: "Le prompt pour protéger ton appli en 20 consignes",
    description:
      "Colle-le dans ton outil d'IA : il passe ton appli sur les 20 consignes du Reel (accès, clés secrètes, connexion, HTTPS, sauvegardes) et te dit quoi corriger en premier.",
    date: "2026-12-07",
    kind: "prompt",
    points: [
      "Ouvre l'outil d'IA qui a accès au code de ton appli (Claude Code, Cursor, Codex).",
      "Colle le prompt et envoie-le.",
      "Corrige les failles une par une, en commençant par les 5 du résumé. Et avant la mise en ligne, fais relire ton appli par un dev.",
    ],
    prompt: securitePrompt,
  },
  {
    slug: "crm",
    title: "Un CRM automatisé avec Claude : les 8 outils",
    description:
      "Les outils open source du Reel pour qu'une IA réponde à tes appels, prenne les rendez-vous dans ton agenda, envoie la confirmation par SMS et garde une fiche par client. Tous gratuits.",
    date: "2026-12-06",
    kind: "outils",
    points: [
      "Commence par l'agenda et le CRM : ils servent tout seuls, même sans la partie téléphone.",
      "Ajoute ensuite la voix : jambonz pour le numéro, puis Pipecat avec Whisper et Piper pour la conversation avec Claude.",
      "Relie le tout avec Activepieces. Si tu bloques sur une installation, demande à Claude Code de te guider pas à pas avec le lien GitHub de l'outil.",
    ],
    tools: [
      {
        name: "jambonz",
        role: "Le numéro",
        what: "Relie ton numéro de téléphone à l'IA : il reçoit les appels et les passe à ton agent.",
        repo: "https://github.com/jambonz",
      },
      {
        name: "Whisper",
        role: "Entendre",
        what: "Transforme la voix de ton client en texte, pour que Claude comprenne ce qu'il demande.",
        repo: "https://github.com/openai/whisper",
      },
      {
        name: "Piper",
        role: "Répondre",
        what: "Transforme la réponse de Claude en voix, pour qu'il parle à ton client.",
        repo: "https://github.com/OHF-Voice/piper1-gpl",
      },
      {
        name: "Pipecat",
        role: "La conversation",
        what: "Fait tourner l'échange entre l'appel, Whisper, Claude et Piper, en temps réel.",
        repo: "https://github.com/pipecat-ai/pipecat",
      },
      {
        name: "Easy!Appointments",
        role: "L'agenda",
        what: "Ton agenda de rendez-vous en ligne : Claude y voit tes vrais créneaux libres et réserve directement dedans.",
        repo: "https://github.com/alextselegidis/easyappointments",
      },
      {
        name: "textbee",
        role: "Les SMS",
        what: "Transforme un vieux téléphone Android en envoi de SMS, pour confirmer le rendez-vous à ton client.",
        repo: "https://github.com/vernu/textbee",
      },
      {
        name: "Twenty",
        role: "La fiche client",
        what: "Le CRM : une fiche par client, avec ses coordonnées et ses rendez-vous.",
        repo: "https://github.com/twentyhq/twenty",
      },
      {
        name: "Activepieces",
        role: "Tout relier",
        what: "Relie l'agenda, les SMS et le CRM à Claude pour qu'il agisse tout seul. Ses briques s'utilisent aussi comme serveur MCP.",
        repo: "https://github.com/activepieces/activepieces",
      },
    ],
  },
  {
    slug: "setup",
    title: "5 skills Claude pour ton site, du plan à Google",
    description:
      "Les commandes pour installer gstack, UI UX Pro Max, Impeccable, l'audit de sécurité de Cloudflare et les skills SEO de Corey Haines. Tous gratuits.",
    date: "2026-12-05",
    kind: "commandes",
    points: [
      "Ouvre Claude Code dans le dossier de ton site.",
      "Les commandes qui commencent par /plugin se collent dans Claude Code, une ligne à la fois. Les commandes npx se lancent dans le terminal, dans le dossier de ton site.",
      "Relance Claude Code quand tout est installé. Si /plugin n'est pas reconnu, mets Claude Code à jour avec la commande claude update.",
    ],
    commands: [
      {
        name: "gstack",
        what: "Le plan. Tape /office-hours et décris ton projet : il remet en question ton idée, puis il écrit le plan.",
        by: "Garry Tan, président de Y Combinator",
        repo: "https://github.com/garrytan/gstack",
        command: "/plugin marketplace add garrytan/gstack\n/plugin install gstack@gstack",
      },
      {
        name: "UI UX Pro Max",
        what: "Le design. Décris ton activité : il choisit les couleurs et les polices qui vont avec, parmi 194 palettes et 74 duos de polices.",
        by: "nextlevelbuilder",
        repo: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
        command: "/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill\n/plugin install ui-ux-pro-max@ui-ux-pro-max-skill",
      },
      {
        name: "Impeccable",
        what: "La chasse au site qui sent l'IA. Avant la mise en ligne, il relit ton site et repère ce qui fait site généré par IA. L'installation propose une vérification automatique à chaque modification : accepte-la.",
        by: "Paul Bakaus",
        repo: "https://github.com/pbakaus/impeccable",
        command: "npx impeccable install",
      },
      {
        name: "security-audit",
        what: "La sécurité. Il cherche les failles de ton site en six étapes, et chaque faille trouvée passe à un autre agent qui essaie de prouver qu'elle n'existe pas. Demande-lui un audit de sécurité de ton site.",
        by: "Cloudflare",
        repo: "https://github.com/cloudflare/security-audit-skill",
        command: "npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit",
      },
      {
        name: "seo-audit et ai-seo",
        what: "Le SEO. seo-audit fait l'audit SEO de ton site, ai-seo t'aide à apparaître dans les réponses de ChatGPT et des autres IA.",
        by: "Corey Haines",
        repo: "https://github.com/coreyhaines31/marketingskills",
        command: "npx skills add coreyhaines31/marketingskills --skill seo-audit ai-seo -a claude-code",
      },
    ],
  },
  {
    slug: "skills",
    title: "5 skills Claude Code pour faire ton site",
    description:
      "Les commandes à coller dans Claude Code pour installer frontend-design, claude-seo, superpowers, modern-web-guidance et skill-creator. Tous gratuits.",
    date: "2026-11-28",
    kind: "commandes",
    points: [
      "Ouvre Claude Code dans le dossier de ton site.",
      "Copie une commande, colle-la et envoie-la. Elle ouvre la fiche du plugin : valide, c'est installé.",
      "Fais pareil pour les autres. Si Claude Code ne reconnaît pas l'option marketplace, mets-le à jour avec la commande claude update.",
    ],
    commands: [
      {
        name: "frontend-design",
        what: "Ton site n'a plus la tête d'un site fait par IA. Le skill apprend à Claude à éviter l'étiquette en majuscules, le mot unique en couleur, la flèche sur le bouton et les cartes toutes pareilles.",
        by: "Anthropic",
        repo: "https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design",
        command: "/plugin install frontend-design@claude-plugins-official",
      },
      {
        name: "claude-seo",
        what: "Un audit SEO de ton site noté sur 100, sur 7 catégories et jusqu'à 500 pages, avec un plan d'action en 4 phases. Lance-le avec /seo audit tonsite.fr.",
        by: "AgriciDaniel",
        repo: "https://github.com/AgriciDaniel/claude-seo",
        command: "/plugin install claude-seo --marketplace AgriciDaniel/claude-seo",
      },
      {
        name: "superpowers",
        what: "Claude cherche la cause d'un bug avant de corriger : il reproduit le bug, compare avec ce qui marche, teste une hypothèse à la fois, écrit un test, puis corrige.",
        by: "Jesse Vincent",
        repo: "https://github.com/obra/superpowers",
        command: "/plugin install superpowers@claude-plugins-official",
      },
      {
        name: "modern-web-guidance",
        what: "Avant de coder, Claude consulte les 210 guides de l'équipe Chrome pour suivre les règles du web actuel.",
        by: "Google Chrome",
        repo: "https://github.com/GoogleChrome/modern-web-guidance",
        command: "/plugin install modern-web-guidance --marketplace GoogleChrome/modern-web-guidance",
      },
      {
        name: "skill-creator",
        what: "Ta méthode devient un skill. Claude te pose 4 questions, puis il l'écrit et le teste avec toi.",
        by: "Anthropic",
        repo: "https://github.com/anthropics/claude-plugins-official/tree/main/plugins/skill-creator",
        command: "/plugin install skill-creator@claude-plugins-official",
      },
    ],
  },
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
