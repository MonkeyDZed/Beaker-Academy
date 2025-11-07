/**
 * Volume Levels - Barrel Export
 * Centralized export for all level configurations and utilities
 */

// Level configurations
export {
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
  LEVEL_3_2_GRANDS_RECIPIENTS,
  LEVEL_3_3_TRIANGLE_MESURES,
  LEVEL_3_4_PARTAGE_LITRE,
  LEVEL_3_5_RECETTE_GOUTER,

  // Monde 4: Le Labo du Maître des Mesures
  LEVEL_4_1_POTION_PRECISE,
  LEVEL_4_2_AQUARIUM,
  LEVEL_4_3_DEFI_DEMI,
  LEVEL_4_4_MISSION_ECO,
  LEVEL_4_5_MAITRE_VOLUMES,

  // World configurations
  WORLD_DISCOVERY,
  WORLD_CONVERSIONS,
  WORLD_LITRES,
  WORLD_MASTERY,

  // Collections
  ALL_LEVELS,
  ALL_WORLDS,
  LEVEL_MAP,
  WORLD_MAP,
} from './volumeLevels';

// Utilities
export {
  levelUtils,
  getLevelById,
  getWorldById,
  getLevelsByWorld,
  getLevelByWorldAndNumber,
  getNextLevel,
  getPreviousLevel,
  isLevelUnlocked,
  isWorldUnlocked,
  getUnlockedLevels,
  getCompletedLevels,
  getRecommendedLevel,
  checkSuccessCriteria,
  checkLevelComplete,
  calculateStars,
  calculateCompletionPercentage,
  calculateAverageStars,
  getWorldStatistics,
  getPerfectLevels,
  getChallengingLevels,
  createInitialPlayerProgress,
  createInitialLevelProgress,
} from './levelUtils';
