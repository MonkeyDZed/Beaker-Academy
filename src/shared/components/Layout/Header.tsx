/**
 * Header Component
 * Main navigation header with logo, module selector, and settings
 */

import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Settings, Volume2, VolumeX, Home, BookOpen } from 'lucide-react';
import { useSound } from '@/shared/hooks';
import { LanguageSelector } from '../LanguageSelector';

// =============================================================================
// TYPES
// =============================================================================

export interface HeaderProps {
  /** Show module selector */
  showModuleSelector?: boolean;
  /** Current module name */
  currentModule?: string;
  /** Show settings button */
  showSettings?: boolean;
  /** Custom logo URL */
  logoUrl?: string;
  /** Logo alt text */
  logoAlt?: string;
}

interface Module {
  id: string;
  name: string;
  path: string;
  icon: typeof BookOpen;
  color: string;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const MODULES: Module[] = [
  {
    id: 'volume',
    name: 'Volume',
    path: '/volume',
    icon: BookOpen,
    color: 'text-blue-600',
  },
  // Future modules can be added here
  // {
  //   id: 'geometry',
  //   name: 'Géométrie',
  //   path: '/geometry',
  //   icon: Shapes,
  //   color: 'text-green-600',
  // },
];

// =============================================================================
// MAIN COMPONENT
// =============================================================================

/**
 * Header Component
 *
 * Main application header with navigation, logo, and controls.
 *
 * @example
 * ```tsx
 * <Header
 *   showModuleSelector
 *   currentModule="volume"
 *   showSettings
 * />
 * ```
 */
export function Header({
  showModuleSelector = true,
  currentModule,
  showSettings = true,
  logoUrl,
  logoAlt = 'Beaker Academy',
}: HeaderProps) {
  const location = useLocation();
  const { isMuted, toggleMute, playSound } = useSound();

  const isHome = location.pathname === '/';
  const activeModule = currentModule || MODULES.find(m => location.pathname.startsWith(m.path))?.id;

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-3 group"
              onClick={() => playSound('click')}
            >
              {/* Logo */}
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={logoAlt}
                  className="h-10 w-10 object-contain"
                />
              ) : (
                <motion.div
                  className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center"
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6"
                  >
                    {/* Beaker icon */}
                    <path d="M8 2h8M12 2v8l4 8a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2l4-8V2z" />
                    <line x1="8" y1="14" x2="16" y2="14" />
                  </svg>
                </motion.div>
              )}

              {/* Title */}
              <div>
                <h1 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  Beaker Academy
                </h1>
                {activeModule && (
                  <p className="text-xs text-gray-500">
                    Module {MODULES.find(m => m.id === activeModule)?.name}
                  </p>
                )}
              </div>
            </Link>
          </div>

          {/* Module Selector */}
          {showModuleSelector && MODULES.length > 1 && !isHome && (
            <nav className="hidden md:flex items-center gap-2">
              {MODULES.map((module) => {
                const Icon = module.icon;
                const isActive = activeModule === module.id;

                return (
                  <Link
                    key={module.id}
                    to={module.path}
                    onClick={() => playSound('click')}
                  >
                    <motion.div
                      className={`
                        flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors
                        ${isActive
                          ? 'bg-blue-50 text-blue-600 border-2 border-blue-200'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }
                      `}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? module.color : ''}`} />
                      <span className="text-sm">{module.name}</span>
                    </motion.div>
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <LanguageSelector />

            {/* Home Button (only show when not on home) */}
            {!isHome && (
              <Link to="/" onClick={() => playSound('click')}>
                <motion.button
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Retour à l'accueil"
                >
                  <Home className="w-5 h-5" />
                </motion.button>
              </Link>
            )}

            {/* Mute/Unmute Button */}
            <motion.button
              onClick={() => {
                playSound('click');
                toggleMute();
              }}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title={isMuted ? 'Activer le son' : 'Couper le son'}
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </motion.button>

            {/* Settings Button */}
            {showSettings && (
              <motion.button
                onClick={() => playSound('click')}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Paramètres"
              >
                <Settings className="w-5 h-5" />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

/**
 * Export default
 */
export default Header;
