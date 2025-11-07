/**
 * Volume Module Hooks
 * Custom React hooks for volume game logic
 */

export { useBeakerLogic, type UseBeakerLogicReturn } from './useBeakerLogic';
export {
  usePouringAnimation,
  type UsePouringAnimationReturn,
  type PouringAnimationConfig,
} from './usePouringAnimation';
export {
  useDragAndDrop,
  type UseDragAndDropReturn,
  type DragState,
  type ClickState,
  type VisualFeedback,
} from './useDragAndDrop';
export {
  DragAndDropProvider,
  useDragAndDropContext,
} from './DragAndDropContext';
