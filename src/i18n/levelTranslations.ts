/**
 * Level Translation Helper
 * Utilities for translating level content dynamically
 */

import type { Level } from '@/modules/volume/types';
import type { TFunction } from 'i18next';

/**
 * Get translated level data
 * @param level - The base level object
 * @param t - Translation function from useTranslation
 * @returns Level object with translated content
 */
export function getTranslatedLevel(level: Level, t: TFunction<'levels'>): Level {
  const worldNum = getWorldNumber(level.world);
  const levelNum = level.levelNumber;
  const levelKey = `world${worldNum}.level${levelNum}`;

  return {
    ...level,
    title: t(`${levelKey}.title`),
    objective: t(`${levelKey}.objective`),
    hints: level.hints.map((hint, index) => ({
      ...hint,
      text: t(`${levelKey}.hints.${index}`),
    })),
    successCriteria: level.successCriteria.map((criteria) => ({
      ...criteria,
      // Keep original description or translate if needed
      description: criteria.description,
    })),
  };
}

/**
 * Get world number from world ID
 */
function getWorldNumber(worldId: string): number {
  const worldMap: Record<string, number> = {
    discovery: 1,
    conversions: 2,
    litres: 3,
    mastery: 4,
  };
  return worldMap[worldId] || 1;
}

/**
 * Get translated level title only
 * @param worldId - World identifier
 * @param levelNumber - Level number (1-5)
 * @param t - Translation function
 * @returns Translated title
 */
export function getTranslatedLevelTitle(
  worldId: string,
  levelNumber: number,
  t: TFunction<'levels'>
): string {
  const worldNum = getWorldNumber(worldId);
  return t(`world${worldNum}.level${levelNumber}.title`);
}

/**
 * Get translated level objective only
 * @param worldId - World identifier
 * @param levelNumber - Level number (1-5)
 * @param t - Translation function
 * @returns Translated objective
 */
export function getTranslatedLevelObjective(
  worldId: string,
  levelNumber: number,
  t: TFunction<'levels'>
): string {
  const worldNum = getWorldNumber(worldId);
  return t(`world${worldNum}.level${levelNumber}.objective`);
}

/**
 * Get translated level hints
 * @param worldId - World identifier
 * @param levelNumber - Level number (1-5)
 * @param t - Translation function
 * @returns Array of translated hints
 */
export function getTranslatedLevelHints(
  worldId: string,
  levelNumber: number,
  t: TFunction<'levels'>
): string[] {
  const worldNum = getWorldNumber(worldId);
  const levelKey = `world${worldNum}.level${levelNumber}`;

  // Get hints array length from translation file
  const hints: string[] = [];
  let index = 0;

  try {
    while (true) {
      const hint = t(`${levelKey}.hints.${index}`, { defaultValue: null });
      if (hint === null) break;
      hints.push(hint);
      index++;
    }
  } catch {
    // Stop when no more hints found
  }

  return hints;
}
