/**
 * Volume Module Utilities
 * Helper functions for volume calculations and conversions
 * Uses shared conversion utilities from @/shared/utils
 */

import type { Beaker } from '@/modules/volume/types';
import {
  convertVolume as sharedConvertVolume,
  formatVolume as sharedFormatVolume,
  getAppropriateUnit as sharedGetAppropriateUnit,
  isRoundValue,
  calculatePercentage as sharedCalculatePercentage,
  validateVolume as sharedValidateVolume,
} from '@/shared/utils';

// Re-export shared utilities for convenience
export const convertVolume = sharedConvertVolume;
export const formatVolume = sharedFormatVolume;
export const getAppropriateUnit = sharedGetAppropriateUnit;

/**
 * Calculate the maximum amount that can be poured from source to destination
 * @param source - Source beaker
 * @param destination - Destination beaker
 * @returns Maximum pourable amount in mL
 */
export function calculatePourAmount(source: Beaker, destination: Beaker): number {
  const available = source.currentVolume;
  const space = destination.capacity - destination.currentVolume;
  return Math.min(available, space);
}

/**
 * Check if a beaker has reached the target volume within tolerance
 * @param beaker - Beaker to check
 * @param targetVolume - Target volume in mL
 * @param tolerance - Acceptable difference (default: 5mL)
 * @returns True if beaker is at target volume
 */
export function isAtTargetVolume(
  beaker: Beaker,
  targetVolume: number,
  tolerance: number = 5
): boolean {
  return Math.abs(beaker.currentVolume - targetVolume) <= tolerance;
}

/**
 * Check if any beaker in array has reached target volume
 * @param beakers - Array of beakers
 * @param targetVolume - Target volume in mL
 * @param tolerance - Acceptable difference (default: 5mL)
 * @returns True if any beaker is at target
 */
export function isLevelComplete(
  beakers: Beaker[],
  targetVolume: number,
  tolerance: number = 5
): boolean {
  return beakers.some((beaker) => isAtTargetVolume(beaker, targetVolume, tolerance));
}

/**
 * Calculate progress percentage toward target
 * Wrapper around shared calculatePercentage function
 * @param currentVolume - Current volume in beaker
 * @param targetVolume - Target volume
 * @returns Percentage (0-100)
 */
export function calculateProgress(currentVolume: number, targetVolume: number): number {
  return sharedCalculatePercentage(currentVolume, targetVolume, true);
}

/**
 * Get the closest beaker to a target volume
 * @param beakers - Array of beakers
 * @param targetVolume - Target volume in mL
 * @returns Beaker closest to target, or null if array is empty
 */
export function getClosestBeaker(beakers: Beaker[], targetVolume: number): Beaker | null {
  if (beakers.length === 0) return null;

  return beakers.reduce((closest, current) => {
    const currentDiff = Math.abs(current.currentVolume - targetVolume);
    const closestDiff = Math.abs(closest.currentVolume - targetVolume);
    return currentDiff < closestDiff ? current : closest;
  });
}

/**
 * Calculate distance from target for a beaker
 * @param beaker - Beaker to check
 * @param targetVolume - Target volume in mL
 * @returns Distance in mL (positive = over, negative = under)
 */
export function distanceFromTarget(beaker: Beaker, targetVolume: number): number {
  return beaker.currentVolume - targetVolume;
}

// Re-export shared validation utilities
export const isRoundVolume = isRoundValue;
export const isValidVolume = sharedValidateVolume;

/**
 * Check if a pour operation is valid
 * @param source - Source beaker
 * @param destination - Destination beaker
 * @returns True if pour is valid
 */
export function isValidPour(source: Beaker, destination: Beaker): boolean {
  return source.currentVolume > 0 && destination.currentVolume < destination.capacity;
}

/**
 * Get unit label for display
 * @param unit - Unit abbreviation
 * @returns Full unit name
 */
export function getUnitLabel(unit: string): string {
  const labels: Record<string, string> = {
    mL: 'milliliter',
    L: 'liter',
    cL: 'centiliter',
    dL: 'deciliter',
  };
  return labels[unit] || unit;
}

/**
 * Get unit abbreviation
 * @param unit - Unit name or abbreviation
 * @returns Unit abbreviation
 */
export function getUnitAbbreviation(unit: string): string {
  const abbreviations: Record<string, string> = {
    milliliter: 'mL',
    liter: 'L',
    centiliter: 'cL',
    deciliter: 'dL',
  };
  return abbreviations[unit.toLowerCase()] || unit;
}

/**
 * Check if a beaker can pour into another
 * @param source - Source beaker
 * @param destination - Destination beaker
 * @returns True if pour is possible
 */
export function canPour(source: Beaker, destination: Beaker): boolean {
  return isValidPour(source, destination);
}

/**
 * Get maximum amount that can be poured
 * @param source - Source beaker
 * @param destination - Destination beaker
 * @returns Maximum amount in mL
 */
export function getMaxPourAmount(source: Beaker, destination: Beaker): number {
  return calculatePourAmount(source, destination);
}

/**
 * Apply a pour operation and return updated beakers
 * @param source - Source beaker
 * @param destination - Destination beaker
 * @param amount - Amount to pour in mL (optional, defaults to max)
 * @returns Tuple of [updated source, updated destination]
 */
export function applyPour(
  source: Beaker,
  destination: Beaker,
  amount?: number
): [Beaker, Beaker] {
  const pourAmount = amount ?? calculatePourAmount(source, destination);

  return [
    { ...source, currentVolume: source.currentVolume - pourAmount },
    { ...destination, currentVolume: destination.currentVolume + pourAmount },
  ];
}
