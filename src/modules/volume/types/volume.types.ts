/**
 * Volume Module Types
 * Type definitions specific to the volume learning module
 */

import type { Unit, Position, StarRating, AnimationConfig, HintUsage } from '@/shared/types/common.types';

/**
 * Beaker component state and properties
 * Represents a single beaker container with its current state
 */
export interface Beaker {
  /** Unique identifier for the beaker */
  id: string;

  /** Maximum capacity in milliliters */
  capacity: number;

  /** Current volume of liquid in milliliters */
  currentVolume: number;

  /** Preferred unit for display */
  unit: Unit;

  /** Position coordinates for rendering */
  position: Position;

  /** Liquid color (hex, rgb, or named color) */
  color: string;

  /** Whether beaker is currently pouring liquid */
  isPouring: boolean;

  /** Whether beaker is currently receiving liquid */
  isReceiving: boolean;

  /** Optional label for the beaker */
  label?: string;

  /** Whether beaker is interactive (can be dragged) */
  isInteractive: boolean;

  /** Z-index for stacking order */
  zIndex?: number;
}

/**
 * Configuration for creating a beaker in a level
 * Simplified version used in level definitions
 */
export interface BeakerConfig {
  /** Maximum capacity in milliliters */
  capacity: number;

  /** Initial volume when level starts (in mL) */
  initialVolume: number;

  /** Liquid color */
  color: string;

  /** Optional fixed position */
  position?: Position;

  /** Optional label */
  label?: string;

  /** Whether beaker can be interacted with (default: true) */
  isInteractive?: boolean;
}

/**
 * Level configuration and objectives
 * Defines a single learning level
 */
export interface Level {
  /** Unique level identifier (1-20) */
  id: number;

  /** Short level title */
  title: string;

  /** Detailed objective description */
  objective: string;

  /** Target volume to achieve (in base unit) */
  targetVolume: number;

  /** Unit for displaying target */
  targetUnit: Unit;

  /** Beakers available in this level */
  availableBeakers: BeakerConfig[];

  /** Optimal number of moves to complete level */
  optimalMoves: number;

  /** Maximum moves allowed (optional, for hard mode) */
  maxMoves?: number;

  /** Hints available for this level (max 3) */
  hints: string[];

  /** World/category this level belongs to (1-4) */
  world: number;

  /** Level difficulty */
  difficulty: 'easy' | 'medium' | 'hard';

  /** Whether this is a tutorial level */
  isTutorial?: boolean;

  /** Required completion percentage for previous levels */
  unlockRequirement?: number;
}

/**
 * Current game state for active level
 */
export interface GameState {
  /** Current level being played */
  currentLevel: number;

  /** Array of beaker instances */
  beakers: Beaker[];

  /** Number of moves made */
  moves: number;

  /** Stars earned (0-3, calculated on completion) */
  stars: StarRating | 0;

  /** Whether level is completed */
  isCompleted: boolean;

  /** Whether level is currently active */
  isActive: boolean;

  /** Hint usage tracking */
  hintUsage: HintUsage;

  /** Start time of current attempt */
  startTime: number;

  /** End time when level completed */
  endTime?: number;

  /** History of moves for undo functionality */
  moveHistory: Move[];
}

/**
 * Single move/action in the game
 */
export interface Move {
  /** Source beaker ID */
  fromBeakerId: string;

  /** Destination beaker ID */
  toBeakerId: string;

  /** Amount transferred (in mL) */
  amount: number;

  /** Timestamp of move */
  timestamp: number;

  /** Move number in sequence */
  moveNumber: number;
}

/**
 * Pouring animation state
 */
export interface PouringState {
  /** Whether pouring is active */
  isActive: boolean;

  /** Source beaker ID */
  sourceId: string | null;

  /** Destination beaker ID */
  destinationId: string | null;

  /** Amount being poured (mL) */
  amount: number;

  /** Progress percentage (0-1) */
  progress: number;

  /** Animation configuration */
  animation: AnimationConfig;
}

/**
 * Level completion result
 */
export interface LevelResult {
  /** Level ID */
  levelId: number;

  /** Whether level was completed */
  completed: boolean;

  /** Stars earned (1-3) */
  stars: StarRating;

  /** Total moves made */
  moves: number;

  /** Optimal moves for this level */
  optimalMoves: number;

  /** Time taken in seconds */
  timeTaken: number;

  /** Hints used */
  hintsUsed: number;

  /** Whether this is a new best performance */
  isNewRecord: boolean;
}

/**
 * Beaker interaction event
 */
export interface BeakerInteraction {
  /** Type of interaction */
  type: 'click' | 'drag' | 'hover' | 'drop';

  /** Beaker ID */
  beakerId: string;

  /** Optional target beaker ID (for drag/drop) */
  targetBeakerId?: string;

  /** Mouse/touch position */
  position: Position;

  /** Timestamp */
  timestamp: number;
}

/**
 * Validation result for pour operation
 */
export interface PourValidation {
  /** Whether pour is valid */
  isValid: boolean;

  /** Error message if invalid */
  errorMessage?: string;

  /** Error type for specific handling */
  errorType?:
    | 'empty_source'
    | 'full_destination'
    | 'same_beaker'
    | 'invalid_beaker'
    | 'beaker_not_found'
    | 'not_interactive'
    | 'game_inactive'
    | 'animation_conflict'
    | 'runtime_error';

  /** Maximum amount that can be poured */
  maxAmount?: number;
}

/**
 * Volume calculation result
 */
export interface VolumeCalculation {
  /** Calculated amount */
  amount: number;

  /** Unit of the result */
  unit: Unit;

  /** Whether calculation resulted in overflow */
  hasOverflow: boolean;

  /** Remaining capacity if applicable */
  remainingCapacity?: number;
}

/**
 * Level progress snapshot
 */
export interface LevelProgress {
  /** Level ID */
  levelId: number;

  /** Current state of beakers */
  beakersState: Beaker[];

  /** Moves made so far */
  movesMade: number;

  /** Progress percentage toward goal (0-100) */
  progressPercentage: number;

  /** Whether player is close to goal (within tolerance) */
  isCloseToGoal: boolean;

  /** Distance from goal in mL */
  distanceFromGoal: number;
}

/**
 * Tutorial step for guided learning
 */
export interface TutorialStep {
  /** Step number */
  step: number;

  /** Instruction text */
  instruction: string;

  /** Which beaker(s) to highlight */
  highlightBeakers?: string[];

  /** Expected action */
  expectedAction: 'pour' | 'select' | 'observe';

  /** Whether step is completed */
  isCompleted: boolean;
}

/**
 * World/Chapter information
 */
export interface World {
  /** World number (1-4) */
  id: number;

  /** World title */
  title: string;

  /** World description */
  description: string;

  /** Range of levels in this world */
  levelRange: [number, number];

  /** Learning objectives */
  objectives: string[];

  /** Color theme for this world */
  theme: {
    primary: string;
    secondary: string;
    accent: string;
  };

  /** Whether world is unlocked */
  isUnlocked: boolean;

  /** Icon/emoji for world */
  icon: string;
}

/**
 * Store state for volume module (Zustand)
 */
export interface VolumeStoreState {
  /** Current game state */
  gameState: GameState;

  /** Current level configuration */
  currentLevel: Level | null;

  /** Pouring animation state */
  pouringState: PouringState;

  /** Whether audio is enabled */
  audioEnabled: boolean;

  /** Whether animations are enabled */
  animationsEnabled: boolean;
}

/**
 * Store actions for volume module
 */
export interface VolumeStoreActions {
  /** Initialize a level */
  initLevel: (levelId: number) => void;

  /** Load level configuration and beakers */
  loadLevel: (level: any) => void;

  /** Pour liquid from one beaker to another */
  pourLiquid: (sourceId: string, destId: string) => Promise<void>;

  /** Update a beaker's state */
  updateBeaker: (beakerId: string, updates: Partial<Beaker>) => void;

  /** Reset current level to initial state */
  resetLevel: () => void;

  /** Complete current level */
  completeLevel: () => LevelResult;

  /** Undo last move */
  undoMove: () => void;

  /** Request a hint */
  requestHint: () => string | null;

  /** Toggle audio */
  toggleAudio: () => void;

  /** Toggle animations */
  toggleAnimations: () => void;

  /** Calculate stars based on moves */
  calculateStars: (moves: number, optimalMoves: number) => StarRating;
}

/**
 * Complete volume store type
 */
export type VolumeStore = VolumeStoreState & VolumeStoreActions;
