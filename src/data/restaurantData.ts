import { Dish, CulinaryAct, PlatingLayer } from '../types';

export const IVORIAN_MOTTO = {
  motto: 'Union • Discipline • Travail',
  country: "République de Côte d'Ivoire",
  city: 'Abidjan',
  district: 'Cocody — Baie des Ambassades',
  pillars: [
    {
      title: 'Union',
      concept: 'La Symphonie des Terroirs',
      desc: "L'harmonie sacrée entre les pêcheurs des lagunes d'Assinie, les planteurs de cacao de San Pedro, les maraîchers de Man et les éleveurs de savane de Korhogo."
    },
    {
      title: 'Discipline',
      concept: 'La Rigueur Haute Gastronomie',
      desc: 'La précision absolue du geste, le respect millimétré du feu de bois d’ébène et la maîtrise sans compromis des cuissons d’orfèvre.'
    },
    {
      title: 'Travail',
      concept: 'L’Artisanat Patient & Vivant',
      desc: 'Des réductions de 24 heures aux mortiers de pierre sacrés, la persévérance qui métamorphose les trésors bruts ivoiriens en art culinaire mondial.'
    }
  ]
};

export const SIGNATURE_DISHES: Dish[] = [
  {
    id: 'garba-royal',
    name: 'Garba Royal au Thon Rouge de Grand-Bassam',
    subtitle: 'Thon rouge nacré à la braise, attiéké d’or fermenté façon semoule céleste, écume d’oignons rouges confits & piment d’akpi',
    category: 'signatures',
    price: '45 000 FCFA',
    temperature: 'Chaud fumant',
    terroir: 'Grand-Bassam, Lagune Ébrié & Terres d’Agneby',
    description: 'Le plat légendaire de Côte d’Ivoire réinventé au sommet de l’art culinaire. Le filet de thon rouge frais est snacké à la braise vive de sarments de vigne, déposé sur un lit d’attiéké royal aéré à la vapeur de feuilles de bananier, surmonté de perles croquantes de piment doux et d’une réduction soyeuse d’huile de palme vierge.',
    aromaNotes: ['Thon frais grillé', 'Fermentation noble d’attiéké', 'Oignon doux caramélisé', 'Piment végétarien'],
    pairing: 'Chablis Premier Cru "Montée de Tonnerre" 2020 & Gnamakoudji au gingembre sauvage',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85',
    steamIntensity: 0.95,
    ingredients: [
      { name: 'Thon Rouge de Ligne', origin: 'Pêche artisanale à Grand-Bassam', role: 'Le Cœur Iodé et Nacré', angle: 30, distance: 130 },
      { name: 'Attiéké d’Or Artisanal', origin: 'Manioc sélectionné d’Adzopé', role: 'La Semoule Aérienne', angle: 105, distance: 155 },
      { name: 'Piment d’Akpi Torréfié', origin: 'Forêts humides de Divo', role: 'Le Piquant Chaleureux', angle: 180, distance: 140 },
      { name: 'Huile de Palme Vierge', origin: 'Pressage à froid traditionnel, Grand-Lahou', role: 'Le Rubis Doré', angle: 255, distance: 150 },
      { name: 'Oignons Rouges Confit', origin: 'Jardins maraîchers de Bouaké', role: 'La Douce Acidité', angle: 325, distance: 135 },
    ]
  },
  {
    id: 'kedjenou-pintade',
    name: 'Kédjénou de Pintade Fermière au Canari Sacré',
    subtitle: 'Cuisson ancestrale à l’étouffée en pot d’argile scellé, légumes du soleil mijotés sans eau, gingembre d’Odienné & kinkeliba',
    category: 'signatures',
    price: '42 000 FCFA',
    temperature: 'Chaud fumant',
    terroir: 'Savanes arborées de Bondoukou & Monts de Man',
    description: 'Le chef perpétue le rituel du Kédjénou dans un canari de terre cuite hermétiquement clos. La volaille fermière marine dans ses propres sucs sans la moindre goutte d’eau ajoutée, concentrant une puissance aromatique inimitable pendant 3 heures de cuisson sur braise douce.',
    aromaNotes: ['Pintade fondante', 'Gingembre piquant doux', 'Feuille de bananier', 'Vapeur de canari'],
    pairing: 'Pinot Noir Hamilton Russell — Hemel-en-Aarde Valley',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85',
    steamIntensity: 0.9,
    ingredients: [
      { name: 'Pintade Fermière Royale', origin: 'Élevage pastoral à Bondoukou', role: 'La Chair Tendre & Parfumée', angle: 45, distance: 140 },
      { name: 'Gingembre Sauvage', origin: 'Sous-bois d’Odienné', role: 'L’Élixir Vivifiant', angle: 135, distance: 150 },
      { name: 'Aubergines Africaines N’drowa', origin: 'Cultures vivrières de Man', role: 'L’Amertume Ciselée', angle: 220, distance: 130 },
      { name: 'Terre d’Argile Noire', origin: 'Atelier de poterie d’Abengourou', role: 'Le Réceptacle Ancestral', angle: 310, distance: 145 },
    ]
  },
  {
    id: 'alloco-gambas',
    name: 'Alloco Doré & Gambas Sauvages Flambées d’Assinie',
    subtitle: 'Bananes plantains d’or caramélisées minute à la fleur de sel, gambas géantes au koutoukou & condiment piment rouge d’Agboville',
    category: 'signatures',
    price: '46 000 FCFA',
    temperature: 'Chaud fumant',
    terroir: 'Plantations d’Agboville & Océan Atlantique (Assinie)',
    description: 'L’Alloco, symbole d’allégresse et de convivialité ivoirienne, sculpté ici en cubes réguliers caramélisés au millimètre. Il enlace de somptueuses gambas géantes flambées au koutoukou d’anis, baignées d’une réduction veloutée de tomates fraîches et poivre d’Afrique.',
    aromaNotes: ['Banane plantain caramélisée', 'Fumée de flambage', 'Gambas grillée', 'Tomate braisée'],
    pairing: 'Chenin Blanc Réserve "Kloof Street" — Swartland',
    image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=85',
    steamIntensity: 0.85,
    ingredients: [
      { name: 'Banane Plantain Mûre d’Or', origin: 'Terres fertiles d’Agboville', role: 'La Douceur Fondante', angle: 20, distance: 135 },
      { name: 'Gambas Royales Sauvages', origin: 'Pêche côtière d’Assinie', role: 'L’Iode Noble', angle: 110, distance: 145 },
      { name: 'Koutoukou d’Anis Étoilé', origin: 'Distillerie artisanale de Grand-Bassam', role: 'La Flamme Aromatique', angle: 200, distance: 150 },
      { name: 'Fleur de Sel de Lagune', origin: 'Salines de Jacqueville', role: 'Le Contraste Minéral', angle: 290, distance: 140 },
    ]
  },
  {
    id: 'sauce-graine-zebu',
    name: 'Sauce Graine d’Or & Filet de Zébu de Korhogo',
    subtitle: 'Extraction pure de noix de palme réduite 18h, zébu maturé 45 jours au foin de savane, gombo perlé & truffe noire d’Afrique',
    category: 'signatures',
    price: '48 000 FCFA',
    temperature: 'Chaud fumant',
    terroir: 'Bassin du Bandama & Savanes de Korhogo',
    description: 'La Sauce Graine, pilier immémorial de la gastronomie ivoirienne, purifiée et dégraissée avec une minutie d’orfèvre pour révéler sa texture veloutée. Elle nappe un filet de zébu royal saisi au feu de sarments avec un gombo perlé croquant.',
    aromaNotes: ['Pulpe de palme noble', 'Zébu braisé au bois précieux', 'Sous-bois chaud', 'Café des monts Nimba'],
    pairing: 'Meerlust Rubicon 2017 — Stellenbosch, Afrique du Sud',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85',
    steamIntensity: 0.8,
    ingredients: [
      { name: 'Noix de Palme Fraîches', origin: 'Palmeraies sélectionnées de Dabou', role: 'Le Velours Onctueux', angle: 40, distance: 135 },
      { name: 'Filet de Zébu Royal', origin: 'Élevage pastoral à Korhogo', role: 'La Force Sauvage', angle: 130, distance: 145 },
      { name: 'Gombo Perlé Croquant', origin: 'Maraîchage d’Azagny', role: 'La Texture Cristalline', angle: 225, distance: 150 },
      { name: 'Champignons Termitophiles', origin: 'Cueillette d’orage à Bondoukou', role: 'L’Arôme Mystique', angle: 315, distance: 140 },
    ]
  }
];

export const EDITORIAL_MENU_ITEMS: Dish[] = [
  // Entrées
  {
    id: 'entree-1',
    name: 'Placali Soyeux & Sauce Copè au Crabe de Lagune',
    subtitle: 'Manioc fermenté battu au pilon d’ébène, gombo frais filant à l’huile rouge et crabe royal décortiqué minute',
    category: 'entrees',
    price: '26 000 FCFA',
    temperature: 'Chaud fumant',
    terroir: 'Lagune Ébrié & Bassin d’Adzopé',
    description: 'Une interprétation aérienne du Placali traditionnel : la texture soyeuse du manioc cuit à la vapeur dialogue avec l’émulsion parfumée de crabe lagunaire et perles de piment doux.',
    aromaNotes: ['Crabe frais', 'Gombo soyeux', 'Manioc chaud'],
    pairing: 'Sauvignon Blanc "Springfield Estate" — Robertson',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80',
    ingredients: []
  },
  {
    id: 'entree-2',
    name: 'Carpaccio de Capitaine Sauvage au Corossol & Poivre des Forêts',
    subtitle: 'Poissons pêchés à l’aube dans la Baie de Cocody, marinés au jus de corossol acidulé et huile de coco fraîche',
    category: 'entrees',
    price: '24 000 FCFA',
    temperature: 'Tempéré',
    terroir: 'Baie de Cocody & Palmiers de Jacqueville',
    description: 'La chair blanche nacrée du capitaine taillée au scalpel de précision, rehaussée de graines de fenouil sauvage et zeste de kumquat.',
    aromaNotes: ['Agrumes tropicaux', 'Iode douce', 'Coco fraîche'],
    pairing: 'Chenin Blanc Stellenbosch & Nectar de Kinkeliba frappé',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
    ingredients: []
  },
  {
    id: 'entree-3',
    name: 'Alloco Croustillant en Bouchée Fine & Caviar d’Afrique',
    subtitle: 'Millefeuille de plantain doré, crème fraîche de karité et grains d’osciètre africain',
    category: 'entrees',
    price: '30 000 FCFA',
    temperature: 'Tempéré',
    terroir: 'Agboville & Éco-ferme de la Comoé',
    description: 'Le croquant caramélisé de la banane plantain associé au salin noble des perles d’esturgeon.',
    aromaNotes: ['Caramel chaud', 'Karité subtil', 'Iode saline'],
    pairing: 'Champagne Billecart-Salmon Brut Sous Bois',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80',
    ingredients: []
  },

  // Plats
  {
    id: 'plat-1',
    name: 'Foutou Banane de Grand-Mère & Sauce Gouagouassou',
    subtitle: 'Banane plantain et manioc pilés au mortier traditionnel, jus réduit d’aubergines sauvages et poissons fumés d’Assinie',
    category: 'plats',
    price: '38 000 FCFA',
    temperature: 'Chaud fumant',
    terroir: 'Pays Baoulé & Lagune d’Assinie',
    description: 'Le Foutou Banane authentique travaillé à la main dans le mortier de bois d’iroko pour atteindre une élasticité divine, nappé de la célèbre sauce Gouagouassou aux aubergines amères séchées au soleil.',
    aromaNotes: ['Banane plantain fumée', 'Aubergine sauvage', 'Poissons fumés à la paille'],
    pairing: 'Syrah Grand Cru Stellenbosch 2018 — Boekenhoutskloof',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=80',
    ingredients: []
  },
  {
    id: 'plat-2',
    name: 'Attiéké d’Agneby & Capitaine Braisé d’Abidjan',
    subtitle: 'Poisson entier braisé au feu de bois d’ébène, marinade aux épices secrètes du Chef et purée de piment doux',
    category: 'plats',
    price: '42 000 FCFA',
    temperature: 'Chaud fumant',
    terroir: 'Lagune Ébrié & Région de l’Agneby',
    description: 'La peau croustillante et parfumée de fumée, la chair fondante et juteuse, accompagnée de l’inégalable attiéké grain fin étuvé aux feuilles d’or.',
    aromaNotes: ['Braise d’ébène', 'Épices de marinade', 'Manioc étuvé'],
    pairing: 'Condrieu Guigal 2020 & Infusion de Kinkeliba glacée',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    ingredients: []
  },
  {
    id: 'plat-3',
    name: 'Kédjénou de Langouste Royale d’Assinie-Mafia',
    subtitle: 'Chair nacrée saisie au beurre de cacao pur de San Pedro, mousseline d’igname Kponan et bisque corsée d’akpi',
    category: 'plats',
    price: '48 000 FCFA',
    temperature: 'Chaud fumant',
    terroir: 'Assinie-Mafia & Forêts de San Pedro',
    description: 'La noblesse suprême des fonds marins ivoiriens cuite à l’étouffée dans un canari de terre cuite, libérant une bisque concentrée d’une intensité rare.',
    aromaNotes: ['Langouste saisie', 'Beurre de cacao brut', 'Vanille de Man'],
    pairing: 'Chardonnay Baroness Nadine 2021 — Rupert & Rothschild',
    image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1000&q=80',
    ingredients: []
  },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Dégé Royal de Mil au Lait Caillé de Korhogo',
    subtitle: 'Couscous de mil de savane parfumé à la vanille de Man, yaourt fermier onctueux, miel d’acacia et perles de bissap pourpre',
    category: 'desserts',
    price: '20 000 FCFA',
    temperature: 'Chaud & Froid',
    terroir: 'Savanes de Korhogo & Montagnes de Man',
    description: 'Le Dégé traditionnel réinventé comme un dessert de haute volée : le croquant doux du mil soufflé se fond dans la fraîcheur acidulée du lait caillé artisanal battu au fouet.',
    aromaNotes: ['Mil torréfié', 'Lait caillé frais', 'Vanille bourbon sauvage', 'Fleur d’hibiscus'],
    pairing: 'Liqueur artisanale de Dégé & Thé à la menthe sauvage',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=85',
    ingredients: []
  },
  {
    id: 'dessert-2',
    name: 'Bingerack Sculpté au Cacao Pur 80% de Tiassalé',
    subtitle: 'Cabosse d’orfèvre en chocolat Criollo, crémeux fumé à la braise, éclats de noix de cajou caramélisées de Bouaké',
    category: 'desserts',
    price: '22 000 FCFA',
    temperature: 'Glace & Cristaux',
    terroir: 'Haut-Sassandra & Plantations de Tiassalé',
    description: 'L’or brun de Côte d’Ivoire dans sa plus haute expression : une cabosse sculptée qui s’ouvre à table sous un coulis brûlant de bissap et cacao.',
    aromaNotes: ['Cacao noir intense 80%', 'Noix de cajou dorée', 'Bissap acidulé'],
    pairing: 'Distillat de sève de rônier vieilli en fût de cacao',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80',
    ingredients: []
  },

  // Signatures
  ...SIGNATURE_DISHES,

  // Caves & Nectars
  {
    id: 'cave-1',
    name: 'Gnamakoudji Royal & Nectar de Sève de Bangui',
    subtitle: 'Création mixologique de terroir : gingembre piquant d’Odienné distillé à froid, sève de rônier, ananas pain de sucre & kinkeliba',
    category: 'caves',
    price: '16 000 FCFA',
    temperature: 'Tempéré',
    terroir: 'Laboratoire Botanique AURA Cocody',
    description: 'Le Gnamakoudji national transcendé : une extraction cryogénique qui préserve la vivacité pure du gingembre sans brûlure agressive, adoucie par la sève fraîche de palmier.',
    aromaNotes: ['Gingembre frais', 'Sève de rônier', 'Ananas caramélisé'],
    pairing: 'Idéal sur les accords de Garba Royal et Capitaine braisé',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80',
    ingredients: []
  },
  {
    id: 'cave-2',
    name: 'L’Accord Sommelier "Trésors Africains & Grands Crus"',
    subtitle: 'Sélection de 6 flacons rares orchestrée par le Chef Sommelier Bakary Touré',
    category: 'caves',
    price: '95 000 FCFA',
    temperature: 'Ambiance',
    terroir: 'Vignobles Étoilés d’Afrique du Sud & Flacons Rares Mondiaux',
    description: 'Chaque verre est carafé avec minutie et servi à la température idoine pour sublimer les textures et les épices de nos plats d’Ivoire.',
    aromaNotes: ['Bois de santal', 'Fruits noirs macérés', 'Minéralité profonde'],
    pairing: 'Accompagne l’intégralité du Menu Dégustation en 7 Temps',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80',
    ingredients: []
  }
];

export const PLATING_LAYERS: PlatingLayer[] = [
  {
    step: 1,
    title: 'L’Assiette d’Argile Noire d’Abengourou',
    element: 'Façonnée à la main dans l’argile rouge du Comoé, préchauffée à 48°C',
    description: 'Une texture minérale brute aux reflets bronze qui retient la chaleur du feu de bois.',
    temperature: '48°C',
    color: '#2a221a',
    svgIcon: 'disc'
  },
  {
    step: 2,
    title: 'L’Attiéké d’Or Aéré à la Vapeur de Bananier',
    element: 'Semoule de manioc fermentée d’Adzopé liée au beurre de karité bio',
    description: 'Dressée d’un mouvement circulaire franc à la cuillère d’or sculptée.',
    temperature: '54°C',
    color: '#d6c8b2',
    svgIcon: 'waves'
  },
  {
    step: 3,
    title: 'Le Cœur de Thon Rouge Nacré de Grand-Bassam',
    element: 'Pavé saisi 30 secondes à la braise de bois d’ébène',
    description: 'Déposé au centre précis de la spirale, nacré à cœur pour libérer son suc marin.',
    temperature: '58°C',
    color: '#dc5c2c',
    svgIcon: 'flame'
  },
  {
    step: 4,
    title: 'La Réduction d’Huile Rouge au Piment d’Akpi',
    element: 'Émulsion parfumée aux oignons rouges doux confits et vanille verte de Man',
    description: 'Versée d’un trait continu en ruban fluide qui enlace la création.',
    temperature: '65°C',
    color: '#9e3816',
    svgIcon: 'droplets'
  },
  {
    step: 5,
    title: 'La Touche Finale d’Or Pur & Pousses de Bissap',
    element: 'Pétales d’hibiscus acidulés, feuilles d’or pur 24k et fleur de sel de Jacqueville',
    description: 'Posés délicatement à la pince d’orfèvre pour apporter le contraste croquant et l’arôme vivant.',
    temperature: 'Finition minute',
    color: '#d4af37',
    svgIcon: 'sparkles'
  }
];

export const KITCHEN_ACTS: CulinaryAct[] = [
  {
    number: 'ACTE 01',
    title: 'L’Aube sur les Terroirs d’Ivoire',
    subtitle: 'La matière brute avant le geste humain',
    quote: '« Tout commence quand la lagune exhale sa première brume tiède et que les pêcheurs d’Assinie relèvent leurs casiers de bois flotté. »',
    timeframe: '05:30 — Aube Lagonaire',
    sensoryFocus: 'Brume d’Ébrié, terre rouge de Man, fèves de cacao fraîches, iode marine',
    image: 'https://images.unsplash.com/photo-1576867757603-05b134ebc379?auto=format&fit=crop&w=1200&q=85',
    actionLabel: 'Respirer la Terre'
  },
  {
    number: 'ACTE 02',
    title: 'Le Feu Vivant & La Braise d’Ébène',
    subtitle: 'La métamorphose par la chaleur et le silence',
    quote: '« La braise ne brûle pas : elle éveille l’âme secrète de nos viandes pastorales et de nos poissons lagunaires. »',
    timeframe: '10:45 — Chauffe des Foyers',
    sensoryFocus: 'Bois précieux, braise incandescente, chant du mortier, précision du geste',
    image: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=1200&q=85',
    actionLabel: 'Attiser la Braise'
  },
  {
    number: 'ACTE 03',
    title: 'L’Architecture du Dressage',
    subtitle: 'La composition géométrique des saveurs',
    quote: '« L’assiette est un paysage d’Ivoire où l’or du manioc rencontre le rubis du bissap et la noirceur du cacao. »',
    timeframe: '12:30 / 19:45 — Le Coup de Feu',
    sensoryFocus: 'Pinces d’or, vapeur parfumée, géométrie sacrée des motifs Akan',
    image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=1200&q=85',
    actionLabel: 'Composer l’Assiette'
  },
  {
    number: 'ACTE 04',
    title: 'Le Ballet du Service d’Honneur',
    subtitle: 'L’Akwaba érigé en chorégraphie silencieuse',
    quote: '« L’Akwaba ivoirien n’est pas un simple mot de bienvenue : c’est l’ouverture bienveillante de notre âme à l’hôte privilégié. »',
    timeframe: '13:15 / 20:30 — Plénitude',
    sensoryFocus: 'Tissu pagne Baoulé, cloche dorée levée, cristal soufflé à la bouche',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=85',
    actionLabel: 'Ordonner le Service'
  },
  {
    number: 'ACTE 05',
    title: 'L’Émotion Suspendue de la Dégustation',
    subtitle: 'La communion sensorielle avec Abidjan la nuit',
    quote: '« La première bouchée suspend le temps. La lagune scintille au loin. Il ne reste que la pureté du souvenir partagé. »',
    timeframe: 'La nuit scintillante',
    sensoryFocus: 'Chaleur diffuse, éclat des bougies, murmure de la lagune, plénitude gourmande',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85',
    actionLabel: 'Savourer l’Instant'
  }
];

export const RESTAURANT_EXPERIENCES = [
  {
    id: 'cuisine-ouverte',
    title: 'La Cuisine Ouverte & Le Comptoir d’Or',
    eyebrow: 'Le Foyer Créatif',
    description: 'Au plus près des braises de bois d’ébène et du passe-plat, observez la brigade du Chef Kouassi Yao en pleine chorégraphie.',
    highlight: '8 couverts exclusifs face au Chef Kouassi Yao',
    image: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?auto=format&fit=crop&w=800&q=80',
    details: 'Une immersion sonore et visuelle où les techniques ancestrales ivoiriennes rencontrent la plus haute précision contemporaine.'
  },
  {
    id: 'bar-alchimique',
    title: 'Le Bar Botanique Akwaba',
    eyebrow: 'Nectars & Distillats d’Ivoire',
    description: 'Une carte d’élixirs sur-mesure aux infusions de fleurs d’hibiscus, gingembre sauvage et nectars de sève de rônier.',
    highlight: 'Cocktails signature au rhum d’Assinie & mocktails au kinkeliba',
    image: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=800&q=80',
    details: 'Comptoir taillé dans un bloc de granit sombre de Man sublimé par des incrustations d’or Akan.'
  },
  {
    id: 'salon-hiver',
    title: 'L’Alcôve Lagunaire Intime',
    eyebrow: 'Confidence sous les Étoiles',
    description: 'Baignée par une lumière tamisée à la cire d’abeille naturelle avec vue imprenable sur les eaux calmes de la Baie de Cocody.',
    highlight: 'Ambiance feutrée & service confidentiel dédié',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    details: 'Le cadre idéal pour les dîners à deux et les moments inoubliables au cœur de la nuit abidjanaise.'
  },
  {
    id: 'cave-secrete',
    title: 'La Cave des Deux Mondes',
    eyebrow: 'Grands Flacons & Millésimes Rares',
    description: 'Une sélection de 2 400 bouteilles d’exception reliant les grands crus sud-africains, les légendes mondiales et nos nectars de terroir vieillis en fût de cacao.',
    highlight: 'Sommellerie récompensée & dégustations privées',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    details: 'Dégustations privées animées par le Chef Sommelier Bakary Touré autour de flacons d’exception.'
  }
];
