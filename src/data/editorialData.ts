export interface TasteProfile {
  id: string;
  title: string;
  subtitle: string;
  status: 'available' | 'upcoming';
  statusLabel: string;
  intensity: number; // 1 to 3
  intensityLabel: string;
  notes: string;
  pairing: string;
}

export interface RecipeItem {
  id: string;
  title: string;
  category: 'entrees' | 'plats' | 'desserts';
  categoryLabel: string;
  season: string;
  diet: string;
  time: string;
  servings: string;
  excerpt: string;
  oilTip: string;
  ingredients: string[];
  steps: string[];
}

export interface JournalArticle {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  highlightQuote: string;
}

export interface SustainabilityPillar {
  num: string;
  title: string;
  desc: string;
  tag: string;
}

export const TASTE_PROFILES: TasteProfile[] = [
  {
    id: 'signature',
    title: 'Classique · Vierge Extra',
    subtitle: 'Édition Signature (1L · 500ml · 250ml)',
    status: 'available',
    statusLabel: 'Disponible',
    intensity: 2,
    intensityLabel: 'Équilibrée',
    notes: 'Robe dorée lumineuse, profil pensé pour une harmonie entre douceur méditerranéenne et caractère authentique.',
    pairing: 'Cuisine quotidienne d’exception, finition sur table, pains artisanaux.',
  },
  {
    id: 'douce',
    title: 'Douce & Veloutée',
    subtitle: 'Profil Délicat',
    status: 'upcoming',
    statusLabel: 'Bientôt · Sur demande',
    intensity: 1,
    intensityLabel: 'Douce',
    notes: 'Une expression tout en finesse, subtile et ronde en bouche, idéale pour ne jamais masquer les ingrédients délicats.',
    pairing: 'Poissons blancs, légumes vapeur, pâtisseries fines et salades d’été.',
  },
  {
    id: 'intense',
    title: 'Fruité Vert · Intense',
    subtitle: 'Récolte Précoce',
    status: 'upcoming',
    statusLabel: 'Bientôt · Sur demande',
    intensity: 3,
    intensityLabel: 'Intense',
    notes: 'Un tempérament affirmé aux accents herbacés et finale légèrement poivrée recherchée par les chefs.',
    pairing: 'Viandes grillées, burrata, soupes de légumes rôtis, tartines salées.',
  },
  {
    id: 'non-filtree',
    title: 'Non Filtrée',
    subtitle: 'Édition Limitée de Saison',
    status: 'upcoming',
    statusLabel: 'Bientôt · Édition saisonnière',
    intensity: 3,
    intensityLabel: 'Caractère brut',
    notes: 'Embouteillée au plus près du moulin pour une texture généreuse et une fraîcheur végétale remarquable.',
    pairing: 'À déguster exclusivement à cru sur pain chaud ou plats fumants.',
  },
  {
    id: 'bio',
    title: 'Sélection Biologique',
    subtitle: 'Sous réserve de certification lot',
    status: 'upcoming',
    statusLabel: 'En préparation',
    intensity: 2,
    intensityLabel: 'Naturelle',
    notes: 'Déclinaison dédiée aux marchés exigeants et épiceries bio internationales dès validation des certificats officiels.',
    pairing: 'Tables gastronomiques, épiceries fines et hôtellerie durable.',
  },
  {
    id: 'coffret-dattes',
    title: 'Coffret Dattes & Infusions',
    subtitle: 'Trésors de Tunisie (Deglet Nour & Huiles Infusées)',
    status: 'upcoming',
    statusLabel: 'Collection future',
    intensity: 1,
    intensityLabel: 'Gourmet',
    notes: 'Mariage de notre huile d’olive avec le patrimoine tunisien : huiles infusées (ail, piment, romarin) et dattes Deglet Nour.',
    pairing: 'Cadeaux d’affaires, coffrets de fin d’année et tables de réception.',
  },
];

export const SUSTAINABILITY_PILLARS: SustainabilityPillar[] = [
  {
    num: '01',
    title: 'Verre Sombre Recyclable',
    desc: 'Nos flacons en verre olive foncé protègent naturellement l’huile de la lumière sans recourir au plastique superflu, tout en étant recyclables à l’infini.',
    tag: 'Packaging responsable',
  },
  {
    num: '02',
    title: 'Culture & Eau de Gabès',
    desc: 'Le respect de la terre et de l’eau au cœur du terroir de Gabès guide nos pratiques familiales transmises depuis 1720 pour préserver les oliveraies durables.',
    tag: 'Terroir préservé',
  },
  {
    num: '03',
    title: 'Vision Zéro Déchet',
    desc: 'Feuille de route visant la valorisation complète des sous-produits oléicoles (noyaux et grignons pour énergie naturelle, extraits pour savons traditionnels).',
    tag: 'Feuille de route',
  },
  {
    num: '04',
    title: 'Conditionnements Durables',
    desc: 'Étude continue de formats de recharge éco-conçus pour les restaurants, hôtels et fidèles d’OLIZIA afin de réduire l’empreinte de transport export.',
    tag: 'Innovation export',
  },
];

export const RECIPES: RecipeItem[] = [
  {
    id: 'tartine-burrata',
    title: 'Pain au Levain Tiède, Burrata & Filet d’OLIZIA',
    category: 'entrees',
    categoryLabel: 'Entrées & Salades',
    season: 'Toute saison',
    diet: 'Végétarien',
    time: '10 min',
    servings: '2 pers.',
    excerpt: 'La simplicité méditerranéenne par excellence où la fraîcheur crémeuse rencontre le doré d’OLIZIA.',
    oilTip: 'Verser généreusement OLIZIA à cru au dernier moment pour réveiller les arômes.',
    ingredients: [
      '2 belles tranches de pain artisanal au levain',
      '1 burrata fraîche de qualité',
      '1 gousse d’ail légèrement frottée',
      'Fleur de sel et poivre noir concassé',
      'Quelques feuilles de basilic frais ou thym citron',
      '2 cuillères à soupe d’huile d’olive vierge extra OLIZIA',
    ],
    steps: [
      'Faites dorer légèrement les tranches de pain au four ou au grille-pain jusqu’à ce qu’elles soient croustillantes à l’extérieur.',
      'Frottez très délicatement la surface tiède avec la gousse d’ail coupée.',
      'Déposez la burrata ouverte au centre, parsemez de fleur de sel, de poivre concassé et d’herbes fraîches.',
      'Terminez par un filet généreux d’OLIZIA et servez immédiatement.',
    ],
  },
  {
    id: 'salade-agrumes-fenouil',
    title: 'Salade d’Agrumes, Fenouil Croquant & Olives',
    category: 'entrees',
    categoryLabel: 'Entrées & Salades',
    season: 'Hiver · Printemps',
    diet: 'Vegan · Sans gluten',
    time: '15 min',
    servings: '4 pers.',
    excerpt: 'Un équilibre lumineux entre vivacité des agrumes du sud tunisien et rondeur végétale.',
    oilTip: 'Utiliser OLIZIA pure comme vinaigrette sans vinaigre trop acide.',
    ingredients: [
      '2 bulbes de fenouil finement émincés',
      '2 oranges douces et 1 pamplemousse pelés à vif',
      '1 poignée d’olives noires ou vertes dénoyautées',
      'Quelques feuilles de menthe fraîche',
      '3 cuillères à soupe d’OLIZIA',
      'Zeste d’un demi-citron et fleur de sel',
    ],
    steps: [
      'Disposez les fines lamelles de fenouil dans un grand plat de service.',
      'Répartissez harmonieusement les suprêmes d’oranges et de pamplemousse ainsi que les olives.',
      'Émulsionnez légèrement OLIZIA avec le zeste de citron et la fleur de sel, puis nappez la salade.',
      'Parsemez de menthe fraîche juste avant de porter à table.',
    ],
  },
  {
    id: 'loup-roti-citron',
    title: 'Loup de Mer Rôti aux Herbes & Citron Confit',
    category: 'plats',
    categoryLabel: 'Plats Principaux',
    season: 'Été · Automne',
    diet: 'Sans gluten',
    time: '30 min',
    servings: '4 pers.',
    excerpt: 'Un poisson délicat sublimé par une cuisson douce à l’huile d’olive méditerranéenne.',
    oilTip: 'Enrober avant cuisson et ajouter un filet frais au sortir du four.',
    ingredients: [
      '4 filets de loup (ou daurade) de Méditerranée',
      '1 citron confit coupé en fines lanières',
      '4 branches de romarin ou thym',
      '200 g de tomates cerises',
      '4 cuillères à soupe d’OLIZIA',
      'Sel de mer et poivre blanc',
    ],
    steps: [
      'Préchauffez le four à 190 °C. Disposez les filets dans un plat avec les tomates cerises et le citron confit.',
      'Arrosez de 3 cuillères à soupe d’OLIZIA, ajoutez les herbes aromatiques et assaisonnez.',
      'Enfournez 15 à 18 minutes jusqu’à ce que la chair soit nacrée et fondante.',
      'Ajoutez la dernière cuillère d’OLIZIA à cru au moment du service.',
    ],
  },
  {
    id: 'legumes-rotis-gabes',
    title: 'Légumes Méditerranéens Rôtis & Épices Douces',
    category: 'plats',
    categoryLabel: 'Plats Principaux',
    season: 'Automne · Hiver',
    diet: 'Vegan · Sans gluten',
    time: '35 min',
    servings: '4 pers.',
    excerpt: 'Courgettes, patates douces et poivrons caramélisés délicatement au four.',
    oilTip: 'OLIZIA supporte parfaitement un rôtissage doux au four autour de 180–190 °C.',
    ingredients: [
      '2 courgettes, 2 poivrons rouges et 2 patates douces',
      '1 oignon rouge coupé en quartiers',
      '1 cuillère à café de graines de fenouil ou cumin doux',
      '4 cuillères à soupe d’OLIZIA',
      'Graines de sésame dorées et persil plat',
    ],
    steps: [
      'Taillez tous les légumes en morceaux réguliers dans un grand saladier.',
      'Mélangez soigneusement avec OLIZIA, les épices douces et le sel.',
      'Étalez en une seule couche sur une plaque et rôtissez 25 à 30 minutes à 190 °C.',
      'Servez chaud ou tiède parsemé de sésame doré et de persil.',
    ],
  },
  {
    id: 'gateau-orange-olive',
    title: 'Gâteau Moelleux à l’Orange, Amandes & Huile d’Olive',
    category: 'desserts',
    categoryLabel: 'Desserts',
    season: 'Toute saison',
    diet: 'Végétarien',
    time: '45 min',
    servings: '6–8 pers.',
    excerpt: 'Un dessert aérien qui remplace le beurre par la rondeur soyeuse de l’huile d’olive extra vierge.',
    oilTip: 'Privilégier une huile équilibrée ou douce pour révéler la fleur d’oranger.',
    ingredients: [
      '120 ml d’huile d’olive vierge extra OLIZIA',
      '160 g de farine et 80 g de poudre d’amandes',
      '140 g de sucre blond',
      '3 œufs',
      'Le jus et le zeste d’une orange bio',
      '1 cuillère à café d’eau de fleur d’oranger et 1 sachet de levure',
    ],
    steps: [
      'Fouettez les œufs avec le sucre jusqu’à obtenir un mélange clair et mousseux.',
      'Incorporez progressivement l’huile d’olive OLIZIA, le jus, le zeste d’orange et la fleur d’oranger.',
      'Ajoutez la farine, la poudre d’amandes et la levure sans trop travailler la pâte.',
      'Enfournez à 175 °C pendant 30 à 35 minutes. Laissez tiédir avant de démouler.',
    ],
  },
  {
    id: 'glace-vanille-olive-sel',
    title: 'Glace Vanille, Filet d’OLIZIA & Dattes Deglet Nour',
    category: 'desserts',
    categoryLabel: 'Desserts',
    season: 'Été',
    diet: 'Sans gluten',
    time: '5 min',
    servings: '2 pers.',
    excerpt: 'Un accord de haute gastronomie devenu classique sur les plus belles tables contemporaines.',
    oilTip: 'Un simple filet suffisant pour transformer une coupe de glace en dessert signature.',
    ingredients: [
      '4 boules de glace à la vanille artisanale',
      '4 dattes Deglet Nour dénoyautées et émincées',
      '1 pincée de fleur de sel',
      '2 cuillères à café d’OLIZIA bien fraîche',
    ],
    steps: [
      'Dressez la glace bien froide dans deux coupes en céramique ou en verre.',
      'Parsemez les éclats de dattes Deglet Nour.',
      'Versez un mince filet brillant d’OLIZIA et terminez avec quelques cristaux de fleur de sel.',
    ],
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'degustation-3-etapes',
    tag: 'Guide de Dégustation',
    readTime: '3 min',
    title: 'Comment déguster une huile d’olive vierge extra comme un expert',
    excerpt: 'Apprenez à reconnaître la fraîcheur, l’équilibre aromatique et la persistance d’une grande huile.',
    paragraphs: [
      'Avant même de goûter, versez une petite quantité d’huile dans un verre et réchauffez-le délicatement dans la paume de votre main pour libérer les composés aromatiques volatils.',
      'Au nez, recherchez la sensation de fraîcheur végétale : herbe coupée, amande douce, feuille d’olivier ou tomate verte selon le stade de maturité de la récolte.',
      'En bouche, une grande huile d’olive vierge extra présente une belle harmonie entre trois piliers : le fruité (saveur d’olive fraîche), une légère amertume végétale et un picotement délicat en fin de gorge témoignant de sa richesse naturelle.',
    ],
    highlightQuote: 'La couleur n’est jamais un critère de qualité : c’est pourquoi les verres de dégustation professionnels sont teintés.',
  },
  {
    id: 'cuisson-vs-cru',
    tag: 'Savoir-Faire Culinaire',
    readTime: '3 min',
    title: 'Cuisson ou finition à cru : comment sublimer chaque plat',
    excerpt: 'Démystifier l’usage quotidien de l’huile d’olive vierge extra en cuisine gastronomique et familiale.',
    paragraphs: [
      'Contrairement à une idée reçue, une bonne huile d’olive vierge extra supporte très bien la cuisine du quotidien — poêlées douces, légumes rôtis au four ou poissons marinés — grâce à sa stabilité naturelle en acides gras mono-insaturés.',
      'Pour préserver la subtilité de ses arômes les plus délicats, l’idéal reste toutefois l’ajout en finition à cru : sur une soupe chaude, un carpaccio de légumes, du pain grillé ou une burrata fraîche.',
      'Conservez toujours votre flacon bien fermé, à l’abri de la lumière directe et de la chaleur de la cuisinière : c’est le rôle essentiel du verre olive foncé OLIZIA.',
    ],
    highlightQuote: 'Un seul geste en finition à cru suffit à révéler tout le caractère du terroir.',
  },
  {
    id: 'heritage-gabes-1720',
    tag: 'Histoire & Terroir',
    readTime: '4 min',
    title: 'Gabès depuis 1720 : l’héritage d’une terre et de ses familles',
    excerpt: 'Retour sur plus de trois siècles de transmission familiale au sud de la Méditerranée.',
    paragraphs: [
      'En 1720, sur les terres baignées de soleil de Gabès, notre ancêtre planta les premiers oliviers avec patience et humilité. Ce geste fondateur a traversé les générations sans jamais perdre son âme.',
      'À travers les siècles, les familles locales ont entretenu les vergers, respecté les cycles naturels et perpétué un savoir-faire transmis de main en main, faisant de chaque récolte un moment collectif de fierté et de partage.',
      'Aujourd’hui, OLIZIA incarne cette passerelle entre l’histoire séculaire tunisienne et l’exigence contemporaine des marchés internationaux.',
    ],
    highlightQuote: 'Plus de trois siècles de racines profondes au service d’une vision tournée vers les cinq continents.',
  },
  {
    id: 'bienfaits-mediterraneen',
    tag: 'Bien-Être & Nutrition',
    readTime: '3 min',
    title: 'Pourquoi l’huile d’olive vierge extra est le cœur du régime méditerranéen',
    excerpt: 'Comprendre le rôle nutritionnel reconnu des graisses mono-insaturées et antioxydants naturels.',
    paragraphs: [
      'Pilier millénaire de l’alimentation méditerranéenne, l’huile d’olive vierge extra est naturellement composée majoritairement d’acides gras mono-insaturés (acide oléique).',
      'Obtenue mécaniquement sans raffinage chimique, elle conserve ses composés naturels (polyphénols et vitamine E) sensibles à la chaleur excessive et à la lumière — d’où l’importance d’une conservation soignée.',
      'Intégrée quotidiennement en remplacement de graisses saturées, elle accompagne un art de vivre équilibré, savoureux et résolument simple.',
    ],
    highlightQuote: 'La vraie gastronomie s’accorde naturellement avec l’équilibre du quotidien.',
  },
];
