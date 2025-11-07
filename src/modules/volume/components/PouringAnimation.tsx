/**
 * PouringAnimation Component
 * Visual representation of liquid pouring between beakers
 * Uses Framer Motion for smooth, physics-based animations
 *
 * Enhanced Features:
 * - Multi-layer liquid stream with realistic flow
 * - Advanced dash offset animation with multiple speeds
 * - Particle burst splash effects
 * - Concentric ripple effects with staggered timing
 */

import { motion, AnimatePresence } from 'framer-motion';
import { usePouringAnimation } from '@/modules/volume/hooks/usePouringAnimation';

/**
 * PouringAnimation Props
 */
export interface PouringAnimationProps {
  /** Optional CSS class name */
  className?: string;

  /** Liquid color (defaults to source beaker color) */
  liquidColor?: string;

  /** Stream width in pixels */
  streamWidth?: number;

  /** Show debug information */
  debug?: boolean;
}

/**
 * PouringAnimation Component
 * Renders animated liquid stream during pour operations
 *
 * Enhanced Features:
 * - Multi-layer Bezier curve liquid stream with realistic width variation
 * - Advanced animated flow effect with multiple dash layers and speeds
 * - Particle burst splash animation with random directions and sizes
 * - Concentric ripple effects with staggered timing and fade-out
 * - Synchronized with pour progress for realistic physics
 *
 * @example
 * ```tsx
 * <PouringAnimation
 *   liquidColor="#3b82f6"
 *   streamWidth={8}
 * />
 * ```
 */
export function PouringAnimation({
  className = '',
  liquidColor,
  streamWidth = 8,
  debug = false,
}: PouringAnimationProps) {
  const {
    isPouringActive,
    progress,
    sourceBeaker,
    destinationBeaker,
    animationConfig,
    getStreamPath,
  } = usePouringAnimation();

  // Don't render if no active pour
  if (!isPouringActive || !sourceBeaker || !destinationBeaker) {
    return null;
  }

  // Use source beaker color if not specified
  const streamColor = liquidColor || sourceBeaker.color;

  // Calculate stream path
  const streamPath = getStreamPath(progress);

  // Generate splash particle positions (8 particles in circular pattern)
  const splashParticles = Array.from({ length: 8 }, (_, i) => ({
    angle: (i * Math.PI * 2) / 8,
    distance: 15 + Math.random() * 10,
    size: 3 + Math.random() * 4,
    delay: Math.random() * 0.1,
  }));

  return (
    <AnimatePresence>
      {isPouringActive && (
        <motion.svg
          className={`absolute inset-0 pointer-events-none ${className}`}
          style={{ zIndex: 100 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Main Liquid Stream (Center) */}
          <motion.path
            d={streamPath}
            stroke={streamColor}
            strokeWidth={streamWidth}
            strokeLinecap="round"
            fill="none"
            initial={{
              pathLength: 0,
              opacity: 0,
            }}
            animate={{
              pathLength: progress,
              opacity: progress > 0.1 ? 1 : 0,
            }}
            transition={{
              pathLength: {
                duration: animationConfig.duration / 1000,
                ease: 'easeInOut',
              },
              opacity: {
                duration: 0.2,
              },
            }}
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2))',
            }}
          />

          {/* Left Stream Layer (slightly offset) */}
          <motion.path
            d={streamPath}
            stroke={streamColor}
            strokeWidth={streamWidth * 0.7}
            strokeLinecap="round"
            fill="none"
            opacity={0.5}
            initial={{
              pathLength: 0,
              x: -2,
            }}
            animate={{
              pathLength: progress,
              x: -2,
            }}
            transition={{
              pathLength: {
                duration: animationConfig.duration / 1000,
                ease: 'easeInOut',
              },
            }}
          />

          {/* Right Stream Layer (slightly offset) */}
          <motion.path
            d={streamPath}
            stroke={streamColor}
            strokeWidth={streamWidth * 0.7}
            strokeLinecap="round"
            fill="none"
            opacity={0.5}
            initial={{
              pathLength: 0,
              x: 2,
            }}
            animate={{
              pathLength: progress,
              x: 2,
            }}
            transition={{
              pathLength: {
                duration: animationConfig.duration / 1000,
                ease: 'easeInOut',
              },
            }}
          />

          {/* Fast Flow Effect (Primary Dashed Layer) */}
          <motion.path
            d={streamPath}
            stroke={streamColor}
            strokeWidth={streamWidth * 0.6}
            strokeLinecap="round"
            strokeDasharray="8 16"
            fill="none"
            opacity={0.7}
            animate={{
              strokeDashoffset: [0, -24],
              pathLength: progress,
            }}
            transition={{
              strokeDashoffset: {
                duration: 0.5,
                repeat: Infinity,
                ease: 'linear',
              },
              pathLength: {
                duration: animationConfig.duration / 1000,
                ease: 'easeInOut',
              },
            }}
          />

          {/* Medium Flow Effect (Secondary Dashed Layer) */}
          <motion.path
            d={streamPath}
            stroke={streamColor}
            strokeWidth={streamWidth * 0.4}
            strokeLinecap="round"
            strokeDasharray="12 24"
            fill="none"
            opacity={0.5}
            animate={{
              strokeDashoffset: [0, -36],
              pathLength: progress,
            }}
            transition={{
              strokeDashoffset: {
                duration: 0.8,
                repeat: Infinity,
                ease: 'linear',
              },
              pathLength: {
                duration: animationConfig.duration / 1000,
                ease: 'easeInOut',
              },
            }}
          />

          {/* Slow Flow Effect (Tertiary Dashed Layer) */}
          <motion.path
            d={streamPath}
            stroke={streamColor}
            strokeWidth={streamWidth * 0.3}
            strokeLinecap="round"
            strokeDasharray="16 32"
            fill="none"
            opacity={0.3}
            animate={{
              strokeDashoffset: [0, -48],
              pathLength: progress,
            }}
            transition={{
              strokeDashoffset: {
                duration: 1.2,
                repeat: Infinity,
                ease: 'linear',
              },
              pathLength: {
                duration: animationConfig.duration / 1000,
                ease: 'easeInOut',
              },
            }}
          />

          {/* Enhanced Splash Effects at Destination */}
          {progress > 0.5 && (
            <motion.g>
              {/* Central Splash Burst */}
              <motion.circle
                cx={destinationBeaker.position.x + 50}
                cy={destinationBeaker.position.y}
                r={0}
                fill={streamColor}
                opacity={0.7}
                animate={{
                  r: [0, 18, 0],
                  opacity: [0.7, 0.4, 0],
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatDelay: 0.15,
                  ease: 'easeOut',
                }}
              />

              {/* Secondary Central Splash */}
              <motion.circle
                cx={destinationBeaker.position.x + 50}
                cy={destinationBeaker.position.y}
                r={0}
                fill={streamColor}
                opacity={0.5}
                animate={{
                  r: [0, 12, 0],
                  opacity: [0.5, 0.2, 0],
                }}
                transition={{
                  duration: 0.4,
                  repeat: Infinity,
                  repeatDelay: 0.2,
                  ease: 'easeOut',
                }}
              />

              {/* Splash Particles (8 particles radiating outward) */}
              {splashParticles.map((particle, index) => {
                const x = destinationBeaker.position.x + 50 + Math.cos(particle.angle) * particle.distance;
                const y = destinationBeaker.position.y + Math.sin(particle.angle) * particle.distance;

                return (
                  <motion.circle
                    key={`particle-${index}`}
                    cx={destinationBeaker.position.x + 50}
                    cy={destinationBeaker.position.y}
                    r={particle.size}
                    fill={streamColor}
                    opacity={0.6}
                    animate={{
                      cx: [destinationBeaker.position.x + 50, x],
                      cy: [destinationBeaker.position.y, y],
                      r: [particle.size, particle.size * 0.5, 0],
                      opacity: [0.6, 0.4, 0],
                    }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                      repeatDelay: 0.2,
                      delay: particle.delay,
                      ease: 'easeOut',
                    }}
                  />
                );
              })}

              {/* Concentric Ripple Effect - Ring 1 (Inner) */}
              <motion.circle
                cx={destinationBeaker.position.x + 50}
                cy={destinationBeaker.position.y}
                r={5}
                fill="none"
                stroke={streamColor}
                strokeWidth={2.5}
                opacity={0.5}
                animate={{
                  r: [5, 30],
                  opacity: [0.5, 0],
                  strokeWidth: [2.5, 1],
                }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  repeatDelay: 0.2,
                  ease: 'easeOut',
                }}
              />

              {/* Concentric Ripple Effect - Ring 2 (Middle) */}
              <motion.circle
                cx={destinationBeaker.position.x + 50}
                cy={destinationBeaker.position.y}
                r={5}
                fill="none"
                stroke={streamColor}
                strokeWidth={2}
                opacity={0.4}
                animate={{
                  r: [5, 35],
                  opacity: [0.4, 0],
                  strokeWidth: [2, 0.8],
                }}
                transition={{
                  duration: 1.0,
                  repeat: Infinity,
                  repeatDelay: 0.2,
                  delay: 0.15,
                  ease: 'easeOut',
                }}
              />

              {/* Concentric Ripple Effect - Ring 3 (Outer) */}
              <motion.circle
                cx={destinationBeaker.position.x + 50}
                cy={destinationBeaker.position.y}
                r={5}
                fill="none"
                stroke={streamColor}
                strokeWidth={1.5}
                opacity={0.3}
                animate={{
                  r: [5, 40],
                  opacity: [0.3, 0],
                  strokeWidth: [1.5, 0.5],
                }}
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  repeatDelay: 0.2,
                  delay: 0.3,
                  ease: 'easeOut',
                }}
              />
            </motion.g>
          )}

          {/* Debug Information */}
          {debug && (
            <g>
              <text
                x={10}
                y={20}
                fill="#000"
                fontSize="12"
                fontFamily="monospace"
              >
                Progress: {(progress * 100).toFixed(1)}%
              </text>
              <text
                x={10}
                y={40}
                fill="#000"
                fontSize="12"
                fontFamily="monospace"
              >
                Duration: {animationConfig.duration}ms
              </text>
              <text
                x={10}
                y={60}
                fill="#000"
                fontSize="12"
                fontFamily="monospace"
              >
                Source: {sourceBeaker.id}
              </text>
              <text
                x={10}
                y={80}
                fill="#000"
                fontSize="12"
                fontFamily="monospace"
              >
                Dest: {destinationBeaker.id}
              </text>
            </g>
          )}
        </motion.svg>
      )}
    </AnimatePresence>
  );
}

/**
 * Export default
 */
export default PouringAnimation;
