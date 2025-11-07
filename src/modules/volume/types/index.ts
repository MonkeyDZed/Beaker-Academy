/**
 * Volume Types - Barrel Export
 * Centralized export for all volume module type definitions
 */

export type {
  Beaker,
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
  VolumeStore,
} from './volume.types';

// Level configuration types
export type {
  Level,
  LevelProgress,
  World,
  WorldConfig,
  Difficulty,
  SuccessCriteria,
  SuccessCriteriaType,
  Hint,
  PlayerProgress,
} from './level.types';

// Re-export commonly used shared types for convenience
export type { Unit, Position, StarRating, AnimationConfig, HintUsage } from '@/shared/types/common.types';
