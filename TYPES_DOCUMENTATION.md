# 📘 TypeScript Types Documentation

Complete reference for Beaker Academy type system.

---

## 📁 File Structure

```
src/
├── shared/types/
│   ├── common.types.ts      # Shared types across modules
│   └── index.ts             # Barrel export
│
└── modules/volume/types/
    ├── volume.types.ts      # Volume module specific types
    └── index.ts             # Barrel export
```

---

## 🌐 Shared Types (`@/shared/types`)

### Core Types

#### `Unit`
```typescript
type Unit = 'mL' | 'cL' | 'L';
```
Volume measurement units with conversion relationships:
- `mL`: Milliliters (1 mL = 0.001 L)
- `cL`: Centiliters (1 cL = 0.01 L = 10 mL)
- `L`: Liters (base unit)

#### `Position`
```typescript
interface Position {
  x: number;  // Horizontal position in pixels
  y: number;  // Vertical position in pixels
}
```
2D coordinates for element positioning.

#### `StarRating`
```typescript
type StarRating = 1 | 2 | 3;
```
Performance rating (1-3 stars).

#### `Difficulty`
```typescript
type Difficulty = 'easy' | 'normal' | 'hard';
```
Game difficulty levels.

#### `Language`
```typescript
type Language = 'fr' | 'en' | 'ar';
```
Supported application languages.

#### `ModuleType`
```typescript
type ModuleType = 'volume' | 'length' | 'weight';
```
Available learning modules.

### Configuration Types

#### `UserPreferences`
```typescript
interface UserPreferences {
  soundEnabled: boolean;
  language: Language;
  difficulty: Difficulty;
  volume: number; // 0-1
}
```
User settings stored in localStorage.

**Example**:
```typescript
const preferences: UserPreferences = {
  soundEnabled: true,
  language: 'fr',
  difficulty: 'normal',
  volume: 0.8
};
```

#### `ModuleProgress`
```typescript
interface ModuleProgress {
  completedLevels: number[];
  totalStars: number;
  currentLevel: number;
  starsPerLevel: Record<number, StarRating>;
  bestPerformance: Record<number, number>;
  lastPlayedAt?: string;
}
```
Tracks user progress per module.

**Example**:
```typescript
const volumeProgress: ModuleProgress = {
  completedLevels: [1, 2, 3],
  totalStars: 8,
  currentLevel: 4,
  starsPerLevel: { 1: 3, 2: 3, 3: 2 },
  bestPerformance: { 1: 1, 2: 1, 3: 3 },
  lastPlayedAt: '2025-11-02T10:30:00Z'
};
```

#### `AnimationConfig`
```typescript
interface AnimationConfig {
  duration: number;
  easing: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'elastic' | 'bounce';
  delay?: number;
}
```
Animation timing configuration.

#### `ColorConfig`
```typescript
interface ColorConfig {
  primary: string;
  secondary?: string;
  opacity?: number;
}
```
Color configuration for visual elements.

### Utility Types

#### `Result<T, E>`
```typescript
type Result<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };
```
Generic result type for operations.

**Example**:
```typescript
function pourLiquid(): Result<number, string> {
  if (valid) {
    return { success: true, data: 250 };
  }
  return { success: false, error: 'Empty source beaker' };
}
```

#### `Optional<T, K>`
```typescript
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
```
Make specific properties optional.

#### `RequiredFields<T, K>`
```typescript
type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;
```
Make specific properties required.

---

## 🧪 Volume Module Types (`@/modules/volume/types`)

### Core Game Types

#### `Beaker`
```typescript
interface Beaker {
  id: string;
  capacity: number;
  currentVolume: number;
  unit: Unit;
  position: Position;
  color: string;
  isPouring: boolean;
  isReceiving: boolean;
  label?: string;
  isInteractive: boolean;
  zIndex?: number;
}
```
Complete beaker state for rendering and interaction.

**Example**:
```typescript
const beaker: Beaker = {
  id: 'beaker-1',
  capacity: 500,
  currentVolume: 250,
  unit: 'mL',
  position: { x: 100, y: 100 },
  color: '#3b82f6',
  isPouring: false,
  isReceiving: false,
  isInteractive: true,
  zIndex: 1
};
```

#### `BeakerConfig`
```typescript
interface BeakerConfig {
  capacity: number;
  initialVolume: number;
  color: string;
  position?: Position;
  label?: string;
  isInteractive?: boolean;
}
```
Simplified configuration for level definitions.

**Example**:
```typescript
const config: BeakerConfig = {
  capacity: 500,
  initialVolume: 100,
  color: '#3b82f6'
};
```

#### `Level`
```typescript
interface Level {
  id: number;
  title: string;
  objective: string;
  targetVolume: number;
  targetUnit: Unit;
  availableBeakers: BeakerConfig[];
  optimalMoves: number;
  maxMoves?: number;
  hints: string[];
  world: number;
  difficulty: 'easy' | 'medium' | 'hard';
  isTutorial?: boolean;
  unlockRequirement?: number;
}
```
Complete level configuration.

**Example**:
```typescript
const level1: Level = {
  id: 1,
  title: "Premier Versement",
  objective: "Verse 100mL dans le bécher vide",
  targetVolume: 100,
  targetUnit: 'mL',
  availableBeakers: [
    { capacity: 500, initialVolume: 100, color: '#3b82f6' },
    { capacity: 250, initialVolume: 0, color: 'transparent' }
  ],
  optimalMoves: 1,
  hints: [
    "Clique sur le bécher bleu",
    "Puis clique sur le bécher vide"
  ],
  world: 1,
  difficulty: 'easy',
  isTutorial: true
};
```

#### `GameState`
```typescript
interface GameState {
  currentLevel: number;
  beakers: Beaker[];
  moves: number;
  stars: StarRating | 0;
  isCompleted: boolean;
  isActive: boolean;
  hintUsage: HintUsage;
  startTime: number;
  endTime?: number;
  moveHistory: Move[];
}
```
Current game session state.

#### `Move`
```typescript
interface Move {
  fromBeakerId: string;
  toBeakerId: string;
  amount: number;
  timestamp: number;
  moveNumber: number;
}
```
Single move/action record.

**Example**:
```typescript
const move: Move = {
  fromBeakerId: 'beaker-1',
  toBeakerId: 'beaker-2',
  amount: 100,
  timestamp: Date.now(),
  moveNumber: 1
};
```

### Animation & Interaction Types

#### `PouringState`
```typescript
interface PouringState {
  isActive: boolean;
  sourceId: string | null;
  destinationId: string | null;
  amount: number;
  progress: number; // 0-1
  animation: AnimationConfig;
}
```
State for pouring animation.

#### `BeakerInteraction`
```typescript
interface BeakerInteraction {
  type: 'click' | 'drag' | 'hover' | 'drop';
  beakerId: string;
  targetBeakerId?: string;
  position: Position;
  timestamp: number;
}
```
User interaction event with beakers.

### Validation & Calculation Types

#### `PourValidation`
```typescript
interface PourValidation {
  isValid: boolean;
  errorMessage?: string;
  errorType?: 'empty_source' | 'full_destination' | 'same_beaker' | 'invalid_beaker';
  maxAmount?: number;
}
```
Result of pour operation validation.

**Example**:
```typescript
function validatePour(source: Beaker, dest: Beaker): PourValidation {
  if (source.currentVolume === 0) {
    return {
      isValid: false,
      errorMessage: 'Le bécher source est vide',
      errorType: 'empty_source'
    };
  }

  const maxAmount = Math.min(
    source.currentVolume,
    dest.capacity - dest.currentVolume
  );

  return {
    isValid: true,
    maxAmount
  };
}
```

#### `VolumeCalculation`
```typescript
interface VolumeCalculation {
  amount: number;
  unit: Unit;
  hasOverflow: boolean;
  remainingCapacity?: number;
}
```
Result of volume calculation.

#### `LevelResult`
```typescript
interface LevelResult {
  levelId: number;
  completed: boolean;
  stars: StarRating;
  moves: number;
  optimalMoves: number;
  timeTaken: number;
  hintsUsed: number;
  isNewRecord: boolean;
}
```
Result of completed level.

**Example**:
```typescript
const result: LevelResult = {
  levelId: 1,
  completed: true,
  stars: 3,
  moves: 1,
  optimalMoves: 1,
  timeTaken: 45,
  hintsUsed: 0,
  isNewRecord: true
};
```

### Store Types (Zustand)

#### `VolumeStore`
```typescript
type VolumeStore = VolumeStoreState & VolumeStoreActions;

interface VolumeStoreState {
  gameState: GameState;
  currentLevel: Level | null;
  pouringState: PouringState;
  audioEnabled: boolean;
  animationsEnabled: boolean;
}

interface VolumeStoreActions {
  initLevel: (levelId: number) => void;
  pourLiquid: (sourceId: string, destId: string) => Promise<void>;
  updateBeaker: (beakerId: string, updates: Partial<Beaker>) => void;
  resetLevel: () => void;
  completeLevel: () => LevelResult;
  undoMove: () => void;
  requestHint: () => string | null;
  toggleAudio: () => void;
  toggleAnimations: () => void;
  calculateStars: (moves: number, optimalMoves: number) => StarRating;
}
```

**Usage Example**:
```typescript
import { create } from 'zustand';
import type { VolumeStore } from '@/modules/volume/types';

const useVolumeStore = create<VolumeStore>((set, get) => ({
  // State
  gameState: initialGameState,
  currentLevel: null,
  pouringState: initialPouringState,
  audioEnabled: true,
  animationsEnabled: true,

  // Actions
  pourLiquid: async (sourceId, destId) => {
    // Implementation
  },

  calculateStars: (moves, optimal) => {
    if (moves === optimal) return 3;
    if (moves <= optimal + 2) return 2;
    return 1;
  }
}));
```

---

## 📖 Usage Examples

### Importing Types

```typescript
// Import shared types
import type { Unit, Position, StarRating } from '@/shared/types';

// Import volume types
import type { Beaker, Level, GameState } from '@/modules/volume/types';

// Import specific type
import type { PourValidation } from '@/modules/volume/types/volume.types';
```

### Type Guards

```typescript
function isValidUnit(value: string): value is Unit {
  return ['mL', 'cL', 'L'].includes(value);
}

function hasPosition(obj: unknown): obj is { position: Position } {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'position' in obj &&
    typeof (obj as any).position === 'object'
  );
}
```

### Utility Functions with Types

```typescript
import type { Beaker, PourValidation } from '@/modules/volume/types';

function calculatePourAmount(source: Beaker, dest: Beaker): number {
  const available = source.currentVolume;
  const space = dest.capacity - dest.currentVolume;
  return Math.min(available, space);
}

function validatePour(source: Beaker, dest: Beaker): PourValidation {
  if (source.id === dest.id) {
    return {
      isValid: false,
      errorMessage: 'Cannot pour into same beaker',
      errorType: 'same_beaker'
    };
  }

  if (source.currentVolume === 0) {
    return {
      isValid: false,
      errorMessage: 'Source beaker is empty',
      errorType: 'empty_source'
    };
  }

  const maxAmount = calculatePourAmount(source, dest);
  return {
    isValid: true,
    maxAmount
  };
}
```

---

## ✅ Type Safety Benefits

1. **Compile-time Validation**: TypeScript catches errors before runtime
2. **IntelliSense**: Full autocomplete in VS Code
3. **Refactoring Safety**: Rename with confidence
4. **Documentation**: Types serve as inline documentation
5. **API Contracts**: Clear interfaces between modules

---

## 🎯 Next Steps

With types defined, you can now:

1. **Create Stores** (Phase 3): Implement Zustand stores with type safety
2. **Build Components** (Phase 4): Create React components with typed props
3. **Write Utilities** (Phase 5): Implement conversion and calculation functions
4. **Add Tests**: Write type-safe tests with full IntelliSense

---

**TypeScript Version**: 5.6.3
**Strict Mode**: ✅ Enabled
**Path Aliases**: ✅ Configured
**Status**: ✅ All types validated
