```markdown
# 📦 Zustand Stores Documentation

Complete reference for Beaker Academy state management with Zustand and localStorage persistence.

---

## 📁 Store Structure

```
src/
├── shared/store/
│   ├── progressStore.ts      # Global app state & persistence
│   ├── storeExamples.ts      # Usage examples
│   └── index.ts              # Barrel export
│
└── modules/volume/store/
    ├── volumeStore.ts        # Volume module game state
    └── index.ts              # Barrel export
```

---

## 🌐 Progress Store (Global State)

### Purpose
Manages global application state including user preferences, module progress, and achievements. Persists to localStorage.

### Location
`src/shared/store/progressStore.ts`

### State Shape

```typescript
interface ProgressState {
  preferences: UserPreferences;        // Sound, language, difficulty, volume
  volumeProgress: ModuleProgress;      // Volume module progress
  lengthProgress: ModuleProgress;      // Length module progress (future)
  weightProgress: ModuleProgress;      // Weight module progress (future)
  unlockedModules: ModuleType[];       // ['volume', 'length', 'weight']
  totalStars: number;                  // Total stars across all modules
  userName?: string;                   // User display name
  isFirstTime: boolean;                // Tutorial flag
  lastActiveAt: string;                // ISO timestamp
}
```

### Actions

#### Preferences

**`toggleSound()`** - Toggle audio on/off
```typescript
const { toggleSound } = useProgressStore();
toggleSound();
```

**`setVolume(volume: number)`** - Set volume (0-1)
```typescript
setVolume(0.8); // 80% volume
```

**`setLanguage(language: Language)`** - Change language
```typescript
setLanguage('fr'); // 'fr' | 'en' | 'ar'
```

**`setDifficulty(difficulty: Difficulty)`** - Set difficulty
```typescript
setDifficulty('normal'); // 'easy' | 'normal' | 'hard'
```

**`updatePreferences(preferences: Partial<UserPreferences>)`** - Batch update
```typescript
updatePreferences({
  soundEnabled: true,
  volume: 0.8,
  language: 'fr'
});
```

#### Progress

**`completeLevel(module, levelId, stars, moves)`** - Record level completion
```typescript
completeLevel('volume', 1, 3, 1);
// Adds to completedLevels
// Updates starsPerLevel
// Updates bestPerformance
// Calculates totalStars
// Persists to localStorage
```

**`getModuleProgress(module: ModuleType)`** - Get module progress
```typescript
const volumeProgress = getModuleProgress('volume');
console.log(volumeProgress.completedLevels); // [1, 2, 3]
console.log(volumeProgress.totalStars); // 8
```

**`unlockModule(module: ModuleType)`** - Unlock new module
```typescript
unlockModule('length');
```

**`isModuleUnlocked(module: ModuleType)`** - Check if unlocked
```typescript
if (isModuleUnlocked('length')) {
  // Show length module
}
```

**`getModuleStars(module: ModuleType)`** - Get total stars
```typescript
const stars = getModuleStars('volume'); // 45
```

**`getModuleCompletion(module, totalLevels)`** - Get completion %
```typescript
const completion = getModuleCompletion('volume', 20); // 75%
```

#### User

**`setUserName(name: string)`** - Set user name
```typescript
setUserName('Alice');
```

**`completeTutorial()`** - Mark tutorial as done
```typescript
completeTutorial();
```

**`resetAllProgress()`** - Reset everything (keeps preferences)
```typescript
if (confirm('Reset all progress?')) {
  resetAllProgress();
}
```

**`resetModuleProgress(module: ModuleType)`** - Reset single module
```typescript
resetModuleProgress('volume');
```

### Selectors (Optimized)

```typescript
import { progressSelectors } from '@/shared/store';

// In component - only re-renders when soundEnabled changes
const soundEnabled = useProgressStore(progressSelectors.soundEnabled);
const volume = useProgressStore(progressSelectors.volume);
const totalStars = useProgressStore(progressSelectors.totalStars);
```

### localStorage Persistence

**Key**: `beaker-academy-progress`

**What is saved**:
- ✅ User preferences
- ✅ All module progress
- ✅ Unlocked modules
- ✅ Total stars
- ✅ User name
- ✅ Tutorial completion

**What is NOT saved** (transient):
- Actions (functions)

### Import/Export

**Export Progress**:
```typescript
import { exportProgress } from '@/shared/store';

const jsonData = exportProgress();
// Download as file
const blob = new Blob([jsonData], { type: 'application/json' });
// ... create download link
```

**Import Progress**:
```typescript
import { importProgress } from '@/shared/store';

const jsonData = '{ ... }'; // Load from file
importProgress(jsonData);
```

---

## 🧪 Volume Store (Game State)

### Purpose
Manages game state for the volume learning module including beakers, moves, and level completion.

### Location
`src/modules/volume/store/volumeStore.ts`

### State Shape

```typescript
interface VolumeStore {
  gameState: GameState;              // Current game session
  currentLevel: Level | null;        // Loaded level config
  pouringState: PouringState;        // Animation state
  audioEnabled: boolean;             // Audio toggle
  animationsEnabled: boolean;        // Animation toggle
}
```

### Actions

#### Level Management

**`initLevel(levelId: number)`** - Initialize a level
```typescript
const { initLevel } = useVolumeStore();
initLevel(1); // Start level 1
```

**`resetLevel()`** - Reset current level to initial state
```typescript
resetLevel();
```

**`completeLevel()`** - Mark level as complete and get result
```typescript
const result = completeLevel();
console.log(result);
// {
//   levelId: 1,
//   completed: true,
//   stars: 3,
//   moves: 1,
//   optimalMoves: 1,
//   timeTaken: 45,
//   hintsUsed: 0,
//   isNewRecord: false
// }
```

#### Beaker Operations

**`updateBeaker(beakerId, updates)`** - Update beaker properties
```typescript
updateBeaker('beaker-1', {
  currentVolume: 300,
  isPouring: true
});
```

**`pourLiquid(sourceId, destId)`** - Pour liquid with animation
```typescript
await pourLiquid('beaker-1', 'beaker-2');
// - Validates pour
// - Animates liquid transfer
// - Updates beaker volumes
// - Records move
// - Increments move counter
```

**`undoMove()`** - Undo last move
```typescript
undoMove();
// Reverses the last pour operation
```

#### Hints

**`requestHint()`** - Get next hint
```typescript
const hint = requestHint();
if (hint) {
  alert(hint);
} else {
  alert('No more hints!');
}
```

#### Settings

**`toggleAudio()`** - Toggle game audio
```typescript
toggleAudio();
```

**`toggleAnimations()`** - Toggle animations
```typescript
toggleAnimations();
```

#### Calculations

**`calculateStars(moves, optimalMoves)`** - Calculate star rating
```typescript
const stars = calculateStars(5, 3);
// 3 stars: moves === optimal
// 2 stars: moves <= optimal + 2
// 1 star:  moves > optimal + 2
```

### Helper Functions

**`calculatePourAmount(source, dest)`** - Calculate max pour amount
```typescript
import { calculatePourAmount } from '@/modules/volume/store';

const amount = calculatePourAmount(sourceBeaker, destBeaker);
// Returns: Math.min(source.currentVolume, dest.capacity - dest.currentVolume)
```

**`isLevelComplete(beakers, targetVolume, tolerance)`** - Check completion
```typescript
import { isLevelComplete } from '@/modules/volume/store';

const complete = isLevelComplete(beakers, 250, 5);
// Returns true if any beaker has volume within ±5mL of 250mL
```

**`convertVolume(value, fromUnit, toUnit)`** - Convert units
```typescript
import { convertVolume } from '@/modules/volume/store';

const ml = convertVolume(1, 'L', 'mL'); // 1000
const cl = convertVolume(250, 'mL', 'cL'); // 25
const L = convertVolume(50, 'cL', 'L'); // 0.5
```

**`formatVolume(value, unit)`** - Format for display
```typescript
import { formatVolume } from '@/modules/volume/store';

const display = formatVolume(250.5, 'mL'); // "250.5 mL"
```

### Selectors (Optimized)

```typescript
import { volumeSelectors } from '@/modules/volume/store';

// In component
const beakers = useVolumeStore(volumeSelectors.beakers);
const moves = useVolumeStore(volumeSelectors.moves);
const isCompleted = useVolumeStore(volumeSelectors.isCompleted);
const pouringState = useVolumeStore(volumeSelectors.pouringState);
```

---

## 💡 Usage Patterns

### Pattern 1: Component Setup

```typescript
import { useProgressStore } from '@/shared/store';
import { useVolumeStore } from '@/modules/volume/store';

function GameScreen() {
  // Get state & actions
  const { soundEnabled, toggleSound } = useProgressStore();
  const { gameState, initLevel, pourLiquid } = useVolumeStore();

  // Or use selectors for optimization
  const moves = useVolumeStore((state) => state.gameState.moves);

  return (
    <div>
      <p>Moves: {moves}</p>
      <button onClick={toggleSound}>
        {soundEnabled ? 'Mute' : 'Unmute'}
      </button>
    </div>
  );
}
```

### Pattern 2: Level Flow

```typescript
async function playLevel(levelId: number) {
  const progressStore = useProgressStore.getState();
  const volumeStore = useVolumeStore.getState();

  // 1. Initialize level
  volumeStore.initLevel(levelId);

  // 2. User plays... (pouring, etc.)

  // 3. Complete level
  const result = volumeStore.completeLevel();

  // 4. Save to progress
  progressStore.completeLevel('volume', levelId, result.stars, result.moves);

  // 5. Check achievements
  const totalStars = progressStore.totalStars;
  if (totalStars >= 60) {
    console.log('🏆 Achievement: Star Collector!');
  }
}
```

### Pattern 3: Direct Store Access

```typescript
// Outside components
function checkAccess(levelId: number): boolean {
  const state = useProgressStore.getState();
  const progress = state.getModuleProgress('volume');

  if (levelId === 1) return true;
  return progress.completedLevels.includes(levelId - 1);
}
```

### Pattern 4: Subscriptions

```typescript
// Subscribe to specific state changes
const unsubscribe = useProgressStore.subscribe(
  (state) => state.totalStars,
  (totalStars) => {
    console.log('Stars changed:', totalStars);
  }
);

// Cleanup
unsubscribe();
```

### Pattern 5: Multiple Stores

```typescript
function CompleteFlow() {
  const progress = useProgressStore();
  const volume = useVolumeStore();

  const startGame = (levelId: number) => {
    // Check access
    if (!checkLevelAccess(levelId, progress)) {
      alert('Complete previous level first!');
      return;
    }

    // Start level
    volume.initLevel(levelId);
  };

  return <button onClick={() => startGame(1)}>Play</button>;
}
```

---

## 🎯 Best Practices

### 1. Use Selectors for Optimization

```typescript
// ❌ Bad - re-renders on any state change
const state = useProgressStore();

// ✅ Good - only re-renders when totalStars changes
const totalStars = useProgressStore(progressSelectors.totalStars);
```

### 2. Access Outside Components

```typescript
// ✅ Get state without hook
const state = useProgressStore.getState();
state.completeLevel('volume', 1, 3, 1);
```

### 3. Batch Updates

```typescript
// ❌ Bad - multiple re-renders
setLanguage('fr');
setDifficulty('hard');
setVolume(0.8);

// ✅ Good - single re-render
updatePreferences({
  language: 'fr',
  difficulty: 'hard',
  volume: 0.8
});
```

### 4. Cleanup Subscriptions

```typescript
useEffect(() => {
  const unsub = useProgressStore.subscribe(...);
  return () => unsub(); // Cleanup
}, []);
```

### 5. Type Safety

```typescript
// ✅ Use typed imports
import type { ModuleType } from '@/shared/types';

const module: ModuleType = 'volume'; // Type-safe
```

---

## 🧪 Testing Stores

### Unit Test Example

```typescript
import { useProgressStore } from '@/shared/store';

describe('ProgressStore', () => {
  beforeEach(() => {
    useProgressStore.getState().resetAllProgress();
  });

  it('should complete a level', () => {
    const store = useProgressStore.getState();

    store.completeLevel('volume', 1, 3, 1);

    const progress = store.getModuleProgress('volume');
    expect(progress.completedLevels).toContain(1);
    expect(progress.starsPerLevel[1]).toBe(3);
    expect(progress.totalStars).toBe(3);
  });

  it('should calculate completion percentage', () => {
    const store = useProgressStore.getState();

    store.completeLevel('volume', 1, 3, 1);
    store.completeLevel('volume', 2, 2, 3);

    const completion = store.getModuleCompletion('volume', 20);
    expect(completion).toBe(10); // 2/20 = 10%
  });
});
```

---

## 📚 Additional Resources

- **Zustand Docs**: https://github.com/pmndrs/zustand
- **Persistence**: https://github.com/pmndrs/zustand#persist-middleware
- **Examples**: See [storeExamples.ts](src/shared/store/storeExamples.ts)

---

**Version**: 1.0.0
**Status**: ✅ Complete with localStorage Persistence
