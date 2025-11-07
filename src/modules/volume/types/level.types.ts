/**
 * Level Type Definitions
 * Educational level configuration for volume learning progression
 */

import type { Beaker } from './volume.types';

/**
 * Educational worlds representing learning progression
 */
export type World = 'discovery' | 'conversions' | 'litres' | 'mastery';

/**
 * Difficulty level
 */
export type Difficulty = 'beginner' | 'easy' | 'medium' | 'hard' | 'expert';

/**
 * Success criteria type
 */
export type SuccessCriteriaType =
  | 'exact_volume'      // Achieve exact volume in target beaker
  | 'range_volume'      // Achieve volume within a range
  | 'empty_source'      // Empty specific beaker(s)
  | 'fill_target'       // Fill target beaker to capacity
  | 'equal_volumes'     // Make multiple beakers have equal volumes
  | 'minimum_pours'     // Complete in minimum number of pours
  | 'unit_conversion';  // Demonstrate understanding of unit conversions

/**
 * Success criteria definition
 */
export interface SuccessCriteria {
  /** Type of success criteria */
  type: SuccessCriteriaType;

  /** Target beaker ID (if applicable) */
  targetBeakerId?: string;

  /** Target volume (if applicable) */
  targetVolume?: number;

  /** Minimum volume (for range checks) */
  minVolume?: number;

  /** Maximum volume (for range checks) */
  maxVolume?: number;

  /** Multiple target beaker IDs (for equal_volumes) */
  targetBeakerIds?: string[];

  /** Maximum allowed pours (for minimum_pours) */
  maxPours?: number;

  /** Tolerance for volume comparisons (default: 0.1 mL) */
  tolerance?: number;

  /** Description of the goal */
  description: string;
}

/**
 * Hint for helping students
 */
export interface Hint {
  /** Hint text */
  text: string;

  /** Unlock delay in seconds (0 = immediate) */
  unlockDelay: number;

  /** Cost in attempts before hint unlocks (0 = free) */
  cost?: number;
}

/**
 * Level configuration
 */
export interface Level {
  /** Unique level identifier */
  id: string;

  /** World this level belongs to */
  world: World;

  /** Level number within world (1-5) */
  levelNumber: number;

  /** Display title */
  title: string;

  /** Educational objective description */
  objective: string;

  /** Difficulty rating */
  difficulty: Difficulty;

  /** Initial beaker configuration */
  beakers: Omit<Beaker, 'isPouring' | 'isReceiving'>[];

  /** Success criteria (can have multiple) */
  successCriteria: SuccessCriteria[];

  /** Hints for students */
  hints: Hint[];

  /** Estimated completion time in minutes */
  estimatedTime: number;

  /** Star rating thresholds (1-3 stars based on pours) */
  starThresholds: {
    /** Pours for 3 stars (optimal) */
    threeStar: number;
    /** Pours for 2 stars (good) */
    twoStar: number;
    /** Pours for 1 star (completed) */
    oneStar: number;
  };

  /** Educational concepts introduced */
  concepts: string[];

  /** Prerequisites (level IDs that must be completed) */
  prerequisites?: string[];

  /** Unlock requirements (optional) */
  unlockRequirements?: {
    /** Minimum stars needed in previous levels */
    minStars?: number;
    /** Specific level that must be completed */
    requiredLevel?: string;
  };
}

/**
 * World configuration
 */
export interface WorldConfig {
  /** World identifier */
  id: World;

  /** Display name */
  name: string;

  /** Description of educational focus */
  description: string;

  /** Color theme for UI */
  color: string;

  /** Icon or emoji */
  icon: string;

  /** Educational objectives for this world */
  objectives: string[];

  /** Levels in this world */
  levelIds: string[];
}

/**
 * Player progress for a level
 */
export interface LevelProgress {
  /** Level ID */
  levelId: string;

  /** Completion status */
  completed: boolean;

  /** Stars earned (0-3) */
  stars: number;

  /** Number of attempts */
  attempts: number;

  /** Best pour count */
  bestPourCount?: number;

  /** Completion time in seconds */
  completionTime?: number;

  /** Timestamp of first attempt */
  firstAttemptAt?: Date;

  /** Timestamp of completion */
  completedAt?: Date;

  /** Unlocked hints */
  unlockedHints: number[];
}

/**
 * Overall player progress
 */
export interface PlayerProgress {
  /** Current world */
  currentWorld: World;

  /** Current level ID */
  currentLevelId: string;

  /** Total stars earned */
  totalStars: number;

  /** Levels completed */
  completedLevels: number;

  /** Level progress map */
  levels: Record<string, LevelProgress>;

  /** Unlocked worlds */
  unlockedWorlds: World[];
}
