/**
 * Level Utilities
 * Helper functions for level management, progression, and unlocking
 */

import type {
  Level,
  World,
  WorldConfig,
  LevelProgress,
  PlayerProgress,
  SuccessCriteria,
} from '../types';
import { ALL_LEVELS, LEVEL_MAP, WORLD_MAP } from './volumeLevels';

// =============================================================================
// LEVEL LOOKUP FUNCTIONS
// =============================================================================

/**
 * Get level by ID
 */
export function getLevelById(levelId: string): Level | undefined {
  return LEVEL_MAP[levelId];
}

/**
 * Get world configuration by ID
 */
export function getWorldById(worldId: World): WorldConfig | undefined {
  return WORLD_MAP[worldId];
}

/**
 * Get all levels for a specific world
 */
export function getLevelsByWorld(world: World): Level[] {
  return ALL_LEVELS.filter((level) => level.world === world);
}

/**
 * Get level by world and level number
 */
export function getLevelByWorldAndNumber(world: World, levelNumber: number): Level | undefined {
  return ALL_LEVELS.find((level) => level.world === world && level.levelNumber === levelNumber);
}

/**
 * Get next level in progression
 */
export function getNextLevel(currentLevelId: string): Level | undefined {
  const currentLevel = getLevelById(currentLevelId);
  if (!currentLevel) return undefined;

  // If not the last level in world, return next level in same world
  if (currentLevel.levelNumber < 5) {
    return getLevelByWorldAndNumber(currentLevel.world, currentLevel.levelNumber + 1);
  }

  // If last level in world, return first level of next world
  const worldOrder: World[] = ['discovery', 'conversions', 'litres', 'mastery'];
  const currentWorldIndex = worldOrder.indexOf(currentLevel.world);

  if (currentWorldIndex < worldOrder.length - 1) {
    const nextWorld = worldOrder[currentWorldIndex + 1];
    return getLevelByWorldAndNumber(nextWorld, 1);
  }

  // No next level (completed all levels)
  return undefined;
}

/**
 * Get previous level in progression
 */
export function getPreviousLevel(currentLevelId: string): Level | undefined {
  const currentLevel = getLevelById(currentLevelId);
  if (!currentLevel) return undefined;

  // If not the first level in world, return previous level in same world
  if (currentLevel.levelNumber > 1) {
    return getLevelByWorldAndNumber(currentLevel.world, currentLevel.levelNumber - 1);
  }

  // If first level in world, return last level of previous world
  const worldOrder: World[] = ['discovery', 'conversions', 'litres', 'mastery'];
  const currentWorldIndex = worldOrder.indexOf(currentLevel.world);

  if (currentWorldIndex > 0) {
    const previousWorld = worldOrder[currentWorldIndex - 1];
    return getLevelByWorldAndNumber(previousWorld, 5);
  }

  // No previous level (at the very first level)
  return undefined;
}

// =============================================================================
// UNLOCK AND PROGRESSION LOGIC
// =============================================================================

/**
 * Check if a level is unlocked for the player
 */
export function isLevelUnlocked(
  levelId: string,
  playerProgress: PlayerProgress
): { unlocked: boolean; reason?: string } {
  const level = getLevelById(levelId);
  if (!level) {
    return { unlocked: false, reason: 'Level not found' };
  }

  // First level is always unlocked
  if (level.id === 'discovery-1') {
    return { unlocked: true };
  }

  // Check prerequisites
  if (level.prerequisites && level.prerequisites.length > 0) {
    for (const prereqId of level.prerequisites) {
      const prereqProgress = playerProgress.levels[prereqId];
      if (!prereqProgress || !prereqProgress.completed) {
        return {
          unlocked: false,
          reason: `Vous devez d'abord compléter: ${getLevelById(prereqId)?.title}`,
        };
      }
    }
  }

  // Check unlock requirements
  if (level.unlockRequirements) {
    const { minStars, requiredLevel } = level.unlockRequirements;

    if (minStars && playerProgress.totalStars < minStars) {
      return {
        unlocked: false,
        reason: `Vous avez besoin de ${minStars} étoiles (vous en avez ${playerProgress.totalStars})`,
      };
    }

    if (requiredLevel) {
      const reqProgress = playerProgress.levels[requiredLevel];
      if (!reqProgress || !reqProgress.completed) {
        return {
          unlocked: false,
          reason: `Vous devez d'abord compléter: ${getLevelById(requiredLevel)?.title}`,
        };
      }
    }
  }

  return { unlocked: true };
}

/**
 * Check if a world is unlocked for the player
 */
export function isWorldUnlocked(world: World, playerProgress: PlayerProgress): boolean {
  return playerProgress.unlockedWorlds.includes(world);
}

/**
 * Get list of unlocked levels for player
 */
export function getUnlockedLevels(playerProgress: PlayerProgress): Level[] {
  return ALL_LEVELS.filter((level) => {
    const { unlocked } = isLevelUnlocked(level.id, playerProgress);
    return unlocked;
  });
}

/**
 * Get list of completed levels for player
 */
export function getCompletedLevels(playerProgress: PlayerProgress): Level[] {
  return ALL_LEVELS.filter((level) => {
    const progress = playerProgress.levels[level.id];
    return progress && progress.completed;
  });
}

/**
 * Calculate stars earned for a level based on pour count
 */
export function calculateStars(level: Level, pourCount: number): number {
  if (pourCount <= level.starThresholds.threeStar) return 3;
  if (pourCount <= level.starThresholds.twoStar) return 2;
  if (pourCount <= level.starThresholds.oneStar) return 1;
  return 0; // Failed (shouldn't happen if success criteria met)
}

/**
 * Get recommended next level for player
 */
export function getRecommendedLevel(playerProgress: PlayerProgress): Level | undefined {
  // If player has a current level, return it
  const currentLevel = getLevelById(playerProgress.currentLevelId);
  if (currentLevel) {
    const { unlocked } = isLevelUnlocked(currentLevel.id, playerProgress);
    if (unlocked) {
      const progress = playerProgress.levels[currentLevel.id];
      if (!progress || !progress.completed) {
        return currentLevel;
      }
    }
  }

  // Find first unlocked incomplete level
  const unlockedLevels = getUnlockedLevels(playerProgress);
  for (const level of unlockedLevels) {
    const progress = playerProgress.levels[level.id];
    if (!progress || !progress.completed) {
      return level;
    }
  }

  // All unlocked levels completed, return next locked level (for preview)
  const completedLevels = getCompletedLevels(playerProgress);
  if (completedLevels.length > 0) {
    const lastCompleted = completedLevels[completedLevels.length - 1];
    return getNextLevel(lastCompleted.id);
  }

  // Default to first level
  return getLevelById('discovery-1');
}

// =============================================================================
// SUCCESS CRITERIA EVALUATION
// =============================================================================

/**
 * Check if success criteria is met
 */
export function checkSuccessCriteria(
  criteria: SuccessCriteria,
  beakers: Array<{ id: string; currentVolume: number; unit: string }>,
  pourCount: number
): { met: boolean; message?: string } {
  const tolerance = criteria.tolerance || 0.1;

  switch (criteria.type) {
    case 'exact_volume': {
      if (!criteria.targetBeakerId || criteria.targetVolume === undefined) {
        return { met: false, message: 'Invalid criteria configuration' };
      }

      const beaker = beakers.find((b) => b.id === criteria.targetBeakerId);
      if (!beaker) {
        return { met: false, message: 'Target beaker not found' };
      }

      const diff = Math.abs(beaker.currentVolume - criteria.targetVolume);
      const met = diff <= tolerance;

      return {
        met,
        message: met
          ? `✅ ${criteria.description}`
          : `❌ Volume actuel: ${beaker.currentVolume.toFixed(2)} ${beaker.unit}, cible: ${criteria.targetVolume} ${beaker.unit}`,
      };
    }

    case 'range_volume': {
      if (
        !criteria.targetBeakerId ||
        criteria.minVolume === undefined ||
        criteria.maxVolume === undefined
      ) {
        return { met: false, message: 'Invalid criteria configuration' };
      }

      const beaker = beakers.find((b) => b.id === criteria.targetBeakerId);
      if (!beaker) {
        return { met: false, message: 'Target beaker not found' };
      }

      const met =
        beaker.currentVolume >= criteria.minVolume && beaker.currentVolume <= criteria.maxVolume;

      return {
        met,
        message: met
          ? `✅ ${criteria.description}`
          : `❌ Volume doit être entre ${criteria.minVolume} et ${criteria.maxVolume} ${beaker.unit}`,
      };
    }

    case 'empty_source': {
      if (!criteria.targetBeakerId) {
        return { met: false, message: 'Invalid criteria configuration' };
      }

      const beaker = beakers.find((b) => b.id === criteria.targetBeakerId);
      if (!beaker) {
        return { met: false, message: 'Target beaker not found' };
      }

      const met = beaker.currentVolume <= tolerance;

      return {
        met,
        message: met
          ? `✅ ${criteria.description}`
          : `❌ Bécher doit être vide (${beaker.currentVolume.toFixed(2)} ${beaker.unit} restant)`,
      };
    }

    case 'fill_target': {
      if (!criteria.targetBeakerId || criteria.targetVolume === undefined) {
        return { met: false, message: 'Invalid criteria configuration' };
      }

      const beaker = beakers.find((b) => b.id === criteria.targetBeakerId);
      if (!beaker) {
        return { met: false, message: 'Target beaker not found' };
      }

      const diff = Math.abs(beaker.currentVolume - criteria.targetVolume);
      const met = diff <= tolerance;

      return {
        met,
        message: met ? `✅ ${criteria.description}` : `❌ Bécher doit être rempli à sa capacité`,
      };
    }

    case 'equal_volumes': {
      if (!criteria.targetBeakerIds || criteria.targetVolume === undefined) {
        return { met: false, message: 'Invalid criteria configuration' };
      }

      const targetBeakers = beakers.filter((b) => criteria.targetBeakerIds?.includes(b.id));
      if (targetBeakers.length !== criteria.targetBeakerIds.length) {
        return { met: false, message: 'Some target beakers not found' };
      }

      const allMatch = targetBeakers.every((beaker) => {
        const diff = Math.abs(beaker.currentVolume - criteria.targetVolume!);
        return diff <= tolerance;
      });

      return {
        met: allMatch,
        message: allMatch
          ? `✅ ${criteria.description}`
          : `❌ Tous les béchers doivent avoir ${criteria.targetVolume} ${targetBeakers[0]?.unit}`,
      };
    }

    case 'minimum_pours': {
      if (criteria.maxPours === undefined) {
        return { met: false, message: 'Invalid criteria configuration' };
      }

      const met = pourCount <= criteria.maxPours;

      return {
        met,
        message: met
          ? `✅ ${criteria.description} (${pourCount} versements)`
          : `❌ Trop de versements: ${pourCount}/${criteria.maxPours}`,
      };
    }

    case 'unit_conversion': {
      // This is more of a demonstration criteria, checked by other volume checks
      return { met: true, message: `✅ ${criteria.description}` };
    }

    default:
      return { met: false, message: 'Unknown criteria type' };
  }
}

/**
 * Check if all success criteria are met for a level
 */
export function checkLevelComplete(
  level: Level,
  beakers: Array<{ id: string; currentVolume: number; unit: string }>,
  pourCount: number
): { complete: boolean; results: Array<{ criteria: SuccessCriteria; met: boolean; message?: string }> } {
  const results = level.successCriteria.map((criteria) => ({
    criteria,
    ...checkSuccessCriteria(criteria, beakers, pourCount),
  }));

  const complete = results.every((result) => result.met);

  return { complete, results };
}

// =============================================================================
// STATISTICS AND ANALYTICS
// =============================================================================

/**
 * Calculate completion percentage for player
 */
export function calculateCompletionPercentage(playerProgress: PlayerProgress): number {
  const totalLevels = ALL_LEVELS.length;
  const completedLevels = playerProgress.completedLevels;
  return Math.round((completedLevels / totalLevels) * 100);
}

/**
 * Calculate average stars per level
 */
export function calculateAverageStars(playerProgress: PlayerProgress): number {
  const completedLevels = Object.values(playerProgress.levels).filter((p) => p.completed);
  if (completedLevels.length === 0) return 0;

  const totalStars = completedLevels.reduce((sum, progress) => sum + progress.stars, 0);
  return Math.round((totalStars / completedLevels.length) * 10) / 10;
}

/**
 * Get world completion statistics
 */
export function getWorldStatistics(
  world: World,
  playerProgress: PlayerProgress
): {
  totalLevels: number;
  completedLevels: number;
  totalStars: number;
  maxStars: number;
  completionPercentage: number;
} {
  const worldLevels = getLevelsByWorld(world);
  const completedLevels = worldLevels.filter((level) => {
    const progress = playerProgress.levels[level.id];
    return progress && progress.completed;
  }).length;

  const totalStars = worldLevels.reduce((sum, level) => {
    const progress = playerProgress.levels[level.id];
    return sum + (progress?.stars || 0);
  }, 0);

  const maxStars = worldLevels.length * 3;
  const completionPercentage = Math.round((completedLevels / worldLevels.length) * 100);

  return {
    totalLevels: worldLevels.length,
    completedLevels,
    totalStars,
    maxStars,
    completionPercentage,
  };
}

/**
 * Get player's best performances (3-star levels)
 */
export function getPerfectLevels(playerProgress: PlayerProgress): Level[] {
  return ALL_LEVELS.filter((level) => {
    const progress = playerProgress.levels[level.id];
    return progress && progress.stars === 3;
  });
}

/**
 * Get levels player struggled with (completed but only 1 star)
 */
export function getChallengingLevels(playerProgress: PlayerProgress): Level[] {
  return ALL_LEVELS.filter((level) => {
    const progress = playerProgress.levels[level.id];
    return progress && progress.completed && progress.stars === 1;
  });
}

// =============================================================================
// INITIALIZATION
// =============================================================================

/**
 * Create initial player progress
 */
export function createInitialPlayerProgress(): PlayerProgress {
  return {
    currentWorld: 'discovery',
    currentLevelId: 'discovery-1',
    totalStars: 0,
    completedLevels: 0,
    levels: {},
    unlockedWorlds: ['discovery'],
  };
}

/**
 * Initialize level progress for a new level attempt
 */
export function createInitialLevelProgress(levelId: string): LevelProgress {
  return {
    levelId,
    completed: false,
    stars: 0,
    attempts: 1,
    unlockedHints: [],
    firstAttemptAt: new Date(),
  };
}

// =============================================================================
// EXPORTS
// =============================================================================

export const levelUtils = {
  // Lookup
  getLevelById,
  getWorldById,
  getLevelsByWorld,
  getLevelByWorldAndNumber,
  getNextLevel,
  getPreviousLevel,

  // Unlocking
  isLevelUnlocked,
  isWorldUnlocked,
  getUnlockedLevels,
  getCompletedLevels,
  getRecommendedLevel,

  // Success
  checkSuccessCriteria,
  checkLevelComplete,
  calculateStars,

  // Statistics
  calculateCompletionPercentage,
  calculateAverageStars,
  getWorldStatistics,
  getPerfectLevels,
  getChallengingLevels,

  // Initialization
  createInitialPlayerProgress,
  createInitialLevelProgress,
};

export default levelUtils;
