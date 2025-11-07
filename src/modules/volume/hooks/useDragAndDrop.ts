/**
 * useDragAndDrop Hook
 * Manages drag-and-drop and click-based pouring interactions
 * Provides visual feedback and validation for beaker interactions
 */

import { useState, useCallback, useMemo } from 'react';
import { useBeakerLogic } from './useBeakerLogic';

/**
 * Drag state for visual feedback
 */
export interface DragState {
  /** ID of beaker being dragged */
  draggedBeakerId: string | null;

  /** ID of beaker being hovered over */
  hoveredBeakerId: string | null;

  /** Whether drag operation is valid */
  isValidDrop: boolean;

  /** Error message for invalid operations */
  errorMessage?: string;
}

/**
 * Click state for click-based pouring
 */
export interface ClickState {
  /** ID of selected source beaker */
  selectedBeakerId: string | null;

  /** Whether in selection mode */
  isSelectingDestination: boolean;

  /** Valid destination beakers for current selection */
  validDestinations: string[];
}

/**
 * Visual feedback configuration
 */
export interface VisualFeedback {
  /** Show highlight on valid targets */
  highlightValid: boolean;

  /** Show shake animation on invalid */
  shakeOnInvalid: boolean;

  /** Show pulse on selection */
  pulseOnSelect: boolean;

  /** Cursor style during drag */
  cursorStyle: 'grab' | 'grabbing' | 'pointer' | 'not-allowed';
}

/**
 * Return type for useDragAndDrop hook
 */
export interface UseDragAndDropReturn {
  // Drag state
  dragState: DragState;
  isBeakerDragging: (beakerId: string) => boolean;
  isBeakerHovered: (beakerId: string) => boolean;

  // Click state
  clickState: ClickState;
  isBeakerSelected: (beakerId: string) => boolean;
  isBeakerValidDestination: (beakerId: string) => boolean;

  // Visual feedback
  visualFeedback: VisualFeedback;
  getBeakerFeedback: (beakerId: string) => {
    shouldHighlight: boolean;
    shouldShake: boolean;
    shouldPulse: boolean;
    cursorStyle: string;
  };

  // Drag handlers
  handleDragStart: (beakerId: string) => void;
  handleDragEnd: () => void;
  handleDragOver: (beakerId: string) => void;
  handleDrop: (targetBeakerId: string) => Promise<void>;

  // Click handlers
  handleBeakerClick: (beakerId: string) => Promise<void>;
  cancelSelection: () => void;

  // Utilities
  resetInteraction: () => void;
}

/**
 * Hook for managing drag-and-drop and click-based beaker interactions
 * Provides comprehensive visual feedback and validation
 *
 * @returns Interaction handlers and state for beaker pouring
 *
 * @example
 * ```tsx
 * function BeakerComponent({ beaker }: { beaker: Beaker }) {
 *   const {
 *     dragState,
 *     handleDragStart,
 *     handleDragEnd,
 *     handleBeakerClick,
 *     getBeakerFeedback
 *   } = useDragAndDrop();
 *
 *   const feedback = getBeakerFeedback(beaker.id);
 *
 *   return (
 *     <motion.div
 *       draggable={beaker.isInteractive}
 *       onDragStart={() => handleDragStart(beaker.id)}
 *       onDragEnd={handleDragEnd}
 *       onClick={() => handleBeakerClick(beaker.id)}
 *       animate={feedback.shouldShake ? { x: [-5, 5, -5, 5, 0] } : {}}
 *       style={{ cursor: feedback.cursorStyle }}
 *     >
 *       <Beaker beaker={beaker} highlight={feedback.shouldHighlight} />
 *     </motion.div>
 *   );
 * }
 * ```
 */
export function useDragAndDrop(): UseDragAndDropReturn {
  // ==========================================================================
  // Dependencies
  // ==========================================================================

  const {
    handlePour,
    validatePourOperation,
    beakers,
    isPouringActive,
  } = useBeakerLogic();

  // ==========================================================================
  // Local State
  // ==========================================================================

  // Drag state
  const [dragState, setDragState] = useState<DragState>({
    draggedBeakerId: null,
    hoveredBeakerId: null,
    isValidDrop: false,
  });

  // Click state
  const [clickState, setClickState] = useState<ClickState>({
    selectedBeakerId: null,
    isSelectingDestination: false,
    validDestinations: [],
  });

  // Shake animation triggers
  const [shakeBeakers, setShakeBeakers] = useState<Set<string>>(new Set());

  // ==========================================================================
  // Computed Values
  // ==========================================================================

  /**
   * Visual feedback configuration based on current interaction state
   */
  const visualFeedback: VisualFeedback = useMemo(() => {
    // During drag
    if (dragState.draggedBeakerId) {
      return {
        highlightValid: true,
        shakeOnInvalid: true,
        pulseOnSelect: false,
        cursorStyle: dragState.isValidDrop ? 'grabbing' : 'not-allowed',
      };
    }

    // During click selection
    if (clickState.isSelectingDestination) {
      return {
        highlightValid: true,
        shakeOnInvalid: true,
        pulseOnSelect: true,
        cursorStyle: 'pointer',
      };
    }

    // Default state
    return {
      highlightValid: false,
      shakeOnInvalid: false,
      pulseOnSelect: false,
      cursorStyle: 'grab',
    };
  }, [dragState, clickState]);

  // ==========================================================================
  // Helper Functions
  // ==========================================================================

  /**
   * Check if beaker is being dragged
   */
  const isBeakerDragging = useCallback(
    (beakerId: string): boolean => {
      return dragState.draggedBeakerId === beakerId;
    },
    [dragState.draggedBeakerId]
  );

  /**
   * Check if beaker is being hovered
   */
  const isBeakerHovered = useCallback(
    (beakerId: string): boolean => {
      return dragState.hoveredBeakerId === beakerId;
    },
    [dragState.hoveredBeakerId]
  );

  /**
   * Check if beaker is selected (click mode)
   */
  const isBeakerSelected = useCallback(
    (beakerId: string): boolean => {
      return clickState.selectedBeakerId === beakerId;
    },
    [clickState.selectedBeakerId]
  );

  /**
   * Check if beaker is valid destination (click mode)
   */
  const isBeakerValidDestination = useCallback(
    (beakerId: string): boolean => {
      return clickState.validDestinations.includes(beakerId);
    },
    [clickState.validDestinations]
  );

  /**
   * Trigger shake animation for beaker
   */
  const triggerShake = useCallback((beakerId: string) => {
    setShakeBeakers((prev) => new Set(prev).add(beakerId));

    // Remove shake after animation completes
    setTimeout(() => {
      setShakeBeakers((prev) => {
        const next = new Set(prev);
        next.delete(beakerId);
        return next;
      });
    }, 500); // Match animation duration
  }, []);

  /**
   * Get visual feedback for specific beaker
   */
  const getBeakerFeedback = useCallback(
    (beakerId: string) => {
      const isDragging = isBeakerDragging(beakerId);
      const isHovered = isBeakerHovered(beakerId);
      const isSelected = isBeakerSelected(beakerId);
      const isValidDest = isBeakerValidDestination(beakerId);
      const shouldShake = shakeBeakers.has(beakerId);

      // Determine highlight state
      let shouldHighlight = false;
      if (visualFeedback.highlightValid && isHovered && dragState.isValidDrop) {
        shouldHighlight = true;
      }
      if (visualFeedback.highlightValid && isValidDest) {
        shouldHighlight = true;
      }

      // Determine pulse state
      const shouldPulse = visualFeedback.pulseOnSelect && isSelected;

      // Determine cursor style
      let cursorStyle = 'grab';
      if (isDragging) {
        cursorStyle = dragState.isValidDrop ? 'grabbing' : 'not-allowed';
      } else if (isValidDest) {
        cursorStyle = 'pointer';
      } else if (isSelected) {
        cursorStyle = 'default';
      }

      return {
        shouldHighlight,
        shouldShake,
        shouldPulse,
        cursorStyle,
      };
    },
    [
      isBeakerDragging,
      isBeakerHovered,
      isBeakerSelected,
      isBeakerValidDestination,
      shakeBeakers,
      visualFeedback,
      dragState.isValidDrop,
    ]
  );

  // ==========================================================================
  // Drag Handlers
  // ==========================================================================

  /**
   * Handle drag start
   */
  const handleDragStart = useCallback(
    (beakerId: string) => {
      // Don't allow drag if pouring is active
      if (isPouringActive) {
        return;
      }

      setDragState({
        draggedBeakerId: beakerId,
        hoveredBeakerId: null,
        isValidDrop: false,
      });

      // Cancel any click selection
      setClickState({
        selectedBeakerId: null,
        isSelectingDestination: false,
        validDestinations: [],
      });
    },
    [isPouringActive]
  );

  /**
   * Handle drag over (hovering)
   */
  const handleDragOver = useCallback(
    (beakerId: string) => {
      if (!dragState.draggedBeakerId) return;

      // Validate drop
      const validation = validatePourOperation(dragState.draggedBeakerId, beakerId);

      setDragState((prev) => ({
        ...prev,
        hoveredBeakerId: beakerId,
        isValidDrop: validation.isValid,
        errorMessage: validation.errorMessage,
      }));
    },
    [dragState.draggedBeakerId, validatePourOperation]
  );

  /**
   * Handle drop
   */
  const handleDrop = useCallback(
    async (targetBeakerId: string) => {
      if (!dragState.draggedBeakerId) return;

      const sourceId = dragState.draggedBeakerId;

      // Validate before pouring
      const validation = validatePourOperation(sourceId, targetBeakerId);

      if (!validation.isValid) {
        // Trigger shake animation on invalid drop
        if (visualFeedback.shakeOnInvalid) {
          triggerShake(targetBeakerId);
        }

        // Reset drag state
        setDragState({
          draggedBeakerId: null,
          hoveredBeakerId: null,
          isValidDrop: false,
          errorMessage: validation.errorMessage,
        });

        return;
      }

      // Execute pour
      await handlePour(sourceId, targetBeakerId);

      // Reset drag state
      setDragState({
        draggedBeakerId: null,
        hoveredBeakerId: null,
        isValidDrop: false,
      });
    },
    [
      dragState.draggedBeakerId,
      validatePourOperation,
      visualFeedback.shakeOnInvalid,
      triggerShake,
      handlePour,
    ]
  );

  /**
   * Handle drag end (cancel)
   */
  const handleDragEnd = useCallback(() => {
    setDragState({
      draggedBeakerId: null,
      hoveredBeakerId: null,
      isValidDrop: false,
    });
  }, []);

  // ==========================================================================
  // Click Handlers
  // ==========================================================================

  /**
   * Handle beaker click for click-based pouring
   */
  const handleBeakerClick = useCallback(
    async (beakerId: string) => {
      console.log('🎯 handleBeakerClick called for:', beakerId);
      console.log('   isPouringActive:', isPouringActive);
      console.log('   clickState:', clickState);

      // Ignore clicks during active pour
      if (isPouringActive) {
        console.log('⚠️ Click ignored - pouring active');
        return;
      }

      // If already selecting destination
      if (clickState.isSelectingDestination && clickState.selectedBeakerId) {
        const sourceId = clickState.selectedBeakerId;
        console.log('🎯 Second click - source:', sourceId, 'dest:', beakerId);

        // Clicking same beaker cancels selection
        if (beakerId === sourceId) {
          console.log('🔙 Canceling selection');
          cancelSelection();
          return;
        }

        // Validate pour
        const validation = validatePourOperation(sourceId, beakerId);
        console.log('✔️ Validation result:', validation);

        if (!validation.isValid) {
          console.log('❌ Invalid pour:', validation.errorMessage);
          // Trigger shake on invalid
          if (visualFeedback.shakeOnInvalid) {
            triggerShake(beakerId);
          }
          return;
        }

        // Execute pour
        console.log('💧 Executing pour from', sourceId, 'to', beakerId);
        await handlePour(sourceId, beakerId);

        // Reset click state
        setClickState({
          selectedBeakerId: null,
          isSelectingDestination: false,
          validDestinations: [],
        });

        return;
      }

      // Start selection - find valid destinations
      console.log('🎯 First click - selecting source:', beakerId);
      const validDests: string[] = [];
      for (const destBeaker of beakers) {
        if (destBeaker.id === beakerId) continue;

        const validation = validatePourOperation(beakerId, destBeaker.id);
        if (validation.isValid) {
          validDests.push(destBeaker.id);
        }
      }

      console.log('✅ Valid destinations:', validDests);
      setClickState({
        selectedBeakerId: beakerId,
        isSelectingDestination: true,
        validDestinations: validDests,
      });
    },
    [
      isPouringActive,
      clickState,
      beakers,
      validatePourOperation,
      visualFeedback.shakeOnInvalid,
      triggerShake,
      handlePour,
    ]
  );

  /**
   * Cancel click selection
   */
  const cancelSelection = useCallback(() => {
    setClickState({
      selectedBeakerId: null,
      isSelectingDestination: false,
      validDestinations: [],
    });
  }, []);

  /**
   * Reset all interaction state
   */
  const resetInteraction = useCallback(() => {
    setDragState({
      draggedBeakerId: null,
      hoveredBeakerId: null,
      isValidDrop: false,
    });

    setClickState({
      selectedBeakerId: null,
      isSelectingDestination: false,
      validDestinations: [],
    });

    setShakeBeakers(new Set());
  }, []);

  // ==========================================================================
  // Return Hook Interface
  // ==========================================================================

  return useMemo(
    () => ({
      // Drag state
      dragState,
      isBeakerDragging,
      isBeakerHovered,

      // Click state
      clickState,
      isBeakerSelected,
      isBeakerValidDestination,

      // Visual feedback
      visualFeedback,
      getBeakerFeedback,

      // Drag handlers
      handleDragStart,
      handleDragEnd,
      handleDragOver,
      handleDrop,

      // Click handlers
      handleBeakerClick,
      cancelSelection,

      // Utilities
      resetInteraction,
    }),
    [
      dragState,
      isBeakerDragging,
      isBeakerHovered,
      clickState,
      isBeakerSelected,
      isBeakerValidDestination,
      visualFeedback,
      getBeakerFeedback,
      handleDragStart,
      handleDragEnd,
      handleDragOver,
      handleDrop,
      handleBeakerClick,
      cancelSelection,
      resetInteraction,
    ]
  );
}
