/**
 * Beaker Component
 * Interactive SVG beaker with animations, graduations, and liquid fill
 */

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import type { Beaker as BeakerType } from '@/modules/volume/types';

interface BeakerProps {
  /** Beaker data from store */
  beaker: BeakerType;
  /** Click handler for beaker selection */
  onClick?: (beakerId: string) => void;
  /** Hover handler */
  onHover?: (beakerId: string, isHovering: boolean) => void;
  /** Size of the beaker in pixels (height) */
  size?: number;
  /** Whether to show volume label */
  showLabel?: boolean;
  /** Whether to show graduations */
  showGraduations?: boolean;
}

export function Beaker({
  beaker,
  onClick,
  onHover,
  size = 300,
  showLabel = true,
  showGraduations = true,
}: BeakerProps) {
  const { t, i18n } = useTranslation('common');
  const isRTL = i18n.language === 'ar';

  const {
    id,
    capacity,
    currentVolume,
    unit,
    color,
    isPouring,
    isReceiving,
    label,
    isInteractive,
  } = beaker;

  // Helper function to format volume with translated units
  const formatVolumeTranslated = (value: number, includeUnit: boolean = true): string => {
    const decimalPlaces = unit === 'mL' ? 0 : unit === 'cL' ? 1 : 2;
    const rounded = Number(value.toFixed(decimalPlaces));

    if (!includeUnit) return `${rounded}`;

    const translatedUnit = t(`game.units.${unit}`);
    return `${rounded} ${translatedUnit}`;
  };

  // Calculate dimensions
  const width = size * 0.4;
  const height = size;
  const wallThickness = 4;
  const baseHeight = size * 0.08;
  const neckHeight = size * 0.1;
  const bodyHeight = height - baseHeight - neckHeight;

  // Calculate liquid fill percentage
  const fillPercentage = (currentVolume / capacity) * 100;
  const liquidHeight = (bodyHeight * fillPercentage) / 100;

  // Generate graduation marks
  const graduations = [];
  if (showGraduations) {
    const numMarks = 5;
    for (let i = 0; i <= numMarks; i++) {
      const markValue = (capacity / numMarks) * i;
      const markY = baseHeight + bodyHeight - (bodyHeight / numMarks) * i;
      graduations.push({
        y: markY,
        value: markValue,
        label: formatVolumeTranslated(markValue),
      });
    }
  }

  const handleClick = () => {
    if (isInteractive && onClick) {
      onClick(id);
    }
  };

  const handleMouseEnter = () => {
    if (isInteractive && onHover) {
      onHover(id, true);
    }
  };

  const handleMouseLeave = () => {
    if (isInteractive && onHover) {
      onHover(id, false);
    }
  };

  return (
    <motion.svg
      width={width + 60}
      height={height + 60}
      viewBox={`0 0 ${width + 60} ${height + 60}`}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        cursor: isInteractive ? 'pointer' : 'default',
        userSelect: 'none',
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: isPouring ? -10 : 0,
      }}
      whileHover={isInteractive ? { scale: 1.05 } : {}}
      whileTap={isInteractive ? { scale: 0.95 } : {}}
      transition={{ duration: 0.3 }}
    >
      {/* Beaker Glass Body */}
      <g transform={`translate(30, 30)`}>
        {/* Base */}
        <rect
          x={width * 0.1}
          y={height - baseHeight}
          width={width * 0.8}
          height={baseHeight}
          fill="url(#glassGradient)"
          stroke="#94a3b8"
          strokeWidth={wallThickness}
          rx={4}
        />

        {/* Body */}
        <rect
          x={width * 0.15}
          y={neckHeight}
          width={width * 0.7}
          height={bodyHeight}
          fill="url(#glassGradient)"
          stroke="#94a3b8"
          strokeWidth={wallThickness}
          rx={2}
        />

        {/* Neck/Spout */}
        <path
          d={`
            M ${width * 0.15} ${neckHeight}
            L ${width * 0.1} ${neckHeight * 0.3}
            Q ${width * 0.1} 0, ${width * 0.2} 0
            L ${width * 0.8} 0
            Q ${width * 0.9} 0, ${width * 0.9} ${neckHeight * 0.3}
            L ${width * 0.85} ${neckHeight}
          `}
          fill="url(#glassGradient)"
          stroke="#94a3b8"
          strokeWidth={wallThickness}
        />

        {/* Liquid Fill */}
        {currentVolume > 0 && (
          <motion.g>
            {/* Main liquid body */}
            <motion.rect
              x={width * 0.15 + wallThickness}
              y={baseHeight + bodyHeight - liquidHeight}
              width={width * 0.7 - wallThickness * 2}
              height={liquidHeight}
              fill={color}
              opacity={0.8}
              initial={{ height: 0 }}
              animate={{
                height: liquidHeight,
                opacity: isReceiving ? [0.8, 1, 0.8] : 0.8,
              }}
              transition={{
                duration: isReceiving ? 0.5 : 0.8,
                ease: 'easeInOut',
                repeat: isReceiving ? Infinity : 0,
              }}
            />

            {/* Liquid surface wave effect */}
            <motion.ellipse
              cx={width * 0.5}
              cy={baseHeight + bodyHeight - liquidHeight}
              rx={width * 0.35 - wallThickness}
              ry={4}
              fill={color}
              opacity={0.9}
              animate={isPouring || isReceiving ? {
                ry: [4, 6, 4],
                opacity: [0.9, 1, 0.9],
              } : {}}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Shine effect on liquid */}
            <motion.ellipse
              cx={width * 0.35}
              cy={baseHeight + bodyHeight - liquidHeight + 20}
              rx={width * 0.1}
              ry={15}
              fill="white"
              opacity={0.3}
              animate={isPouring || isReceiving ? {
                opacity: [0.3, 0.5, 0.3],
              } : {}}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            />

            {/* Volume label inside liquid */}
            {liquidHeight > 35 && (
              <motion.text
                x={width * 0.5}
                y={baseHeight + bodyHeight - liquidHeight / 2 + 5}
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill="white"
                fontFamily="Quicksand, sans-serif"
                opacity={0.95}
                style={{
                  textShadow: '0 1px 2px rgba(0,0,0,0.2)',
                  paintOrder: 'stroke fill',
                  stroke: color,
                  strokeWidth: 0.5,
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.95, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.3 }}
              >
                {formatVolumeTranslated(currentVolume)}
              </motion.text>
            )}
          </motion.g>
        )}

        {/* Graduation Marks */}
        {showGraduations && (
          <g>
            {graduations.map((grad, index) => (
              <g key={index}>
                <line
                  x1={width * 0.85}
                  y1={grad.y}
                  x2={width * 0.85 + 8}
                  y2={grad.y}
                  stroke="#64748b"
                  strokeWidth={index === 0 || index === graduations.length - 1 ? 2 : 1}
                  opacity={0.6}
                />
                <text
                  x={isRTL ? width * 0.85 + 35 : width * 0.85 + 12}
                  y={grad.y + 3}
                  fontSize={9}
                  fill="#475569"
                  fontFamily="Quicksand, sans-serif"
                  fontWeight={index === 0 || index === graduations.length - 1 ? 600 : 500}
                >
                  {grad.label}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* Pouring Stream Effect */}
        {isPouring && (
          <motion.g>
            <motion.path
              d={`
                M ${width * 0.85} ${neckHeight * 0.5}
                Q ${width * 0.95} ${neckHeight * 0.7}, ${width * 0.9} ${neckHeight * 1.5}
                L ${width * 0.88} ${neckHeight * 1.5}
                Q ${width * 0.93} ${neckHeight * 0.7}, ${width * 0.83} ${neckHeight * 0.5}
              `}
              fill={color}
              opacity={0.7}
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{
                opacity: [0.7, 0.9, 0.7],
                pathLength: 1,
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </motion.g>
        )}

        {/* Interactive Glow Effect */}
        {isInteractive && (
          <motion.rect
            x={width * 0.1}
            y={0}
            width={width * 0.8}
            height={height}
            fill="none"
            stroke="#3b82f6"
            strokeWidth={3}
            rx={4}
            opacity={0}
            whileHover={{ opacity: 0.3 }}
            transition={{ duration: 0.2 }}
          />
        )}

        {/* Status Indicators */}
        {isPouring && (
          <motion.circle
            cx={width * 0.9}
            cy={neckHeight * 0.3}
            r={6}
            fill="#f97316"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
        )}

        {isReceiving && (
          <motion.circle
            cx={width * 0.1}
            cy={neckHeight * 0.3}
            r={6}
            fill="#10b981"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
        )}
      </g>

      {/* Label */}
      {showLabel && label && (
        <motion.text
          x={(width + 60) / 2}
          y={height + 50}
          textAnchor="middle"
          fontSize={14}
          fontWeight={600}
          fill="#334155"
          fontFamily="Quicksand, sans-serif"
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {label}
        </motion.text>
      )}

      {/* Current Volume Display */}
      {showLabel && currentVolume > 0 && (
        <motion.text
          x={(width + 60) / 2}
          y={height + 45}
          textAnchor="middle"
          fontSize={16}
          fontWeight={700}
          fill={color}
          fontFamily="Quicksand, sans-serif"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          {formatVolumeTranslated(currentVolume)}
        </motion.text>
      )}

      {/* SVG Gradients */}
      <defs>
        <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f8fafc" stopOpacity={0.3} />
          <stop offset="50%" stopColor="#e2e8f0" stopOpacity={0.2} />
          <stop offset="100%" stopColor="#f8fafc" stopOpacity={0.3} />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}
