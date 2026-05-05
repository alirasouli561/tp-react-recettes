// Liste des ingrédients disponibles que l'utilisateur peut sélectionner
export const ingredientsDisponibles = [
  'farine',
  'sucre',
  'oeufs',
  'fromage',
  'tomate',
  'pates',
  'beurre',
  'chocolat',
  'lait',
  'jambon'
];

// Liste des recettes : chaque recette possède un nom, une description courte,
// la liste des ingrédients requis et les étapes de préparation.
export const recettes = [
  {
    nom: 'Gâteau au chocolat',
    description: 'Un délicieux gâteau au chocolat moelleux à souhait.',
    ingredientsRequis: ['farine', 'sucre', 'chocolat', 'oeufs'],
    etapes: [
      'Faire fondre le chocolat avec le beurre.',
      'Mélanger la farine, le sucre et les oeufs.',
      'Incorporer le chocolat fondu à la pâte.',
      'Cuire au four à 180°C pendant 25 minutes.'
    ]
  },
  {
    nom: 'Gâteau classique',
    description: 'Un gâteau simple et savoureux.',
    ingredientsRequis: ['farine', 'sucre', 'oeufs'],
    etapes: [
      'Mélanger la farine et le sucre.',
      'Ajouter les oeufs battus.',
      'Bien mélanger jusqu\'à obtenir une pâte homogène.',
      'Cuire au four à 180°C pendant 30 minutes.'
    ]
  },
  {
    nom: 'Pâtes sauce tomate',
    description: 'Le grand classique italien, rapide et savoureux.',
    ingredientsRequis: ['tomate', 'pates'],
    etapes: [
      'Faire cuire les pâtes dans une casserole d\'eau salée.',
      'Préparer une sauce avec les tomates écrasées.',
      'Mélanger les pâtes égouttées avec la sauce tomate.',
      'Servir bien chaud.'
    ]
  },
  {
    nom: 'Pâtes carbonara',
    description: 'Une recette italienne onctueuse.',
    ingredientsRequis: ['pates', 'oeufs', 'jambon', 'fromage'],
    etapes: [
      'Faire cuire les pâtes dans une casserole d\'eau salée.',
      'Faire revenir le jambon coupé en dés.',
      'Battre les oeufs avec le fromage râpé.',
      'Mélanger le tout hors du feu et servir aussitôt.'
    ]
  },
  {
    nom: 'Omelette au fromage',
    description: 'Une omelette gourmande au fromage fondant.',
    ingredientsRequis: ['oeufs', 'fromage'],
    etapes: [
      'Battre les oeufs dans un saladier.',
      'Ajouter le fromage râpé.',
      'Verser dans une poêle chaude avec un peu de beurre.',
      'Cuire jusqu\'à ce que l\'omelette soit dorée.'
    ]
  },
  {
    nom: 'Croque-monsieur',
    description: 'Le sandwich chaud français par excellence.',
    ingredientsRequis: ['fromage', 'jambon', 'beurre'],
    etapes: [
      'Beurrer deux tranches de pain.',
      'Garnir avec du jambon et du fromage.',
      'Faire dorer à la poêle ou au four.',
      'Servir bien chaud.'
    ]
  },
  {
    nom: 'Crêpes',
    description: 'Des crêpes légères et savoureuses.',
    ingredientsRequis: ['farine', 'oeufs', 'lait'],
    etapes: [
      'Mélanger la farine, les oeufs et le lait.',
      'Laisser reposer la pâte 30 minutes.',
      'Cuire les crêpes dans une poêle chaude.',
      'Déguster avec la garniture de votre choix.'
    ]
  }
];
