/**
 * SuccessAnimation Component
 * Advanced confetti and star animation for level completion celebrations
 */

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles } from 'lucide-react';

// =============================================================================
// TYPES
// =============================================================================

export interface SuccessAnimationProps {
  /** Number of stars earned (0-3) */
  stars: number;
  /** Show the animation */
  show: boolean;
  /** Callback when animation completes */
  onComplete?: () => void;
  /** Duration of confetti in milliseconds */
  duration?: number;
  /** Number of confetti particles */
  particleCount?: number;
  /** Enable sound effects */
  enableSound?: boolean;
}

interface ConfettiParticle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
  velocityX: number;
  velocityY: number;
  rotationSpeed: number;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const CONFETTI_COLORS = [
  '#3b82f6', // Blue
  '#10b981', // Green
  '#f59e0b', // Amber
  '#ef4444', // Red
  '#8b5cf6', // Violet
  '#ec4899', // Pink
  '#14b8a6', // Teal
  '#f97316', // Orange
];

const STAR_COLORS = {
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
};

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Generate random confetti particles
 */
function generateConfetti(count: number): ConfettiParticle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: -10,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    size: Math.random() * 8 + 4,
    rotation: Math.random() * 360,
    velocityX: (Math.random() - 0.5) * 4,
    velocityY: Math.random() * 3 + 2,
    rotationSpeed: (Math.random() - 0.5) * 10,
  }));
}

/**
 * Get star color based on index
 */
function getStarColor(index: number, totalStars: number): string {
  if (totalStars === 3) {
    // All gold for 3 stars
    return STAR_COLORS.gold;
  } else if (totalStars === 2) {
    // Gold and silver for 2 stars
    return index === 0 ? STAR_COLORS.gold : STAR_COLORS.silver;
  } else {
    // Bronze for 1 star
    return STAR_COLORS.bronze;
  }
}

// =============================================================================
// CONFETTI COMPONENT
// =============================================================================

interface ConfettiCanvasProps {
  particles: ConfettiParticle[];
  duration: number;
}

function ConfettiCanvas({ particles, duration }: ConfettiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>(0);
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Clone particles for animation
    const animatingParticles = particles.map(p => ({ ...p }));

    const animate = () => {
      const elapsed = Date.now() - startTimeRef.current;

      if (elapsed > duration) {
        cancelAnimationFrame(animationFrameRef.current!);
        return;
      }

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      animatingParticles.forEach(particle => {
        // Update position
        particle.y += particle.velocityY;
        particle.x += particle.velocityX;
        particle.rotation += particle.rotationSpeed;

        // Apply gravity
        particle.velocityY += 0.2;

        // Draw particle
        ctx.save();
        ctx.translate(
          (particle.x / 100) * canvas.width,
          particle.y
        );
        ctx.rotate((particle.rotation * Math.PI) / 180);
        ctx.fillStyle = particle.color;
        ctx.fillRect(
          -particle.size / 2,
          -particle.size / 2,
          particle.size,
          particle.size
        );
        ctx.restore();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [particles, duration]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ width: '100%', height: '100%' }}
    />
  );
}

// =============================================================================
// STAR BURST COMPONENT
// =============================================================================

interface StarBurstProps {
  index: number;
  totalStars: number;
  delay: number;
}

function StarBurst({ index, totalStars, delay }: StarBurstProps) {
  const starColor = getStarColor(index, totalStars);

  return (
    <motion.div
      className="relative"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{
        delay,
        duration: 0.6,
        type: 'spring',
        stiffness: 200,
        damping: 15,
      }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full blur-xl"
        style={{ backgroundColor: starColor }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0.3] }}
        transition={{
          delay,
          duration: 1,
          times: [0, 0.5, 1],
        }}
      />

      {/* Main star */}
      <Star
        className="relative w-16 h-16 drop-shadow-2xl"
        fill={starColor}
        strokeWidth={1.5}
        style={{ color: starColor }}
      />

      {/* Sparkles */}
      <motion.div
        className="absolute -top-2 -right-2"
        initial={{ scale: 0, rotate: 0 }}
        animate={{
          scale: [0, 1, 0],
          rotate: [0, 180, 360]
        }}
        transition={{
          delay: delay + 0.3,
          duration: 0.8,
          times: [0, 0.5, 1],
        }}
      >
        <Sparkles className="w-6 h-6 text-yellow-300" />
      </motion.div>
    </motion.div>
  );
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================

/**
 * SuccessAnimation Component
 *
 * Displays celebration animation with confetti and stars for level completion.
 * Features canvas-based confetti animation and animated star display.
 *
 * @example
 * ```tsx
 * <SuccessAnimation
 *   stars={3}
 *   show={showSuccess}
 *   onComplete={() => setShowSuccess(false)}
 *   duration={4000}
 *   particleCount={100}
 * />
 * ```
 */
export function SuccessAnimation({
  stars,
  show,
  onComplete,
  duration = 4000,
  particleCount = 80,
}: SuccessAnimationProps) {
  const confettiRef = useRef<ConfettiParticle[]>([]);

  // Generate confetti once when shown
  useEffect(() => {
    if (show) {
      confettiRef.current = generateConfetti(particleCount);

      // Call onComplete after duration
      const timer = setTimeout(() => {
        onComplete?.();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [show, duration, particleCount, onComplete]);

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 pointer-events-none z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Confetti Canvas */}
        <ConfettiCanvas
          particles={confettiRef.current}
          duration={duration}
        />

        {/* Star Display */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="flex items-center gap-8"
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{
              duration: 0.5,
              type: 'spring',
              stiffness: 150,
              damping: 12,
            }}
          >
            {Array.from({ length: stars }, (_, i) => (
              <StarBurst
                key={i}
                index={i}
                totalStars={stars}
                delay={i * 0.2}
              />
            ))}
          </motion.div>
        </div>

        {/* Radial gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Export default
 */
export default SuccessAnimation;
