/**
 * Tests for Volume Module Utilities
 */

import { describe, it, expect } from 'vitest';
import type { Beaker } from '@/modules/volume/types';
import {
  calculatePourAmount,
  isAtTargetVolume,
  isLevelComplete,
  calculateProgress,
  getClosestBeaker,
  distanceFromTarget,
  convertVolume,
  formatVolume,
  getAppropriateUnit,
  isRoundVolume,
  isValidVolume,
} from './index';

// Helper to create a test beaker
function createBeaker(id: string, capacity: number, currentVolume: number): Beaker {
  return {
    id,
    capacity,
    currentVolume,
    unit: 'mL',
    position: { x: 0, y: 0 },
    color: '#3b82f6',
    isPouring: false,
    isReceiving: false,
    isInteractive: true,
  };
}

describe('calculatePourAmount', () => {
  it('should return available volume when destination has enough space', () => {
    const source = createBeaker('s', 500, 250);
    const dest = createBeaker('d', 500, 100);

    expect(calculatePourAmount(source, dest)).toBe(250);
  });

  it('should return remaining space when source has too much', () => {
    const source = createBeaker('s', 500, 400);
    const dest = createBeaker('d', 300, 200);

    expect(calculatePourAmount(source, dest)).toBe(100); // dest can only fit 100 more
  });

  it('should return 0 when destination is full', () => {
    const source = createBeaker('s', 500, 250);
    const dest = createBeaker('d', 300, 300);

    expect(calculatePourAmount(source, dest)).toBe(0);
  });

  it('should return 0 when source is empty', () => {
    const source = createBeaker('s', 500, 0);
    const dest = createBeaker('d', 500, 100);

    expect(calculatePourAmount(source, dest)).toBe(0);
  });
});

describe('isAtTargetVolume', () => {
  it('should return true when beaker is exactly at target', () => {
    const beaker = createBeaker('b', 500, 250);
    expect(isAtTargetVolume(beaker, 250)).toBe(true);
  });

  it('should return true when beaker is within default tolerance (5mL)', () => {
    const beaker = createBeaker('b', 500, 252);
    expect(isAtTargetVolume(beaker, 250)).toBe(true);

    const beaker2 = createBeaker('b2', 500, 248);
    expect(isAtTargetVolume(beaker2, 250)).toBe(true);
  });

  it('should return false when beaker is outside tolerance', () => {
    const beaker = createBeaker('b', 500, 260);
    expect(isAtTargetVolume(beaker, 250)).toBe(false);

    const beaker2 = createBeaker('b2', 500, 240);
    expect(isAtTargetVolume(beaker2, 250)).toBe(false);
  });

  it('should respect custom tolerance', () => {
    const beaker = createBeaker('b', 500, 260);
    expect(isAtTargetVolume(beaker, 250, 10)).toBe(true);
    expect(isAtTargetVolume(beaker, 250, 5)).toBe(false);
  });
});

describe('isLevelComplete', () => {
  it('should return true when any beaker is at target', () => {
    const beakers = [
      createBeaker('b1', 500, 100),
      createBeaker('b2', 500, 250), // At target
      createBeaker('b3', 500, 300),
    ];

    expect(isLevelComplete(beakers, 250)).toBe(true);
  });

  it('should return false when no beaker is at target', () => {
    const beakers = [
      createBeaker('b1', 500, 100),
      createBeaker('b2', 500, 200),
      createBeaker('b3', 500, 300),
    ];

    expect(isLevelComplete(beakers, 250)).toBe(false);
  });

  it('should return false for empty beaker array', () => {
    expect(isLevelComplete([], 250)).toBe(false);
  });

  it('should respect custom tolerance', () => {
    const beakers = [createBeaker('b', 500, 260)];

    expect(isLevelComplete(beakers, 250, 10)).toBe(true);
    expect(isLevelComplete(beakers, 250, 5)).toBe(false);
  });
});

describe('calculateProgress', () => {
  it('should calculate correct progress percentage', () => {
    expect(calculateProgress(50, 100)).toBe(50);
    expect(calculateProgress(25, 100)).toBe(25);
    expect(calculateProgress(75, 100)).toBe(75);
  });

  it('should clamp to 100% maximum', () => {
    expect(calculateProgress(150, 100)).toBe(100);
  });

  it('should return 0 when target is 0', () => {
    expect(calculateProgress(50, 0)).toBe(0);
  });

  it('should handle 100% completion', () => {
    expect(calculateProgress(250, 250)).toBe(100);
  });
});

describe('getClosestBeaker', () => {
  it('should return the beaker closest to target', () => {
    const beakers = [
      createBeaker('b1', 500, 100),
      createBeaker('b2', 500, 245), // Closest to 250
      createBeaker('b3', 500, 300),
    ];

    const closest = getClosestBeaker(beakers, 250);
    expect(closest?.id).toBe('b2');
    expect(closest?.currentVolume).toBe(245);
  });

  it('should return null for empty array', () => {
    expect(getClosestBeaker([], 250)).toBeNull();
  });

  it('should return the only beaker if array has one element', () => {
    const beakers = [createBeaker('b', 500, 100)];
    const closest = getClosestBeaker(beakers, 250);
    expect(closest?.id).toBe('b');
  });

  it('should handle ties by returning the first found', () => {
    const beakers = [
      createBeaker('b1', 500, 240), // 10 away
      createBeaker('b2', 500, 260), // 10 away
    ];

    const closest = getClosestBeaker(beakers, 250);
    expect(closest?.id).toBe('b1'); // First one wins
  });
});

describe('distanceFromTarget', () => {
  it('should return positive distance when over target', () => {
    const beaker = createBeaker('b', 500, 300);
    expect(distanceFromTarget(beaker, 250)).toBe(50);
  });

  it('should return negative distance when under target', () => {
    const beaker = createBeaker('b', 500, 200);
    expect(distanceFromTarget(beaker, 250)).toBe(-50);
  });

  it('should return 0 when exactly at target', () => {
    const beaker = createBeaker('b', 500, 250);
    expect(distanceFromTarget(beaker, 250)).toBe(0);
  });
});

describe('Re-exported shared utilities', () => {
  it('should have access to convertVolume', () => {
    expect(convertVolume(250, 'mL', 'cL')).toBe(25);
  });

  it('should have access to formatVolume', () => {
    expect(formatVolume(250, 'mL')).toBe('250 mL');
  });

  it('should have access to getAppropriateUnit', () => {
    expect(getAppropriateUnit(250)).toBe('cL');
  });

  it('should have access to isRoundVolume', () => {
    expect(isRoundVolume(10, 'mL')).toBe(true);
  });

  it('should have access to isValidVolume', () => {
    expect(isValidVolume(250, 'mL')).toBe(true);
    expect(isValidVolume(-10, 'mL')).toBe(false);
  });
});
