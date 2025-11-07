/**
 * useSound Hook
 * Wrapper for Howler.js to manage game sounds with volume control and muting
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Howl } from 'howler';

// =============================================================================
// TYPES
// =============================================================================

/**
 * Available sound types in the game
 */
export type SoundType = 'pour' | 'success' | 'error' | 'star' | 'click' | 'hint';

/**
 * Sound configuration
 */
export interface SoundConfig {
  /** Path to the sound file */
  src: string;
  /** Volume (0-1) */
  volume?: number;
  /** Should loop */
  loop?: boolean;
  /** Playback rate (0.5-2) */
  rate?: number;
}

/**
 * Sound library configuration
 */
export interface SoundLibrary {
  [key: string]: SoundConfig;
}

/**
 * useSound hook return type
 */
export interface UseSoundReturn {
  /** Play a sound by type */
  playSound: (type: SoundType) => void;
  /** Stop a specific sound */
  stopSound: (type: SoundType) => void;
  /** Stop all sounds */
  stopAll: () => void;
  /** Toggle mute state */
  toggleMute: () => void;
  /** Set volume (0-1) */
  setVolume: (volume: number) => void;
  /** Set mute state directly */
  setMuted: (muted: boolean) => void;
  /** Current mute state */
  isMuted: boolean;
  /** Current volume (0-1) */
  volume: number;
  /** Are sounds loaded */
  isLoaded: boolean;
}

// =============================================================================
// CONSTANTS
// =============================================================================

/**
 * Default sound library
 * Note: Using placeholder paths - update with actual sound files
 */
const DEFAULT_SOUND_LIBRARY: SoundLibrary = {
  pour: {
    src: '/sounds/pour.mp3',
    volume: 0.5,
    loop: false,
  },
  success: {
    src: '/sounds/success.mp3',
    volume: 0.7,
    loop: false,
  },
  error: {
    src: '/sounds/error.mp3',
    volume: 0.6,
    loop: false,
  },
  star: {
    src: '/sounds/star.mp3',
    volume: 0.8,
    loop: false,
  },
  click: {
    src: '/sounds/click.mp3',
    volume: 0.3,
    loop: false,
  },
  hint: {
    src: '/sounds/hint.mp3',
    volume: 0.5,
    loop: false,
  },
};

/**
 * Storage key for sound preferences
 */
const SOUND_STORAGE_KEY = 'beaker-academy-sound-prefs';

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Load sound preferences from localStorage
 */
function loadSoundPreferences(): { muted: boolean; volume: number } {
  try {
    const stored = localStorage.getItem(SOUND_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.warn('Failed to load sound preferences:', error);
  }
  return { muted: false, volume: 1.0 };
}

/**
 * Save sound preferences to localStorage
 */
function saveSoundPreferences(muted: boolean, volume: number): void {
  try {
    localStorage.setItem(
      SOUND_STORAGE_KEY,
      JSON.stringify({ muted, volume })
    );
  } catch (error) {
    console.warn('Failed to save sound preferences:', error);
  }
}

// =============================================================================
// HOOK
// =============================================================================

/**
 * Custom hook for managing game sounds with Howler.js
 *
 * @param customLibrary - Optional custom sound library
 * @returns Sound control interface
 *
 * @example
 * ```tsx
 * function GameComponent() {
 *   const { playSound, toggleMute, isMuted } = useSound();
 *
 *   const handlePour = () => {
 *     playSound('pour');
 *   };
 *
 *   return (
 *     <button onClick={toggleMute}>
 *       {isMuted ? 'Unmute' : 'Mute'}
 *     </button>
 *   );
 * }
 * ```
 */
export function useSound(customLibrary?: SoundLibrary): UseSoundReturn {
  // State
  const [isMuted, setIsMuted] = useState(() => loadSoundPreferences().muted);
  const [volume, setVolumeState] = useState(() => loadSoundPreferences().volume);
  const [isLoaded, setIsLoaded] = useState(false);

  // Refs to store Howl instances
  const soundsRef = useRef<Map<SoundType, Howl>>(new Map());
  const library = customLibrary || DEFAULT_SOUND_LIBRARY;

  /**
   * Initialize sound library
   */
  useEffect(() => {
    const sounds = new Map<SoundType, Howl>();

    // Create Howl instances for each sound
    Object.entries(library).forEach(([type, config]) => {
      try {
        const howl = new Howl({
          src: [config.src],
          volume: (config.volume || 1.0) * volume,
          loop: config.loop || false,
          rate: config.rate || 1.0,
          mute: isMuted,
          html5: true, // Use HTML5 Audio for better mobile support
          pool: 2, // Limit audio pool to reduce memory usage
          preload: false, // Don't preload audio to avoid pool exhaustion
          onloaderror: (_id, error) => {
            console.warn(`Failed to load sound "${type}":`, error);
          },
          onplayerror: (_id, error) => {
            console.warn(`Failed to play sound "${type}":`, error);
          },
        });

        sounds.set(type as SoundType, howl);
      } catch (error) {
        console.warn(`Error creating sound "${type}":`, error);
      }
    });

    soundsRef.current = sounds;
    setIsLoaded(true);

    // Cleanup on unmount
    return () => {
      sounds.forEach((howl) => {
        howl.unload();
      });
      sounds.clear();
    };
  }, [library, volume, isMuted]);

  /**
   * Save preferences when they change
   */
  useEffect(() => {
    saveSoundPreferences(isMuted, volume);
  }, [isMuted, volume]);

  /**
   * Play a sound by type
   */
  const playSound = useCallback((type: SoundType) => {
    const sound = soundsRef.current.get(type);
    if (sound && !isMuted) {
      // Stop any currently playing instance
      if (sound.playing()) {
        sound.stop();
      }
      sound.play();
    }
  }, [isMuted]);

  /**
   * Stop a specific sound
   */
  const stopSound = useCallback((type: SoundType) => {
    const sound = soundsRef.current.get(type);
    if (sound) {
      sound.stop();
    }
  }, []);

  /**
   * Stop all sounds
   */
  const stopAll = useCallback(() => {
    soundsRef.current.forEach((sound) => {
      sound.stop();
    });
  }, []);

  /**
   * Toggle mute state
   */
  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const newMuted = !prev;
      // Update all Howl instances
      soundsRef.current.forEach((sound) => {
        sound.mute(newMuted);
      });
      return newMuted;
    });
  }, []);

  /**
   * Set volume (0-1)
   */
  const setVolume = useCallback((newVolume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    setVolumeState(clampedVolume);

    // Update all Howl instances
    soundsRef.current.forEach((sound, type) => {
      const config = library[type];
      const baseVolume = config?.volume || 1.0;
      sound.volume(baseVolume * clampedVolume);
    });
  }, [library]);

  /**
   * Set mute state directly
   */
  const setMuted = useCallback((muted: boolean) => {
    setIsMuted(muted);
    soundsRef.current.forEach((sound) => {
      sound.mute(muted);
    });
  }, []);

  return {
    playSound,
    stopSound,
    stopAll,
    toggleMute,
    setVolume,
    setMuted,
    isMuted,
    volume,
    isLoaded,
  };
}

/**
 * Export default
 */
export default useSound;
