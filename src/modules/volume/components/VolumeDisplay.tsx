/**
 * VolumeDisplay Component
 * Displays volume information with unit conversions and visual indicators
 */

import { motion } from 'framer-motion';
import type { Unit } from '@/shared/types';
import { convertVolume, formatVolume } from '@/modules/volume/utils';

interface VolumeDisplayProps {
  /** Current volume in mL */
  volume: number;
  /** Display unit */
  unit: Unit;
  /** Capacity for percentage calculation */
  capacity?: number;
  /** Label for the display */
  label?: string;
  /** Show unit conversions */
  showConversions?: boolean;
  /** Compact mode (smaller display) */
  compact?: boolean;
  /** Color theme */
  color?: string;
}

export function VolumeDisplay({
  volume,
  unit,
  capacity,
  label,
  showConversions = false,
  compact = false,
  color = '#3b82f6',
}: VolumeDisplayProps) {
  // Calculate conversions
  const volumeInMl = convertVolume(volume, unit, 'mL');
  const volumeInCl = convertVolume(volume, unit, 'cL');
  const volumeInL = convertVolume(volume, unit, 'L');

  // Calculate fill percentage
  const fillPercentage = capacity ? (volume / capacity) * 100 : 0;

  const conversions = [
    { unit: 'mL', value: volumeInMl },
    { unit: 'cL', value: volumeInCl },
    { unit: 'L', value: volumeInL },
  ];

  if (compact) {
    return (
      <motion.div
        className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200 shadow-sm"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {label && (
          <span className="text-sm font-medium text-gray-600">{label}:</span>
        )}
        <motion.span
          className="text-lg font-bold"
          style={{ color }}
          key={volume}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {formatVolume(volume, unit)}
        </motion.span>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg border border-gray-200 p-4 space-y-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      {label && (
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
            {label}
          </h3>
          {capacity && (
            <span className="text-xs text-gray-500">
              {fillPercentage.toFixed(1)}% rempli
            </span>
          )}
        </div>
      )}

      {/* Main Volume Display */}
      <div className="flex items-baseline gap-2">
        <motion.div
          className="text-4xl font-bold"
          style={{ color }}
          key={volume}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          {formatVolume(volume, unit)}
        </motion.div>
      </div>

      {/* Capacity Bar */}
      {capacity && (
        <div className="space-y-1">
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: color }}
              initial={{ width: 0 }}
              animate={{ width: `${fillPercentage}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>0 {unit}</span>
            <span>{formatVolume(capacity, unit)}</span>
          </div>
        </div>
      )}

      {/* Unit Conversions */}
      {showConversions && (
        <motion.div
          className="pt-3 border-t border-gray-100 space-y-2"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Conversions
          </p>
          <div className="grid grid-cols-3 gap-2">
            {conversions.map((conv) => (
              <motion.div
                key={conv.unit}
                className={`text-center p-2 rounded-lg transition-colors ${
                  conv.unit === unit
                    ? 'bg-primary-50 border-2 border-primary-300'
                    : 'bg-gray-50 border border-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-xs text-gray-500 font-medium">
                  {conv.unit}
                </div>
                <div
                  className={`text-sm font-bold ${
                    conv.unit === unit ? 'text-primary-700' : 'text-gray-700'
                  }`}
                >
                  {conv.value.toFixed(conv.unit === 'mL' ? 0 : conv.unit === 'cL' ? 1 : 2)}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Volume Classification */}
      {volume > 0 && (
        <motion.div
          className="flex items-center gap-2 text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-gray-500">Classification:</span>
          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full font-medium">
            {volumeInMl < 100
              ? 'Très petit'
              : volumeInMl < 500
              ? 'Petit'
              : volumeInMl < 1000
              ? 'Moyen'
              : 'Grand'}
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
