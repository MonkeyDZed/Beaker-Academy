/**
 * AppLayout Component
 * Main application layout with header, footer, and content area
 */

import type { ReactNode } from 'react';
import { Header, type HeaderProps } from './Header';
import { Footer, type FooterProps } from './Footer';

// =============================================================================
// TYPES
// =============================================================================

export interface AppLayoutProps {
  /** Child components to render in main content area */
  children: ReactNode;
  /** Header configuration */
  headerProps?: Partial<HeaderProps>;
  /** Footer configuration */
  footerProps?: Partial<FooterProps>;
  /** Hide header */
  hideHeader?: boolean;
  /** Hide footer */
  hideFooter?: boolean;
  /** Full height content (no max-width container) */
  fullWidth?: boolean;
  /** Background color class */
  backgroundColor?: string;
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================

/**
 * AppLayout Component
 *
 * Main application layout providing consistent structure with header,
 * footer, and content area.
 *
 * @example
 * ```tsx
 * <AppLayout
 *   headerProps={{ showModuleSelector: true }}
 *   footerProps={{ showGithub: true }}
 * >
 *   <YourPageContent />
 * </AppLayout>
 * ```
 */
export function AppLayout({
  children,
  headerProps,
  footerProps,
  hideHeader = false,
  hideFooter = false,
  fullWidth = false,
  backgroundColor = 'bg-gray-50',
}: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      {!hideHeader && <Header {...headerProps} />}

      {/* Main Content */}
      <main
        className={`flex-1 ${backgroundColor} ${
          fullWidth ? '' : 'max-w-7xl mx-auto w-full'
        }`}
      >
        {children}
      </main>

      {/* Footer */}
      {!hideFooter && <Footer {...footerProps} />}
    </div>
  );
}

/**
 * Export default
 */
export default AppLayout;
