/**
 * Tests for Shared Conversion Utilities
 */

import { describe, it, expect } from 'vitest';
import {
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

describe('convertVolume', () => {
  it('should convert mL to cL correctly', () => {
    expect(convertVolume(250, 'mL', 'cL')).toBe(25);
    expect(convertVolume(100, 'mL', 'cL')).toBe(10);
  });

  it('should convert mL to L correctly', () => {
    expect(convertVolume(1000, 'mL', 'L')).toBe(1);
    expect(convertVolume(2500, 'mL', 'L')).toBe(2.5);
  });

  it('should convert cL to mL correctly', () => {
    expect(convertVolume(25, 'cL', 'mL')).toBe(250);
    expect(convertVolume(10, 'cL', 'mL')).toBe(100);
  });

  it('should convert cL to L correctly', () => {
    expect(convertVolume(100, 'cL', 'L')).toBe(1);
    expect(convertVolume(50, 'cL', 'L')).toBe(0.5);
  });

  it('should convert L to mL correctly', () => {
    expect(convertVolume(1, 'L', 'mL')).toBe(1000);
    expect(convertVolume(0.5, 'L', 'mL')).toBe(500);
  });

  it('should convert L to cL correctly', () => {
    expect(convertVolume(1, 'L', 'cL')).toBe(100);
    expect(convertVolume(0.5, 'L', 'cL')).toBe(50);
  });

  it('should return same value for same unit conversion', () => {
    expect(convertVolume(250, 'mL', 'mL')).toBe(250);
    expect(convertVolume(25, 'cL', 'cL')).toBe(25);
    expect(convertVolume(1, 'L', 'L')).toBe(1);
  });

  it('should throw error for invalid source unit', () => {
    expect(() => convertVolume(100, 'invalid' as any, 'mL')).toThrow('Invalid source unit');
  });

  it('should throw error for invalid target unit', () => {
    expect(() => convertVolume(100, 'mL', 'invalid' as any)).toThrow('Invalid target unit');
  });
});

describe('formatVolume', () => {
  it('should format mL with no decimals', () => {
    expect(formatVolume(250, 'mL')).toBe('250 mL');
    expect(formatVolume(100.5, 'mL')).toBe('101 mL'); // Rounded
  });

  it('should format cL with one decimal', () => {
    expect(formatVolume(25.5, 'cL')).toBe('25.5 cL');
    expect(formatVolume(25, 'cL')).toBe('25 cL');
  });

  it('should format L with two decimals', () => {
    expect(formatVolume(0.25, 'L')).toBe('0.25 L');
    expect(formatVolume(1.5, 'L')).toBe('1.5 L');
    expect(formatVolume(1, 'L')).toBe('1 L');
  });

  it('should format without unit when includeUnit is false', () => {
    expect(formatVolume(250, 'mL', false)).toBe('250');
    expect(formatVolume(25.5, 'cL', false)).toBe('25.5');
  });
});

describe('getDecimalPlaces', () => {
  it('should return correct decimal places for each unit', () => {
    expect(getDecimalPlaces('mL')).toBe(0);
    expect(getDecimalPlaces('cL')).toBe(1);
    expect(getDecimalPlaces('L')).toBe(2);
  });
});

describe('isValidUnit', () => {
  it('should return true for valid units', () => {
    expect(isValidUnit('mL')).toBe(true);
    expect(isValidUnit('cL')).toBe(true);
    expect(isValidUnit('L')).toBe(true);
  });

  it('should return false for invalid units', () => {
    expect(isValidUnit('ml')).toBe(false);
    expect(isValidUnit('ML')).toBe(false);
    expect(isValidUnit('liters')).toBe(false);
    expect(isValidUnit('')).toBe(false);
  });
});

describe('getAppropriateUnit', () => {
  it('should return mL for small volumes', () => {
    expect(getAppropriateUnit(50)).toBe('mL');
    expect(getAppropriateUnit(99)).toBe('mL');
  });

  it('should return cL for medium volumes', () => {
    expect(getAppropriateUnit(100)).toBe('cL');
    expect(getAppropriateUnit(500)).toBe('cL');
    expect(getAppropriateUnit(999)).toBe('cL');
  });

  it('should return L for large volumes', () => {
    expect(getAppropriateUnit(1000)).toBe('L');
    expect(getAppropriateUnit(2500)).toBe('L');
  });
});

describe('normalizeToBaseUnit', () => {
  it('should convert all units to mL correctly', () => {
    expect(normalizeToBaseUnit(250, 'mL')).toBe(250);
    expect(normalizeToBaseUnit(25, 'cL')).toBe(250);
    expect(normalizeToBaseUnit(0.25, 'L')).toBe(250);
  });

  it('should handle zero values', () => {
    expect(normalizeToBaseUnit(0, 'mL')).toBe(0);
    expect(normalizeToBaseUnit(0, 'cL')).toBe(0);
    expect(normalizeToBaseUnit(0, 'L')).toBe(0);
  });
});

describe('isRoundValue', () => {
  it('should identify round mL values', () => {
    expect(isRoundValue(10, 'mL')).toBe(true);
    expect(isRoundValue(50, 'mL')).toBe(true);
    expect(isRoundValue(100, 'mL')).toBe(true);
    expect(isRoundValue(15, 'mL')).toBe(true); // Multiple of 5
    expect(isRoundValue(13, 'mL')).toBe(false);
  });

  it('should identify round cL values', () => {
    expect(isRoundValue(1, 'cL')).toBe(true);
    expect(isRoundValue(2.5, 'cL')).toBe(true);
    expect(isRoundValue(10, 'cL')).toBe(true);
    expect(isRoundValue(2.3, 'cL')).toBe(false);
  });

  it('should identify round L values', () => {
    expect(isRoundValue(0.5, 'L')).toBe(true);
    expect(isRoundValue(1, 'L')).toBe(true);
    expect(isRoundValue(0.25, 'L')).toBe(true);
    expect(isRoundValue(0.33, 'L')).toBe(false);
  });
});

describe('validateVolume', () => {
  it('should accept valid volumes', () => {
    expect(validateVolume(250, 'mL')).toBe(true);
    expect(validateVolume(25, 'cL')).toBe(true);
    expect(validateVolume(1, 'L')).toBe(true);
  });

  it('should reject negative volumes', () => {
    expect(validateVolume(-10, 'mL')).toBe(false);
    expect(validateVolume(-1, 'cL')).toBe(false);
  });

  it('should reject volumes exceeding maximum', () => {
    expect(validateVolume(15000, 'mL')).toBe(false); // > 10000 mL default max
  });

  it('should respect custom min/max options', () => {
    expect(validateVolume(50, 'mL', { min: 100 })).toBe(false);
    expect(validateVolume(200, 'mL', { min: 100 })).toBe(true);
    expect(validateVolume(5, 'L', { max: 3000 })).toBe(false);
    expect(validateVolume(2, 'L', { max: 3000 })).toBe(true);
  });

  it('should handle zero values based on allowZero option', () => {
    expect(validateVolume(0, 'mL')).toBe(true); // Default allowZero: true
    expect(validateVolume(0, 'mL', { allowZero: false })).toBe(false);
  });

  it('should reject NaN and Infinity', () => {
    expect(validateVolume(NaN, 'mL')).toBe(false);
    expect(validateVolume(Infinity, 'mL')).toBe(false);
    expect(validateVolume(-Infinity, 'mL')).toBe(false);
  });

  it('should reject invalid units', () => {
    expect(validateVolume(250, 'invalid' as any)).toBe(false);
  });
});

describe('calculatePercentage', () => {
  it('should calculate percentage correctly', () => {
    expect(calculatePercentage(50, 100)).toBe(50);
    expect(calculatePercentage(25, 100)).toBe(25);
    expect(calculatePercentage(75, 100)).toBe(75);
  });

  it('should clamp to 0-100 by default', () => {
    expect(calculatePercentage(150, 100)).toBe(100); // Clamped
    expect(calculatePercentage(-10, 100)).toBe(0); // Clamped
  });

  it('should not clamp when clamp is false', () => {
    expect(calculatePercentage(150, 100, false)).toBe(150);
    expect(calculatePercentage(-10, 100, false)).toBe(-10);
  });

  it('should return 0 when target is 0', () => {
    expect(calculatePercentage(50, 0)).toBe(0);
  });

  it('should handle decimal results', () => {
    expect(calculatePercentage(33, 100)).toBe(33);
    expect(calculatePercentage(1, 3)).toBeCloseTo(33.33, 2);
  });
});

describe('roundToDecimals', () => {
  it('should round to specified decimal places', () => {
    expect(roundToDecimals(25.456, 2)).toBe(25.46);
    expect(roundToDecimals(25.456, 1)).toBe(25.5);
    expect(roundToDecimals(25.456, 0)).toBe(25);
  });

  it('should handle whole numbers', () => {
    expect(roundToDecimals(25, 2)).toBe(25);
    expect(roundToDecimals(25, 0)).toBe(25);
  });

  it('should handle negative numbers', () => {
    expect(roundToDecimals(-25.456, 2)).toBe(-25.46);
    expect(roundToDecimals(-25.456, 1)).toBe(-25.5);
  });
});

describe('compareVolumes', () => {
  it('should return true for equal volumes', () => {
    expect(compareVolumes(250, 'mL', 25, 'cL')).toBe(true);
    expect(compareVolumes(1, 'L', 1000, 'mL')).toBe(true);
    expect(compareVolumes(100, 'cL', 1, 'L')).toBe(true);
  });

  it('should return true for volumes within tolerance', () => {
    expect(compareVolumes(251, 'mL', 25, 'cL', 5)).toBe(true);
    expect(compareVolumes(249, 'mL', 25, 'cL', 5)).toBe(true);
  });

  it('should return false for volumes outside tolerance', () => {
    expect(compareVolumes(260, 'mL', 25, 'cL', 5)).toBe(false);
    expect(compareVolumes(240, 'mL', 25, 'cL', 5)).toBe(false);
  });

  it('should use default tolerance of 1 mL', () => {
    expect(compareVolumes(250.5, 'mL', 25, 'cL')).toBe(true);
    expect(compareVolumes(251.5, 'mL', 25, 'cL')).toBe(false);
  });
});

describe('getConversionRate', () => {
  it('should return correct conversion rates', () => {
    expect(getConversionRate('cL', 'mL')).toBe(10);
    expect(getConversionRate('L', 'mL')).toBe(1000);
    expect(getConversionRate('L', 'cL')).toBe(100);
    expect(getConversionRate('mL', 'cL')).toBe(0.1);
    expect(getConversionRate('mL', 'L')).toBe(0.001);
    expect(getConversionRate('cL', 'L')).toBe(0.01);
  });

  it('should return 1 for same unit conversion', () => {
    expect(getConversionRate('mL', 'mL')).toBe(1);
    expect(getConversionRate('cL', 'cL')).toBe(1);
    expect(getConversionRate('L', 'L')).toBe(1);
  });
});
