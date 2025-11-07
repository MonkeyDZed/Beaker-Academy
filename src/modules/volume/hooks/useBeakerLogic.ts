/**
 * useBeakerLogic Hook
 * React hook for managing beaker pouring logic and validation
 * Wraps volumeStore with React-specific conveniences and error handling
 */

import { useCallback, useMemo, useState } from 'react';
import { useVolumeStore, volumeSelectors } from '@/modules/volume/store/volumeStore';
import { calculatePourAmount } from '@/modules/volume/utils';
import { useSound } from '@/shared/hooks';
import type { Beaker, PourValidation, PouringState } from '@/modules/volume/types';

/**
 * Return type for useBeakerLogic hook
 */
export interface UseBeakerLogicReturn {
  // Actions
  handlePour: (sourceId: string, destId: string) => Promise<void>;
  validatePourOperation: (sourceId: string, destId: string) => PourValidation;

  // State
  isPouringActive: boolean;
  pouringState: PouringState;
  beakers: Beaker[];
  isGameActive: boolean;

  // Utilities
  canPour: (sourceId: string, destId: string) => boolean;
  getPourAmount: (sourceId: string, destId: string) => number;

  // Error handling
  lastError: PourValidation | null;
  clearError: () => void;
}

/**
 * Custom hook for beaker pouring logic
 * Provides validation, error handling, and convenient interface for components
 *
 * @returns Object with pour actions, validation, and state
 *
 * @example
 * ```tsx
 * function BeakerComponent() {
 *   const { handlePour, canPour, isPouringActive } = useBeakerLogic();
 *
 *   const onBeakerClick = (id: string) => {
 *     if (canPour(selectedId, id)) {
 *       handlePour(selectedId, id);
 *     }
 *   };
 * }
 * ```
 */
export function useBeakerLogic(): UseBeakerLogicReturn {
  // ==========================================================================
  // Local State
  // ==========================================================================

  const [lastError, setLastError] = useState<PourValidation | null>(null);

  // ==========================================================================
  // Sound System
  // ==========================================================================

  const { playSound } = useSound();

  // ==========================================================================
  // Store State (with optimized selectors)
  // ==========================================================================

  const beakers = useVolumeStore(volumeSelectors.beakers);
  const pouringState = useVolumeStore(volumeSelectors.pouringState);
  const isGameActive = useVolumeStore(volumeSelectors.isActive);
  const pourLiquidAction = useVolumeStore((state) => state.pourLiquid);

  // ==========================================================================
  // Computed State
  // ==========================================================================

  const isPouringActive = pouringState.isActive;

  // ==========================================================================
  // Helper Functions
  // ==========================================================================

  /**
   * Find beaker by ID
   */
  const findBeaker = useCallback(
    (beakerId: string): Beaker | undefined => {
      return beakers.find((b) => b.id === beakerId);
    },
    [beakers]
  );

  // ==========================================================================
  // Validation Logic
  // ==========================================================================

  /**
   * Comprehensive validation for pour operation
   * Extends store validation with additional checks
   */
  const validatePourOperation = useCallback(
    (sourceId: string, destId: string): PourValidation => {
      // Check if game is active
      if (!isGameActive) {
        return {
          isValid: false,
          errorMessage: 'Game is not active',
          errorType: 'game_inactive',
        };
      }

      // Check if already pouring
      if (isPouringActive) {
        return {
          isValid: false,
          errorMessage: 'Pour already in progress',
          errorType: 'animation_conflict',
        };
      }

      // Find beakers
      const source = findBeaker(sourceId);
      const dest = findBeaker(destId);

      // Check beaker existence
      if (!source) {
        return {
          isValid: false,
          errorMessage: 'Source beaker not found',
          errorType: 'beaker_not_found',
        };
      }

      if (!dest) {
        return {
          isValid: false,
          errorMessage: 'Destination beaker not found',
          errorType: 'beaker_not_found',
        };
      }

      // Check if same beaker
      if (source.id === dest.id) {
        return {
          isValid: false,
          errorMessage: 'Cannot pour into same beaker',
          errorType: 'same_beaker',
        };
      }

      // Check interactive state
      if (!source.isInteractive || !dest.isInteractive) {
        return {
          isValid: false,
          errorMessage: 'Beaker is not interactive',
          errorType: 'not_interactive',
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

      // Calculate maximum amount
      const maxAmount = Math.min(
        source.currentVolume,
        dest.capacity - dest.currentVolume
      );

      // Valid pour operation
      return {
        isValid: true,
        maxAmount,
      };
    },
    [beakers, isGameActive, isPouringActive, findBeaker]
  );

  // ==========================================================================
  // Actions
  // ==========================================================================

  /**
   * Handle pour operation with validation and error handling
   */
  const handlePour = useCallback(
    async (sourceId: string, destId: string): Promise<void> => {
      // Clear previous error
      setLastError(null);

      // Validate operation
      const validation = validatePourOperation(sourceId, destId);

      if (!validation.isValid) {
        setLastError(validation);
        console.warn('[useBeakerLogic] Pour validation failed:', validation);
        return;
      }

      // Execute pour action from store
      try {
        await pourLiquidAction(sourceId, destId);
        // Play pour sound on successful pour
        playSound('pour');
      } catch (error) {
        const errorValidation: PourValidation = {
          isValid: false,
          errorType: 'runtime_error',
          errorMessage: error instanceof Error ? error.message : 'Unknown error occurred',
        };
        setLastError(errorValidation);
        console.error('[useBeakerLogic] Pour execution failed:', error);
        // Play error sound on failed pour
        playSound('error');
      }
    },
    [validatePourOperation, pourLiquidAction, playSound]
  );

  /**
   * Clear error state
   */
  const clearError = useCallback(() => {
    setLastError(null);
  }, []);

  // ==========================================================================
  // Utility Functions
  // ==========================================================================

  /**
   * Check if pour is possible (simple boolean check)
   */
  const canPour = useCallback(
    (sourceId: string, destId: string): boolean => {
      const validation = validatePourOperation(sourceId, destId);
      return validation.isValid;
    },
    [validatePourOperation]
  );

  /**
   * Get the amount that would be poured
   */
  const getPourAmount = useCallback(
    (sourceId: string, destId: string): number => {
      const source = findBeaker(sourceId);
      const dest = findBeaker(destId);

      if (!source || !dest) {
        return 0;
      }

      return calculatePourAmount(source, dest);
    },
    [beakers, findBeaker]
  );

  // ==========================================================================
  // Return Hook Interface
  // ==========================================================================

  return useMemo(
    () => ({
      // Actions
      handlePour,
      validatePourOperation,

      // State
      isPouringActive,
      pouringState,
      beakers,
      isGameActive,

      // Utilities
      canPour,
      getPourAmount,

      // Error handling
      lastError,
      clearError,
    }),
    [
      handlePour,
      validatePourOperation,
      isPouringActive,
      pouringState,
      beakers,
      isGameActive,
      canPour,
      getPourAmount,
      lastError,
      clearError,
    ]
  );
}
