/**
 * Volume Module Store
 * Manages game state for the volume learning module
 * Handles beaker operations, move tracking, and level completion
 */

import { create } from 'zustand';
import type {
  Beaker,
  GameState,
  Move,
  PouringState,
  LevelResult,
  PourValidation,
  VolumeStore,
} from '@/modules/volume/types';
import type { StarRating, Unit } from '@/shared/types';
// Note: Level type is used in VolumeStore interface definition

/**
 * Initial pouring state
 */
const initialPouringState: PouringState = {
  isActive: false,
  sourceId: null,
  destinationId: null,
  amount: 0,
  progress: 0,
  animation: {
    duration: 1000,
    easing: 'easeInOut',
  },
};

/**
 * Initial game state
 */
const initialGameState: GameState = {
  currentLevel: 1,
  beakers: [],
  moves: 0,
  stars: 0,
  isCompleted: false,
  isActive: false,
  hintUsage: {
    hintsUsed: 0,
    maxHints: 3,
    lastHintIndex: -1,
  },
  startTime: Date.now(),
  moveHistory: [],
};

/**
 * Volume Store Implementation
 */
export const useVolumeStore = create<VolumeStore>((set, get) => ({
  // ==========================================================================
  // State
  // ==========================================================================

  gameState: initialGameState,
  currentLevel: null,
  pouringState: initialPouringState,
  audioEnabled: true,
  animationsEnabled: true,

  // ==========================================================================
  // Level Management
  // ==========================================================================

  initLevel: (levelId: number) => {
    const startTime = Date.now();

    set({
      gameState: {
        ...initialGameState,
        currentLevel: levelId,
        startTime,
        isActive: true,
        beakers: [], // Will be set by loadLevel
        hintUsage: {
          hintsUsed: 0,
          maxHints: 3,
          lastHintIndex: -1,
        },
      },
      currentLevel: null,
    });
  },

  loadLevel: (level: any) => {
    // Convert level beakers to game beakers
    const gameBeakers = level.beakers.map((beakerConfig: any) => ({
      ...beakerConfig,
      isPouring: false,
      isReceiving: false,
      zIndex: 1,
    }));

    console.log('🔧 Loading level:', level.id, 'with', gameBeakers.length, 'beakers');
    console.log('📦 Beakers:', gameBeakers);
    console.log('🎯 Beaker interactive states:', gameBeakers.map((b: any) => ({ id: b.id, isInteractive: b.isInteractive })));

    set((state) => ({
      gameState: {
        ...state.gameState,
        beakers: gameBeakers,
        isActive: true,
      },
      currentLevel: level,
    }));
  },

  // ==========================================================================
  // Beaker Operations
  // ==========================================================================

  updateBeaker: (beakerId: string, updates: Partial<Beaker>) =>
    set((state) => ({
      gameState: {
        ...state.gameState,
        beakers: state.gameState.beakers.map((beaker) =>
          beaker.id === beakerId ? { ...beaker, ...updates } : beaker
        ),
      },
    })),

  pourLiquid: async (sourceId: string, destId: string) => {
    const state = get();
    const { beakers } = state.gameState;

    // Find source and destination beakers
    const source = beakers.find((b) => b.id === sourceId);
    const dest = beakers.find((b) => b.id === destId);

    if (!source || !dest) {
      console.error('Invalid beaker IDs');
      return;
    }

    // Validate the pour
    const validation = validatePour(source, dest);
    if (!validation.isValid) {
      console.error('Invalid pour:', validation.errorMessage);
      return;
    }

    const amount = validation.maxAmount!;

    // Calculate animation duration based on amount (100mL = 1 second)
    const duration = (amount / 100) * 1000;

    // Set pouring state
    set({
      pouringState: {
        isActive: true,
        sourceId,
        destinationId: destId,
        amount,
        progress: 0,
        animation: {
          duration,
          easing: 'easeInOut',
        },
      },
    });

    // Mark beakers as pouring/receiving
    get().updateBeaker(sourceId, { isPouring: true });
    get().updateBeaker(destId, { isReceiving: true });

    // Simulate animation with progress updates
    await new Promise<void>((resolve) => {
      const startTime = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        set((state) => ({
          pouringState: {
            ...state.pouringState,
            progress,
          },
        }));

        if (progress >= 1) {
          clearInterval(interval);
          resolve();
        }
      }, 16); // ~60fps
    });

    // Update beaker volumes
    // Note: amount is in source unit, need to convert for destination
    const amountInDestUnit = convertVolume(amount, source.unit, dest.unit);

    get().updateBeaker(sourceId, {
      currentVolume: source.currentVolume - amount,
      isPouring: false,
    });

    get().updateBeaker(destId, {
      currentVolume: dest.currentVolume + amountInDestUnit,
      isReceiving: false,
    });

    // Record the move
    const move: Move = {
      fromBeakerId: sourceId,
      toBeakerId: destId,
      amount,
      timestamp: Date.now(),
      moveNumber: state.gameState.moves + 1,
    };

    // Update game state
    set((state) => ({
      gameState: {
        ...state.gameState,
        moves: state.gameState.moves + 1,
        moveHistory: [...state.gameState.moveHistory, move],
      },
      pouringState: initialPouringState,
    }));

    // Check if level is complete
    // (In real implementation, would check against target volume from currentLevel)
  },

  // ==========================================================================
  // Level Control
  // ==========================================================================

  resetLevel: () =>
    set((state) => {
      // In real implementation, would reload beakers from currentLevel config
      return {
        gameState: {
          ...initialGameState,
          currentLevel: state.gameState.currentLevel,
          startTime: Date.now(),
          isActive: true,
          // Beakers would be reset to initial configuration
          beakers: state.gameState.beakers.map((beaker) => ({
            ...beaker,
            currentVolume: 0, // Would be set from level config
            isPouring: false,
            isReceiving: false,
          })),
        },
      };
    }),

  completeLevel: (): LevelResult => {
    const state = get();
    const { gameState, currentLevel } = state;

    if (!currentLevel) {
      throw new Error('No level loaded');
    }

    const endTime = Date.now();
    const timeTaken = Math.floor((endTime - gameState.startTime) / 1000);
    const stars = state.calculateStars(gameState.moves, currentLevel.optimalMoves);

    // Mark as completed
    set((state) => ({
      gameState: {
        ...state.gameState,
        isCompleted: true,
        isActive: false,
        stars,
        endTime,
      },
    }));

    const result: LevelResult = {
      levelId: currentLevel.id,
      completed: true,
      stars,
      moves: gameState.moves,
      optimalMoves: currentLevel.optimalMoves,
      timeTaken,
      hintsUsed: gameState.hintUsage.hintsUsed,
      isNewRecord: false, // Would be determined by comparing with progressStore
    };

    return result;
  },

  undoMove: () =>
    set((state) => {
      const { moveHistory } = state.gameState;

      if (moveHistory.length === 0) {
        return state; // No moves to undo
      }

      const lastMove = moveHistory[moveHistory.length - 1];
      const { fromBeakerId, toBeakerId, amount } = lastMove;

      // Reverse the move
      const updatedBeakers = state.gameState.beakers.map((beaker) => {
        if (beaker.id === fromBeakerId) {
          return {
            ...beaker,
            currentVolume: beaker.currentVolume + amount,
          };
        }
        if (beaker.id === toBeakerId) {
          return {
            ...beaker,
            currentVolume: beaker.currentVolume - amount,
          };
        }
        return beaker;
      });

      return {
        gameState: {
          ...state.gameState,
          beakers: updatedBeakers,
          moves: state.gameState.moves - 1,
          moveHistory: moveHistory.slice(0, -1),
        },
      };
    }),

  requestHint: (): string | null => {
    const state = get();
    const { currentLevel, gameState } = state;

    if (!currentLevel) {
      return null;
    }

    const { hintUsage } = gameState;

    // Check if hints are exhausted
    if (hintUsage.hintsUsed >= hintUsage.maxHints) {
      return null;
    }

    // Get next hint
    const nextHintIndex = hintUsage.lastHintIndex + 1;
    if (nextHintIndex >= currentLevel.hints.length) {
      return null;
    }

    const hint = currentLevel.hints[nextHintIndex];

    // Update hint usage
    set((state) => ({
      gameState: {
        ...state.gameState,
        hintUsage: {
          ...state.gameState.hintUsage,
          hintsUsed: state.gameState.hintUsage.hintsUsed + 1,
          lastHintIndex: nextHintIndex,
        },
      },
    }));

    return hint;
  },

  // ==========================================================================
  // Settings
  // ==========================================================================

  toggleAudio: () =>
    set((state) => ({
      audioEnabled: !state.audioEnabled,
    })),

  toggleAnimations: () =>
    set((state) => ({
      animationsEnabled: !state.animationsEnabled,
    })),

  // ==========================================================================
  // Calculations
  // ==========================================================================

  calculateStars: (moves: number, optimalMoves: number): StarRating => {
    if (moves === optimalMoves) {
      return 3; // Perfect!
    }

    if (moves <= optimalMoves + 2) {
      return 2; // Good
    }

    return 1; // Completed
  },
}));

/**
 * Helper Functions
 */

/**
 * Validate if a pour operation is allowed
 */
function validatePour(source: Beaker, dest: Beaker): PourValidation {
  // Check if same beaker
  if (source.id === dest.id) {
    return {
      isValid: false,
      errorMessage: 'Cannot pour into same beaker',
      errorType: 'same_beaker',
    };
  }

  // Check if source is empty
  if (source.currentVolume === 0) {
    return {
      isValid: false,
      errorMessage: 'Source beaker is empty',
      errorType: 'empty_source',
    };
  }

  // Check if destination is full
  if (dest.currentVolume >= dest.capacity) {
    return {
      isValid: false,
      errorMessage: 'Destination beaker is full',
      errorType: 'full_destination',
    };
  }

  // Convert volumes to destination unit for comparison
  // This ensures proper visual proportions when pouring between different units
  const sourceVolumeInDestUnit = convertVolume(source.currentVolume, source.unit, dest.unit);
  const destAvailableSpace = dest.capacity - dest.currentVolume;

  // Calculate maximum amount that can be poured (in destination unit)
  const maxAmountInDestUnit = Math.min(sourceVolumeInDestUnit, destAvailableSpace);

  // Convert back to source unit for the actual pour amount
  const maxAmount = convertVolume(maxAmountInDestUnit, dest.unit, source.unit);

  return {
    isValid: true,
    maxAmount,
  };
}

/**
 * Calculate amount that can be poured (in source unit)
 */
export function calculatePourAmount(source: Beaker, dest: Beaker): number {
  // Convert source volume to destination unit
  const sourceVolumeInDestUnit = convertVolume(source.currentVolume, source.unit, dest.unit);
  const destAvailableSpace = dest.capacity - dest.currentVolume;

  // Calculate max amount in destination unit
  const maxAmountInDestUnit = Math.min(sourceVolumeInDestUnit, destAvailableSpace);

  // Convert back to source unit
  return convertVolume(maxAmountInDestUnit, dest.unit, source.unit);
}

/**
 * Check if level is complete
 */
export function isLevelComplete(
  beakers: Beaker[],
  targetVolume: number,
  tolerance: number = 5
): boolean {
  return beakers.some(
    (beaker) => Math.abs(beaker.currentVolume - targetVolume) <= tolerance
  );
}

/**
 * Convert volume between units
 */
export function convertVolume(
  value: number,
  fromUnit: Unit,
  toUnit: Unit
): number {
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

/**
 * Format volume for display
 */
export function formatVolume(value: number, unit: Unit): string {
  const rounded = Math.round(value * 10) / 10;
  return `${rounded} ${unit}`;
}

/**
 * Selectors for optimized re-renders
 */
export const volumeSelectors = {
  /** Get game state */
  gameState: (state: VolumeStore) => state.gameState,

  /** Get beakers */
  beakers: (state: VolumeStore) => state.gameState.beakers,

  /** Get moves count */
  moves: (state: VolumeStore) => state.gameState.moves,

  /** Get stars */
  stars: (state: VolumeStore) => state.gameState.stars,

  /** Get completion status */
  isCompleted: (state: VolumeStore) => state.gameState.isCompleted,

  /** Get active status */
  isActive: (state: VolumeStore) => state.gameState.isActive,

  /** Get pouring state */
  pouringState: (state: VolumeStore) => state.pouringState,

  /** Get current level */
  currentLevel: (state: VolumeStore) => state.currentLevel,

  /** Get audio enabled */
  audioEnabled: (state: VolumeStore) => state.audioEnabled,

  /** Get animations enabled */
  animationsEnabled: (state: VolumeStore) => state.animationsEnabled,

  /** Get hint usage */
  hintUsage: (state: VolumeStore) => state.gameState.hintUsage,
};
