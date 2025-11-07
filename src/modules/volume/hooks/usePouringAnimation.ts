/**
 * usePouringAnimation Hook
 * Custom hook for managing pouring animation state and transitions
 * Integrates with Framer Motion for smooth, physics-based animations
 */

import { useEffect, useState, useCallback, useMemo } from 'react';
import { useVolumeStore, volumeSelectors } from '@/modules/volume/store/volumeStore';
import type { PouringState, Beaker } from '@/modules/volume/types';

/**
 * Animation configuration for pouring effects
 */
export interface PouringAnimationConfig {
  /** Duration in milliseconds (calculated from volume) */
  duration: number;

  /** Easing function for animation */
  easing: string;

  /** Rotation angle for source beaker (in degrees) */
  rotationAngle: number;

  /** Stream curve intensity (0-1) */
  streamCurve: number;
}

/**
 * Return type for usePouringAnimation hook
 */
export interface UsePouringAnimationReturn {
  // State
  isPouringActive: boolean;
  pouringState: PouringState;
  progress: number; // 0-1

  // Beaker references
  sourceBeaker: Beaker | null;
  destinationBeaker: Beaker | null;

  // Animation config
  animationConfig: PouringAnimationConfig;

  // Utilities
  getPourDuration: (volume: number) => number;
  getRotationAngle: (progress: number) => number;
  getStreamPath: (progress: number) => string;
}

/**
 * Default animation configuration
 */
const DEFAULT_ANIMATION_CONFIG: PouringAnimationConfig = {
  duration: 1000,
  easing: 'easeInOut',
  rotationAngle: 45,
  streamCurve: 0.6,
};

/**
 * Calculate pour duration based on volume
 * Formula: 100mL = 1 second
 * @param volume - Volume in mL
 * @returns Duration in milliseconds
 */
function calculatePourDuration(volume: number): number {
  const baseTime = 1000; // 1 second per 100mL
  const minTime = 500; // Minimum 0.5 seconds
  const maxTime = 3000; // Maximum 3 seconds

  const duration = (volume / 100) * baseTime;
  return Math.max(minTime, Math.min(maxTime, duration));
}

/**
 * Calculate rotation angle based on animation progress
 * Uses elastic easing for realistic pour effect
 * @param progress - Animation progress (0-1)
 * @param maxAngle - Maximum rotation angle
 * @returns Rotation angle in degrees
 */
function calculateRotationAngle(progress: number, maxAngle: number = 45): number {
  if (progress < 0.2) {
    // Ease in: gradually start tilting
    return (progress / 0.2) * maxAngle;
  } else if (progress > 0.8) {
    // Ease out: gradually return to upright
    return ((1 - progress) / 0.2) * maxAngle;
  }
  // Maintain tilt during main pour
  return maxAngle;
}

/**
 * Generate SVG path for liquid stream
 * Creates a Bezier curve from source to destination
 * @param sourceX - Source X position
 * @param sourceY - Source Y position
 * @param destX - Destination X position
 * @param destY - Destination Y position
 * @param progress - Animation progress (0-1)
 * @param curve - Curve intensity (0-1)
 * @returns SVG path string
 */
function generateStreamPath(
  sourceX: number,
  sourceY: number,
  destX: number,
  destY: number,
  progress: number,
  curve: number = 0.6
): string {
  if (progress === 0) {
    return '';
  }

  // Calculate intermediate points for Bezier curve
  const midX = (sourceX + destX) / 2;
  const midY = (sourceY + destY) / 2;

  // Add gravity effect to curve
  const curveOffset = Math.abs(destY - sourceY) * curve;
  const controlX = midX;
  const controlY = midY + curveOffset;

  // Animate stream length based on progress
  const currentDestX = sourceX + (destX - sourceX) * progress;
  const currentDestY = sourceY + (destY - sourceY) * progress;

  // Create Bezier curve path
  return `M ${sourceX} ${sourceY} Q ${controlX} ${controlY} ${currentDestX} ${currentDestY}`;
}

/**
 * Custom hook for managing pouring animations
 * Provides animation state, configuration, and utility functions
 *
 * @returns Object with animation state and utilities
 *
 * @example
 * ```tsx
 * function BeakerComponent() {
 *   const {
 *     isPouringActive,
 *     progress,
 *     sourceBeaker,
 *     destinationBeaker,
 *     animationConfig,
 *     getRotationAngle
 *   } = usePouringAnimation();
 *
 *   return (
 *     <>
 *       <motion.div
 *         animate={{ rotate: getRotationAngle(progress) }}
 *         transition={{ duration: animationConfig.duration / 1000 }}
 *       >
 *         <Beaker beaker={sourceBeaker} />
 *       </motion.div>
 *     </>
 *   );
 * }
 * ```
 */
export function usePouringAnimation(): UsePouringAnimationReturn {
  // ==========================================================================
  // Store State
  // ==========================================================================

  const pouringState = useVolumeStore(volumeSelectors.pouringState);
  const beakers = useVolumeStore(volumeSelectors.beakers);

  // ==========================================================================
  // Local State
  // ==========================================================================

  const [animationConfig, setAnimationConfig] = useState<PouringAnimationConfig>(
    DEFAULT_ANIMATION_CONFIG
  );

  // ==========================================================================
  // Computed Values
  // ==========================================================================

  const isPouringActive = pouringState.isActive;
  const progress = pouringState.progress;

  // Find source and destination beakers
  const sourceBeaker = useMemo(
    () => beakers.find((b) => b.id === pouringState.sourceId) || null,
    [beakers, pouringState.sourceId]
  );

  const destinationBeaker = useMemo(
    () => beakers.find((b) => b.id === pouringState.destinationId) || null,
    [beakers, pouringState.destinationId]
  );

  // ==========================================================================
  // Effects
  // ==========================================================================

  /**
   * Update animation config when pour starts
   */
  useEffect(() => {
    if (isPouringActive && pouringState.amount > 0) {
      const duration = calculatePourDuration(pouringState.amount);

      setAnimationConfig({
        duration,
        easing: pouringState.animation.easing,
        rotationAngle: 45,
        streamCurve: 0.6,
      });
    }
  }, [isPouringActive, pouringState.amount, pouringState.animation.easing]);

  // ==========================================================================
  // Utility Functions
  // ==========================================================================

  /**
   * Get pour duration for a given volume
   */
  const getPourDuration = useCallback((volume: number): number => {
    return calculatePourDuration(volume);
  }, []);

  /**
   * Get rotation angle for current progress
   */
  const getRotationAngle = useCallback(
    (currentProgress: number): number => {
      return calculateRotationAngle(currentProgress, animationConfig.rotationAngle);
    },
    [animationConfig.rotationAngle]
  );

  /**
   * Get SVG path for liquid stream
   */
  const getStreamPath = useCallback(
    (currentProgress: number): string => {
      if (!sourceBeaker || !destinationBeaker) {
        return '';
      }

      // Calculate positions (simplified - would use actual beaker positions in real implementation)
      const sourceX = sourceBeaker.position.x + 50; // Approximate center
      const sourceY = sourceBeaker.position.y + 50; // Approximate spout
      const destX = destinationBeaker.position.x + 50;
      const destY = destinationBeaker.position.y;

      return generateStreamPath(
        sourceX,
        sourceY,
        destX,
        destY,
        currentProgress,
        animationConfig.streamCurve
      );
    },
    [sourceBeaker, destinationBeaker, animationConfig.streamCurve]
  );

  // ==========================================================================
  // Return Hook Interface
  // ==========================================================================

  return useMemo(
    () => ({
      // State
      isPouringActive,
      pouringState,
      progress,

      // Beaker references
      sourceBeaker,
      destinationBeaker,

      // Animation config
      animationConfig,

      // Utilities
      getPourDuration,
      getRotationAngle,
      getStreamPath,
    }),
    [
      isPouringActive,
      pouringState,
      progress,
      sourceBeaker,
      destinationBeaker,
      animationConfig,
      getPourDuration,
      getRotationAngle,
      getStreamPath,
    ]
  );
}
