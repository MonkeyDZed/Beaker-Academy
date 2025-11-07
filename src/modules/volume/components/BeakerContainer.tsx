/**
 * BeakerContainer Component
 * Manages layout and interactions for multiple beakers
 */

import { motion, AnimatePresence } from 'framer-motion';
import { InteractiveBeaker } from './InteractiveBeaker';
import { PouringAnimation } from './PouringAnimation';
import { DragAndDropProvider, useDragAndDropContext } from '@/modules/volume/hooks/DragAndDropContext';
import type { Beaker as BeakerType } from '@/modules/volume/types';

interface BeakerContainerProps {
  /** Array of beakers to display */
  beakers: BeakerType[];
  /** Layout mode */
  layout?: 'horizontal' | 'grid' | 'custom';
  /** Disable interactions */
  disabled?: boolean;
  /** Custom highlight color for valid targets */
  highlightColor?: string;
}

function BeakerContainerInner({
  beakers,
  layout = 'horizontal',
  disabled = false,
  highlightColor = '#10b981',
}: BeakerContainerProps) {
  const { clickState } = useDragAndDropContext();

  // Layout classes
  const layoutClasses = {
    horizontal: 'flex flex-row justify-center items-end gap-8 flex-wrap',
    grid: 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center',
    custom: 'relative',
  };

  return (
    <div className="w-full p-6 relative">
      {/* Selection Indicator */}
      <AnimatePresence>
        {clickState.isSelectingDestination && clickState.selectedBeakerId && (
          <motion.div
            className="mb-4 p-3 bg-primary-50 border-2 border-primary-300 rounded-lg text-center"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <p className="text-sm font-semibold text-primary-700">
              Bécher sélectionné
            </p>
            <p className="text-xs text-primary-600 mt-1">
              Cliquez sur un bécher valide pour verser ou cliquez à nouveau pour annuler
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pouring Animation Overlay */}
      <PouringAnimation />

      {/* Beakers Container */}
      <div className={layoutClasses[layout]}>
        <AnimatePresence mode="popLayout">
          {beakers.map((beaker, index) => (
            <motion.div
              key={beaker.id}
              layout
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 25,
                delay: index * 0.1,
              }}
            >
              <InteractiveBeaker
                beaker={beaker}
                disabled={disabled}
                highlightColor={highlightColor}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {beakers.length === 0 && (
        <motion.div
          className="text-center py-12 text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-lg font-medium">Aucun bécher disponible</p>
          <p className="text-sm mt-2">Chargez un niveau pour commencer</p>
        </motion.div>
      )}
    </div>
  );
}

/**
 * BeakerContainer with DragAndDrop Provider
 * Wraps the inner component with the drag-and-drop context provider
 */
export function BeakerContainer(props: BeakerContainerProps) {
  return (
    <DragAndDropProvider>
      <BeakerContainerInner {...props} />
    </DragAndDropProvider>
  );
}
