/**
 * FeedbackToast Component
 * Lightweight toast notifications for user feedback
 */

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, AlertCircle, Info } from 'lucide-react';

// =============================================================================
// TYPES
// =============================================================================

export type FeedbackType = 'success' | 'error' | 'warning' | 'info';

export interface FeedbackToastProps {
  /** Message to display */
  message: string;
  /** Type of feedback */
  type: FeedbackType;
  /** Show the toast */
  show: boolean;
  /** Duration in milliseconds (0 for manual dismiss) */
  duration?: number;
  /** Callback when toast closes */
  onClose?: () => void;
  /** Position of the toast */
  position?: 'top' | 'bottom' | 'top-right' | 'bottom-right';
}

// =============================================================================
// CONSTANTS
// =============================================================================

const FEEDBACK_CONFIG: Record<FeedbackType, {
  icon: typeof CheckCircle;
  bgColor: string;
  textColor: string;
  iconColor: string;
  borderColor: string;
}> = {
  success: {
    icon: CheckCircle,
    bgColor: 'bg-green-50',
    textColor: 'text-green-800',
    iconColor: 'text-green-500',
    borderColor: 'border-green-200',
  },
  error: {
    icon: XCircle,
    bgColor: 'bg-red-50',
    textColor: 'text-red-800',
    iconColor: 'text-red-500',
    borderColor: 'border-red-200',
  },
  warning: {
    icon: AlertCircle,
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-800',
    iconColor: 'text-yellow-500',
    borderColor: 'border-yellow-200',
  },
  info: {
    icon: Info,
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-800',
    iconColor: 'text-blue-500',
    borderColor: 'border-blue-200',
  },
};

const POSITION_CLASSES = {
  top: 'top-4 left-1/2 -translate-x-1/2',
  bottom: 'bottom-4 left-1/2 -translate-x-1/2',
  'top-right': 'top-4 right-4',
  'bottom-right': 'bottom-4 right-4',
};

const ANIMATION_VARIANTS = {
  top: {
    initial: { opacity: 0, y: -50, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -50, scale: 0.9 },
  },
  bottom: {
    initial: { opacity: 0, y: 50, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 50, scale: 0.9 },
  },
  'top-right': {
    initial: { opacity: 0, x: 50, scale: 0.9 },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: 50, scale: 0.9 },
  },
  'bottom-right': {
    initial: { opacity: 0, x: 50, scale: 0.9 },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: 50, scale: 0.9 },
  },
};

// =============================================================================
// MAIN COMPONENT
// =============================================================================

/**
 * FeedbackToast Component
 *
 * Lightweight toast notification for user feedback with automatic dismissal.
 *
 * @example
 * ```tsx
 * <FeedbackToast
 *   message="Versement réussi!"
 *   type="success"
 *   show={showToast}
 *   duration={3000}
 *   onClose={() => setShowToast(false)}
 *   position="top"
 * />
 * ```
 */
export function FeedbackToast({
  message,
  type,
  show,
  duration = 3000,
  onClose,
  position = 'top',
}: FeedbackToastProps) {
  const config = FEEDBACK_CONFIG[type];
  const Icon = config.icon;
  const positionClass = POSITION_CLASSES[position];
  const animation = ANIMATION_VARIANTS[position];

  // Auto-dismiss after duration
  useEffect(() => {
    if (show && duration > 0 && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className={`fixed ${positionClass} z-50 pointer-events-auto`}
          initial={animation.initial}
          animate={animation.animate}
          exit={animation.exit}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 25,
          }}
        >
          <div
            className={`
              ${config.bgColor} ${config.borderColor}
              border-2 rounded-lg shadow-lg px-4 py-3 min-w-[300px] max-w-md
            `}
          >
            <div className="flex items-center gap-3">
              <Icon className={`w-5 h-5 ${config.iconColor} flex-shrink-0`} />
              <p className={`${config.textColor} font-medium text-sm`}>
                {message}
              </p>
            </div>

            {/* Progress bar for duration */}
            {duration > 0 && (
              <motion.div
                className={`absolute bottom-0 left-0 h-1 ${config.bgColor.replace('50', '200')}`}
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: duration / 1000, ease: 'linear' }}
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Export default
 */
export default FeedbackToast;
