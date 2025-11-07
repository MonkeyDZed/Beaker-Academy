/**
 * LevelSelector Component
 * Grid-based level selection with lock/unlock logic and progress tracking
 */

import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Star, CheckCircle, Clock } from 'lucide-react';
import { useMemo } from 'react';
import type { Level, PlayerProgress, World } from '../types';
import { isLevelUnlocked, getLevelsByWorld } from '../levels';

// =============================================================================
// TYPES
// =============================================================================

export interface LevelSelectorProps {
  /** Current world to display levels from */
  world: World;
  /** Player progress data */
  playerProgress: PlayerProgress;
  /** Callback when level is selected */
  onLevelSelect: (level: Level) => void;
  /** Optional custom grid columns */
  gridCols?: 'auto' | 2 | 3 | 4 | 5;
  /** Show level details on hover */
  showHoverDetails?: boolean;
}

interface LevelCardProps {
  level: Level;
  isLocked: boolean;
  lockReason?: string;
  stars: number;
  completed: boolean;
  onSelect: () => void;
  showHoverDetails: boolean;
}

// =============================================================================
// LEVEL CARD COMPONENT
// =============================================================================

function LevelCard({
  level,
  isLocked,
  lockReason,
  stars,
  completed,
  onSelect,
  showHoverDetails,
}: LevelCardProps) {
  /**
   * Difficulty color mapping
   */
  const difficultyColors = {
    beginner: 'bg-green-100 text-green-700 border-green-300',
    easy: 'bg-blue-100 text-blue-700 border-blue-300',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    hard: 'bg-orange-100 text-orange-700 border-orange-300',
    expert: 'bg-red-100 text-red-700 border-red-300',
  };

  /**
   * Card variants for animation
   */
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 25,
      },
    },
    hover: {
      scale: isLocked ? 1 : 1.05,
      transition: { duration: 0.2 },
    },
    tap: {
      scale: isLocked ? 1 : 0.95,
    },
  } as const;

  /**
   * Render star display
   */
  const renderStars = () => {
    return (
      <div className="flex gap-1 justify-center mt-2">
        {[1, 2, 3].map((starNum) => (
          <Star
            key={starNum}
            className={`w-4 h-4 ${
              starNum <= stars
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-gray-200 text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={!isLocked ? 'hover' : undefined}
      whileTap={!isLocked ? 'tap' : undefined}
      className={`
        relative rounded-lg border-2 p-4 cursor-pointer overflow-hidden
        ${isLocked ? 'bg-gray-100 border-gray-300 opacity-60 cursor-not-allowed' : 'bg-white border-primary-300 hover:border-primary-500 hover:shadow-lg'}
        transition-all duration-200
      `}
      onClick={isLocked ? undefined : onSelect}
    >
      {/* Lock Overlay */}
      {isLocked && (
        <motion.div
          className="absolute inset-0 bg-gray-900/10 backdrop-blur-sm flex items-center justify-center z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-center p-2">
            <Lock className="w-8 h-8 mx-auto mb-2 text-gray-600" />
            {lockReason && showHoverDetails && (
              <p className="text-xs text-gray-700 max-w-[150px]">{lockReason}</p>
            )}
          </div>
        </motion.div>
      )}

      {/* Level Number Badge */}
      <div className="absolute top-2 left-2">
        <div className={`rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm ${difficultyColors[level.difficulty]}`}>
          {level.levelNumber}
        </div>
      </div>

      {/* Completion Badge */}
      {completed && !isLocked && (
        <motion.div
          className="absolute top-2 right-2"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <CheckCircle className="w-6 h-6 text-green-500 fill-green-100" />
        </motion.div>
      )}

      {/* Level Content */}
      <div className="pt-8">
        <h3 className="font-semibold text-sm text-center mb-1 line-clamp-2 min-h-[2.5rem]">
          {level.title}
        </h3>

        {/* Difficulty Badge */}
        <div className="flex justify-center mb-2">
          <span className={`text-xs px-2 py-0.5 rounded-full ${difficultyColors[level.difficulty]}`}>
            {level.difficulty}
          </span>
        </div>

        {/* Stars */}
        {completed && renderStars()}

        {/* Time Estimate */}
        <div className="flex items-center justify-center gap-1 mt-2 text-xs text-gray-500">
          <Clock className="w-3 h-3" />
          <span>{level.estimatedTime} min</span>
        </div>

        {/* Hover Details */}
        {showHoverDetails && !isLocked && (
          <motion.div
            className="mt-2 pt-2 border-t border-gray-200"
            initial={{ opacity: 0, height: 0 }}
            whileHover={{ opacity: 1, height: 'auto' }}
          >
            <p className="text-xs text-gray-600 line-clamp-2">{level.objective}</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

// =============================================================================
// LEVEL SELECTOR COMPONENT
// =============================================================================

export function LevelSelector({
  world,
  playerProgress,
  onLevelSelect,
  gridCols = 'auto',
  showHoverDetails = true,
}: LevelSelectorProps) {
  /**
   * Get levels for current world with unlock status
   */
  const worldLevels = useMemo(() => {
    const levels = getLevelsByWorld(world);

    return levels.map((level) => {
      const { unlocked, reason } = isLevelUnlocked(level.id, playerProgress);
      const progress = playerProgress.levels[level.id];

      return {
        level,
        isLocked: !unlocked,
        lockReason: reason,
        stars: progress?.stars || 0,
        completed: progress?.completed || false,
      };
    });
  }, [world, playerProgress]);

  /**
   * Grid columns class
   */
  const gridColsClass = useMemo(() => {
    if (gridCols === 'auto') {
      return 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5';
    }
    return `grid-cols-${gridCols}`;
  }, [gridCols]);

  /**
   * Container variants for staggered animation
   */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  /**
   * Calculate world statistics
   */
  const worldStats = useMemo(() => {
    const total = worldLevels.length;
    const completed = worldLevels.filter((l) => l.completed).length;
    const totalStars = worldLevels.reduce((sum, l) => sum + l.stars, 0);
    const maxStars = total * 3;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, totalStars, maxStars, percentage };
  }, [worldLevels]);

  return (
    <div className="w-full">
      {/* World Statistics Header */}
      <div className="mb-6 p-4 bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg border border-primary-200">
        <div className="flex items-center justify-between flex-wrap gap-4">
          {/* Progress */}
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-primary-600" />
            <div>
              <p className="text-sm font-semibold text-primary-900">Progression</p>
              <p className="text-xs text-primary-700">
                {worldStats.completed}/{worldStats.total} niveaux ({worldStats.percentage}%)
              </p>
            </div>
          </div>

          {/* Stars */}
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-400" />
            <div>
              <p className="text-sm font-semibold text-primary-900">Étoiles</p>
              <p className="text-xs text-primary-700">
                {worldStats.totalStars}/{worldStats.maxStars} étoiles
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full sm:w-48">
            <div className="h-2 bg-primary-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
                initial={{ width: 0 }}
                animate={{ width: `${worldStats.percentage}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Level Grid */}
      <motion.div
        className={`grid ${gridColsClass} gap-4`}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence mode="popLayout">
          {worldLevels.map(({ level, isLocked, lockReason, stars, completed }) => (
            <LevelCard
              key={level.id}
              level={level}
              isLocked={isLocked}
              lockReason={lockReason}
              stars={stars}
              completed={completed}
              onSelect={() => onLevelSelect(level)}
              showHoverDetails={showHoverDetails}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {worldLevels.length === 0 && (
        <motion.div
          className="text-center py-12 text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-lg font-medium">Aucun niveau disponible</p>
          <p className="text-sm mt-2">Ce monde sera bientôt disponible</p>
        </motion.div>
      )}
    </div>
  );
}

/**
 * Export default
 */
export default LevelSelector;
