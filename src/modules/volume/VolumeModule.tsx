/**
 * VolumeModule Component
 * Main game container orchestrating the volume learning experience
 */

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RotateCcw,
  Lightbulb,
  Star,
  ArrowRight,
  Home,
  Trophy,
  Target,
  Volume2,
  VolumeX,
  List
} from 'lucide-react';
import { BeakerContainer } from './components/BeakerContainer';
import { useVolumeStore } from './store/volumeStore';
import { getLevelById, checkLevelComplete, calculateStars } from './levels';
import { useSound } from '../../shared/hooks';
import { useTranslation } from 'react-i18next';
import { getTranslatedLevel } from '@/i18n/levelTranslations';
import type { Level } from './types';

// =============================================================================
// TYPES
// =============================================================================

interface VolumeModuleProps {
  /** Optional level ID override (for testing) */
  levelId?: string;
  /** Callback when level is completed */
  onComplete?: (stars: number) => void;
}

// =============================================================================
// SUCCESS MODAL COMPONENT
// =============================================================================

interface SuccessModalProps {
  level: Level;
  stars: number;
  moves: number;
  onNext: () => void;
  onRestart: () => void;
  onLevels: () => void;
  isLastLevel: boolean;
}

function SuccessModal({ level, stars, moves, onNext, onRestart, onLevels, isLastLevel }: SuccessModalProps) {
  const { t } = useTranslation('common');

  /**
   * Confetti animation
   */
  useEffect(() => {
    // Simple confetti effect - could be enhanced with canvas-confetti library
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 0.5 + 's';
      document.body.appendChild(confetti);

      setTimeout(() => confetti.remove(), 3000);
    }
  }, []);

  /**
   * Messages based on stars
   */
  const getMessage = () => {
    if (stars === 3) return t('successModal.perfect');
    if (stars === 2) return t('successModal.excellent');
    return t('successModal.bravo');
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative overflow-hidden"
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        {/* Success Header */}
        <div className="text-center mb-6">
          <motion.div
            className="inline-block mb-4"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30, delay: 0.2 }}
          >
            <Trophy className="w-16 h-16 text-yellow-500" />
          </motion.div>

          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {getMessage()}
          </h2>

          <p className="text-gray-600">
            {t('successModal.levelCompleted', { number: level.levelNumber })}
          </p>
        </div>

        {/* Stars Display */}
        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3].map((starNum) => (
            <motion.div
              key={starNum}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: 'spring',
                stiffness: 500,
                damping: 30,
                delay: 0.3 + starNum * 0.1,
              }}
            >
              <Star
                className={`w-12 h-12 ${
                  starNum <= stars
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'fill-gray-200 text-gray-300'
                }`}
              />
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">{t('successModal.movesUsed')}</span>
            <span className="font-semibold text-gray-900">{moves}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">{t('successModal.optimal')}</span>
            <span className="font-semibold text-gray-900">
              {level.starThresholds.threeStar}
            </span>
          </div>
          {stars === 3 && (
            <motion.div
              className="text-center text-green-600 font-semibold pt-2 border-t"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {t('successModal.optimalPerformance')}
            </motion.div>
          )}
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <motion.button
            onClick={onNext}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {t('successModal.nextLevel')}
            <ArrowRight className="w-5 h-5" />
          </motion.button>

          <div className="grid grid-cols-2 gap-3">
            <motion.button
              onClick={onRestart}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RotateCcw className="w-4 h-4" />
              {t('actions.restart')}
            </motion.button>

            <motion.button
              onClick={isLastLevel ? onLevels : onLevels}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isLastLevel ? (
                <>
                  <Home className="w-4 h-4" />
                  {t('successModal.home')}
                </>
              ) : (
                <>
                  <List className="w-4 h-4" />
                  {t('successModal.levels')}
                </>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Confetti Styles */}
      <style>{`
        @keyframes confetti-fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }

        .confetti {
          position: fixed;
          top: -10px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          animation: confetti-fall 3s linear forwards;
          pointer-events: none;
          z-index: 100;
        }
      `}</style>
    </motion.div>
  );
}

// =============================================================================
// HINT MODAL COMPONENT
// =============================================================================

interface HintModalProps {
  hints: string[];
  currentHintIndex: number;
  onNext: () => void;
  onClose: () => void;
}

function HintModal({ hints, currentHintIndex, onNext, onClose }: HintModalProps) {
  const { t } = useTranslation('common');
  const hasNextHint = currentHintIndex < hints.length - 1;

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-40 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3 mb-4">
          <Lightbulb className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-2">
              {t('hintModal.hintNumber', { current: currentHintIndex + 1, total: hints.length })}
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {hints[currentHintIndex]}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          {hasNextHint && (
            <button
              onClick={onNext}
              className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              {t('hintModal.nextHint')}
            </button>
          )}
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            {t('actions.close')}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// =============================================================================
// VOLUME MODULE COMPONENT
// =============================================================================

export function VolumeModule({ levelId: levelIdProp, onComplete }: VolumeModuleProps) {
  const navigate = useNavigate();
  const { id: levelIdParam } = useParams<{ id: string }>();
  const levelId = levelIdProp || levelIdParam || 'discovery-1';
  const { t: tLevels, i18n } = useTranslation('levels');
  const { t } = useTranslation('common');

  // State
  const [level, setLevel] = useState<Level | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);
  const [earnedStars, setEarnedStars] = useState(0);

  // Store
  const {
    gameState,
    initLevel,
    loadLevel,
    resetLevel,
    completeLevel,
  } = useVolumeStore();

  const beakers = gameState.beakers;
  const moves = gameState.moves;
  const isGameActive = gameState.isActive;

  // Sound system
  const { playSound, isMuted, toggleMute } = useSound();

  /**
   * Load level on mount or ID change
   */
  useEffect(() => {
    const loadedLevel = getLevelById(levelId);
    if (loadedLevel) {
      // Translate the level
      const translatedLevel = getTranslatedLevel(loadedLevel, tLevels);
      setLevel(translatedLevel);
      // Convert string ID to number for store
      const numericId = typeof loadedLevel.id === 'string'
        ? parseInt(loadedLevel.id.split('-').pop() || '1', 10)
        : loadedLevel.id;
      initLevel(numericId);
      loadLevel(translatedLevel); // Load beakers and level config
      setShowSuccess(false);
      setCurrentHintIndex(0);
    } else {
      console.error(`Level not found: ${levelId}`);
      navigate('/volume');
    }
  }, [levelId, initLevel, loadLevel, navigate, tLevels]);

  /**
   * Re-translate level when language changes
   */
  useEffect(() => {
    const loadedLevel = getLevelById(levelId);
    if (loadedLevel) {
      const translatedLevel = getTranslatedLevel(loadedLevel, tLevels);
      setLevel(translatedLevel);
    }
  }, [i18n.language, levelId, tLevels]);

  /**
   * Check level completion on beaker changes
   */
  useEffect(() => {
    if (!level || !isGameActive || beakers.length === 0) return;

    const { complete } = checkLevelComplete(level, beakers, moves);

    if (complete) {
      const stars = calculateStars(level, moves);
      setEarnedStars(stars);
      completeLevel();

      // Call onComplete callback if provided
      onComplete?.(stars);

      // Play success sound and star sounds
      playSound('success');
      setTimeout(() => {
        for (let i = 0; i < stars; i++) {
          setTimeout(() => playSound('star'), i * 300);
        }
      }, 500);

      // Show success modal after 2 seconds delay
      // This gives students time to understand what happened
      setTimeout(() => {
        setShowSuccess(true);
      }, 2000);
    }
  }, [beakers, moves, level, isGameActive, completeLevel, playSound, onComplete]);

  /**
   * Handle reset
   */
  const handleReset = useCallback(() => {
    if (level) {
      playSound('click');
      resetLevel();
      // Convert string ID to number for store
      const numericId = typeof level.id === 'string'
        ? parseInt(level.id.split('-').pop() || '1', 10)
        : level.id;
      initLevel(numericId);
      loadLevel(level); // Reload beakers
      setShowSuccess(false);
      setCurrentHintIndex(0);
    }
  }, [level, resetLevel, initLevel, loadLevel, playSound]);

  /**
   * Handle hint
   */
  const handleShowHint = useCallback(() => {
    if (level && level.hints.length > 0) {
      playSound('hint');
      setShowHint(true);
    }
  }, [level, playSound]);

  const handleNextHint = useCallback(() => {
    if (level && currentHintIndex < level.hints.length - 1) {
      setCurrentHintIndex(prev => prev + 1);
    }
  }, [level, currentHintIndex]);

  /**
   * Handle next level
   */
  const handleNextLevel = useCallback(() => {
    // TODO: Implement getNextLevel logic
    navigate('/volume');
  }, [navigate]);

  /**
   * Handle return to levels page
   */
  const handleLevels = useCallback(() => {
    playSound('click');
    if (level) {
      // Determine if this is the last level of the world (level 5)
      const isLastLevel = level.levelNumber === 5;

      if (isLastLevel) {
        // Last level: go to home page
        navigate('/volume');
      } else {
        // Not last level: go to world's level selection page
        navigate(`/volume/world/${level.world}`);
      }
    } else {
      // Fallback: go to home
      navigate('/volume');
    }
  }, [level, navigate, playSound]);

  /**
   * Handle home button in header
   */
  const handleHome = useCallback(() => {
    navigate('/volume');
  }, [navigate]);

  if (!level) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">{t('game.loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Level Info */}
            <div className="flex items-center gap-4">
              <button
                onClick={handleHome}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Home className="w-5 h-5 text-gray-600" />
              </button>

              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {t('game.level')} {level.levelNumber}: {level.title}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <Target className="w-4 h-4 text-primary-600" />
                  <p className="text-sm text-gray-600">{level.objective}</p>
                </div>
              </div>
            </div>

            {/* Difficulty Badge */}
            <div className={`
              px-3 py-1 rounded-full text-sm font-semibold
              ${level.difficulty === 'beginner' ? 'bg-green-100 text-green-700' : ''}
              ${level.difficulty === 'easy' ? 'bg-blue-100 text-blue-700' : ''}
              ${level.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' : ''}
              ${level.difficulty === 'hard' ? 'bg-orange-100 text-orange-700' : ''}
              ${level.difficulty === 'expert' ? 'bg-red-100 text-red-700' : ''}
            `}>
              {t(`game.difficulty.${level.difficulty}`)}
            </div>
          </div>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <BeakerContainer
          beakers={beakers}
          layout="horizontal"
          disabled={!isGameActive || showSuccess}
        />
      </main>

      {/* Footer Controls */}
      <footer className="bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Moves Counter */}
            <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg">
              <span className="text-gray-600 text-sm">{t('game.pours')}</span>
              <span className="font-bold text-gray-900">{moves}</span>
              <span className="text-gray-400 text-sm">
                / {level.starThresholds.threeStar} {t('game.optimal')}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              {/* Mute Button */}
              <motion.button
                onClick={() => {
                  playSound('click');
                  toggleMute();
                }}
                className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title={isMuted ? t('game.enableSound') : t('game.muteSound')}
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </motion.button>

              {/* Reset Button */}
              <motion.button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={!isGameActive}
              >
                <RotateCcw className="w-4 h-4" />
                {t('actions.restart')}
              </motion.button>

              {/* Hint Button */}
              {level.hints.length > 0 && (
                <motion.button
                  onClick={handleShowHint}
                  className="flex items-center gap-2 px-4 py-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 font-semibold rounded-lg transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={!isGameActive}
                >
                  <Lightbulb className="w-4 h-4" />
                  {t('actions.hint')} ({currentHintIndex + 1}/{level.hints.length})
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <SuccessModal
            level={level}
            stars={earnedStars}
            moves={moves}
            onNext={handleNextLevel}
            onRestart={handleReset}
            onLevels={handleLevels}
            isLastLevel={level.levelNumber === 5}
          />
        )}
      </AnimatePresence>

      {/* Hint Modal */}
      <AnimatePresence>
        {showHint && level.hints.length > 0 && (
          <HintModal
            hints={level.hints.map(h => h.text)}
            currentHintIndex={currentHintIndex}
            onNext={handleNextHint}
            onClose={() => setShowHint(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Export default
 */
export default VolumeModule;
