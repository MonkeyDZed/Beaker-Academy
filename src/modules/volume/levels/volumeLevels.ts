/**
 * Volume Levels Configuration - Version Pédagogique
 * 20 niveaux éducatifs progressifs pour enseigner les volumes et conversions (mL, cL, L)
 *
 * Philosophie: Apprendre en manipulant, sans stress, sans échec.
 * L'enfant découvre naturellement les volumes et conversions.
 *
 * Mondes:
 * 1. Explorateurs du Millilitre (CE1, 7-8 ans): Niveaux 1-5
 * 2. Chevaliers du Centilitre (CE2, 8-9 ans): Niveaux 6-10
 * 3. Aventuriers du Litre (CM1, 9-10 ans): Niveaux 11-15
 * 4. Labo du Maître des Mesures (CM2, 10-11 ans): Niveaux 16-20
 */

import type { Level, WorldConfig } from '../types';

// =============================================================================
// MONDE 1: LES EXPLORATEURS DU MILLILITRE (Niveaux 1-5)
// =============================================================================

/**
 * Niveau 1-1: Le Premier Bécher
 * Découvrir la notion de millilitre
 */
export const LEVEL_1_1_PREMIER_BECHER: Level = {
  id: '1-1',
  world: 'discovery',
  levelNumber: 1,
  title: 'Le Premier Bécher',
  objective: 'Découvrir la notion de millilitre',
  difficulty: 'beginner',
  beakers: [
    {
      id: 'grand_becher',
      capacity: 100,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 300, y: 250 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'fiole_1',
      capacity: 10,
      currentVolume: 10,
      unit: 'mL',
      position: { x: 100, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'fiole_2',
      capacity: 10,
      currentVolume: 10,
      unit: 'mL',
      position: { x: 150, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'fiole_3',
      capacity: 10,
      currentVolume: 10,
      unit: 'mL',
      position: { x: 200, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'fiole_4',
      capacity: 10,
      currentVolume: 10,
      unit: 'mL',
      position: { x: 250, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'fiole_5',
      capacity: 10,
      currentVolume: 10,
      unit: 'mL',
      position: { x: 300, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'grand_becher',
      targetVolume: 50,
      tolerance: 0.1,
      description: 'Utilise les 5 petites fioles pour remplir le grand bécher',
    },
  ],
  hints: [
    {
      text: 'Chaque fiole contient 10 mL',
      unlockDelay: 0,
    },
    {
      text: 'Verse les 5 fioles dans le grand bécher',
      unlockDelay: 30,
    },
  ],
  estimatedTime: 2,
  starThresholds: {
    threeStar: 5,
    twoStar: 6,
    oneStar: 8,
  },
  concepts: ['millilitre', 'volume', 'addition_simple'],
};

/**
 * Niveau 1-2: Le Partage d'Eau
 * Comprendre que 100 mL peuvent être partagés également
 */
export const LEVEL_1_2_PARTAGE_EAU: Level = {
  id: '1-2',
  world: 'discovery',
  levelNumber: 2,
  title: "Le Partage d'Eau",
  objective: 'Comprendre que 100 mL peuvent être partagés également',
  difficulty: 'beginner',
  beakers: [
    {
      id: 'pichet',
      capacity: 100,
      currentVolume: 100,
      unit: 'mL',
      position: { x: 250, y: 100 },
      color: '#8b5cf6',
      isInteractive: true,
    },
    {
      id: 'verre_1',
      capacity: 50,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 150, y: 250 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'verre_2',
      capacity: 50,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 350, y: 250 },
      color: '#10b981',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'equal_volumes',
      targetBeakerIds: ['verre_1', 'verre_2'],
      targetVolume: 50,
      tolerance: 0.1,
      description: 'Partage les 100 mL également entre les deux verres',
    },
  ],
  hints: [
    {
      text: '100 mL divisé par 2 = 50 mL dans chaque verre',
      unlockDelay: 20,
    },
  ],
  estimatedTime: 2,
  starThresholds: {
    threeStar: 2,
    twoStar: 3,
    oneStar: 4,
  },
  concepts: ['division', 'partage_egal', 'egalite_volumes'],
  prerequisites: ['1-1'],
};

/**
 * Niveau 1-3: Les Trois Verres
 * Savoir partager un volume en 3 parts égales
 */
export const LEVEL_1_3_TROIS_VERRES: Level = {
  id: '1-3',
  world: 'discovery',
  levelNumber: 3,
  title: 'Les Trois Verres',
  objective: 'Savoir partager un volume en 3 parts égales',
  difficulty: 'easy',
  beakers: [
    {
      id: 'carafe',
      capacity: 150,
      currentVolume: 90,
      unit: 'mL',
      position: { x: 250, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'verre_1',
      capacity: 30,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 120, y: 250 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'verre_2',
      capacity: 30,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 250, y: 250 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'verre_3',
      capacity: 30,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 380, y: 250 },
      color: '#10b981',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'equal_volumes',
      targetBeakerIds: ['verre_1', 'verre_2', 'verre_3'],
      targetVolume: 30,
      tolerance: 0.1,
      description: 'Partage les 90 mL également entre les 3 verres',
    },
  ],
  hints: [
    {
      text: '90 mL divisé par 3 = 30 mL dans chaque verre',
      unlockDelay: 25,
    },
  ],
  estimatedTime: 3,
  starThresholds: {
    threeStar: 3,
    twoStar: 4,
    oneStar: 6,
  },
  concepts: ['division_trois', 'repartition_egale'],
  prerequisites: ['1-2'],
};

/**
 * Niveau 1-4: Qui a le plus ?
 * Comparer des contenances en millilitres et remplir le plus grand
 */
export const LEVEL_1_4_QUI_A_PLUS: Level = {
  id: '1-4',
  world: 'discovery',
  levelNumber: 4,
  title: 'Qui a le plus ?',
  objective: 'Remplir le bécher orange avec les deux autres béchers',
  difficulty: 'easy',
  beakers: [
    {
      id: 'becher_a',
      capacity: 100,
      currentVolume: 30,
      unit: 'mL',
      position: { x: 120, y: 200 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'becher_b',
      capacity: 100,
      currentVolume: 60,
      unit: 'mL',
      position: { x: 250, y: 200 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'becher_c',
      capacity: 100,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 380, y: 200 },
      color: '#f59e0b',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'becher_c',
      targetVolume: 90,
      tolerance: 0.1,
      description: 'Verse les deux béchers dans le bécher orange',
    },
  ],
  hints: [
    {
      text: 'Compare les hauteurs de liquide dans chaque bécher',
      unlockDelay: 15,
    },
    {
      text: '90 mL > 60 mL > 30 mL',
      unlockDelay: 45,
    },
  ],
  estimatedTime: 2,
  starThresholds: {
    threeStar: 1,
    twoStar: 2,
    oneStar: 3,
  },
  concepts: ['comparaison', 'ordre_grandeur'],
  prerequisites: ['1-3'],
};

/**
 * Niveau 1-5: Additionnons !
 * Additionner deux volumes
 */
export const LEVEL_1_5_ADDITIONNONS: Level = {
  id: '1-5',
  world: 'discovery',
  levelNumber: 5,
  title: 'Additionnons !',
  objective: 'Additionner deux volumes',
  difficulty: 'easy',
  beakers: [
    {
      id: 'becher_bleu',
      capacity: 50,
      currentVolume: 30,
      unit: 'mL',
      position: { x: 150, y: 150 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'becher_vert',
      capacity: 50,
      currentVolume: 40,
      unit: 'mL',
      position: { x: 350, y: 150 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'grand_becher',
      capacity: 150,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 250, y: 300 },
      color: '#8b5cf6',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'grand_becher',
      targetVolume: 70,
      tolerance: 0.1,
      description: 'Verse les deux béchers dans le grand bécher',
    },
  ],
  hints: [
    {
      text: '30 mL + 40 mL = ?',
      unlockDelay: 20,
    },
  ],
  estimatedTime: 3,
  starThresholds: {
    threeStar: 2,
    twoStar: 3,
    oneStar: 4,
  },
  concepts: ['addition', 'combinaison_volumes'],
  prerequisites: ['1-4'],
};

// =============================================================================
// MONDE 2: LES CHEVALIERS DU CENTILITRE (Niveaux 6-10)
// =============================================================================

/**
 * Niveau 2-1: Le Mystère du cL
 * Découvrir que 1 cL = 10 mL
 */
export const LEVEL_2_1_MYSTERE_CL: Level = {
  id: '2-1',
  world: 'conversions',
  levelNumber: 1,
  title: 'Le Mystère du cL',
  objective: 'Découvrir que 1 cL = 10 mL',
  difficulty: 'beginner',
  beakers: [
    {
      id: 'fiole_ml',
      capacity: 10,
      currentVolume: 10,
      unit: 'mL',
      position: { x: 200, y: 150 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'tube_cl',
      capacity: 1,
      currentVolume: 0,
      unit: 'cL',
      position: { x: 300, y: 150 },
      color: '#10b981',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'tube_cl',
      targetVolume: 1,
      tolerance: 0.01,
      description: 'Verse les 10 mL dans le tube gradué en cL. Que remarques-tu ?',
    },
  ],
  hints: [
    {
      text: 'Regarde attentivement l\'affichage du tube',
      unlockDelay: 0,
    },
    {
      text: '10 millilitres = 1 centilitre',
      unlockDelay: 30,
    },
  ],
  estimatedTime: 2,
  starThresholds: {
    threeStar: 1,
    twoStar: 2,
    oneStar: 3,
  },
  concepts: ['centilitre', 'conversion_ml_cl', 'decouverte'],
  prerequisites: ['1-5'],
};

/**
 * Niveau 2-2: Compter en cL
 * Pratiquer la conversion mL → cL
 */
export const LEVEL_2_2_COMPTER_CL: Level = {
  id: '2-2',
  world: 'conversions',
  levelNumber: 2,
  title: 'Compter en cL',
  objective: 'Pratiquer la conversion mL → cL',
  difficulty: 'easy',
  beakers: [
    {
      id: 'source_ml',
      capacity: 100,
      currentVolume: 50,
      unit: 'mL',
      position: { x: 200, y: 150 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'target_cl',
      capacity: 10,
      currentVolume: 0,
      unit: 'cL',
      position: { x: 300, y: 150 },
      color: '#10b981',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'target_cl',
      targetVolume: 5,
      tolerance: 0.01,
      description: 'Verse les 50 mL. Combien de cL ça fait ?',
    },
  ],
  hints: [
    {
      text: '10 mL = 1 cL, donc 50 mL = ?',
      unlockDelay: 20,
    },
    {
      text: '50 ÷ 10 = 5 cL',
      unlockDelay: 50,
    },
  ],
  estimatedTime: 2,
  starThresholds: {
    threeStar: 1,
    twoStar: 2,
    oneStar: 3,
  },
  concepts: ['conversion_ml_cl', 'division_par_10'],
  prerequisites: ['2-1'],
};

/**
 * Niveau 2-3: Retour aux mL
 * Pratiquer la conversion cL → mL
 */
export const LEVEL_2_3_RETOUR_ML: Level = {
  id: '2-3',
  world: 'conversions',
  levelNumber: 3,
  title: 'Retour aux mL',
  objective: 'Pratiquer la conversion cL → mL',
  difficulty: 'easy',
  beakers: [
    {
      id: 'source_cl',
      capacity: 10,
      currentVolume: 8,
      unit: 'cL',
      position: { x: 200, y: 150 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'target_ml',
      capacity: 100,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 300, y: 150 },
      color: '#3b82f6',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'target_ml',
      targetVolume: 80,
      tolerance: 0.1,
      description: 'Verse les 8 cL. Combien de mL ça fait ?',
    },
  ],
  hints: [
    {
      text: '1 cL = 10 mL, donc 8 cL = ?',
      unlockDelay: 20,
    },
    {
      text: '8 × 10 = 80 mL',
      unlockDelay: 50,
    },
  ],
  estimatedTime: 2,
  starThresholds: {
    threeStar: 1,
    twoStar: 2,
    oneStar: 3,
  },
  concepts: ['conversion_cl_ml', 'multiplication_par_10'],
  prerequisites: ['2-2'],
};

/**
 * Niveau 2-4: La Double Carafe
 * Additionner deux volumes de différentes unités
 */
export const LEVEL_2_4_DOUBLE_CARAFE: Level = {
  id: '2-4',
  world: 'conversions',
  levelNumber: 4,
  title: 'La Double Carafe',
  objective: 'Additionner deux volumes de différentes unités',
  difficulty: 'medium',
  beakers: [
    {
      id: 'carafe_ml',
      capacity: 50,
      currentVolume: 30,
      unit: 'mL',
      position: { x: 150, y: 150 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'tube_cl',
      capacity: 5,
      currentVolume: 4,
      unit: 'cL',
      position: { x: 350, y: 150 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'grand_becher',
      capacity: 150,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 250, y: 300 },
      color: '#8b5cf6',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'grand_becher',
      targetVolume: 70,
      tolerance: 0.1,
      description: 'Verse les deux dans le grand bécher',
    },
  ],
  hints: [
    {
      text: '4 cL = 40 mL',
      unlockDelay: 25,
    },
    {
      text: '30 mL + 40 mL = 70 mL',
      unlockDelay: 55,
    },
  ],
  estimatedTime: 3,
  starThresholds: {
    threeStar: 2,
    twoStar: 3,
    oneStar: 4,
  },
  concepts: ['addition_mixte', 'conversion_puis_addition'],
  prerequisites: ['2-3'],
};

/**
 * Niveau 2-5: Le Cocktail Magique
 * Assembler plusieurs liquides avec unités différentes
 */
export const LEVEL_2_5_COCKTAIL_MAGIQUE: Level = {
  id: '2-5',
  world: 'conversions',
  levelNumber: 5,
  title: 'Le Cocktail Magique',
  objective: 'Assembler plusieurs liquides avec unités différentes',
  difficulty: 'medium',
  beakers: [
    {
      id: 'fiole_1',
      capacity: 30,
      currentVolume: 25,
      unit: 'mL',
      position: { x: 100, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'tube_cl',
      capacity: 5,
      currentVolume: 3,
      unit: 'cL',
      position: { x: 250, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'fiole_2',
      capacity: 20,
      currentVolume: 15,
      unit: 'mL',
      position: { x: 400, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'carafe',
      capacity: 150,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 250, y: 300 },
      color: '#8b5cf6',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'carafe',
      targetVolume: 70,
      tolerance: 0.1,
      description: 'Mélange tout dans la carafe',
    },
  ],
  hints: [
    {
      text: '3 cL = 30 mL',
      unlockDelay: 30,
    },
    {
      text: '25 mL + 30 mL + 15 mL = 70 mL',
      unlockDelay: 70,
    },
  ],
  estimatedTime: 4,
  starThresholds: {
    threeStar: 3,
    twoStar: 4,
    oneStar: 6,
  },
  concepts: ['multi_addition', 'conversion_multiple'],
  prerequisites: ['2-4'],
};

// =============================================================================
// MONDE 3: LES AVENTURIERS DU LITRE (Niveaux 11-15)
// =============================================================================

/**
 * Niveau 3-1: Découverte du Litre
 * Découvrir que 1 L = 1000 mL
 */
export const LEVEL_3_1_DECOUVERTE_LITRE: Level = {
  id: '3-1',
  world: 'litres',
  levelNumber: 1,
  title: 'Découverte du Litre',
  objective: 'Découvrir que 1 L = 1000 mL',
  difficulty: 'easy',
  beakers: [
    {
      id: 'becher_1',
      capacity: 100,
      currentVolume: 100,
      unit: 'mL',
      position: { x: 80, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'becher_2',
      capacity: 100,
      currentVolume: 100,
      unit: 'mL',
      position: { x: 140, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'becher_3',
      capacity: 100,
      currentVolume: 100,
      unit: 'mL',
      position: { x: 200, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'becher_4',
      capacity: 100,
      currentVolume: 100,
      unit: 'mL',
      position: { x: 260, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'becher_5',
      capacity: 100,
      currentVolume: 100,
      unit: 'mL',
      position: { x: 320, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'becher_6',
      capacity: 100,
      currentVolume: 100,
      unit: 'mL',
      position: { x: 80, y: 160 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'becher_7',
      capacity: 100,
      currentVolume: 100,
      unit: 'mL',
      position: { x: 140, y: 160 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'becher_8',
      capacity: 100,
      currentVolume: 100,
      unit: 'mL',
      position: { x: 200, y: 160 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'becher_9',
      capacity: 100,
      currentVolume: 100,
      unit: 'mL',
      position: { x: 260, y: 160 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'becher_10',
      capacity: 100,
      currentVolume: 100,
      unit: 'mL',
      position: { x: 320, y: 160 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'bouteille',
      capacity: 1,
      currentVolume: 0,
      unit: 'L',
      position: { x: 250, y: 300 },
      color: '#8b5cf6',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'bouteille',
      targetVolume: 1,
      tolerance: 0.001,
      description: 'Remplis la bouteille de 1 L avec les béchers de 100 mL',
    },
  ],
  hints: [
    {
      text: 'Compte combien de béchers tu verses',
      unlockDelay: 30,
    },
    {
      text: '10 × 100 mL = 1000 mL = 1 L',
      unlockDelay: 70,
    },
  ],
  estimatedTime: 4,
  starThresholds: {
    threeStar: 10,
    twoStar: 12,
    oneStar: 15,
  },
  concepts: ['litre', 'conversion_ml_l', 'multiplication'],
  prerequisites: ['2-5'],
};

/**
 * Niveau 3-2: Les Grands Récipients
 * Découvrir que 100 cL = 1 L (CONVERSION MANQUANTE CRITIQUE!)
 */
export const LEVEL_3_2_GRANDS_RECIPIENTS: Level = {
  id: '3-2',
  world: 'litres',
  levelNumber: 2,
  title: 'Les Grands Récipients',
  objective: 'Découvrir que 100 cL = 1 L',
  difficulty: 'easy',
  beakers: [
    {
      id: 'becher_cl_1',
      capacity: 10,
      currentVolume: 10,
      unit: 'cL',
      position: { x: 80, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'becher_cl_2',
      capacity: 10,
      currentVolume: 10,
      unit: 'cL',
      position: { x: 140, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'becher_cl_3',
      capacity: 10,
      currentVolume: 10,
      unit: 'cL',
      position: { x: 200, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'becher_cl_4',
      capacity: 10,
      currentVolume: 10,
      unit: 'cL',
      position: { x: 260, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'becher_cl_5',
      capacity: 10,
      currentVolume: 10,
      unit: 'cL',
      position: { x: 320, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'becher_cl_6',
      capacity: 10,
      currentVolume: 10,
      unit: 'cL',
      position: { x: 80, y: 160 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'becher_cl_7',
      capacity: 10,
      currentVolume: 10,
      unit: 'cL',
      position: { x: 140, y: 160 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'becher_cl_8',
      capacity: 10,
      currentVolume: 10,
      unit: 'cL',
      position: { x: 200, y: 160 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'becher_cl_9',
      capacity: 10,
      currentVolume: 10,
      unit: 'cL',
      position: { x: 260, y: 160 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'becher_cl_10',
      capacity: 10,
      currentVolume: 10,
      unit: 'cL',
      position: { x: 320, y: 160 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'bouteille',
      capacity: 1,
      currentVolume: 0,
      unit: 'L',
      position: { x: 250, y: 300 },
      color: '#8b5cf6',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'bouteille',
      targetVolume: 1,
      tolerance: 0.001,
      description: 'Remplis la bouteille de 1 L avec les béchers de 10 cL',
    },
  ],
  hints: [
    {
      text: 'Compte combien de béchers de 10 cL tu verses',
      unlockDelay: 30,
    },
    {
      text: '10 × 10 cL = 100 cL = 1 L (TRIANGLE COMPLET!)',
      unlockDelay: 70,
    },
  ],
  estimatedTime: 4,
  starThresholds: {
    threeStar: 10,
    twoStar: 12,
    oneStar: 15,
  },
  concepts: ['conversion_cl_l', 'triangle_complet', 'decouverte_critique'],
  prerequisites: ['3-1'],
};

/**
 * Niveau 3-3: Le Triangle des Mesures
 * Faire le lien entre les trois unités : mL, cL et L
 */
export const LEVEL_3_3_TRIANGLE_MESURES: Level = {
  id: '3-3',
  world: 'litres',
  levelNumber: 3,
  title: 'Le Triangle des Mesures',
  objective: 'Faire le lien entre les trois unités : mL, cL et L',
  difficulty: 'medium',
  beakers: [
    {
      id: 'source_ml',
      capacity: 500,
      currentVolume: 500,
      unit: 'mL',
      position: { x: 150, y: 150 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'target_cl',
      capacity: 50,
      currentVolume: 0,
      unit: 'cL',
      position: { x: 250, y: 250 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'target_l',
      capacity: 0.5,
      currentVolume: 0,
      unit: 'L',
      position: { x: 350, y: 150 },
      color: '#8b5cf6',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'empty_source',
      targetBeakerId: 'source_ml',
      targetVolume: 0,
      tolerance: 0.01,
      description: 'Vide complètement le bécher de 500 mL dans un autre',
    },
  ],
  hints: [
    {
      text: '500 mL = ? cL = ? L',
      unlockDelay: 30,
    },
    {
      text: '500 mL = 50 cL = 0.5 L (un demi-litre)',
      unlockDelay: 70,
    },
  ],
  estimatedTime: 5,
  starThresholds: {
    threeStar: 3,
    twoStar: 4,
    oneStar: 6,
  },
  concepts: ['triangle_conversions', 'equivalences', 'demi_litre'],
  prerequisites: ['3-2'],
};

/**
 * Niveau 3-4: Partage d'un Litre
 * Partager 1 L en parties égales
 */
export const LEVEL_3_4_PARTAGE_LITRE: Level = {
  id: '3-4',
  world: 'litres',
  levelNumber: 4,
  title: "Partage d'un Litre",
  objective: 'Partager 1 L en parties égales',
  difficulty: 'medium',
  beakers: [
    {
      id: 'bouteille',
      capacity: 1,
      currentVolume: 1,
      unit: 'L',
      position: { x: 250, y: 100 },
      color: '#8b5cf6',
      isInteractive: true,
    },
    {
      id: 'verre_1',
      capacity: 250,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 100, y: 280 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'verre_2',
      capacity: 250,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 200, y: 280 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'verre_3',
      capacity: 250,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 300, y: 280 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'verre_4',
      capacity: 250,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 400, y: 280 },
      color: '#3b82f6',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'equal_volumes',
      targetBeakerIds: ['verre_1', 'verre_2', 'verre_3', 'verre_4'],
      targetVolume: 250,
      tolerance: 0.1,
      description: 'Partage le litre également entre les 4 verres',
    },
  ],
  hints: [
    {
      text: '1 L = 1000 mL',
      unlockDelay: 25,
    },
    {
      text: '1000 mL ÷ 4 = 250 mL par verre',
      unlockDelay: 60,
    },
  ],
  estimatedTime: 5,
  starThresholds: {
    threeStar: 4,
    twoStar: 5,
    oneStar: 7,
  },
  concepts: ['division_litre', 'conversion_l_ml'],
  prerequisites: ['3-3'],
};

/**
 * Niveau 3-5: La Recette du Goûter
 * Appliquer les conversions dans une recette
 */
export const LEVEL_3_5_RECETTE_GOUTER: Level = {
  id: '3-5',
  world: 'litres',
  levelNumber: 5,
  title: 'La Recette du Goûter',
  objective: 'Appliquer les conversions dans une recette',
  difficulty: 'medium',
  beakers: [
    {
      id: 'jus',
      capacity: 30,
      currentVolume: 20,
      unit: 'mL',
      position: { x: 100, y: 100 },
      color: '#f59e0b',
      isInteractive: true,
    },
    {
      id: 'sirop',
      capacity: 20,
      currentVolume: 15,
      unit: 'cL',
      position: { x: 250, y: 100 },
      color: '#ef4444',
      isInteractive: true,
    },
    {
      id: 'eau',
      capacity: 0.2,
      currentVolume: 0.1,
      unit: 'L',
      position: { x: 400, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'carafe',
      capacity: 500,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 250, y: 300 },
      color: '#8b5cf6',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'carafe',
      targetVolume: 270,
      tolerance: 0.1,
      description: 'Prépare la boisson dans la carafe',
    },
  ],
  hints: [
    {
      text: '15 cL = 150 mL et 0.1 L = 100 mL',
      unlockDelay: 30,
    },
    {
      text: '20 mL + 150 mL + 100 mL = 270 mL',
      unlockDelay: 70,
    },
  ],
  estimatedTime: 6,
  starThresholds: {
    threeStar: 3,
    twoStar: 4,
    oneStar: 6,
  },
  concepts: ['application_reelle', 'multi_conversion', 'recette'],
  prerequisites: ['3-4'],
};

// =============================================================================
// MONDE 4: LE LABO DU MAÎTRE DES MESURES (Niveaux 16-20)
// =============================================================================

/**
 * Niveau 4-1: La Potion Précise
 * Assembler plusieurs liquides pour atteindre exactement 1 L
 */
export const LEVEL_4_1_POTION_PRECISE: Level = {
  id: '4-1',
  world: 'mastery',
  levelNumber: 1,
  title: 'La Potion Précise',
  objective: 'Assembler plusieurs liquides pour atteindre exactement 1 L',
  difficulty: 'hard',
  beakers: [
    {
      id: 'ingredient_a',
      capacity: 300,
      currentVolume: 250,
      unit: 'mL',
      position: { x: 100, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'ingredient_b',
      capacity: 30,
      currentVolume: 25,
      unit: 'cL',
      position: { x: 250, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'ingredient_c',
      capacity: 0.5,
      currentVolume: 0.5,
      unit: 'L',
      position: { x: 400, y: 100 },
      color: '#8b5cf6',
      isInteractive: true,
    },
    {
      id: 'potion',
      capacity: 1200,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 250, y: 300 },
      color: '#f59e0b',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'potion',
      targetVolume: 1000,
      tolerance: 0.1,
      description: 'Mélange tout pour créer exactement 1 L de potion',
    },
  ],
  hints: [
    {
      text: 'Convertis tout en mL : 250 mL + ? + ?',
      unlockDelay: 30,
    },
    {
      text: '250 mL + 250 mL + 500 mL = 1000 mL = 1 L',
      unlockDelay: 70,
    },
  ],
  estimatedTime: 6,
  starThresholds: {
    threeStar: 3,
    twoStar: 4,
    oneStar: 6,
  },
  concepts: ['conversion_complexe', 'precision', 'maitre_volumes'],
  prerequisites: ['3-5'],
};

/**
 * Niveau 4-2: L'Aquarium
 * Remplir un grand volume (5 L)
 */
export const LEVEL_4_2_AQUARIUM: Level = {
  id: '4-2',
  world: 'mastery',
  levelNumber: 2,
  title: "L'Aquarium",
  objective: 'Remplir un grand volume (5 L)',
  difficulty: 'hard',
  beakers: [
    {
      id: 'seau',
      capacity: 2,
      currentVolume: 2,
      unit: 'L',
      position: { x: 150, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'bouteille',
      capacity: 1,
      currentVolume: 1,
      unit: 'L',
      position: { x: 350, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'aquarium',
      capacity: 5,
      currentVolume: 0,
      unit: 'L',
      position: { x: 250, y: 300 },
      color: '#06b6d4',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'aquarium',
      targetVolume: 5,
      tolerance: 0.001,
      description: 'Remplis l\'aquarium de 5 L',
    },
  ],
  hints: [
    {
      text: 'Tu peux utiliser les récipients plusieurs fois',
      unlockDelay: 30,
    },
    {
      text: '2 L + 2 L + 1 L = 5 L',
      unlockDelay: 70,
    },
  ],
  estimatedTime: 5,
  starThresholds: {
    threeStar: 3,
    twoStar: 4,
    oneStar: 6,
  },
  concepts: ['grand_volume', 'utilisation_multiple', 'strategie'],
  prerequisites: ['4-1'],
};

/**
 * Niveau 4-3: Le Défi du Demi
 * Obtenir la moitié d'un volume
 */
export const LEVEL_4_3_DEFI_DEMI: Level = {
  id: '4-3',
  world: 'mastery',
  levelNumber: 3,
  title: 'Le Défi du Demi',
  objective: "Versé la moitié exacte entre le bécher et le verre",
  difficulty: 'hard',
  beakers: [
    {
      id: 'bouteille',
      capacity: 2,
      currentVolume: 2,
      unit: 'L',
      position: { x: 150, y: 150 },
      color: '#8b5cf6',
      isInteractive: true,
    },
    {
      id: 'becher_1l',
      capacity: 1,
      currentVolume: 0,
      unit: 'L',
      position: { x: 300, y: 150 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'verre',
      capacity: 500,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 450, y: 150 },
      color: '#10b981',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'becher_1l',
      targetVolume: 0.5,
      tolerance: 0.001,
      description: 'Le bécher de 1 L doit contenir exactement 0,5 L',
    },
    {
      type: 'exact_volume',
      targetBeakerId: 'verre',
      targetVolume: 500,
      tolerance: 1,
      description: 'Le verre doit contenir exactement 500 mL',
    },
  ],
  hints: [
    {
      text: 'Commence par diviser les 2 L entre la bouteille et le bécher',
      unlockDelay: 20,
    },
    {
      text: 'Ensuite, divise le contenu du bécher entre lui-même et le verre',
      unlockDelay: 40,
    },
    {
      text: '0,5 L = 500 mL',
      unlockDelay: 60,
    },
  ],
  estimatedTime: 4,
  starThresholds: {
    threeStar: 2,
    twoStar: 3,
    oneStar: 4,
  },
  concepts: ['division_par_2', 'demi_volume'],
  prerequisites: ['4-2'],
};

/**
 * Niveau 4-4: Mission Éco-Labo
 * Réutiliser les restes pour obtenir un volume précis
 */
export const LEVEL_4_4_MISSION_ECO: Level = {
  id: '4-4',
  world: 'mastery',
  levelNumber: 4,
  title: 'Mission Éco-Labo',
  objective: 'Réutiliser les restes pour obtenir un volume précis',
  difficulty: 'hard',
  beakers: [
    {
      id: 'reste_a',
      capacity: 400,
      currentVolume: 300,
      unit: 'mL',
      position: { x: 100, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'reste_b',
      capacity: 30,
      currentVolume: 25,
      unit: 'cL',
      position: { x: 250, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'reste_c',
      capacity: 0.3,
      currentVolume: 0.2,
      unit: 'L',
      position: { x: 400, y: 100 },
      color: '#8b5cf6',
      isInteractive: true,
    },
    {
      id: 'recipient_eco',
      capacity: 1000,
      currentVolume: 0,
      unit: 'mL',
      position: { x: 250, y: 300 },
      color: '#10b981',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'recipient_eco',
      targetVolume: 750,
      tolerance: 0.1,
      description: 'Récupère tous les restes dans le récipient recyclé',
    },
  ],
  hints: [
    {
      text: '25 cL = 250 mL et 0.2 L = 200 mL',
      unlockDelay: 30,
    },
    {
      text: '300 + 250 + 200 = 750 mL',
      unlockDelay: 70,
    },
  ],
  estimatedTime: 5,
  starThresholds: {
    threeStar: 3,
    twoStar: 4,
    oneStar: 6,
  },
  concepts: ['recyclage', 'economie', 'precision'],
  prerequisites: ['4-3'],
};

/**
 * Niveau 4-5: Le Maître des Volumes
 * Défi final : créer exactement 1.5 L
 */
export const LEVEL_4_5_MAITRE_VOLUMES: Level = {
  id: '4-5',
  world: 'mastery',
  levelNumber: 5,
  title: 'Le Maître des Volumes',
  objective: 'Défi final : créer exactement 1.5 L',
  difficulty: 'expert',
  beakers: [
    {
      id: 'source_1',
      capacity: 600,
      currentVolume: 500,
      unit: 'mL',
      position: { x: 100, y: 100 },
      color: '#3b82f6',
      isInteractive: true,
    },
    {
      id: 'source_2',
      capacity: 50,
      currentVolume: 40,
      unit: 'cL',
      position: { x: 250, y: 100 },
      color: '#10b981',
      isInteractive: true,
    },
    {
      id: 'source_3',
      capacity: 0.7,
      currentVolume: 0.6,
      unit: 'L',
      position: { x: 400, y: 100 },
      color: '#8b5cf6',
      isInteractive: true,
    },
    {
      id: 'objectif_final',
      capacity: 2,
      currentVolume: 0,
      unit: 'L',
      position: { x: 250, y: 300 },
      color: '#f59e0b',
      isInteractive: true,
    },
  ],
  successCriteria: [
    {
      type: 'exact_volume',
      targetBeakerId: 'objectif_final',
      targetVolume: 1.5,
      tolerance: 0.001,
      description: 'Combine les volumes pour obtenir exactement 1.5 L (1500 mL)',
    },
  ],
  hints: [
    {
      text: 'Convertis tout en mL : 500 + ? + ?',
      unlockDelay: 40,
    },
    {
      text: '500 mL + 400 mL + 600 mL = 1500 mL = 1.5 L',
      unlockDelay: 90,
    },
  ],
  estimatedTime: 8,
  starThresholds: {
    threeStar: 3,
    twoStar: 4,
    oneStar: 6,
  },
  concepts: ['maitrise_complete', 'conversion_totale', 'excellence'],
  prerequisites: ['4-4'],
  unlockRequirements: {
    minStars: 45,
  },
};

// =============================================================================
// WORLD CONFIGURATIONS
// =============================================================================

export const WORLD_DISCOVERY: WorldConfig = {
  id: 'discovery',
  name: 'Les Explorateurs du Millilitre',
  description: 'Découvrir les mesures de volumes en millilitres (CE1, 7-8 ans)',
  color: '#3b82f6',
  icon: '🔵',
  objectives: [
    'Découvrir la notion de millilitre',
    'Apprendre à mesurer avec précision',
    'Partager des volumes également',
    'Additionner des quantités simples',
  ],
  levelIds: ['1-1', '1-2', '1-3', '1-4', '1-5'],
};

export const WORLD_CONVERSIONS: WorldConfig = {
  id: 'conversions',
  name: 'Les Chevaliers du Centilitre',
  description: 'Découvrir la relation entre millilitres et centilitres (CE2, 8-9 ans)',
  color: '#10b981',
  icon: '🟢',
  objectives: [
    'Comprendre que 1 cL = 10 mL',
    'Pratiquer les conversions mL ↔ cL',
    'Additionner des volumes mixtes',
    'Maîtriser le centilitre',
  ],
  levelIds: ['2-1', '2-2', '2-3', '2-4', '2-5'],
};

export const WORLD_LITRES: WorldConfig = {
  id: 'litres',
  name: 'Les Aventuriers du Litre',
  description: 'Apprendre à convertir entre cL, mL et L (CM1, 9-10 ans)',
  color: '#8b5cf6',
  icon: '🟣',
  objectives: [
    'Découvrir que 1 L = 1000 mL',
    'Découvrir que 100 cL = 1 L (CONVERSION CRITIQUE!)',
    'Maîtriser le triangle des conversions',
    'Appliquer dans des situations réelles',
  ],
  levelIds: ['3-1', '3-2', '3-3', '3-4', '3-5'],
};

export const WORLD_MASTERY: WorldConfig = {
  id: 'mastery',
  name: 'Le Labo du Maître des Mesures',
  description: 'Maîtriser toutes les conversions et les appliquer (CM2, 10-11 ans)',
  color: '#f59e0b',
  icon: '🟡',
  objectives: [
    'Maîtriser toutes les conversions',
    'Travailler avec de grands volumes',
    'Résoudre des problèmes complexes',
    'Devenir Maître des Volumes',
  ],
  levelIds: ['4-1', '4-2', '4-3', '4-4', '4-5'],
};

// =============================================================================
// ALL LEVELS ARRAY
// =============================================================================

export const ALL_LEVELS: Level[] = [
  // Monde 1: Les Explorateurs du Millilitre
  LEVEL_1_1_PREMIER_BECHER,
  LEVEL_1_2_PARTAGE_EAU,
  LEVEL_1_3_TROIS_VERRES,
  LEVEL_1_4_QUI_A_PLUS,
  LEVEL_1_5_ADDITIONNONS,

  // Monde 2: Les Chevaliers du Centilitre
  LEVEL_2_1_MYSTERE_CL,
  LEVEL_2_2_COMPTER_CL,
  LEVEL_2_3_RETOUR_ML,
  LEVEL_2_4_DOUBLE_CARAFE,
  LEVEL_2_5_COCKTAIL_MAGIQUE,

  // Monde 3: Les Aventuriers du Litre
  LEVEL_3_1_DECOUVERTE_LITRE,
  LEVEL_3_2_GRANDS_RECIPIENTS, // NIVEAU CRITIQUE: 100 cL = 1 L
  LEVEL_3_3_TRIANGLE_MESURES,
  LEVEL_3_4_PARTAGE_LITRE,
  LEVEL_3_5_RECETTE_GOUTER,

  // Monde 4: Le Labo du Maître des Mesures
  LEVEL_4_1_POTION_PRECISE,
  LEVEL_4_2_AQUARIUM,
  LEVEL_4_3_DEFI_DEMI,
  LEVEL_4_4_MISSION_ECO,
  LEVEL_4_5_MAITRE_VOLUMES,
];

export const ALL_WORLDS: WorldConfig[] = [
  WORLD_DISCOVERY,
  WORLD_CONVERSIONS,
  WORLD_LITRES,
  WORLD_MASTERY,
];

// =============================================================================
// LEVEL LOOKUP MAP
// =============================================================================

export const LEVEL_MAP: Record<string, Level> = ALL_LEVELS.reduce(
  (map, level) => {
    map[level.id] = level;
    return map;
  },
  {} as Record<string, Level>
);

export const WORLD_MAP: Record<string, WorldConfig> = {
  discovery: WORLD_DISCOVERY,
  conversions: WORLD_CONVERSIONS,
  litres: WORLD_LITRES,
  mastery: WORLD_MASTERY,
};
