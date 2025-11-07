/**
 * VolumeLevelPage Component
 * Individual level gameplay page for Volume module
 */

import { useParams } from 'react-router-dom';
import { VolumeModule } from '@/modules/volume/VolumeModule';

export function VolumeLevelPage() {
  const { worldId, levelId } = useParams<{ worldId: string; levelId: string }>();

  // Parse level number
  const levelNumber = levelId ? parseInt(levelId, 10) : 1;

  // Map worldId to world number (discovery=1, conversions=2, litres=3, mastery=4)
  const worldNumberMap: Record<string, number> = {
    discovery: 1,
    conversions: 2,
    litres: 3,
    mastery: 4,
  };

  const worldNumber = worldId ? worldNumberMap[worldId] || 1 : 1;

  // Construct actual level ID (e.g., "1-1", "2-3", "3-2")
  const actualLevelId = `${worldNumber}-${levelNumber}`;

  // Handle level completion
  const handleLevelComplete = (stars: number) => {
    console.log(`Level ${levelNumber} completed with ${stars} stars!`);
    // TODO: Update player progress in Zustand store
    // TODO: Navigate to next level or world completion screen
  };

  return (
    <VolumeModule
      levelId={actualLevelId}
      onComplete={handleLevelComplete}
    />
  );
}

export default VolumeLevelPage;
