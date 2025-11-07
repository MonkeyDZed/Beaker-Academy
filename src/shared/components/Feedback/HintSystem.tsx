/**
 * HintSystem Component
 * Progressive hint system with visual feedback and animations
 */

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, ChevronRight, X } from 'lucide-react';

// =============================================================================
// TYPES
// =============================================================================

export interface HintSystemProps {
  /** Array of hint messages */
  hints: string[];
  /** Show the hint system */
  show: boolean;
  /** Callback to close the hint system */
  onClose: () => void;
  /** Callback when hint is consumed */
  onHintUsed?: (hintIndex: number) => void;
  /** Maximum hints to show */
  maxHints?: number;
  /** Show all hints at once instead of progressive */
  showAllHints?: boolean;
}

// =============================================================================
// HINT CARD COMPONENT
// =============================================================================

interface HintCardProps {
  hint: string;
  index: number;
  isRevealed: boolean;
  onReveal: () => void;
  isLast: boolean;
}

function HintCard({ hint, index, isRevealed, onReveal, isLast }: HintCardProps) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      {/* Hint number badge */}
      <div className="absolute -left-3 -top-3 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg z-10">
        {index + 1}
      </div>

      {/* Hint card */}
      <div
        className={`
          relative overflow-hidden rounded-lg border-2 transition-all duration-300
          ${isRevealed
            ? 'bg-white border-yellow-400 shadow-lg'
            : 'bg-gradient-to-br from-gray-100 to-gray-200 border-gray-300 cursor-pointer hover:shadow-md'
          }
        `}
        onClick={!isRevealed ? onReveal : undefined}
      >
        {/* Revealed hint */}
        {isRevealed ? (
          <motion.div
            className="p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700 leading-relaxed">{hint}</p>
            </div>
          </motion.div>
        ) : (
          // Unrevealed hint (clickable)
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-gray-400 rounded-full animate-pulse" />
                <span className="text-gray-500 font-medium">
                  Cliquez pour révéler l'indice
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        )}

        {/* Glow effect when revealed */}
        {isRevealed && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-yellow-100/50 via-transparent to-yellow-100/50"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
            }}
          />
        )}
      </div>

      {/* Connector line to next hint */}
      {!isLast && (
        <div className="flex justify-center py-2">
          <div className="w-0.5 h-6 bg-gradient-to-b from-gray-300 to-transparent" />
        </div>
      )}
    </motion.div>
  );
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================

/**
 * HintSystem Component
 *
 * Progressive hint revelation system with visual feedback.
 * Hints are revealed one by one or all at once based on configuration.
 *
 * @example
 * ```tsx
 * <HintSystem
 *   hints={[
 *     "Commencez par verser le bécher A dans B",
 *     "Ensuite versez B dans C pour obtenir 75mL",
 *     "Utilisez C pour mesurer exactement"
 *   ]}
 *   show={showHints}
 *   onClose={() => setShowHints(false)}
 *   onHintUsed={(index) => console.log(`Hint ${index} revealed`)}
 * />
 * ```
 */
export function HintSystem({
  hints,
  show,
  onClose,
  onHintUsed,
  maxHints,
  showAllHints = false,
}: HintSystemProps) {
  const [revealedHints, setRevealedHints] = useState<Set<number>>(
    showAllHints ? new Set(hints.map((_, i) => i)) : new Set()
  );

  const visibleHints = maxHints ? hints.slice(0, maxHints) : hints;

  /**
   * Reveal a hint
   */
  const revealHint = useCallback((index: number) => {
    setRevealedHints(prev => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
    onHintUsed?.(index);
  }, [onHintUsed]);

  /**
   * Close and reset
   */
  const handleClose = useCallback(() => {
    if (!showAllHints) {
      setRevealedHints(new Set());
    }
    onClose();
  }, [onClose, showAllHints]);

  if (!show || hints.length === 0) return null;

  const revealedCount = revealedHints.size;
  const totalCount = visibleHints.length;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
      >
        <motion.div
          className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Indices</h2>
                  <p className="text-white/90 text-sm">
                    {revealedCount} / {totalCount} révélé{revealedCount > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Hints List */}
          <div className="p-6 overflow-y-auto max-h-[calc(80vh-140px)]">
            <div className="space-y-0">
              {visibleHints.map((hint, index) => (
                <HintCard
                  key={index}
                  hint={hint}
                  index={index}
                  isRevealed={revealedHints.has(index) || showAllHints}
                  onReveal={() => revealHint(index)}
                  isLast={index === visibleHints.length - 1}
                />
              ))}
            </div>

            {/* All hints revealed message */}
            {revealedCount === totalCount && !showAllHints && (
              <motion.div
                className="mt-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p className="text-green-700 font-semibold">
                  ✨ Tous les indices ont été révélés !
                </p>
                <p className="text-green-600 text-sm mt-1">
                  Utilisez ces informations pour résoudre le niveau
                </p>
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>
                💡 Astuce : Réfléchissez avant de révéler tous les indices
              </span>
              <button
                onClick={handleClose}
                className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-white font-semibold rounded-lg transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Export default
 */
export default HintSystem;
