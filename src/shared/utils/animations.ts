/**
 * Animation Utilities
 * Reusable Framer Motion variants and easing functions for consistent animations
 */

import type { Variants } from 'framer-motion';

// =============================================================================
// EASING FUNCTIONS
// =============================================================================

/**
 * Custom easing curves for smooth, natural animations
 */
export const easings = {
  // Standard easings
  easeIn: [0.4, 0, 1, 1] as const,
  easeOut: [0, 0, 0.2, 1] as const,
  easeInOut: [0.4, 0, 0.2, 1] as const,

  // Custom easings
  smooth: [0.25, 0.1, 0.25, 1] as const,
  bounce: [0.68, -0.55, 0.265, 1.55] as const,
  elastic: [0.175, 0.885, 0.32, 1.275] as const,

  // Spring-like easings
  snappy: [0.77, 0, 0.175, 1] as const,
  gentle: [0.33, 1, 0.68, 1] as const,
};

/**
 * Spring configurations for physics-based animations
 */
export const springs = {
  // Standard springs
  default: {
    type: 'spring' as const,
    stiffness: 300,
    damping: 30,
  },

  // Bouncy spring
  bouncy: {
    type: 'spring' as const,
    stiffness: 400,
    damping: 10,
  },

  // Smooth spring
  smooth: {
    type: 'spring' as const,
    stiffness: 100,
    damping: 20,
  },

  // Stiff spring
  stiff: {
    type: 'spring' as const,
    stiffness: 500,
    damping: 25,
  },

  // Gentle spring
  gentle: {
    type: 'spring' as const,
    stiffness: 200,
    damping: 40,
  },
};

/**
 * Duration presets (in seconds)
 */
export const durations = {
  instant: 0,
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  slower: 0.8,
  slowest: 1.2,
};

// =============================================================================
// COMMON TRANSITIONS
// =============================================================================

/**
 * Common transition configurations
 */
export const transitions = {
  // Fast transition
  fast: {
    duration: durations.fast,
    ease: easings.easeOut,
  } as const,

  // Normal transition
  normal: {
    duration: durations.normal,
    ease: easings.easeOut,
  } as const,

  // Slow transition
  slow: {
    duration: durations.slow,
    ease: easings.smooth,
  } as const,

  // Spring transition
  spring: springs.default,

  // Bouncy transition
  bouncy: springs.bouncy,
};

// =============================================================================
// FADE VARIANTS
// =============================================================================

/**
 * Simple fade in/out
 */
export const fade: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

/**
 * Fade with custom duration
 */
export const fadeWithDuration = (duration: number = durations.normal): Variants => ({
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration } },
  exit: { opacity: 0, transition: { duration: duration * 0.75 } },
});

// =============================================================================
// SLIDE VARIANTS
// =============================================================================

/**
 * Slide from top
 */
export const slideFromTop: Variants = {
  initial: { y: -20, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: transitions.normal },
  exit: { y: -20, opacity: 0, transition: transitions.fast },
};

/**
 * Slide from bottom
 */
export const slideFromBottom: Variants = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: transitions.normal },
  exit: { y: 20, opacity: 0, transition: transitions.fast },
};

/**
 * Slide from left
 */
export const slideFromLeft: Variants = {
  initial: { x: -20, opacity: 0 },
  animate: { x: 0, opacity: 1, transition: transitions.normal },
  exit: { x: -20, opacity: 0, transition: transitions.fast },
};

/**
 * Slide from right
 */
export const slideFromRight: Variants = {
  initial: { x: 20, opacity: 0 },
  animate: { x: 0, opacity: 1, transition: transitions.normal },
  exit: { x: 20, opacity: 0, transition: transitions.fast },
};

// =============================================================================
// SCALE VARIANTS
// =============================================================================

/**
 * Scale up from center
 */
export const scaleUp: Variants = {
  initial: { scale: 0.9, opacity: 0 },
  animate: { scale: 1, opacity: 1, transition: transitions.spring },
  exit: { scale: 0.9, opacity: 0, transition: transitions.fast },
};

/**
 * Scale down (shrink)
 */
export const scaleDown: Variants = {
  initial: { scale: 1.1, opacity: 0 },
  animate: { scale: 1, opacity: 1, transition: transitions.spring },
  exit: { scale: 0.95, opacity: 0, transition: transitions.fast },
};

/**
 * Pop effect (bouncy scale)
 */
export const pop: Variants = {
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1, transition: transitions.bouncy },
  exit: { scale: 0, opacity: 0, transition: transitions.fast },
};

// =============================================================================
// ROTATION VARIANTS
// =============================================================================

/**
 * Rotate in clockwise
 */
export const rotateIn: Variants = {
  initial: { rotate: -90, opacity: 0 },
  animate: { rotate: 0, opacity: 1, transition: transitions.spring },
  exit: { rotate: 90, opacity: 0, transition: transitions.fast },
};

/**
 * Flip horizontally
 */
export const flipHorizontal: Variants = {
  initial: { rotateY: -90, opacity: 0 },
  animate: { rotateY: 0, opacity: 1, transition: transitions.spring },
  exit: { rotateY: 90, opacity: 0, transition: transitions.fast },
};

/**
 * Flip vertically
 */
export const flipVertical: Variants = {
  initial: { rotateX: -90, opacity: 0 },
  animate: { rotateX: 0, opacity: 1, transition: transitions.spring },
  exit: { rotateX: 90, opacity: 0, transition: transitions.fast },
};

// =============================================================================
// COMBINED VARIANTS
// =============================================================================

/**
 * Slide and fade from bottom (page transition)
 */
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.normal,
      ease: easings.easeOut,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: durations.fast,
      ease: easings.easeIn,
    },
  },
};

/**
 * Scale and fade
 */
export const scaleAndFade: Variants = {
  initial: { scale: 0.95, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: durations.normal,
      ease: easings.smooth,
    },
  },
  exit: {
    scale: 0.95,
    opacity: 0,
    transition: {
      duration: durations.fast,
      ease: easings.easeIn,
    },
  },
};

/**
 * Slide, scale, and fade
 */
export const slideScaleFade: Variants = {
  initial: { y: 20, scale: 0.95, opacity: 0 },
  animate: {
    y: 0,
    scale: 1,
    opacity: 1,
    transition: transitions.spring,
  },
  exit: {
    y: -10,
    scale: 0.98,
    opacity: 0,
    transition: transitions.fast,
  },
};

// =============================================================================
// STAGGER ANIMATIONS
// =============================================================================

/**
 * Stagger configuration for list animations
 */
export const staggerConfig = {
  // Fast stagger
  fast: {
    delayChildren: 0,
    staggerChildren: 0.05,
  },

  // Normal stagger
  normal: {
    delayChildren: 0.1,
    staggerChildren: 0.1,
  },

  // Slow stagger
  slow: {
    delayChildren: 0.2,
    staggerChildren: 0.15,
  },
};

/**
 * Container variant for staggered children
 */
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: staggerConfig.normal,
  },
  exit: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

/**
 * Child variant for staggered animations
 */
export const staggerChild: Variants = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: transitions.normal },
  exit: { y: -10, opacity: 0, transition: transitions.fast },
};

// =============================================================================
// HOVER & TAP ANIMATIONS
// =============================================================================

/**
 * Lift on hover
 */
export const hoverLift = {
  whileHover: {
    y: -4,
    scale: 1.02,
    transition: transitions.fast,
  },
  whileTap: {
    scale: 0.98,
    transition: transitions.fast,
  },
};

/**
 * Scale on hover
 */
export const hoverScale = {
  whileHover: {
    scale: 1.05,
    transition: transitions.spring,
  },
  whileTap: {
    scale: 0.95,
    transition: transitions.fast,
  },
};

/**
 * Glow on hover (shadow effect)
 */
export const hoverGlow = {
  whileHover: {
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
    transition: transitions.fast,
  },
  whileTap: {
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
    transition: transitions.fast,
  },
};

/**
 * Rotate on hover
 */
export const hoverRotate = {
  whileHover: {
    rotate: [0, -10, 10, -10, 0],
    transition: { duration: 0.5 },
  },
};

// =============================================================================
// LOADING ANIMATIONS
// =============================================================================

/**
 * Pulse animation
 */
export const pulse: Variants = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.8, 1],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: easings.easeInOut,
    },
  },
};

/**
 * Spin animation
 */
export const spin: Variants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: 'linear' as const,
    },
  },
};

/**
 * Bounce animation
 */
export const bounce: Variants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      ease: easings.easeInOut,
    },
  },
};

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Create a custom stagger delay
 */
export const createStagger = (index: number, baseDelay: number = 0.1): number => {
  return index * baseDelay;
};

/**
 * Create a custom fade variant with delay
 */
export const fadeWithDelay = (delay: number = 0): Variants => ({
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      delay,
      duration: durations.normal,
    },
  },
  exit: { opacity: 0 },
});

/**
 * Create a custom slide variant with direction and delay
 */
export const slideWithDelay = (
  direction: 'up' | 'down' | 'left' | 'right',
  delay: number = 0
): any => {
  const distance = 20;
  const axis = direction === 'left' || direction === 'right' ? 'x' : 'y';
  const value =
    direction === 'up' || direction === 'left' ? -distance : distance;

  return {
    initial: { [axis]: value, opacity: 0 },
    animate: {
      [axis]: 0,
      opacity: 1,
      transition: {
        delay,
        duration: durations.normal,
        ease: easings.easeOut,
      },
    },
    exit: {
      [axis]: -value / 2,
      opacity: 0,
      transition: {
        duration: durations.fast,
        ease: easings.easeIn,
      },
    },
  };
};

/**
 * Create a custom scale variant with delay
 */
export const scaleWithDelay = (delay: number = 0): Variants => ({
  initial: { scale: 0.9, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      delay,
      ...transitions.spring,
    },
  },
  exit: {
    scale: 0.9,
    opacity: 0,
    transition: transitions.fast,
  },
});

/**
 * Combine multiple animation properties
 */
export const combineVariants = (...variants: Variants[]): Variants => {
  return variants.reduce((acc, variant) => {
    return {
      initial: { ...acc.initial, ...variant.initial },
      animate: { ...acc.animate, ...variant.animate },
      exit: { ...acc.exit, ...variant.exit },
    };
  }, {} as Variants);
};

// =============================================================================
// EXPORT ALL
// =============================================================================

export default {
  // Easings & Springs
  easings,
  springs,
  durations,
  transitions,

  // Basic animations
  fade,
  fadeWithDuration,

  // Slide animations
  slideFromTop,
  slideFromBottom,
  slideFromLeft,
  slideFromRight,

  // Scale animations
  scaleUp,
  scaleDown,
  pop,

  // Rotation animations
  rotateIn,
  flipHorizontal,
  flipVertical,

  // Combined animations
  pageTransition,
  scaleAndFade,
  slideScaleFade,

  // Stagger animations
  staggerConfig,
  staggerContainer,
  staggerChild,

  // Hover animations
  hoverLift,
  hoverScale,
  hoverGlow,
  hoverRotate,

  // Loading animations
  pulse,
  spin,
  bounce,

  // Utility functions
  createStagger,
  fadeWithDelay,
  slideWithDelay,
  scaleWithDelay,
  combineVariants,
};
