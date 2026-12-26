export interface MenuItem {
  id: string;
  name: string;
  price: number | null;
  priceLabel?: string;
  description?: string;
  options?: string[];
  categoryId: MenuCategoryId;
}

export type MenuCategoryId =
  | 'petit-dejeuner'
  | 'grillades'
  | 'plats'
  | 'pizza'
  | 'snack'
  | 'panozzos-michoui'
  | 'dessert'
  | 'boissons-fraiches'
  | 'boissons-chaudes'
  | 'mocktails'
  | 'milkshakes'
  | 'chichas';

export interface MenuCategory {
  id: MenuCategoryId;
  title: string;
  shortLabel: string;
  subtitle: string;
  group: 'restauration' | 'douceurs' | 'boissons' | 'lounge';
  fixedPriceNote?: string;
}

export interface OriginalFlyer {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  categories: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'grillades',
    title: 'Nos Grillades',
    shortLabel: 'Grillades',
    subtitle: 'Préparées à la flamme, notre savoir-faire steak house',
    group: 'restauration',
  },
  {
    id: 'plats',
    title: 'Nos Plats',
    shortLabel: 'Plats',
    subtitle: 'Pâtes, volailles et brochettes généreuses',
    group: 'restauration',
  },
  {
    id: 'pizza',
    title: 'Pizza',
    shortLabel: 'Pizza',
    subtitle: 'Pâte dorée et garnitures savoureuses',
    group: 'restauration',
  },
  {
    id: 'snack',
    title: 'Snack',
    shortLabel: 'Snack',
    subtitle: 'Burgers maison, chawarma, tacos et poulet crispy',
    group: 'restauration',
  },
  {
    id: 'panozzos-michoui',
    title: 'Nos Panozzos & Michoui',
    shortLabel: 'Panozzos',
    subtitle: 'Panozzos sur mesure et michoui servi au poids',
    group: 'restauration',
  },
  {
    id: 'petit-dejeuner',
    title: 'Petit Déjeuner',
    shortLabel: 'Petit Déj.',
    subtitle: 'Formule Royale et réveils gourmands',
    group: 'restauration',
  },
  {
    id: 'dessert',
    title: 'Desserts',
    shortLabel: 'Desserts',
    subtitle: 'Pâtisseries, spécialités locales et fruits frais',
    group: 'douceurs',
  },
  {
    id: 'boissons-fraiches',
    title: 'Boissons Fraîches',
    shortLabel: 'Boissons fraîches',
    subtitle: 'Jus locaux maison, sodas et énergie',
    group: 'boissons',
  },
  {
    id: 'boissons-chaudes',
    title: 'Boissons Chaudes',
    shortLabel: 'Boissons chaudes',
    subtitle: 'Cafés, thés et infusions chaudes locales',
    group: 'boissons',
  },
  {
    id: 'mocktails',
    title: 'Mocktails',
    shortLabel: 'Mocktails',
    subtitle: 'Créations sans alcool signature',
    group: 'boissons',
    fixedPriceNote: '5 000 F',
  },
  {
    id: 'milkshakes',
    title: 'Milkshakes',
    shortLabel: 'Milkshakes',
    subtitle: 'Onctueux et préparés à la minute',
    group: 'boissons',
    fixedPriceNote: '4 500 F',
  },
  {
    id: 'chichas',
    title: 'Nos Chichas',
    shortLabel: 'Chichas',
    subtitle: 'Saveurs sélectionnées pour l’espace lounge',
    group: 'lounge',
    fixedPriceNote: '5 000 F',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Petit Déjeuner
  {
    id: 'pdj-royal',
    categoryId: 'petit-dejeuner',
    name: 'Petit Déjeuner Royal',
    price: 3000,
    description:
      'Œuf au plat ou omelette, viennoiseries, boissons chaudes, mini salade de fruits, jus au choix.',
  },
  {
    id: 'pdj-oeuf',
    categoryId: 'petit-dejeuner',
    name: 'Formule Œuf au Plat',
    price: 3000,
    description: 'Œuf au plat, café ou chocolat chaud, jus d’orange.',
  },
  {
    id: 'pdj-omelette-chef',
    categoryId: 'petit-dejeuner',
    name: 'Omelette du Chef',
    price: 5000,
    description: 'Omelette du chef, jambon fromage, café, jus au choix.',
  },
  {
    id: 'pdj-viennoiseries',
    categoryId: 'petit-dejeuner',
    name: 'Formule Viennoiseries',
    price: 3000,
    description: 'Croissant, pain au chocolat, café, jus au choix.',
  },

  // Nos Grillades
  {
    id: 'grill-dibi-500',
    categoryId: 'grillades',
    name: 'Dibi 500 g',
    price: 5000,
    description: 'Viande grillée à la flamme, portion 500 g.',
  },
  {
    id: 'grill-dibi-1kg',
    categoryId: 'grillades',
    name: 'Dibi 1 kg',
    price: 10000,
    description: 'Viande grillée à la flamme, grande portion à partager (1 kg).',
  },
  {
    id: 'grill-cotelettes',
    categoryId: 'grillades',
    name: 'Côtelettes d’agneau (1 kg)',
    price: 12000,
    description: 'Côtelettes d’agneau grillées, portion généreuse de 1 kg.',
  },
  {
    id: 'grill-poulet-entier',
    categoryId: 'grillades',
    name: 'Dibi poulet entier',
    price: 8000,
    description: 'Poulet entier mariné et grillé au feu de bois.',
  },
  {
    id: 'grill-poulet-demi',
    categoryId: 'grillades',
    name: 'Dibi poulet demi',
    price: 4000,
    description: 'Demi-poulet mariné et grillé au feu de bois.',
  },

  // Nos Plats
  {
    id: 'plat-tagliatelles-poulet',
    categoryId: 'plats',
    name: 'Tagliatelles poulet',
    price: 7000,
  },
  {
    id: 'plat-penne-viande',
    categoryId: 'plats',
    name: 'Penne émincé de viande',
    price: 7000,
  },
  {
    id: 'plat-penne-fruits-mer',
    categoryId: 'plats',
    name: 'Penne fruits de mer',
    price: 8000,
    description: 'Gambas, saumon et calamar.',
  },
  {
    id: 'plat-demi-poulet-four',
    categoryId: 'plats',
    name: 'Demi poulet au four',
    price: 6500,
    description: 'Accompagnement : attiéké, aloko, frites.',
  },
  {
    id: 'plat-brochettes-boeuf',
    categoryId: 'plats',
    name: 'Brochettes de bœuf',
    price: 8000,
  },
  {
    id: 'plat-poulet-supreme',
    categoryId: 'plats',
    name: 'Poulet suprême',
    price: 8000,
  },

  // Pizza
  {
    id: 'pizza-reine',
    categoryId: 'pizza',
    name: 'Pizza Reine',
    price: 6000,
  },
  {
    id: 'pizza-chawarma',
    categoryId: 'pizza',
    name: 'Pizza Chawarma',
    price: 6000,
  },
  {
    id: 'pizza-chicken',
    categoryId: 'pizza',
    name: 'Pizza Chicken',
    price: 6000,
  },
  {
    id: 'pizza-americain',
    categoryId: 'pizza',
    name: 'Pizza Américain',
    price: 6000,
    description: 'Viande hachée ou viande dibi au choix.',
  },
  {
    id: 'pizza-fruits-mer',
    categoryId: 'pizza',
    name: 'Pizza Fruits de mer',
    price: 7500,
  },

  // Snack
  {
    id: 'snack-cheese-burger',
    categoryId: 'snack',
    name: 'Cheese Burger maison',
    price: 2500,
  },
  {
    id: 'snack-king-burger',
    categoryId: 'snack',
    name: 'King Burger suprême',
    price: 3500,
  },
  {
    id: 'snack-chawarma',
    categoryId: 'snack',
    name: 'Chawarma maison',
    price: 3500,
  },
  {
    id: 'snack-tacos',
    categoryId: 'snack',
    name: 'Tacos El Chapo',
    price: 4000,
  },
  {
    id: 'snack-poulet-crispy',
    categoryId: 'snack',
    name: 'Poulet crispy',
    price: 5000,
  },

  // Nos Panozzos & Michoui
  {
    id: 'panozzo-maison',
    categoryId: 'panozzos-michoui',
    name: 'Panozzo au choix',
    price: 7000,
    description:
      'Base : pesto, boursin, vache kiri. Viande : jambon bœuf, dinde, poulet, shawarma.',
    options: ['Pesto', 'Boursin', 'Vache Kiri'],
  },
  {
    id: 'michoui-poids',
    categoryId: 'panozzos-michoui',
    name: 'Michoui au poids',
    price: null,
    priceLabel: 'Au poids',
    description:
      'Supplément : foie, saucisse. Accompagnement : purée, frites, attiéké, aloko, légume sauté.',
  },

  // Dessert
  {
    id: 'des-tarte-daim',
    categoryId: 'dessert',
    name: 'Tarte au daim',
    price: 4500,
  },
  {
    id: 'des-tiramisu',
    categoryId: 'dessert',
    name: 'Tiramisu',
    price: 4000,
  },
  {
    id: 'des-fraisier',
    categoryId: 'dessert',
    name: 'Fraisier',
    price: 4500,
  },
  {
    id: 'des-fondant',
    categoryId: 'dessert',
    name: 'Fondant',
    price: 4000,
  },
  {
    id: 'des-thiakri',
    categoryId: 'dessert',
    name: 'Thiakri',
    price: 2000,
  },
  {
    id: 'des-ngalakh',
    categoryId: 'dessert',
    name: 'Ngalakh',
    price: 2000,
  },
  {
    id: 'des-fruits',
    categoryId: 'dessert',
    name: 'Assiette de fruits',
    price: 6000,
  },

  // Boissons Fraîches
  {
    id: 'bf-jus-locaux',
    categoryId: 'boissons-fraiches',
    name: 'Jus locaux',
    price: 2000,
    description: 'Bissap, bouye ou gingembre.',
  },
  {
    id: 'bf-soft',
    categoryId: 'boissons-fraiches',
    name: 'Soft',
    price: 1500,
    description: 'Coca, Fanta ou Sprite.',
  },
  {
    id: 'bf-redbull',
    categoryId: 'boissons-fraiches',
    name: 'Red Bull',
    price: 3000,
  },

  // Boissons Chaudes
  {
    id: 'bc-cafe',
    categoryId: 'boissons-chaudes',
    name: 'Café',
    price: 1500,
  },
  {
    id: 'bc-cafe-lait',
    categoryId: 'boissons-chaudes',
    name: 'Café au lait',
    price: 2000,
  },
  {
    id: 'bc-chocolat',
    categoryId: 'boissons-chaudes',
    name: 'Chocolat chaud',
    price: 1500,
  },
  {
    id: 'bc-the-marocain',
    categoryId: 'boissons-chaudes',
    name: 'Thé marocain',
    price: 1500,
  },
  {
    id: 'bc-wass-bouye',
    categoryId: 'boissons-chaudes',
    name: 'Wass bouye',
    price: 2000,
  },
  {
    id: 'bc-wass-gingembre',
    categoryId: 'boissons-chaudes',
    name: 'Wass gingembre',
    price: 2000,
  },

  // Mocktails
  {
    id: 'mk-ndakarou',
    categoryId: 'mocktails',
    name: 'Le Ndakarou',
    price: 5000,
  },
  {
    id: 'mk-winner',
    categoryId: 'mocktails',
    name: 'The Winner in the Dream',
    price: 5000,
  },
  {
    id: 'mk-queen',
    categoryId: 'mocktails',
    name: 'The Queen of the Land',
    price: 5000,
  },
  {
    id: 'mk-mojito',
    categoryId: 'mocktails',
    name: 'Mojito',
    price: 5000,
    description: 'Fraise, passion ou pêche.',
  },
  {
    id: 'mk-cabo-verde',
    categoryId: 'mocktails',
    name: 'Cabo Verde',
    price: 5000,
  },

  // Milkshakes
  {
    id: 'ms-vanille',
    categoryId: 'milkshakes',
    name: 'Milkshake Vanille',
    price: 4500,
  },
  {
    id: 'ms-chocolat',
    categoryId: 'milkshakes',
    name: 'Milkshake Chocolat',
    price: 4500,
  },
  {
    id: 'ms-fraise',
    categoryId: 'milkshakes',
    name: 'Milkshake Fraise',
    price: 4500,
  },

  // Nos Chichas
  {
    id: 'ch-love',
    categoryId: 'chichas',
    name: 'Love',
    price: 5000,
  },
  {
    id: 'ch-hawaii',
    categoryId: 'chichas',
    name: 'Hawaii',
    price: 5000,
  },
  {
    id: 'ch-mi-amor',
    categoryId: 'chichas',
    name: 'Me Amor',
    price: 5000,
  },
  {
    id: 'ch-double-melon',
    categoryId: 'chichas',
    name: 'Double Melon',
    price: 5000,
  },
  {
    id: 'ch-menthe',
    categoryId: 'chichas',
    name: 'Menthe',
    price: 5000,
  },
  {
    id: 'ch-jibiar',
    categoryId: 'chichas',
    name: 'Jibiar',
    price: 5000,
  },
];

export const ORIGINAL_FLYERS: OriginalFlyer[] = [
  {
    id: 'flyer-petit-dej',
    title: 'Petit Déjeuner',
    subtitle: 'Formule Royale & Classiques',
    src: '/assets/aistudio/3ae8cf93-19ec-4db5-b937-307679cdae63_fbce4be1.jpeg',
    categories: 'Petit Déjeuner Royal · Petit Déjeuner',
  },
  {
    id: 'flyer-grill',
    title: 'Snack, Pizza & Grillades',
    subtitle: 'Dibi, Burgers & Four',
    src: '/assets/aistudio/d014c674-8b8d-4036-aac2-9338e6ba61d6_781a096f.jpeg',
    categories: 'Snack · Pizza · Nos Grillades',
  },
  {
    id: 'flyer-plats',
    title: 'Plats, Desserts & Chichas',
    subtitle: 'Pâtes, Panozzos, Michoui & Lounge',
    src: '/assets/aistudio/57ced4cb-94a5-4b1b-bafe-bb42348f489f_ac654d3e.jpeg',
    categories: 'Nos Plats · Desserts · Panozzos · Chichas',
  },
  {
    id: 'flyer-boissons',
    title: 'Boissons & Mocktails',
    subtitle: 'Fraîches, Chaudes & Milkshakes',
    src: '/assets/aistudio/8607816d-858e-4ce7-a5bf-8899be08a2f8_2847f03a.jpeg',
    categories: 'Boissons Fraîches · Chaudes · Mocktails · Milkshakes',
  },
];

export function formatPriceFcfa(price: number | null, fallback?: string): string {
  if (price === null) return fallback || 'Sur mesure';
  return `${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} F`;
}
