/**
 * Volume Module - Main Barrel Export
 * Educational volume learning game with beakers
 */

// =============================================================================
// COMPONENTS
// =============================================================================
export {
  Beaker,
  VolumeDisplay,
  BeakerContainer,
  PouringAnimation,
  InteractiveBeaker,
  LevelSelector,
  type PouringAnimationProps,
  type InteractiveBeakerProps,
  type LevelSelectorProps,
} from './components';

// =============================================================================
// MAIN MODULE
// =============================================================================
export { VolumeModule } from './VolumeModule';

// =============================================================================
// HOOKS
// =============================================================================
export {
  useBeakerLogic,
  usePouringAnimation,
  useDragAndDrop,
  type UseBeakerLogicReturn,
  type UsePouringAnimationReturn,
  type PouringAnimationConfig,
  type UseDragAndDropReturn,
  type DragState,
  type ClickState,
  type VisualFeedback,
} from './hooks';

// =============================================================================
// STORE
// =============================================================================
export { useVolumeStore } from "./store";

// =============================================================================
// TYPES
// =============================================================================
export type {
  // Core beaker types
  Beaker as BeakerType,
  BeakerConfig,
  GameState,
  Move,
  PouringState,
  LevelResult,
  BeakerInteraction,
  PourValidation,
  VolumeCalculation,
  TutorialStep,
  VolumeStoreState,
  VolumeStoreActions,
  // Level types
  Level,
  LevelProgress,
  World,
  WorldConfig,
  Difficulty,
  SuccessCriteria,
  SuccessCriteriaType,
  Hint,
  PlayerProgress,
  // Shared types
  Unit,
  Position,
  StarRating,
  AnimationConfig,
  HintUsage,
} from './types';

// =============================================================================
// LEVELS
// =============================================================================
export {
  // Individual levels
  LEVEL_1_FIRST_POUR,
  LEVEL_2_EQUAL_HALVES,
  LEVEL_3_EMPTY_CHALLENGE,
  LEVEL_4_FILL_TO_TOP,
  LEVEL_5_DISCOVERY_CHALLENGE,
  LEVEL_6_CENTILITER_INTRO,
  LEVEL_7_MIXED_UNITS,
  LEVEL_8_CONVERSION_CHALLENGE,
  LEVEL_9_FRACTION_FUN,
  LEVEL_10_CONVERSION_MASTER,
  LEVEL_11_LITER_INTRO,
  LEVEL_12_FULL_LITER,
  LEVEL_13_TRIPLE_UNITS,
  LEVEL_14_LITER_DIVISION,
  LEVEL_15_LITER_MASTER,
  LEVEL_16_SPEED_CHALLENGE,
  LEVEL_17_PRECISION_TEST,
  LEVEL_18_COMPLEX_NETWORK,
  LEVEL_19_PUZZLE_MASTER,
  LEVEL_20_ULTIMATE_CHALLENGE,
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
  // Level utilities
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
} from './levels';

// =============================================================================
// UTILITIES
// =============================================================================
export {
  convertVolume,
  formatVolume,
  calculatePourAmount,
  isValidPour,
  getUnitLabel,
  getUnitAbbreviation,
  canPour,
  getMaxPourAmount,
  applyPour,
} from './utils';

// =============================================================================
// MODULE METADATA
// =============================================================================
export const VOLUME_MODULE_VERSION = '1.0.0';
export const VOLUME_MODULE_NAME = 'Volume Learning Game';
