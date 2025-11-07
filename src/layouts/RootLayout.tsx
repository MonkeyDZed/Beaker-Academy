/**
 * RootLayout Component
 * Root layout wrapper with persistent header and page transitions
 */

import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from '@/shared/components';

// =============================================================================
// ANIMATION VARIANTS
// =============================================================================

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut' as const,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: 'easeIn' as const,
    },
  },
} as const;

// =============================================================================
// MAIN COMPONENT
// =============================================================================

/**
 * RootLayout Component
 *
 * Provides consistent layout structure with:
 * - Persistent header across all pages
 * - Animated page transitions
 * - Proper routing context
 *
 * @example
 * ```tsx
 * // In routes configuration
 * {
 *   element: <RootLayout />,
 *   children: [
 *     { path: '/', element: <HomePage /> },
 *     { path: '/volume', element: <VolumeWorldsPage /> }
 *   ]
 * }
 * ```
 */
export function RootLayout() {
  const location = useLocation();

  // Determine if we should show module selector based on route
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Persistent Header - always visible, but module selector only on non-home pages */}
      <Header
        showModuleSelector={!isHomePage}
        currentModule={
          location.pathname.startsWith('/volume')
            ? 'volume'
            : location.pathname.startsWith('/geometry')
              ? 'geometry'
              : location.pathname.startsWith('/fractions')
                ? 'fractions'
                : undefined
        }
        showSettings={true}
      />

      {/* Main Content with Page Transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default RootLayout;
