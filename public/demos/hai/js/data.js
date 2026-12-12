// Tout le contenu du site au même endroit : plats, prix, horaires, cocktails, soirées.
// Le restaurant change un prix ici sans toucher à la mise en page.
window.HAI = {
  name: "HAI",
  zh: "海",
  tagline: "Cuisine chinoise face à la mer",
  city: "Marseille, Vallon des Auffes",
  phone: "04 91 00 00 00",
  // horaires par jour (0 = dimanche), null = fermé
  hours: {
    0: [["12:00", "15:00"], ["19:00", "23:00"]],
    1: null,
    2: [["19:00", "23:30"]],
    3: [["12:00", "14:30"], ["19:00", "23:30"]],
    4: [["12:00", "14:30"], ["19:00", "23:30"]],
    5: [["12:00", "14:30"], ["19:00", "00:30"]],
    6: [["12:00", "15:00"], ["19:00", "00:30"]],
  },
  ticker: [
    "Terrasse ouverte dès 18 h 45",
    "Dim sum du week-end, samedi et dimanche midi",
    "Accords thés et plats sur demande",
    "Wok en direct tous les soirs",
    "Tables privées pour les anniversaires",
  ],
  categories: [
    { id: "debut", label: "Pour commencer" },
    { id: "wok", label: "Au wok" },
    { id: "vapeur", label: "Rôtis & vapeur" },
    { id: "nouilles", label: "Nouilles" },
    { id: "douceur", label: "Douceurs" },
  ],
  // les 8 plats signature : ils tournent sur la table et se posent dans « Composez votre table »
  dishes: [
    { id: "xlb", cat: "debut", name: "Xiao long bao à la truffe", zh: "小笼包", desc: "Six raviolis soupe plissés à la main, copeau de truffe noire, vinaigre au gingembre.", price: 16, img: "dish-xlb" },
    { id: "wontons", cat: "debut", name: "Raviolis huile rouge", zh: "红油抄手", desc: "Raviolis soyeux, huile pimentée du Sichuan, vinaigre noir, cacahuètes, sésame.", price: 13, img: "dish-wontons", spicy: 2 },
    { id: "kungpao", cat: "wok", name: "Crevettes kung pao", zh: "宫保虾", desc: "Crevettes tigrées saisies à pleine flamme, piments séchés, noix de cajou, poivre du Sichuan.", price: 24, img: "dish-kungpao", spicy: 2 },
    { id: "paksoi", cat: "wok", name: "Pak choi au wok", zh: "蒜蓉小白菜", desc: "Jeunes pak choi grillés au wok, ail frit doré, une pointe de piment.", price: 11, img: "dish-paksoi", veg: true },
    { id: "canard", cat: "vapeur", name: "Canard laqué cantonais", zh: "烧鸭", desc: "Peau laquée acajou, sauce aux prunes, concombre et ciboule.", price: 29, img: "dish-canard" },
    { id: "loup", cat: "vapeur", name: "Loup de mer vapeur", zh: "清蒸鲈鱼", desc: "Loup de Méditerranée entier, gingembre et ciboule, soja clair, huile fumante.", price: 34, img: "dish-loup" },
    { id: "dandan", cat: "nouilles", name: "Nouilles dan dan", zh: "担担面", desc: "Sauce piment et sésame, poulet croustillant, cacahuètes, bok choy.", price: 17, img: "dish-dandan", spicy: 1 },
    { id: "mangue", cat: "douceur", name: "Mangue, pomelo, sagou", zh: "杨枝甘露", desc: "Crème de mangue, perles de sagou, pomelo, menthe.", price: 10, img: "dish-mangue", veg: true },
  ],
  combos: [
    { tag: "Le choix du chef", name: "Le grand vapeur", items: "Xiao long bao, raviolis huile rouge, loup de mer vapeur", img: "dish-loup", rating: 4.9, price: 52, was: 63 },
    { tag: "Signature", name: "Fête du canard", items: "Canard laqué entier, pak choi, nouilles dan dan", img: "dish-canard", rating: 4.8, price: 64, was: 75 },
    { tag: "En amoureux", name: "Wok & spritz pour deux", items: "Crevettes kung pao, pak choi, deux spritz oolong", img: "dish-kungpao", rating: 4.9, price: 58, was: 70 },
    { tag: "En bande", name: "Table du coucher de soleil", items: "Pour six : huit plats à partager et trois desserts", img: "dish-xlb", rating: 4.7, price: 189, was: 228 },
  ],
  strips: [
    { name: "La salle", zh: "厅", img: "amb-salle" },
    { name: "Le wok", zh: "锅", img: "amb-wok" },
    { name: "Dim sum", zh: "点心", img: "dish-xlb", plate: true },
    { name: "La terrasse", zh: "台", img: "amb-terrasse" },
    { name: "Canard laqué", zh: "鸭", img: "dish-canard", plate: true },
    { name: "La vapeur", zh: "蒸", img: "amb-vapeur" },
    { name: "Le bar", zh: "吧", img: "amb-bar" },
  ],
  cocktails: [
    { name: "Yuzu Highball", notes: "Whisky japonais, yuzu, gingembre frais, bulles", price: 13, img: "ck-yuzu" },
    { name: "Litchi Sour", notes: "Pisco, litchi, citron vert, mousse de blanc d'œuf", price: 14, img: "ck-litchi" },
    { name: "Oolong Spritz", notes: "Apéritif amer, thé oolong infusé à froid, prosecco", price: 12, img: "ck-oolong" },
    { name: "Sésame Noir", notes: "Bourbon au sésame noir, sirop de dattes, amers", price: 15, img: "ck-sesame" },
    { name: "Carte des thés", notes: "Oolong, pu-erh, jasmin : servis au gaiwan, à volonté", price: 8, img: "amb-vapeur" },
  ],
  // la carte en livre : une photo à gauche, la liste à droite
  menu: [
    {
      title: "Dim sum", zh: "点心", note: "Plissés à la main chaque matin, cuits vapeur à la commande", img: "dish-xlb", plate: true,
      items: [
        ["Xiao long bao à la truffe", "Bouillon de porc, truffe noire", 16],
        ["Har gow aux crevettes", "Pâte de blé translucide, pousses de bambou", 12],
        ["Raviolis huile rouge", "Porc et ciboule, huile pimentée, vinaigre noir", 13, "piquant"],
        ["Gyozas dorés", "Fond croustillant en dentelle, sauce sésame", 11],
        ["Raviolis jade aux épinards", "Châtaigne d'eau, shiitake, vermicelle", 11, "végé"],
      ],
    },
    {
      title: "Au wok", zh: "镬炒", note: "Le souffle du wok : saisi à 400 °C, servi tout de suite", img: "amb-wok",
      items: [
        ["Crevettes kung pao", "Piments séchés, noix de cajou, poivre du Sichuan", 24, "piquant"],
        ["Bœuf sauté au poivre noir", "Onglet, oignon nouveau, poivrons", 26],
        ["Pak choi au wok", "Ail frit doré, une pointe de piment", 11, "végé"],
        ["Aubergines à l'ail", "Sauce yu xiang, ciboule", 14, "végé"],
        ["Calamars sel et poivre", "Piment frais, ail croustillant", 18],
      ],
    },
    {
      title: "Rôtis & vapeur", zh: "烧味", note: "Laqués au four suspendu, ou cuits doucement à la vapeur", img: "dish-canard", plate: true,
      items: [
        ["Canard laqué cantonais", "Sauce aux prunes, concombre, ciboule", 29],
        ["Porc char siu", "Miel et cinq-épices, laqué deux fois", 22],
        ["Loup de mer vapeur", "Gingembre, ciboule, soja clair", 34],
        ["Poulet blanc au gingembre", "Huile de ciboule, riz parfumé", 21],
      ],
    },
    {
      title: "Nouilles & riz", zh: "面饭", note: "Nouilles tirées à la main, riz au jasmin fumé", img: "dish-dandan", plate: true,
      items: [
        ["Nouilles dan dan", "Piment et sésame, poulet croustillant", 17, "piquant"],
        ["Nouilles tirées au bœuf", "Bouillon clair, coriandre", 19],
        ["Riz sauté XO", "Crevettes, œuf, sauce XO maison", 18],
        ["Riz au jasmin", "Nature, fumé au wok", 5, "végé"],
      ],
    },
    {
      title: "Bar & thés", zh: "茶酒", note: "Cocktails maison, thés de producteurs servis au gaiwan", img: "amb-bar",
      items: [
        ["Yuzu Highball", "Whisky japonais, yuzu, gingembre", 13],
        ["Litchi Sour", "Pisco, litchi, citron vert", 14],
        ["Oolong Spritz", "Apéritif amer, oolong, prosecco", 12],
        ["Oolong de Taïwan", "Gaiwan, à volonté", 8],
        ["Mangue, pomelo, sagou", "Le dessert maison", 10, "végé"],
      ],
    },
  ],
  nights: [
    { day: "Mercredi", name: "Coucher de soleil", cat: "Ambiance", value: "Platines douces, dès 19 h", desc: "Le soleil se couche sur les îles, un DJ passe de la soul, les spritz à l'oolong sont à moitié prix jusqu'à 20 h.", img: "amb-terrasse" },
    { day: "Jeudi", name: "Nuit du thé", cat: "Dégustation", value: "Six thés, six bouchées", desc: "Notre sommelier en thé sert six crus au gaiwan, chacun avec un dim sum choisi pour lui.", img: "amb-vapeur" },
    { day: "Vendredi", name: "Néons rouges", cat: "Musique", value: "Live dès 21 h 30", desc: "Un trio jazz et funk au bar, la carte des cocktails en entier, la cuisine ouverte jusqu'à minuit.", img: "amb-bar" },
    { day: "Samedi", name: "Grande tablée", cat: "Partage", value: "Menu pour 6 à 12", desc: "Les longues tables de la salle, huit plats au centre, le canard découpé devant vous.", img: "amb-salle" },
    { day: "Dimanche", name: "Dim sum & bulles", cat: "Brunch", value: "11 h 30 à 15 h", desc: "Les paniers vapeur passent de table en table, avec un verre de crémant de Provence.", img: "dish-xlb", plate: true },
    { day: "Chaque soir", name: "Wok de feu", cat: "Spectacle", value: "Au comptoir du chef", desc: "Quatre places face aux flammes : le chef saisit votre plat sous vos yeux.", img: "amb-wok" },
  ],
  zones: [
    { id: "comptoir", label: "Comptoir du bar", img: "amb-bar" },
    { id: "terrasse", label: "Terrasse", img: "amb-terrasse" },
    { id: "salle", label: "La salle", img: "amb-salle" },
    { id: "chef", label: "Comptoir du chef", img: "amb-wok" },
  ],
};
