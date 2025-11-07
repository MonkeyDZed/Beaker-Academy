/**
 * Tests for useBeakerLogic Hook
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useBeakerLogic } from './useBeakerLogic';
import { useVolumeStore } from '@/modules/volume/store/volumeStore';
import type { Beaker } from '@/modules/volume/types';

// Helper to create test beaker
function createBeaker(
  id: string,
  capacity: number,
  currentVolume: number,
  overrides?: Partial<Beaker>
): Beaker {
  return {
    id,
    capacity,
    currentVolume,
    unit: 'mL',
    position: { x: 0, y: 0 },
    color: '#3b82f6',
    isPouring: false,
    isReceiving: false,
    isInteractive: true,
    ...overrides,
  };
}

describe('useBeakerLogic', () => {
  beforeEach(() => {
    // Reset store before each test
    const { gameState } = useVolumeStore.getState();
    useVolumeStore.setState({
      gameState: {
        ...gameState,
        beakers: [],
        moves: 0,
        isActive: true,
        isCompleted: false,
      },
      pouringState: {
        isActive: false,
        sourceId: null,
        destinationId: null,
        amount: 0,
        progress: 0,
        animation: {
          duration: 1000,
          easing: 'easeInOut',
        },
      },
    });
  });

  describe('Initialization', () => {
    it('should return initial state correctly', () => {
      const { result } = renderHook(() => useBeakerLogic());

      expect(result.current.isPouringActive).toBe(false);
      expect(result.current.beakers).toEqual([]);
      expect(result.current.lastError).toBeNull();
      expect(result.current.isGameActive).toBe(true);
    });

    it('should provide all expected functions', () => {
      const { result } = renderHook(() => useBeakerLogic());

      expect(typeof result.current.handlePour).toBe('function');
      expect(typeof result.current.validatePourOperation).toBe('function');
      expect(typeof result.current.canPour).toBe('function');
      expect(typeof result.current.getPourAmount).toBe('function');
      expect(typeof result.current.clearError).toBe('function');
    });
  });

  describe('validatePourOperation', () => {
    it('should fail when game is not active', () => {
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, isActive: false },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      const validation = result.current.validatePourOperation('b1', 'b2');

      expect(validation.isValid).toBe(false);
      expect(validation.errorType).toBe('game_inactive');
    });

    it('should fail when already pouring', () => {
      useVolumeStore.setState({
        pouringState: {
          isActive: true,
          sourceId: 'b1',
          destinationId: 'b2',
          amount: 100,
          progress: 0.5,
          animation: { duration: 1000, easing: 'easeInOut' },
        },
      });

      const { result } = renderHook(() => useBeakerLogic());
      const validation = result.current.validatePourOperation('b3', 'b4');

      expect(validation.isValid).toBe(false);
      expect(validation.errorType).toBe('animation_conflict');
    });

    it('should fail when source beaker not found', () => {
      const beakers = [createBeaker('b1', 500, 250)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      const validation = result.current.validatePourOperation('b999', 'b1');

      expect(validation.isValid).toBe(false);
      expect(validation.errorType).toBe('beaker_not_found');
    });

    it('should fail when destination beaker not found', () => {
      const beakers = [createBeaker('b1', 500, 250)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      const validation = result.current.validatePourOperation('b1', 'b999');

      expect(validation.isValid).toBe(false);
      expect(validation.errorType).toBe('beaker_not_found');
    });

    it('should fail when pouring into same beaker', () => {
      const beakers = [createBeaker('b1', 500, 250)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      const validation = result.current.validatePourOperation('b1', 'b1');

      expect(validation.isValid).toBe(false);
      expect(validation.errorType).toBe('same_beaker');
    });

    it('should fail when beaker is not interactive', () => {
      const beakers = [
        createBeaker('b1', 500, 250, { isInteractive: false }),
        createBeaker('b2', 500, 0),
      ];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      const validation = result.current.validatePourOperation('b1', 'b2');

      expect(validation.isValid).toBe(false);
      expect(validation.errorType).toBe('not_interactive');
    });

    it('should fail when source is empty', () => {
      const beakers = [createBeaker('b1', 500, 0), createBeaker('b2', 500, 100)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      const validation = result.current.validatePourOperation('b1', 'b2');

      expect(validation.isValid).toBe(false);
      expect(validation.errorType).toBe('empty_source');
    });

    it('should fail when destination is full', () => {
      const beakers = [createBeaker('b1', 500, 250), createBeaker('b2', 500, 500)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      const validation = result.current.validatePourOperation('b1', 'b2');

      expect(validation.isValid).toBe(false);
      expect(validation.errorType).toBe('full_destination');
    });

    it('should succeed with valid pour operation', () => {
      const beakers = [createBeaker('b1', 500, 250), createBeaker('b2', 500, 100)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      const validation = result.current.validatePourOperation('b1', 'b2');

      expect(validation.isValid).toBe(true);
      expect(validation.maxAmount).toBe(250); // Source has 250, dest has 400 space
    });

    it('should calculate correct maxAmount when destination has limited space', () => {
      const beakers = [createBeaker('b1', 500, 300), createBeaker('b2', 300, 200)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      const validation = result.current.validatePourOperation('b1', 'b2');

      expect(validation.isValid).toBe(true);
      expect(validation.maxAmount).toBe(100); // Dest only has 100 space
    });
  });

  describe('canPour', () => {
    it('should return true for valid pour', () => {
      const beakers = [createBeaker('b1', 500, 250), createBeaker('b2', 500, 100)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      expect(result.current.canPour('b1', 'b2')).toBe(true);
    });

    it('should return false for invalid pour', () => {
      const beakers = [createBeaker('b1', 500, 0), createBeaker('b2', 500, 100)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      expect(result.current.canPour('b1', 'b2')).toBe(false);
    });
  });

  describe('getPourAmount', () => {
    it('should return correct amount when source has less', () => {
      const beakers = [createBeaker('b1', 500, 100), createBeaker('b2', 500, 200)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      expect(result.current.getPourAmount('b1', 'b2')).toBe(100);
    });

    it('should return correct amount when destination has limited space', () => {
      const beakers = [createBeaker('b1', 500, 400), createBeaker('b2', 300, 250)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());
      expect(result.current.getPourAmount('b1', 'b2')).toBe(50); // Dest only has 50 space
    });

    it('should return 0 when beaker not found', () => {
      const { result } = renderHook(() => useBeakerLogic());
      expect(result.current.getPourAmount('b999', 'b2')).toBe(0);
    });
  });

  describe('handlePour', () => {
    it('should set error when validation fails', async () => {
      const beakers = [createBeaker('b1', 500, 0), createBeaker('b2', 500, 100)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());

      await act(async () => {
        await result.current.handlePour('b1', 'b2');
      });

      expect(result.current.lastError).not.toBeNull();
      expect(result.current.lastError?.errorType).toBe('empty_source');
    });

    it('should call store pourLiquid on valid pour', async () => {
      const beakers = [createBeaker('b1', 500, 250), createBeaker('b2', 500, 100)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const pourSpy = vi.spyOn(useVolumeStore.getState(), 'pourLiquid');

      const { result } = renderHook(() => useBeakerLogic());

      await act(async () => {
        await result.current.handlePour('b1', 'b2');
      });

      expect(pourSpy).toHaveBeenCalledWith('b1', 'b2');
    });

    it('should clear previous error before new pour', async () => {
      const beakers = [createBeaker('b1', 500, 250), createBeaker('b2', 500, 100)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());

      // First pour with empty source (error)
      await act(async () => {
        await result.current.handlePour('b1', 'b1'); // Same beaker error
      });

      expect(result.current.lastError).not.toBeNull();

      // Second pour valid (should clear error)
      await act(async () => {
        await result.current.handlePour('b1', 'b2');
      });

      // Error should be cleared before validation (even if pour succeeds)
      expect(result.current.lastError).toBeNull();
    });
  });

  describe('clearError', () => {
    it('should clear error state', async () => {
      const beakers = [createBeaker('b1', 500, 0), createBeaker('b2', 500, 100)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());

      // Create an error
      await act(async () => {
        await result.current.handlePour('b1', 'b2');
      });

      expect(result.current.lastError).not.toBeNull();

      // Clear it
      act(() => {
        result.current.clearError();
      });

      expect(result.current.lastError).toBeNull();
    });
  });

  describe('State synchronization', () => {
    it('should reflect beakers state from store', () => {
      const beakers = [createBeaker('b1', 500, 250), createBeaker('b2', 500, 100)];
      useVolumeStore.setState((state) => ({
        gameState: { ...state.gameState, beakers },
      }));

      const { result } = renderHook(() => useBeakerLogic());

      expect(result.current.beakers).toHaveLength(2);
      expect(result.current.beakers[0].id).toBe('b1');
      expect(result.current.beakers[1].id).toBe('b2');
    });

    it('should reflect pouring state from store', () => {
      useVolumeStore.setState({
        pouringState: {
          isActive: true,
          sourceId: 'b1',
          destinationId: 'b2',
          amount: 100,
          progress: 0.5,
          animation: { duration: 1000, easing: 'easeInOut' },
        },
      });

      const { result } = renderHook(() => useBeakerLogic());

      expect(result.current.isPouringActive).toBe(true);
      expect(result.current.pouringState.sourceId).toBe('b1');
      expect(result.current.pouringState.progress).toBe(0.5);
    });
  });
});
