/**
 * ModuleSelector Component
 * Home page module selection with animated cards
 */

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Shapes, Calculator } from 'lucide-react';
import { useSound } from '@/shared/hooks';
import { hoverLift } from '@/shared/utils';
import { useTranslation } from 'react-i18next';

// =============================================================================
// TYPES
// =============================================================================

export interface Module {
  id: string;
  title: string;
  description: string;
  path: string;
  icon: typeof BookOpen;
  color: string;
  bgGradient: string;
  available: boolean;
}

export interface ModuleSelectorProps {
  /** Show player statistics */
  showStats?: boolean;
  /** Player progress data */
  playerProgress?: {
    totalStars: number;
    levelsCompleted: number;
    totalLevels: number;
  };
}

// =============================================================================
// CONSTANTS
// =============================================================================

const MODULES: Module[] = [
  {
    id: 'volume',
    title: 'Module Volume',
    description: 'Apprends à mesurer et convertir les volumes avec des béchers interactifs',
    path: '/volume',
    icon: BookOpen,
    color: 'text-blue-600',
    bgGradient: 'from-blue-500 to-purple-600',
    available: true,
  },
  {
    id: 'geometry',
    title: 'Module Géométrie',
    description: 'Découvre les formes et calcule les aires et périmètres',
    path: '/geometry',
    icon: Shapes,
    color: 'text-green-600',
    bgGradient: 'from-green-500 to-teal-600',
    available: false,
  },
  {
    id: 'fractions',
    title: 'Module Fractions',
    description: 'Maîtrise les fractions avec des exercices visuels et interactifs',
    path: '/fractions',
    icon: Calculator,
    color: 'text-orange-600',
    bgGradient: 'from-orange-500 to-red-600',
    available: false,
  },
];

// =============================================================================
// MODULE CARD COMPONENT
// =============================================================================

interface ModuleCardProps {
  module: Module;
  index: number;
}

function ModuleCard({ module, index }: ModuleCardProps) {
  const { playSound } = useSound();
  const { t } = useTranslation('common');
  const Icon = module.icon;

  if (!module.available) {
    // Coming Soon Card
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 * index, duration: 0.5 }}
      >
        <motion.div
          className="h-full bg-gray-100 rounded-2xl shadow-lg overflow-hidden border-2 border-gray-200 opacity-60"
          whileHover={{ scale: 1.01 }}
        >
          {/* Card Header - Grayscale */}
          <div className="h-40 bg-gradient-to-br from-gray-400 to-gray-500 p-6 flex items-center justify-center">
            <Icon className="w-20 h-20 text-white drop-shadow-lg" />
          </div>

          {/* Card Body */}
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-700 mb-3">
              {t(`home.modules.${module.id}.title`)}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              {t(`home.modules.${module.id}.description`)}
            </p>

            <div className="inline-block px-4 py-2 bg-gray-200 text-gray-600 rounded-full text-sm font-semibold">
              {t('home.comingSoon')}
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  // Available Module Card
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index, duration: 0.5 }}
    >
      <Link
        to={module.path}
        onClick={() => playSound('click')}
        className="block h-full"
      >
        <motion.div
          className="h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow overflow-hidden border-2 border-transparent hover:border-blue-200"
          {...hoverLift}
        >
          {/* Card Header with Gradient */}
          <div
            className={`h-40 bg-gradient-to-br ${module.bgGradient} p-6 flex items-center justify-center relative overflow-hidden`}
          >
            {/* Animated Background Pattern */}
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              style={{
                backgroundImage:
                  'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />

            {/* Icon */}
            <motion.div
              whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <Icon className="w-20 h-20 text-white drop-shadow-lg relative z-10" />
            </motion.div>
          </div>

          {/* Card Body */}
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              {t(`home.modules.${module.id}.title`)}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {t(`home.modules.${module.id}.description`)}
            </p>

            {/* Action Button */}
            <div className="flex items-center text-blue-600 font-semibold text-base group">
              <span>{t('home.startAdventure')}</span>
              <motion.svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: 'loop',
                }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </motion.svg>
            </div>
          </div>

          {/* Hover Shine Effect */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
            }}
          />
        </motion.div>
      </Link>
    </motion.div>
  );
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================

/**
 * ModuleSelector Component
 *
 * Home page module selection with animated cards and statistics.
 * Displays 3 educational modules with clear visual hierarchy.
 *
 * @example
 * ```tsx
 * <ModuleSelector
 *   showStats={true}
 *   playerProgress={{
 *     totalStars: 45,
 *     levelsCompleted: 15,
 *     totalLevels: 20
 *   }}
 * />
 * ```
 */
export function ModuleSelector({
  showStats = true,
  playerProgress,
}: ModuleSelectorProps) {
  const { t } = useTranslation('common');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-block mb-6"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' }}
          >
            <span className="text-7xl">🧪</span>
          </motion.div>

          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            {t('home.welcome')}{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
              {t('app.title')}
            </span>
          </h1>

          <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('home.subtitle')}
          </p>
        </motion.div>

        {/* Player Stats */}
        {showStats && playerProgress && (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {/* Total Stars */}
            <motion.div
              className="bg-white rounded-xl p-6 shadow-lg border-2 border-yellow-200"
              whileHover={{ scale: 1.05, borderColor: '#fbbf24' }}
            >
              <div className="flex items-center gap-4">
                <motion.div
                  className="p-4 bg-yellow-100 rounded-lg"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-4xl">⭐</span>
                </motion.div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">
                    {t('home.stats.totalStars')}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">
                    {playerProgress.totalStars}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Levels Completed */}
            <motion.div
              className="bg-white rounded-xl p-6 shadow-lg border-2 border-green-200"
              whileHover={{ scale: 1.05, borderColor: '#10b981' }}
            >
              <div className="flex items-center gap-4">
                <motion.div
                  className="p-4 bg-green-100 rounded-lg"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <span className="text-4xl">🎯</span>
                </motion.div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">
                    {t('home.stats.levelsCompleted')}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">
                    {playerProgress.levelsCompleted} /{' '}
                    {playerProgress.totalLevels}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Completion Percentage */}
            <motion.div
              className="bg-white rounded-xl p-6 shadow-lg border-2 border-blue-200"
              whileHover={{ scale: 1.05, borderColor: '#3b82f6' }}
            >
              <div className="flex items-center gap-4">
                <motion.div
                  className="p-4 bg-blue-100 rounded-lg"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-4xl">📊</span>
                </motion.div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">
                    {t('home.stats.progress')}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">
                    {Math.round(
                      (playerProgress.levelsCompleted /
                        playerProgress.totalLevels) *
                        100
                    )}
                    %
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Module Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {MODULES.map((module, index) => (
            <ModuleCard key={module.id} module={module} index={index} />
          ))}
        </div>

        {/* Footer Message */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p className="text-xl text-gray-600 mb-2">
            {t('home.chooseModule')} 🚀
          </p>
          <p className="text-sm text-gray-500">
            {t('home.newModules')}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Export default
 */
export default ModuleSelector;
