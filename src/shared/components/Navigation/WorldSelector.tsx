/**
 * WorldSelector Component
 * Grid display for world selection with progress tracking
 */

import { motion } from 'framer-motion';
import { Lock, Star, MapPin } from 'lucide-react';
import { useSound } from '@/shared/hooks';
import { hoverLift } from '@/shared/utils';

// =============================================================================
// TYPES
// =============================================================================

export interface World {
  id: string;
  name: string;
  description: string;
  color: string;
  bgGradient: string;
  icon: string;
  levelCount: number;
  order: number;
}

export interface WorldProgress {
  worldId: string;
  levelsCompleted: number;
  totalLevels: number;
  stars: number;
  maxStars: number;
  unlocked: boolean;
}

export interface WorldSelectorProps {
  /** Available worlds */
  worlds: World[];
  /** Player progress for each world */
  worldProgress: Record<string, WorldProgress>;
  /** Callback when world is selected */
  onWorldSelect: (worldId: string) => void;
  /** Grid columns (responsive) */
  gridCols?: 'auto' | 2 | 3 | 4;
}

// =============================================================================
// WORLD CARD COMPONENT
// =============================================================================

interface WorldCardProps {
  world: World;
  progress: WorldProgress;
  onSelect: () => void;
}

function WorldCard({ world, progress, onSelect }: WorldCardProps) {
  const { playSound } = useSound();
  const completionPercentage = Math.round(
    (progress.levelsCompleted / progress.totalLevels) * 100
  );

  const isLocked = !progress.unlocked;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: world.order * 0.1 }}
    >
      <motion.button
        onClick={() => {
          if (!isLocked) {
            playSound('click');
            onSelect();
          }
        }}
        disabled={isLocked}
        className={`
          w-full text-left
          ${isLocked ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
        `}
        {...(!isLocked ? hoverLift : {})}
      >
        <div
          className={`
            relative overflow-hidden rounded-2xl shadow-lg
            ${isLocked ? 'bg-gray-200' : 'bg-white'}
            border-2 transition-all
            ${isLocked ? 'border-gray-300' : 'border-transparent hover:border-blue-200 hover:shadow-2xl'}
          `}
        >
          {/* Header with Gradient */}
          <div
            className={`
              h-40 p-6 flex flex-col items-center justify-center text-white
              ${isLocked ? 'bg-gradient-to-br from-gray-400 to-gray-500' : `bg-gradient-to-br ${world.bgGradient}`}
            `}
          >
            {/* World Icon/Number */}
            <div className="text-6xl mb-2">{world.icon}</div>

            {/* Lock Overlay */}
            {isLocked && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center bg-black/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Lock className="w-12 h-12 text-white drop-shadow-lg" />
              </motion.div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Title and Badge */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className={`text-xl font-bold ${isLocked ? 'text-gray-600' : 'text-gray-900'}`}>
                  {world.name}
                </h3>
                <p className={`text-sm mt-1 ${isLocked ? 'text-gray-500' : 'text-gray-600'}`}>
                  {world.description}
                </p>
              </div>

              {!isLocked && progress.levelsCompleted > 0 && (
                <div className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                  {completionPercentage}%
                </div>
              )}
            </div>

            {/* Progress Stats */}
            <div className="mt-4 space-y-2">
              {/* Levels Progress */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>Niveaux</span>
                </div>
                <span className={`font-semibold ${isLocked ? 'text-gray-500' : 'text-gray-900'}`}>
                  {isLocked ? '🔒' : `${progress.levelsCompleted} / ${progress.totalLevels}`}
                </span>
              </div>

              {/* Stars Progress */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span>Étoiles</span>
                </div>
                <span className={`font-semibold ${isLocked ? 'text-gray-500' : 'text-gray-900'}`}>
                  {isLocked ? '🔒' : `${progress.stars} / ${progress.maxStars}`}
                </span>
              </div>

              {/* Progress Bar */}
              {!isLocked && (
                <div className="mt-3 bg-gray-200 rounded-full h-2 overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${world.bgGradient}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${completionPercentage}%` }}
                    transition={{ delay: world.order * 0.1 + 0.3, duration: 0.8 }}
                  />
                </div>
              )}
            </div>

            {/* Action Indicator */}
            {!isLocked && (
              <div className="mt-4 flex items-center text-blue-600 font-semibold text-sm">
                {progress.levelsCompleted === 0 ? 'Commencer' : 'Continuer'}
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            )}
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================

/**
 * WorldSelector Component
 *
 * Grid display for world selection with progress tracking and lock/unlock logic.
 *
 * @example
 * ```tsx
 * <WorldSelector
 *   worlds={ALL_WORLDS}
 *   worldProgress={playerProgress.worlds}
 *   onWorldSelect={(worldId) => navigate(`/volume/world/${worldId}`)}
 *   gridCols={3}
 * />
 * ```
 */
export function WorldSelector({
  worlds,
  worldProgress,
  onWorldSelect,
  gridCols = 'auto',
}: WorldSelectorProps) {
  const gridClassName =
    gridCols === 'auto'
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : `grid-cols-1 md:grid-cols-${gridCols}`;

  return (
    <div className="w-full">
      <div className={`grid ${gridClassName} gap-6`}>
        {worlds
          .sort((a, b) => a.order - b.order)
          .map((world) => (
            <WorldCard
              key={world.id}
              world={world}
              progress={worldProgress[world.id]}
              onSelect={() => onWorldSelect(world.id)}
            />
          ))}
      </div>
    </div>
  );
}

/**
 * Export default
 */
export default WorldSelector;
