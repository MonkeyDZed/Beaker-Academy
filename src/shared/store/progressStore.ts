/**
 * Global Progress Store
 * Manages user progress, preferences, and module unlocking across the application
 * Persists to localStorage for data retention
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  UserPreferences,
  ModuleProgress,
  Language,
  Difficulty,
  ModuleType,
  StarRating,
} from '@/shared/types';

/**
 * Global application state
 */
interface ProgressState {
  /** User preferences (sound, language, difficulty) */
  preferences: UserPreferences;

  /** Progress for volume module */
  volumeProgress: ModuleProgress;

  /** Progress for length module (future) */
  lengthProgress: ModuleProgress;

  /** Progress for weight module (future) */
  weightProgress: ModuleProgress;

  /** List of unlocked modules */
  unlockedModules: ModuleType[];

  /** Total stars across all modules */
  totalStars: number;

  /** User's display name (optional) */
  userName?: string;

  /** First time user flag */
  isFirstTime: boolean;

  /** Last active timestamp */
  lastActiveAt: string;
}

/**
 * Store actions
 */
interface ProgressActions {
  // ============================================================================
  // Preferences Actions
  // ============================================================================

  /**
   * Toggle sound on/off
   */
  toggleSound: () => void;

  /**
   * Set volume level (0-1)
   */
  setVolume: (volume: number) => void;

  /**
   * Change language
   */
  setLanguage: (language: Language) => void;

  /**
   * Change difficulty
   */
  setDifficulty: (difficulty: Difficulty) => void;

  /**
   * Update all preferences at once
   */
  updatePreferences: (preferences: Partial<UserPreferences>) => void;

  // ============================================================================
  // Progress Actions
  // ============================================================================

  /**
   * Complete a level in a specific module
   */
  completeLevel: (
    module: ModuleType,
    levelId: number,
    stars: StarRating,
    moves: number
  ) => void;

  /**
   * Get progress for a specific module
   */
  getModuleProgress: (module: ModuleType) => ModuleProgress;

  /**
   * Unlock a new module
   */
  unlockModule: (module: ModuleType) => void;

  /**
   * Check if a module is unlocked
   */
  isModuleUnlocked: (module: ModuleType) => boolean;

  /**
   * Get total stars for a specific module
   */
  getModuleStars: (module: ModuleType) => number;

  /**
   * Get completion percentage for a module (0-100)
   */
  getModuleCompletion: (module: ModuleType, totalLevels: number) => number;

  // ============================================================================
  // User Actions
  // ============================================================================

  /**
   * Set user name
   */
  setUserName: (name: string) => void;

  /**
   * Mark tutorial as completed
   */
  completeTutorial: () => void;

  /**
   * Reset all progress (dangerous!)
   */
  resetAllProgress: () => void;

  /**
   * Reset progress for a specific module
   */
  resetModuleProgress: (module: ModuleType) => void;

  /**
   * Update last active timestamp
   */
  updateLastActive: () => void;
}

/**
 * Complete store type
 */
type ProgressStore = ProgressState & ProgressActions;

/**
 * Initial state values
 */
const initialModuleProgress: ModuleProgress = {
  completedLevels: [],
  totalStars: 0,
  currentLevel: 1,
  starsPerLevel: {},
  bestPerformance: {},
  lastPlayedAt: undefined,
};

const initialState: ProgressState = {
  preferences: {
    soundEnabled: true,
    language: 'fr',
    difficulty: 'normal',
    volume: 0.8,
  },
  volumeProgress: { ...initialModuleProgress },
  lengthProgress: { ...initialModuleProgress },
  weightProgress: { ...initialModuleProgress },
  unlockedModules: ['volume'], // Volume module unlocked by default
  totalStars: 0,
  isFirstTime: true,
  lastActiveAt: new Date().toISOString(),
};

/**
 * Progress Store with localStorage persistence
 */
export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      // State
      ...initialState,

      // ========================================================================
      // Preferences Actions
      // ========================================================================

      toggleSound: () =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            soundEnabled: !state.preferences.soundEnabled,
          },
        })),

      setVolume: (volume) =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            volume: Math.max(0, Math.min(1, volume)),
          },
        })),

      setLanguage: (language) =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            language,
          },
        })),

      setDifficulty: (difficulty) =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            difficulty,
          },
        })),

      updatePreferences: (preferences) =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            ...preferences,
          },
        })),

      // ========================================================================
      // Progress Actions
      // ========================================================================

      completeLevel: (module, levelId, stars, moves) =>
        set((state) => {
          const progressKey = `${module}Progress` as keyof Pick<
            ProgressState,
            'volumeProgress' | 'lengthProgress' | 'weightProgress'
          >;

          const currentProgress = state[progressKey];

          // Check if level is already completed
          const isNewCompletion = !currentProgress.completedLevels.includes(levelId);

          // Check if this is a new best performance
          const previousBest = currentProgress.bestPerformance[levelId];
          const isNewBest = previousBest === undefined || moves < previousBest;

          // Check if this is better stars than before
          const previousStars = currentProgress.starsPerLevel[levelId] || 0;
          const isNewBestStars = stars > previousStars;

          // Calculate star difference for total
          const starDiff = isNewBestStars ? stars - previousStars : 0;

          // Update completed levels
          const completedLevels = isNewCompletion
            ? [...currentProgress.completedLevels, levelId].sort((a, b) => a - b)
            : currentProgress.completedLevels;

          // Update stars per level
          const starsPerLevel = {
            ...currentProgress.starsPerLevel,
            [levelId]: isNewBestStars ? stars : previousStars,
          };

          // Update best performance
          const bestPerformance = {
            ...currentProgress.bestPerformance,
            [levelId]: isNewBest ? moves : previousBest,
          };

          // Calculate new total stars for this module
          const moduleTotalStars = Object.values(starsPerLevel).reduce(
            (sum, s) => sum + s,
            0
          );

          // Update current level (next uncompleted level)
          const currentLevel = levelId + 1;

          return {
            [progressKey]: {
              completedLevels,
              totalStars: moduleTotalStars,
              currentLevel,
              starsPerLevel,
              bestPerformance,
              lastPlayedAt: new Date().toISOString(),
            },
            totalStars: state.totalStars + starDiff,
            lastActiveAt: new Date().toISOString(),
          };
        }),

      getModuleProgress: (module) => {
        const state = get();
        return state[`${module}Progress` as keyof ProgressState] as ModuleProgress;
      },

      unlockModule: (module) =>
        set((state) => ({
          unlockedModules: state.unlockedModules.includes(module)
            ? state.unlockedModules
            : [...state.unlockedModules, module],
        })),

      isModuleUnlocked: (module) => {
        const state = get();
        return state.unlockedModules.includes(module);
      },

      getModuleStars: (module) => {
        const progress = get().getModuleProgress(module);
        return progress.totalStars;
      },

      getModuleCompletion: (module, totalLevels) => {
        const progress = get().getModuleProgress(module);
        if (totalLevels === 0) return 0;
        return Math.round(
          (progress.completedLevels.length / totalLevels) * 100
        );
      },

      // ========================================================================
      // User Actions
      // ========================================================================

      setUserName: (name) =>
        set({
          userName: name,
          lastActiveAt: new Date().toISOString(),
        }),

      completeTutorial: () =>
        set({
          isFirstTime: false,
          lastActiveAt: new Date().toISOString(),
        }),

      resetAllProgress: () =>
        set({
          ...initialState,
          preferences: get().preferences, // Keep preferences
          isFirstTime: false, // Don't show tutorial again
          lastActiveAt: new Date().toISOString(),
        }),

      resetModuleProgress: (module) =>
        set((state) => {
          const progressKey = `${module}Progress` as keyof Pick<
            ProgressState,
            'volumeProgress' | 'lengthProgress' | 'weightProgress'
          >;

          const oldProgress = state[progressKey];
          const starsDiff = oldProgress.totalStars;

          return {
            [progressKey]: { ...initialModuleProgress },
            totalStars: state.totalStars - starsDiff,
            lastActiveAt: new Date().toISOString(),
          };
        }),

      updateLastActive: () =>
        set({
          lastActiveAt: new Date().toISOString(),
        }),
    }),
    {
      name: 'beaker-academy-progress', // localStorage key
      storage: createJSONStorage(() => localStorage),
      partialize: (state) =>
        ({
          preferences: state.preferences,
          volumeProgress: state.volumeProgress,
          lengthProgress: state.lengthProgress,
          weightProgress: state.weightProgress,
          unlockedModules: state.unlockedModules,
          totalStars: state.totalStars,
          userName: state.userName,
          isFirstTime: state.isFirstTime,
          lastActiveAt: state.lastActiveAt,
        }) as ProgressState,
    }
  )
);

/**
 * Selectors for optimized re-renders
 */
export const progressSelectors = {
  /** Get user preferences */
  preferences: (state: ProgressStore) => state.preferences,

  /** Get sound enabled status */
  soundEnabled: (state: ProgressStore) => state.preferences.soundEnabled,

  /** Get volume level */
  volume: (state: ProgressStore) => state.preferences.volume,

  /** Get language */
  language: (state: ProgressStore) => state.preferences.language,

  /** Get difficulty */
  difficulty: (state: ProgressStore) => state.preferences.difficulty,

  /** Get total stars */
  totalStars: (state: ProgressStore) => state.totalStars,

  /** Get volume progress */
  volumeProgress: (state: ProgressStore) => state.volumeProgress,

  /** Get unlocked modules */
  unlockedModules: (state: ProgressStore) => state.unlockedModules,

  /** Get first time flag */
  isFirstTime: (state: ProgressStore) => state.isFirstTime,
};

/**
 * Helper function to export progress data
 */
export function exportProgress(): string {
  const state = useProgressStore.getState();
  return JSON.stringify(state, null, 2);
}

/**
 * Helper function to import progress data
 */
export function importProgress(jsonData: string): void {
  try {
    const data = JSON.parse(jsonData);
    useProgressStore.setState(data);
  } catch (error) {
    console.error('Failed to import progress:', error);
    throw new Error('Invalid progress data format');
  }
}
