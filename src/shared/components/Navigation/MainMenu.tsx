/**
 * MainMenu Component
 * Main menu for module selection and navigation
 */

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Play, Trophy, Settings } from 'lucide-react';
import { useSound } from '@/shared/hooks';

// =============================================================================
// TYPES
// =============================================================================

export interface MainMenuProps {
  /** Show player statistics */
  showStats?: boolean;
  /** Player progress data */
  playerProgress?: {
    totalStars: number;
    levelsCompleted: number;
    totalLevels: number;
  };
}

interface MenuItem {
  id: string;
  title: string;
  description: string;
  path: string;
  icon: typeof BookOpen;
  color: string;
  bgGradient: string;
  available: boolean;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const MENU_ITEMS: MenuItem[] = [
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
  // Future modules
  // {
  //   id: 'geometry',
  //   title: 'Module Géométrie',
  //   description: 'Découvre les formes et calcule les aires et périmètres',
  //   path: '/geometry',
  //   icon: Shapes,
  //   color: 'text-green-600',
  //   bgGradient: 'from-green-500 to-teal-600',
  //   available: false,
  // },
];

// =============================================================================
// MAIN COMPONENT
// =============================================================================

/**
 * MainMenu Component
 *
 * Main menu displaying available modules and player progress.
 *
 * @example
 * ```tsx
 * <MainMenu
 *   showStats
 *   playerProgress={{
 *     totalStars: 45,
 *     levelsCompleted: 15,
 *     totalLevels: 20
 *   }}
 * />
 * ```
 */
export function MainMenu({ showStats = true, playerProgress }: MainMenuProps) {
  const { playSound } = useSound();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Bienvenue à{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              Beaker Academy
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Une plateforme interactive pour apprendre les mathématiques en
            s'amusant
          </p>
        </motion.div>

        {/* Player Stats */}
        {showStats && playerProgress && (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {/* Total Stars */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Trophy className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Étoiles totales</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {playerProgress.totalStars}
                  </p>
                </div>
              </div>
            </div>

            {/* Levels Completed */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Play className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Niveaux complétés</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {playerProgress.levelsCompleted} / {playerProgress.totalLevels}
                  </p>
                </div>
              </div>
            </div>

            {/* Completion Percentage */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Settings className="w-6 h-6 text-blue-600 animate-spin-slow" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Progression</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {Math.round(
                      (playerProgress.levelsCompleted / playerProgress.totalLevels) * 100
                    )}
                    %
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Module Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MENU_ITEMS.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
              >
                {item.available ? (
                  <Link
                    to={item.path}
                    onClick={() => playSound('click')}
                    className="block h-full"
                  >
                    <motion.div
                      className="h-full bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden border-2 border-transparent hover:border-blue-200"
                      whileHover={{ scale: 1.02, y: -4 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Card Header with Gradient */}
                      <div
                        className={`h-32 bg-gradient-to-br ${item.bgGradient} p-6 flex items-center justify-center`}
                      >
                        <Icon className="w-16 h-16 text-white drop-shadow-lg" />
                      </div>

                      {/* Card Body */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {item.description}
                        </p>

                        <div className="mt-4 flex items-center text-blue-600 font-semibold text-sm">
                          Commencer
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
                      </div>
                    </motion.div>
                  </Link>
                ) : (
                  // Coming Soon Card
                  <motion.div
                    className="h-full bg-gray-100 rounded-2xl shadow-lg overflow-hidden border-2 border-gray-200 opacity-60"
                    whileHover={{ scale: 1.01 }}
                  >
                    {/* Card Header - Grayscale */}
                    <div className="h-32 bg-gradient-to-br from-gray-400 to-gray-500 p-6 flex items-center justify-center">
                      <Icon className="w-16 h-16 text-white drop-shadow-lg" />
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-700 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {item.description}
                      </p>

                      <div className="mt-4 inline-block px-3 py-1 bg-gray-200 text-gray-600 rounded-full text-xs font-semibold">
                        Bientôt disponible
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Footer Message */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <p className="text-gray-600">
            Choisis un module pour commencer ton apprentissage 🚀
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Export default
 */
export default MainMenu;
