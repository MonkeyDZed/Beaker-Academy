/**
 * HomePage Component
 * Main landing page with module selection
 */

import { ModuleSelector } from '@/shared/components';

// Mock player progress data (will be replaced with real data from Zustand store)
const MOCK_PLAYER_PROGRESS = {
  totalStars: 0,
  levelsCompleted: 0,
  totalLevels: 20,
};

export function HomePage() {
  return (
    <ModuleSelector
      showStats={true}
      playerProgress={MOCK_PLAYER_PROGRESS}
    />
  );
}

export default HomePage;
