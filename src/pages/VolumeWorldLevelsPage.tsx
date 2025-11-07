/**
 * VolumeWorldLevelsPage Component
 * Level selection page for a specific world in the Volume module
 */

import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { hoverScale } from '@/shared/utils';
import { ALL_WORLDS } from '@/modules/volume/levels';
import { useTranslation } from 'react-i18next';

// Convert world configs to display format
const VOLUME_WORLDS = ALL_WORLDS.map((world, index) => {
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

export function VolumeWorldLevelsPage() {
  const { worldId } = useParams<{ worldId: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation(['volume', 'common']);

  // Find the current world and translate it
  const baseWorld = VOLUME_WORLDS.find((w) => w.id === worldId);
  const currentWorld = baseWorld ? {
    ...baseWorld,
    name: t(`volume:worlds.${baseWorld.id}.name`),
    description: t(`volume:worlds.${baseWorld.id}.description`),
  } : undefined;

  // Handle back to worlds
  const handleBack = () => {
    navigate('/volume');
  };

  // Handle level selection
  const handleLevelSelect = (levelNumber: number) => {
    navigate(`/volume/world/${worldId}/level/${levelNumber}`);
  };

  if (!currentWorld) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {t('common:errors.worldNotFound')}
          </h1>
          <button
            onClick={handleBack}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {t('common:navigation.backToWorlds')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <motion.button
          onClick={handleBack}
          className="mb-6 px-4 py-2 bg-white text-gray-700 rounded-lg shadow-md hover:shadow-lg transition-shadow flex items-center gap-2"
          {...hoverScale}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          {t('common:navigation.backToWorlds')}
        </motion.button>

        {/* World Header */}
        <div className="text-center mb-12">
          <div
            className={`inline-block px-8 py-6 rounded-2xl bg-gradient-to-br ${currentWorld.bgGradient} text-white mb-6 shadow-xl`}
          >
            <div className="text-6xl mb-4">{currentWorld.icon}</div>
            <h1 className="text-3xl font-bold">{currentWorld.name}</h1>
            <p className="text-white/90 mt-2">{currentWorld.description}</p>
          </div>

          <p className="text-xl text-gray-600">
            {t('volume:levels.selectLevel')}
          </p>
        </div>

        {/* Level Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {Array.from({ length: currentWorld.levelCount }, (_, i) => i + 1).map((levelNum) => (
            <motion.button
              key={levelNum}
              onClick={() => handleLevelSelect(levelNum)}
              className="relative bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all border-2 border-transparent hover:border-blue-200"
              {...hoverScale}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: levelNum * 0.05 }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {levelNum}
                </div>
                <div className="text-sm text-gray-600">
                  {t('common:game.level')} {levelNum}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default VolumeWorldLevelsPage;
