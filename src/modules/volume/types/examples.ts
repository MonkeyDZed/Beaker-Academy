/**
 * Type Usage Examples
 * Demonstrates how to use the volume module types
 * This file is for reference only and not part of the build
 */

import type {
  Beaker,
  BeakerConfig,
  Level,
  GameState,
  Move,
  PourValidation,
  LevelResult,
} from './volume.types';

import type { Unit, Position, StarRating } from '@/shared/types/common.types';

// ============================================================================
// Example 1: Creating a Beaker
// ============================================================================

const exampleBeaker: Beaker = {
  id: 'beaker-1',
  capacity: 500, // 500 mL capacity
  currentVolume: 250, // Currently has 250 mL
  unit: 'mL',
  position: { x: 100, y: 200 },
  color: '#3b82f6', // Blue liquid
  isPouring: false,
  isReceiving: false,
  isInteractive: true,
  label: 'Bécher A',
  zIndex: 1,
};

// ============================================================================
// Example 2: Level Configuration
// ============================================================================

const level1Config: Level = {
  id: 1,
  title: 'Premier Versement',
  objective: 'Verse 100mL dans le bécher vide',
  targetVolume: 100,
  targetUnit: 'mL',
  availableBeakers: [
    {
      capacity: 500,
      initialVolume: 100,
      color: '#3b82f6',
    },
    {
      capacity: 250,
      initialVolume: 0,
      color: 'transparent',
    },
  ],
  optimalMoves: 1,
  hints: [
    'Clique sur le bécher bleu contenant du liquide',
    'Puis clique sur le bécher vide pour y verser le liquide',
    'Le liquide va se transférer automatiquement',
  ],
  world: 1,
  difficulty: 'easy',
  isTutorial: true,
};

// ============================================================================
// Example 3: Game State
// ============================================================================

const initialGameState: GameState = {
  currentLevel: 1,
  beakers: [exampleBeaker],
  moves: 0,
  stars: 0,
  isCompleted: false,
  isActive: true,
  hintUsage: {
    hintsUsed: 0,
    maxHints: 3,
    lastHintIndex: -1,
  },
  startTime: Date.now(),
  moveHistory: [],
};

// ============================================================================
// Example 4: Recording a Move
// ============================================================================

const exampleMove: Move = {
  fromBeakerId: 'beaker-1',
  toBeakerId: 'beaker-2',
  amount: 100,
  timestamp: Date.now(),
  moveNumber: 1,
};

// ============================================================================
// Example 5: Validation Function
// ============================================================================

function validatePour(source: Beaker, destination: Beaker): PourValidation {
  // Check if same beaker
  if (source.id === destination.id) {
    return {
      isValid: false,
      errorMessage: 'Vous ne pouvez pas verser dans le même bécher',
      errorType: 'same_beaker',
    };
  }

  // Check if source is empty
  if (source.currentVolume === 0) {
    return {
      isValid: false,
      errorMessage: 'Le bécher source est vide',
      errorType: 'empty_source',
    };
  }

  // Check if destination is full
  if (destination.currentVolume >= destination.capacity) {
    return {
      isValid: false,
      errorMessage: 'Le bécher de destination est plein',
      errorType: 'full_destination',
    };
  }

  // Calculate maximum pourable amount
  const maxAmount = Math.min(
    source.currentVolume,
    destination.capacity - destination.currentVolume
  );

  return {
    isValid: true,
    maxAmount,
  };
}

// ============================================================================
// Example 6: Calculate Stars
// ============================================================================

function calculateStars(moves: number, optimalMoves: number): StarRating {
  if (moves === optimalMoves) {
    return 3; // Perfect performance
  }

  if (moves <= optimalMoves + 2) {
    return 2; // Good performance
  }

  return 1; // Completed but not optimal
}

// ============================================================================
// Example 7: Level Result
// ============================================================================

function createLevelResult(
  levelId: number,
  moves: number,
  optimalMoves: number,
  startTime: number,
  hintsUsed: number,
  previousBest?: number
): LevelResult {
  const endTime = Date.now();
  const timeTaken = Math.floor((endTime - startTime) / 1000); // seconds
  const stars = calculateStars(moves, optimalMoves);
  const isNewRecord = previousBest === undefined || moves < previousBest;

  return {
    levelId,
    completed: true,
    stars,
    moves,
    optimalMoves,
    timeTaken,
    hintsUsed,
    isNewRecord,
  };
}

// ============================================================================
// Example 8: Unit Conversion
// ============================================================================

function convertVolume(value: number, fromUnit: Unit, toUnit: Unit): number {
  // Convert to mL first (base unit)
  let valueInMl = value;

  if (fromUnit === 'cL') {
    valueInMl = value * 10;
  } else if (fromUnit === 'L') {
    valueInMl = value * 1000;
  }

  // Convert from mL to target unit
  if (toUnit === 'mL') {
    return valueInMl;
  } else if (toUnit === 'cL') {
    return valueInMl / 10;
  } else {
    return valueInMl / 1000;
  }
}

// Example usage:
const result1 = convertVolume(250, 'mL', 'cL'); // 25 cL
const result2 = convertVolume(1, 'L', 'mL'); // 1000 mL
const result3 = convertVolume(50, 'cL', 'L'); // 0.5 L

// ============================================================================
// Example 9: Type Guards
// ============================================================================

function isValidUnit(value: string): value is Unit {
  return ['mL', 'cL', 'L'].includes(value);
}

function isBeaker(obj: unknown): obj is Beaker {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'capacity' in obj &&
    'currentVolume' in obj
  );
}

// ============================================================================
// Example 10: Partial Updates
// ============================================================================

function updateBeaker(beaker: Beaker, updates: Partial<Beaker>): Beaker {
  return {
    ...beaker,
    ...updates,
  };
}

// Usage:
const updatedBeaker = updateBeaker(exampleBeaker, {
  currentVolume: 300,
  isPouring: true,
});

// ============================================================================
// Example 11: Creating Multiple Beakers from Config
// ============================================================================

function createBeakersFromConfigs(configs: BeakerConfig[]): Beaker[] {
  return configs.map((config, index) => ({
    id: `beaker-${index + 1}`,
    capacity: config.capacity,
    currentVolume: config.initialVolume,
    unit: 'mL' as Unit,
    position: config.position || { x: 100 + index * 150, y: 200 },
    color: config.color,
    isPouring: false,
    isReceiving: false,
    label: config.label,
    isInteractive: config.isInteractive ?? true,
  }));
}

// ============================================================================
// Example 12: Check Level Completion
// ============================================================================

function isLevelComplete(
  beakers: Beaker[],
  targetVolume: number,
  tolerance: number = 5 // ±5mL tolerance
): boolean {
  return beakers.some(
    (beaker) => Math.abs(beaker.currentVolume - targetVolume) <= tolerance
  );
}

// ============================================================================
// Example 13: Format Volume for Display
// ============================================================================

function formatVolume(value: number, unit: Unit): string {
  // Round to 1 decimal place
  const rounded = Math.round(value * 10) / 10;

  return `${rounded} ${unit}`;
}

// Usage:
const display1 = formatVolume(250, 'mL'); // "250 mL"
const display2 = formatVolume(25, 'cL'); // "25 cL"
const display3 = formatVolume(0.25, 'L'); // "0.3 L"

// ============================================================================
// Example 14: Calculate Progress Percentage
// ============================================================================

function calculateProgress(
  currentVolume: number,
  targetVolume: number
): number {
  if (targetVolume === 0) return 0;

  const progress = (currentVolume / targetVolume) * 100;
  return Math.min(100, Math.max(0, progress));
}

// ============================================================================
// Example 15: Type-Safe Store Actions Pattern
// ============================================================================

// This is how you would type Zustand actions
type VolumeStoreActions = {
  pourLiquid: (sourceId: string, destId: string) => Promise<void>;
  resetLevel: () => void;
  updateBeaker: (beakerId: string, updates: Partial<Beaker>) => void;
  calculateStars: (moves: number, optimal: number) => StarRating;
};

// Implementation example (in actual store file):
const storeActions: VolumeStoreActions = {
  pourLiquid: async (sourceId, destId) => {
    // Implementation with full type safety
    console.log(`Pouring from ${sourceId} to ${destId}`);
  },

  resetLevel: () => {
    // Reset implementation
  },

  updateBeaker: (beakerId, updates) => {
    // Update implementation
  },

  calculateStars: (moves, optimal) => {
    if (moves === optimal) return 3;
    if (moves <= optimal + 2) return 2;
    return 1;
  },
};

// ============================================================================
// Export examples for reference
// ============================================================================

export {
  exampleBeaker,
  level1Config,
  initialGameState,
  validatePour,
  calculateStars,
  convertVolume,
  isValidUnit,
  isBeaker,
  updateBeaker,
  createBeakersFromConfigs,
  isLevelComplete,
  formatVolume,
  calculateProgress,
};
