/**
 * VolumeWorldsPage Component
 * World selection page for the Volume module
 */

import { useNavigate } from 'react-router-dom';
import { WorldSelector } from '@/shared/components';
import type { World, WorldProgress } from '@/shared/components';
import { ALL_WORLDS } from '@/modules/volume/levels';
import { useTranslation } from 'react-i18next';

// Convert volume module worlds to display format
const VOLUME_WORLDS: World[] = ALL_WORLDS.map((world, index) => {
  const bgGradients: Record<string, string> = {
    discovery: 'from-blue-500 to-cyan-600',
    conversions: 'from-green-500 to-emerald-600',
    litres: 'from-purple-500 to-pink-600',
    mastery: 'from-orange-500 to-red-600',
  };

  return {
    id: world.id,
    name: world.name,
    description: world.description,
    color: world.color,
    bgGradient: bgGradients[world.id] || 'from-blue-500 to-cyan-600',
    icon: world.icon,
    levelCount: world.levelIds.length,
    order: index + 1,
  };
});

// Mock progress data (will be replaced with real data from Zustand store)
// TEMPORARY: All worlds unlocked for exploration and testing
const MOCK_WORLD_PROGRESS: Record<string, WorldProgress> = {
  discovery: {
    worldId: 'discovery',
    levelsCompleted: 0,
    totalLevels: 5,
    stars: 0,
    maxStars: 15,
    unlocked: true,
  },
  conversions: {
    worldId: 'conversions',
    levelsCompleted: 0,
    totalLevels: 5,
    stars: 0,
    maxStars: 15,
    unlocked: true,  // ✅ Débloqué pour exploration
  },
  litres: {
    worldId: 'litres',
    levelsCompleted: 0,
    totalLevels: 5,
    stars: 0,
    maxStars: 15,
    unlocked: true,  // ✅ Débloqué pour exploration
  },
  mastery: {
    worldId: 'mastery',
    levelsCompleted: 0,
    totalLevels: 5,
    stars: 0,
    maxStars: 15,
    unlocked: true,  // ✅ Débloqué pour exploration
  },
};

export function VolumeWorldsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation('volume');

  const handleWorldSelect = (worldId: string) => {
    // Navigate to world level selection page
    navigate(`/volume/world/${worldId}`);
  };

  // Get translated world data
  const translatedWorlds: World[] = VOLUME_WORLDS.map(world => ({
    ...world,
    name: t(`worlds.${world.id}.name`),
    description: t(`worlds.${world.id}.description`),
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('module.title')}
          </h1>
          <p className="text-xl text-gray-600">
            {t('module.description')}
          </p>
        </div>

        {/* World Selector */}
        <WorldSelector
          worlds={translatedWorlds}
          worldProgress={MOCK_WORLD_PROGRESS}
          onWorldSelect={handleWorldSelect}
          gridCols="auto"
        />
      </div>
    </div>
  );
}

export default VolumeWorldsPage;
