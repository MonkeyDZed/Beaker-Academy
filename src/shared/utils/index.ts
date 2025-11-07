/**
 * Shared Utilities - Barrel Export
 * Centralized export for all shared utility functions
 */

// Volume conversion utilities
export {
  convertVolume,
  formatVolume,
  getDecimalPlaces,
  isValidUnit,
  getAppropriateUnit,
  normalizeToBaseUnit,
  isRoundValue,
  validateVolume,
  calculatePercentage,
  roundToDecimals,
  compareVolumes,
  getConversionRate,
} from './conversions';

// Animation utilities
export * from './animations';
