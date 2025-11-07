/**
 * Shared Conversion Utilities
 * Generic conversion functions for all measurement modules
 */

import type { Unit } from '@/shared/types';

/**
 * Conversion rates to base unit (mL for volume)
 */
const CONVERSION_RATES: Record<Unit, number> = {
  mL: 1,      // Base unit
  cL: 10,     // 1 cL = 10 mL
  L: 1000,    // 1 L = 1000 mL
};

/**
 * Convert volume from one unit to another
 * @param value - The value to convert
 * @param fromUnit - Source unit
 * @param toUnit - Target unit
 * @returns Converted value
 * @throws Error if units are invalid
 *
 * @example
 * convertVolume(250, 'mL', 'cL') // 25
 * convertVolume(1, 'L', 'mL')    // 1000
 * convertVolume(50, 'cL', 'L')   // 0.5
 */
export function convertVolume(value: number, fromUnit: Unit, toUnit: Unit): number {
  if (!isValidUnit(fromUnit)) {
    throw new Error(`Invalid source unit: ${fromUnit}`);
  }
  if (!isValidUnit(toUnit)) {
    throw new Error(`Invalid target unit: ${toUnit}`);
  }

  // Convert to base unit (mL)
  const valueInBaseUnit = value * CONVERSION_RATES[fromUnit];

  // Convert from base unit to target unit
  return valueInBaseUnit / CONVERSION_RATES[toUnit];
}

/**
 * Format volume for display with appropriate decimal places
 * @param value - Volume value
 * @param unit - Display unit
 * @param includeUnit - Whether to include unit in output (default: true)
 * @returns Formatted string
 *
 * @example
 * formatVolume(250, 'mL')           // "250 mL"
 * formatVolume(25.5, 'cL')          // "25.5 cL"
 * formatVolume(0.25, 'L')           // "0.25 L"
 * formatVolume(250, 'mL', false)    // "250"
 */
export function formatVolume(value: number, unit: Unit, includeUnit: boolean = true): string {
  const decimalPlaces = getDecimalPlaces(unit);
  const rounded = Number(value.toFixed(decimalPlaces));

  return includeUnit ? `${rounded} ${unit}` : `${rounded}`;
}

/**
 * Get appropriate decimal places for a unit
 * @param unit - Volume unit
 * @returns Number of decimal places
 */
export function getDecimalPlaces(unit: Unit): number {
  switch (unit) {
    case 'mL':
      return 0; // Whole milliliters
    case 'cL':
      return 1; // One decimal for centiliters
    case 'L':
      return 2; // Two decimals for liters
  }
}

/**
 * Check if a value is a valid unit
 * @param value - Value to check
 * @returns True if value is a valid Unit
 */
export function isValidUnit(value: string): value is Unit {
  return value === 'mL' || value === 'cL' || value === 'L';
}

/**
 * Get the most appropriate unit for a given value in base unit (mL)
 * @param valueInMl - Value in milliliters
 * @returns Most appropriate unit for display
 *
 * @example
 * getAppropriateUnit(50)     // 'mL'
 * getAppropriateUnit(250)    // 'cL'
 * getAppropriateUnit(1500)   // 'L'
 */
export function getAppropriateUnit(valueInMl: number): Unit {
  if (valueInMl >= 1000) {
    return 'L'; // Use liters for 1000mL and above
  } else if (valueInMl >= 100) {
    return 'cL'; // Use centiliters for 100-999mL
  } else {
    return 'mL'; // Use milliliters for under 100mL
  }
}

/**
 * Normalize volume to base unit (mL)
 * @param value - Volume value
 * @param unit - Volume unit
 * @returns Value in milliliters
 *
 * @example
 * normalizeToBaseUnit(25, 'cL')  // 250
 * normalizeToBaseUnit(1, 'L')    // 1000
 * normalizeToBaseUnit(100, 'mL') // 100
 */
export function normalizeToBaseUnit(value: number, unit: Unit): number {
  return value * CONVERSION_RATES[unit];
}

/**
 * Check if a value is a "round" number for its unit
 * (e.g., 10mL, 2.5cL, 0.5L)
 * @param value - Volume value
 * @param unit - Volume unit
 * @returns True if it's a round number
 *
 * @example
 * isRoundValue(10, 'mL')   // true
 * isRoundValue(15, 'mL')   // false
 * isRoundValue(2.5, 'cL')  // true
 * isRoundValue(2.3, 'cL')  // false
 */
export function isRoundValue(value: number, unit: Unit): boolean {
  const decimalPlaces = getDecimalPlaces(unit);
  const rounded = Number(value.toFixed(decimalPlaces));

  // Check if the value equals its rounded version
  if (Math.abs(value - rounded) > Number.EPSILON) {
    return false;
  }

  // Additional checks for "nice" round numbers
  if (unit === 'mL') {
    return rounded % 10 === 0 || rounded % 5 === 0;
  } else if (unit === 'cL') {
    return rounded % 1 === 0 || rounded % 0.5 === 0;
  } else {
    // unit === 'L'
    return rounded % 0.5 === 0 || rounded % 0.25 === 0;
  }
}

/**
 * Validate if a volume value is reasonable
 * @param value - Volume value
 * @param unit - Volume unit
 * @param options - Validation options
 * @returns True if volume is valid
 *
 * @example
 * validateVolume(250, 'mL')              // true
 * validateVolume(-10, 'mL')              // false (negative)
 * validateVolume(15000, 'mL')            // false (too large)
 * validateVolume(15000, 'mL', { max: 20000 }) // true (custom max)
 */
export function validateVolume(
  value: number,
  unit: Unit,
  options: {
    min?: number;
    max?: number;
    allowZero?: boolean;
  } = {}
): boolean {
  const { min = 0, max = 10000, allowZero = true } = options;

  // Check if unit is valid
  if (!isValidUnit(unit)) {
    return false;
  }

  // Check for NaN or Infinity
  if (!Number.isFinite(value)) {
    return false;
  }

  // Normalize to base unit for consistent validation
  const valueInMl = normalizeToBaseUnit(value, unit);

  // Check for zero value
  if (valueInMl === 0) {
    return allowZero;
  }

  // Check minimum
  if (valueInMl < min) {
    return false;
  }

  // Check maximum
  if (valueInMl > max) {
    return false;
  }

  return true;
}

/**
 * Calculate percentage of target reached
 * @param current - Current value
 * @param target - Target value
 * @param clamp - Whether to clamp result to 0-100 (default: true)
 * @returns Percentage (0-100 if clamped, otherwise can exceed)
 *
 * @example
 * calculatePercentage(50, 100)    // 50
 * calculatePercentage(150, 100)   // 100 (clamped)
 * calculatePercentage(150, 100, false) // 150 (not clamped)
 */
export function calculatePercentage(
  current: number,
  target: number,
  clamp: boolean = true
): number {
  if (target === 0) {
    return 0;
  }

  const percentage = (current / target) * 100;

  if (clamp) {
    return Math.min(100, Math.max(0, percentage));
  }

  return percentage;
}

/**
 * Round value to specified decimal places
 * @param value - Value to round
 * @param decimals - Number of decimal places
 * @returns Rounded value
 *
 * @example
 * roundToDecimals(25.456, 2)  // 25.46
 * roundToDecimals(25.456, 1)  // 25.5
 * roundToDecimals(25.456, 0)  // 25
 */
export function roundToDecimals(value: number, decimals: number): number {
  const multiplier = Math.pow(10, decimals);
  return Math.round(value * multiplier) / multiplier;
}

/**
 * Compare two volumes for equality within a tolerance
 * @param value1 - First value
 * @param unit1 - First unit
 * @param value2 - Second value
 * @param unit2 - Second unit
 * @param tolerance - Tolerance in base unit (mL) (default: 1)
 * @returns True if values are equal within tolerance
 *
 * @example
 * compareVolumes(250, 'mL', 25, 'cL')        // true (exact)
 * compareVolumes(251, 'mL', 25, 'cL', 5)    // true (within tolerance)
 * compareVolumes(260, 'mL', 25, 'cL', 5)    // false (outside tolerance)
 */
export function compareVolumes(
  value1: number,
  unit1: Unit,
  value2: number,
  unit2: Unit,
  tolerance: number = 1
): boolean {
  const value1InMl = normalizeToBaseUnit(value1, unit1);
  const value2InMl = normalizeToBaseUnit(value2, unit2);

  return Math.abs(value1InMl - value2InMl) <= tolerance;
}

/**
 * Get conversion rate between two units
 * @param fromUnit - Source unit
 * @param toUnit - Target unit
 * @returns Conversion multiplier
 *
 * @example
 * getConversionRate('cL', 'mL')  // 10
 * getConversionRate('L', 'mL')   // 1000
 * getConversionRate('mL', 'cL')  // 0.1
 */
export function getConversionRate(fromUnit: Unit, toUnit: Unit): number {
  return CONVERSION_RATES[fromUnit] / CONVERSION_RATES[toUnit];
}
