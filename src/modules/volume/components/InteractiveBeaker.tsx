/**
 * InteractiveBeaker Component
 * Wraps Beaker with drag-and-drop and click interactions
 * Provides visual feedback animations (highlight, shake, pulse)
 * Enhanced with glow hover effect for better interactivity
 */

import { motion } from 'framer-motion';
import { Beaker } from './Beaker';
import { useDragAndDropContext } from '@/modules/volume/hooks/DragAndDropContext';
import type { Beaker as BeakerType } from '@/modules/volume/types';

/**
 * InteractiveBeaker Props
 */
export interface InteractiveBeakerProps {
  /** Beaker data */
  beaker: BeakerType;

  /** Optional CSS class */
  className?: string;

  /** Disable interactions */
  disabled?: boolean;

  /** Custom highlight color */
  highlightColor?: string;
}

/**
 * InteractiveBeaker Component
 * Wraps Beaker with full interaction capabilities
 *
 * Features:
 * - Drag-and-drop support with HTML5 Drag API
 * - Click-based pouring (two-click interaction)
 * - Visual feedback animations (highlight, shake, pulse)
 * - Cursor changes based on interaction state
 * - Automatic validation and error handling
 *
 * @example
 * ```tsx
 * <InteractiveBeaker
 *   beaker={beaker}
 *   highlightColor="#10b981"
 * />
 * ```
 */
export function InteractiveBeaker({
  beaker,
  className = '',
  disabled = false,
  highlightColor = '#10b981',
}: InteractiveBeakerProps) {
  const {
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDrop,
    handleBeakerClick,
    getBeakerFeedback,
  } = useDragAndDropContext();

  const feedback = getBeakerFeedback(beaker.id);

  // ==========================================================================
  // Drag Event Handlers
  // ==========================================================================

  const onDragStart = (e: React.DragEvent) => {
    if (disabled || !beaker.isInteractive) {
      e.preventDefault();
      return;
    }

    // Set drag data
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('beakerId', beaker.id);

    handleDragStart(beaker.id);
  };

  const onDragOver = (e: React.DragEvent) => {
    if (disabled || !beaker.isInteractive) {
      return;
    }

    e.preventDefault();
    handleDragOver(beaker.id);
  };

  const onDrop = (e: React.DragEvent) => {
    if (disabled) {
      return;
    }

    e.preventDefault();
    handleDrop(beaker.id);
  };

  const onDragEnd = () => {
    handleDragEnd();
  };

  // ==========================================================================
  // Click Event Handlers
  // ==========================================================================

  const onClick = () => {
    console.log('🖱️ Beaker clicked:', beaker.id, '| disabled:', disabled, '| isInteractive:', beaker.isInteractive);

    if (disabled || !beaker.isInteractive) {
      console.warn('⚠️ Click blocked - disabled:', disabled, 'isInteractive:', beaker.isInteractive);
      return;
    }

    console.log('✅ Calling handleBeakerClick for:', beaker.id);
    handleBeakerClick(beaker.id);
  };

  // ==========================================================================
  // Animation Variants
  // ==========================================================================

  /**
   * Shake animation for invalid operations
   */
  const shakeVariants = {
    idle: { x: 0 },
    shake: {
      x: [-5, 5, -5, 5, -3, 3, 0],
      transition: {
        duration: 0.5,
        ease: 'easeInOut' as const,
      },
    },
  };

  /**
   * Pulse animation for selection
   */
  const pulseVariants = {
    idle: { scale: 1, opacity: 1 },
    pulse: {
      scale: [1, 1.05, 1],
      opacity: [1, 0.8, 1],
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
  };

  /**
   * Highlight ring animation
   */
  const highlightVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1.05,
      opacity: 0.6,
      transition: {
        duration: 0.3,
        ease: 'easeOut' as const,
      },
    },
  };

  /**
   * Glow hover animation
   */
  const glowHoverVariants = {
    idle: {
      boxShadow: '0 0 0px rgba(59, 130, 246, 0)',
      scale: 1,
    },
    hover: {
      boxShadow: '0 0 30px rgba(59, 130, 246, 0.6), 0 0 60px rgba(59, 130, 246, 0.3)',
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: 'easeOut' as const,
      },
    },
  };

  // ==========================================================================
  // Render
  // ==========================================================================

  return (
    <div
      className={`relative inline-block ${className}`}
      draggable={!disabled && beaker.isInteractive}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      onClick={onClick}
      style={{
        cursor: disabled ? 'default' : feedback.cursorStyle,
        userSelect: 'none',
      }}
    >
      <motion.div
        variants={shakeVariants}
        animate={feedback.shouldShake ? 'shake' : 'idle'}
      >
        {/* Glow Hover Effect Wrapper */}
        <motion.div
          variants={glowHoverVariants}
          initial="idle"
          whileHover={!disabled && beaker.isInteractive ? 'hover' : 'idle'}
          style={{ borderRadius: '12px' }}
        >
          {/* Highlight Ring */}
          {feedback.shouldHighlight && (
            <motion.div
              className="absolute inset-0 rounded-lg pointer-events-none"
              style={{
                border: `3px solid ${highlightColor}`,
                boxShadow: `0 0 20px ${highlightColor}`,
              }}
              variants={highlightVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            />
          )}

          {/* Pulse Animation Wrapper */}
          <motion.div
            variants={pulseVariants}
            animate={feedback.shouldPulse ? 'pulse' : 'idle'}
          >
            {/* Beaker Component */}
            <Beaker beaker={beaker} />
          </motion.div>

          {/* Interactive State Indicator */}
          {!disabled && beaker.isInteractive && (
            <motion.div
              className="absolute top-0 right-0 w-3 h-3 rounded-full bg-green-500"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.2 }}
            />
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Export default
 */
export default InteractiveBeaker;
