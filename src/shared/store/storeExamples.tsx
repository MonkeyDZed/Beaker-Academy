/**
 * Store Usage Examples
 * Demonstrates how to use the Zustand stores
 * This file is for reference only
 */

import { useProgressStore, progressSelectors } from './progressStore';
import { useVolumeStore, volumeSelectors } from '@/modules/volume/store';

// ============================================================================
// Example 1: Using Progress Store in a Component
// ============================================================================

function ExampleProgressComponent() {
  // Get state and actions
  const { soundEnabled, toggleSound, totalStars } = useProgressStore();

  // Or use selectors for optimized re-renders
  const soundEnabledOptimized = useProgressStore(progressSelectors.soundEnabled);
  const totalStarsOptimized = useProgressStore(progressSelectors.totalStars);

  // Use in component
  return (
    <div>
      <p>Total Stars: {totalStars}</p>
      <button onClick={toggleSound}>
        {soundEnabled ? 'Mute' : 'Unmute'}
      </button>
    </div>
  );
}

// ============================================================================
// Example 2: Completing a Level
// ============================================================================

function handleLevelCompletion() {
  const completeLevel = useProgressStore.getState().completeLevel;

  // Complete level 1 in volume module with 3 stars and 1 move
  completeLevel('volume', 1, 3, 1);

  // This will:
  // - Add level 1 to completed levels
  // - Set stars for level 1 to 3
  // - Update best performance to 1 move
  // - Calculate and update total stars
  // - Set current level to 2
  // - Persist to localStorage
}

// ============================================================================
// Example 3: Checking Module Progress
// ============================================================================

function displayModuleStats() {
  const store = useProgressStore.getState();

  const volumeProgress = store.getModuleProgress('volume');
  const volumeStars = store.getModuleStars('volume');
  const completionPercentage = store.getModuleCompletion('volume', 20); // 20 total levels

  console.log('Volume Module Stats:');
  console.log('- Completed Levels:', volumeProgress.completedLevels);
  console.log('- Total Stars:', volumeStars);
  console.log('- Completion:', completionPercentage + '%');
  console.log('- Current Level:', volumeProgress.currentLevel);
  console.log('- Best Performances:', volumeProgress.bestPerformance);
}

// ============================================================================
// Example 4: User Preferences
// ============================================================================

function PreferencesComponent() {
  const {
    preferences,
    setLanguage,
    setDifficulty,
    setVolume,
    toggleSound,
  } = useProgressStore();

  return (
    <div>
      <h2>Paramètres</h2>

      <div>
        <label>Langue:</label>
        <select
          value={preferences.language}
          onChange={(e) => setLanguage(e.target.value as 'fr' | 'en' | 'ar')}
        >
          <option value="fr">Français</option>
          <option value="en">English</option>
          <option value="ar">العربية</option>
        </select>
      </div>

      <div>
        <label>Difficulté:</label>
        <select
          value={preferences.difficulty}
          onChange={(e) => setDifficulty(e.target.value as 'easy' | 'normal' | 'hard')}
        >
          <option value="easy">Facile</option>
          <option value="normal">Normal</option>
          <option value="hard">Difficile</option>
        </select>
      </div>

      <div>
        <label>Volume: {Math.round(preferences.volume * 100)}%</label>
        <input
          type="range"
          min="0"
          max="100"
          value={preferences.volume * 100}
          onChange={(e) => setVolume(Number(e.target.value) / 100)}
        />
      </div>

      <div>
        <button onClick={toggleSound}>
          {preferences.soundEnabled ? '🔊 Son activé' : '🔇 Son désactivé'}
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// Example 5: Using Volume Store
// ============================================================================

function GameComponent() {
  const {
    gameState,
    initLevel,
    pourLiquid,
    resetLevel,
    requestHint,
  } = useVolumeStore();

  // Or use selectors
  const beakers = useVolumeStore(volumeSelectors.beakers);
  const moves = useVolumeStore(volumeSelectors.moves);
  const isCompleted = useVolumeStore(volumeSelectors.isCompleted);

  // Initialize a level
  const startLevel = (levelId: number) => {
    initLevel(levelId);
  };

  // Pour liquid from one beaker to another
  const handlePour = async (sourceId: string, destId: string) => {
    await pourLiquid(sourceId, destId);
  };

  // Get a hint
  const showHint = () => {
    const hint = requestHint();
    if (hint) {
      alert(hint);
    } else {
      alert('Plus d\'indices disponibles!');
    }
  };

  return (
    <div>
      <div>Coups: {moves}</div>
      <div>Béchers: {beakers.length}</div>

      {isCompleted && <div>Niveau terminé! 🎉</div>}

      <button onClick={() => startLevel(1)}>Commencer niveau 1</button>
      <button onClick={resetLevel}>Recommencer</button>
      <button onClick={showHint}>Indice</button>
    </div>
  );
}

// ============================================================================
// Example 6: Direct Store Access (outside components)
// ============================================================================

function checkIfUserCanAccessLevel(levelId: number): boolean {
  const state = useProgressStore.getState();
  const volumeProgress = state.getModuleProgress('volume');

  // User can access level if previous level is completed
  if (levelId === 1) return true; // First level always accessible

  return volumeProgress.completedLevels.includes(levelId - 1);
}

// ============================================================================
// Example 7: Subscribing to State Changes
// ============================================================================

function subscribeToTotalStars() {
  // Subscribe to total stars changes
  const unsubscribe = useProgressStore.subscribe(
    (state) => state.totalStars,
    (totalStars) => {
      console.log('Total stars changed:', totalStars);

      // Update UI, trigger achievements, etc.
      if (totalStars >= 60) {
        console.log('🏆 Achievement unlocked: Star Collector!');
      }
    }
  );

  // Cleanup subscription
  return unsubscribe;
}

// ============================================================================
// Example 8: Reset Functions
// ============================================================================

function dangerZone() {
  const { resetAllProgress, resetModuleProgress } = useProgressStore.getState();

  // Reset only volume module
  if (confirm('Réinitialiser le module Volume?')) {
    resetModuleProgress('volume');
  }

  // Reset everything
  if (confirm('ATTENTION: Réinitialiser toute la progression?')) {
    resetAllProgress();
  }
}

// ============================================================================
// Example 9: Export/Import Progress
// ============================================================================

import { exportProgress, importProgress } from './progressStore';

function handleExportProgress() {
  const jsonData = exportProgress();
  const blob = new Blob([jsonData], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  // Create download link
  const a = document.createElement('a');
  a.href = url;
  a.download = 'beaker-academy-progress.json';
  a.click();

  URL.revokeObjectURL(url);
}

function handleImportProgress(event: React.ChangeEvent<HTMLInputElement>) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const jsonData = e.target?.result as string;
      importProgress(jsonData);
      alert('Progression importée avec succès!');
    } catch (error) {
      alert('Erreur lors de l\'import');
      console.error(error);
    }
  };
  reader.readAsText(file);
}

// ============================================================================
// Example 10: Using Multiple Stores Together
// ============================================================================

function CompleteGameFlow() {
  // Get both stores
  const progressStore = useProgressStore();
  const volumeStore = useVolumeStore();

  const playLevel = async (levelId: number) => {
    // 1. Check if user can access level
    const volumeProgress = progressStore.getModuleProgress('volume');
    if (levelId > 1 && !volumeProgress.completedLevels.includes(levelId - 1)) {
      alert('Complétez le niveau précédent d\'abord!');
      return;
    }

    // 2. Initialize level in volume store
    volumeStore.initLevel(levelId);

    // 3. User plays...
    // (pouring, moves, etc.)

    // 4. Complete level
    const result = volumeStore.completeLevel();

    // 5. Update progress store
    progressStore.completeLevel('volume', levelId, result.stars, result.moves);

    // 6. Show results
    alert(`Niveau ${levelId} terminé! ${result.stars} ⭐`);

    // 7. Check if module is complete
    const completion = progressStore.getModuleCompletion('volume', 20);
    if (completion === 100) {
      alert('🎉 Module Volume complété à 100%!');
      // Unlock next module
      progressStore.unlockModule('length');
    }
  };

  return null;
}

// ============================================================================
// Example 11: Optimized Selectors
// ============================================================================

function OptimizedComponent() {
  // Only re-render when soundEnabled changes (not when other state changes)
  const soundEnabled = useProgressStore(progressSelectors.soundEnabled);

  // Only re-render when moves change
  const moves = useVolumeStore(volumeSelectors.moves);

  return (
    <div>
      <p>Moves: {moves}</p>
      <p>Sound: {soundEnabled ? 'On' : 'Off'}</p>
    </div>
  );
}

// ============================================================================
// Example 12: Calculate Stars from Store
// ============================================================================

function displayStarsForMoves(moves: number, optimalMoves: number) {
  const calculateStars = useVolumeStore.getState().calculateStars;
  const stars = calculateStars(moves, optimalMoves);

  const starDisplay = '⭐'.repeat(stars);
  console.log(`${moves} moves = ${starDisplay} (${stars}/3)`);
}

// ============================================================================
// Export examples
// ============================================================================

export {
  ExampleProgressComponent,
  handleLevelCompletion,
  displayModuleStats,
  PreferencesComponent,
  GameComponent,
  checkIfUserCanAccessLevel,
  subscribeToTotalStars,
  dangerZone,
  handleExportProgress,
  handleImportProgress,
  CompleteGameFlow,
  OptimizedComponent,
  displayStarsForMoves,
};
