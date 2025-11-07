/**
 * DragAndDropContext
 * React Context for sharing drag-and-drop state across beaker components
 * Ensures single source of truth for interaction state
 */

import { createContext, useContext, ReactNode } from 'react';
import { useDragAndDrop, type UseDragAndDropReturn } from './useDragAndDrop';

/**
 * Context value type
 */
type DragAndDropContextValue = UseDragAndDropReturn;

/**
 * Create the context
 */
const DragAndDropContext = createContext<DragAndDropContextValue | null>(null);

/**
 * Provider component
 */
export function DragAndDropProvider({ children }: { children: ReactNode }) {
  const dragAndDrop = useDragAndDrop();

  return (
    <DragAndDropContext.Provider value={dragAndDrop}>
      {children}
    </DragAndDropContext.Provider>
  );
}

/**
 * Hook to consume the context
 */
export function useDragAndDropContext(): DragAndDropContextValue {
  const context = useContext(DragAndDropContext);

  if (!context) {
    throw new Error('useDragAndDropContext must be used within a DragAndDropProvider');
  }

  return context;
}
