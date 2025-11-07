/**
 * Common Types for Beaker Academy
 * Shared type definitions used across multiple modules
 */

/**
 * Volume measurement units
 * - mL: Milliliters (1 mL = 0.001 L)
 * - cL: Centiliters (1 cL = 0.01 L = 10 mL)
 * - L: Liters (base unit)
 */
export type Unit = 'mL' | 'cL' | 'L';

/**
 * Position coordinates for element placement
 * @property x - Horizontal position in pixels
 * @property y - Vertical position in pixels
 */
export interface Position {
  x: number;
  y: number;
}

/**
 * Difficulty levels for gameplay
 */
export type Difficulty = 'easy' | 'normal' | 'hard';

/**
 * Supported languages for the application
 */
export type Language = 'fr' | 'en' | 'ar';

/**
 * Star rating (1-3 stars based on performance)
 */
export type StarRating = 1 | 2 | 3;

/**
 * Available learning modules
 */
export type ModuleType = 'volume' | 'length' | 'weight';

/**
 * User preferences stored in localStorage
 */
export interface UserPreferences {
  /** Enable/disable sound effects */
  soundEnabled: boolean;

  /** Selected language */
  language: Language;

  /** Game difficulty setting */
  difficulty: Difficulty;

  /** Volume level (0-1) */
  volume: number;
}

/**
 * Progress tracking for a specific module
 */
export interface ModuleProgress {
  /** List of completed level IDs */
  completedLevels: number[];

  /** Total stars earned across all levels */
  totalStars: number;

  /** Current active level */
  currentLevel: number;

  /** Stars earned per level (levelId -> stars) */
  starsPerLevel: Record<number, StarRating>;

  /** Best performance (minimum moves) per level */
  bestPerformance: Record<number, number>;

  /** Timestamp of last play */
  lastPlayedAt?: string;
}

/**
 * Achievement/Badge system (future feature)
 */
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

/**
 * Animation timing configuration
 */
export interface AnimationConfig {
  /** Duration in milliseconds */
  duration: number;

  /** Easing function name */
  easing: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'elastic' | 'bounce';

  /** Delay before animation starts (ms) */
  delay?: number;
}

/**
 * Color configuration for visual elements
 */
export interface ColorConfig {
  /** Primary color (hex or rgb) */
  primary: string;

  /** Secondary color */
  secondary?: string;

  /** Opacity (0-1) */
  opacity?: number;
}

/**
 * Sound effect types
 */
export type SoundEffect = 'pour' | 'success' | 'error' | 'star' | 'click' | 'hint';

/**
 * Error types for user feedback
 */
export type ErrorType = 'invalid_pour' | 'max_capacity' | 'empty_source' | 'same_beaker';

/**
 * Hint usage tracking
 */
export interface HintUsage {
  /** Number of hints used in current level */
  hintsUsed: number;

  /** Maximum hints available */
  maxHints: number;

  /** Index of last hint shown (0-based) */
  lastHintIndex: number;
}

/**
 * Generic result type for operations
 */
export type Result<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };

/**
 * Utility type for optional properties
 */
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Utility type for required properties
 */
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;
