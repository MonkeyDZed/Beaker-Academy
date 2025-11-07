# 🧪 Beaker Academy - Vision Complète & Restructuration Éducative

## 📋 Table des Matières
1. [Vue d'Ensemble de l'Application](#vue-densemble)
2. [Architecture Technique](#architecture-technique)
3. [Système de Jeu Actuel](#système-actuel)
4. [Problèmes Identifiés](#problèmes-identifiés)
5. [Proposition de Restructuration](#restructuration-proposée)
6. [Scénarios Éducatifs par Niveau Scolaire](#scénarios-éducatifs)
7. [Plan d'Implémentation](#plan-implémentation)

---

## 🎯 Vue d'Ensemble de l'Application {#vue-densemble}

### Concept Principal

**Beaker Academy** est une application éducative interactive conçue pour enseigner les mesures de volume (mL, cL, L) aux enfants du primaire à travers des puzzles de manipulation de béchers virtuels.

### Objectifs Pédagogiques Globaux

```yaml
Objectifs_Primaires:
  - Comprendre les unités de mesure de volume (mL, cL, L)
  - Maîtriser les conversions entre unités
  - Développer le raisonnement logique et spatial
  - Renforcer le calcul mental et les opérations de base

Compétences_Transversales:
  - Résolution de problèmes multi-étapes
  - Planification stratégique
  - Pensée séquentielle
  - Précision et attention aux détails
```

### Public Cible

```
Âge: 6-11 ans (CP à CM2)
Contexte:
  - Usage en classe avec enseignant
  - Usage à la maison en autonomie
  - Sessions courtes (10-20 minutes)
  - Progression adaptée au rythme individuel
```

---

## 🏗️ Architecture Technique {#architecture-technique}

### Stack Technologique

```typescript
Frontend:
  - React 19.1.1 (avec TypeScript 5.9.3)
  - Vite 7.1.7 (build tool, HMR)
  - Framer Motion 12.23.24 (animations)
  - React Router v7.9.5 (navigation)
  - Tailwind CSS (styling)

State_Management:
  - Zustand (store global)
  - React Context (partage de hooks)

Interactions:
  - HTML5 Drag & Drop API
  - Click-to-pour pattern
  - Touch/Mouse events
```

### Architecture des Modules

```
beaker-academy/
├── src/
│   ├── modules/
│   │   └── volume/
│   │       ├── components/       # Composants React
│   │       │   ├── Beaker.tsx             # Bécher visuel
│   │       │   ├── InteractiveBeaker.tsx  # + interactions
│   │       │   ├── BeakerContainer.tsx    # Layout béchers
│   │       │   └── PouringAnimation.tsx   # Animations
│   │       ├── hooks/            # Logique React
│   │       │   ├── useDragAndDrop.ts      # Interactions
│   │       │   ├── useBeakerLogic.ts      # Logique jeu
│   │       │   ├── usePouringAnimation.ts # Animations
│   │       │   └── DragAndDropContext.tsx # Context API
│   │       ├── store/            # État global
│   │       │   └── volumeStore.ts         # Zustand store
│   │       ├── levels/           # Configuration niveaux
│   │       │   ├── volumeLevels.ts        # 20 niveaux
│   │       │   └── levelUtils.ts          # Utilitaires
│   │       ├── types/            # TypeScript types
│   │       └── VolumeModule.tsx  # Composant principal
│   └── pages/
│       ├── VolumeWorldsPage.tsx        # Sélection monde
│       ├── VolumeWorldLevelsPage.tsx   # Sélection niveau
│       └── VolumeLevelPage.tsx         # Gameplay
```

### Système d'Interactions

#### 1. **Drag-and-Drop** (Glisser-déposer)
```typescript
Workflow:
  1. User drags beaker (onDragStart)
  2. Hover over target beaker (onDragOver)
  3. Drop on target (onDrop)
  4. Validation + Animation + Update state

Features:
  - Visual feedback (highlight cible)
  - Validation en temps réel
  - Animation de versement (pouring)
  - Retour haptique (shake si invalide)
```

#### 2. **Click-to-Pour** (Clic pour verser)
```typescript
Workflow:
  1. First click: Select source beaker
     → Pulse animation
     → Highlight valid destinations
  2. Second click: Select target beaker
     → Validation
     → Animation
     → Update state
  3. Click source again: Cancel selection

Features:
  - Meilleur pour touch screens
  - Plus accessible pour jeunes enfants
  - Feedback visuel clair
  - Annulation facile
```

### Système de Validation

```typescript
interface ValidationResult {
  isValid: boolean;
  errorMessage?: string;
  errorType?: 'capacity' | 'empty' | 'same_beaker';
}

Checks:
  ✓ Source a du liquide (currentVolume > 0)
  ✓ Target n'est pas plein (currentVolume < capacity)
  ✓ Source ≠ Target (pas verser sur soi-même)
  ✓ Les deux sont interactifs (isInteractive = true)
```

### Système de Progression

```typescript
interface GameState {
  currentLevel: Level;
  beakers: Beaker[];
  moves: number;              // Compteur de mouvements
  isActive: boolean;
  isPouringActive: boolean;
}

Success_Criteria:
  - exact_volume: Atteindre volume précis (±tolérance)
  - equal_volumes: Égaliser plusieurs béchers
  - empty_source: Vider complètement un bécher
  - fill_target: Remplir à capacité max
  - minimum_pours: Limite de mouvements

Star_System:
  ⭐⭐⭐ : Optimal (ex: 1 mouvement)
  ⭐⭐   : Bon (ex: 2-3 mouvements)
  ⭐     : Complété (ex: 4+ mouvements)
```

---

## 🎮 Système de Jeu Actuel {#système-actuel}

### Structure des 4 Mondes

```
┌──────────────────────────────────────────────┐
│ MONDE 1 : DÉCOUVERTE (discovery)            │
│ Niveaux 1-5 : Millilitres uniquement        │
├──────────────────────────────────────────────┤
│ Concepts:                                    │
│ • Versement de base (50 mL)                 │
│ • Division par deux (100 mL → 2×50 mL)      │
│ • Vider complètement (120 mL → 2 béchers)   │
│ • Remplir à capacité (150+80 → 200 mL)      │
│ • Combinaisons (obtenir 75 mL)              │
│                                              │
│ Difficulté: Débutant → Facile               │
│ Âge cible actuel: 8-10 ans                  │
└──────────────────────────────────────────────┘

┌──────────────────────────────────────────────┐
│ MONDE 2 : CONVERSIONS (conversions)         │
│ Niveaux 6-10 : mL ↔ cL                      │
├──────────────────────────────────────────────┤
│ Concepts:                                    │
│ • Introduction cL (1 cL = 10 mL)            │
│ • Unités mixtes (120 mL + 6 cL)            │
│ • Division avec conversion (75 mL → 2×3.75 cL) │
│ • Fractions décimales (12.5 cL)            │
│ • Maîtrise mL/cL (135 mL + 8.5 cL + 45 mL) │
│                                              │
│ Difficulté: Facile → Moyen                  │
│ Âge cible actuel: 9-10 ans                  │
└──────────────────────────────────────────────┘

┌──────────────────────────────────────────────┐
│ MONDE 3 : LITRES (litres)                   │
│ Niveaux 11-15 : mL ↔ cL ↔ L                 │
├──────────────────────────────────────────────┤
│ Concepts:                                    │
│ • Introduction L (1 L = 1000 mL)            │
│ • Créer 1 L (500 mL + 500 mL)              │
│ • Triple unité (750 mL + 25 cL + 0.25 L)   │
│ • Division de litres (2 L → 3 béchers)      │
│ • Maîtrise complète (1.35 L + 62 cL + 380 mL) │
│                                              │
│ Difficulté: Moyen → Difficile               │
│ Âge cible actuel: 10-11 ans                 │
│ ⚠️ PROBLÈME: Manque niveau cL ↔ L           │
└──────────────────────────────────────────────┘

┌──────────────────────────────────────────────┐
│ MONDE 4 : MAÎTRISE (mastery)                │
│ Niveaux 16-20 : Défis avancés               │
├──────────────────────────────────────────────┤
│ Concepts:                                    │
│ • Optimisation (minimum mouvements)         │
│ • Précision extrême (777 mL → 277+223+277) │
│ • Réseau complexe (5 béchers interconnectés) │
│ • Énigme (nombre d'or 1.618 L)             │
│ • Défi ultime (3×1 L + vider 3 sources)    │
│                                              │
│ Difficulté: Difficile → Expert              │
│ Âge cible actuel: 11+ ans (CM2 avancé)     │
└──────────────────────────────────────────────┘
```

### Mécaniques de Jeu Existantes

#### Feedback Visuel

```typescript
Visual_Feedback:
  Selection:
    - Pulse animation (source sélectionnée)
    - Green highlight (destinations valides)
    - Glow hover effect (survol)
    - Green dot (bécher interactif)

  Invalid_Action:
    - Shake animation (action invalide)
    - Red flash (pas possible)

  Pouring:
    - Arc de liquide animé (source → target)
    - Remplissage progressif (spring animation)
    - Effet de vague (liquide monte)

  Success:
    - Confetti explosion
    - Star animation
    - Success modal
```

#### Système d'Indices

```typescript
Hints:
  - 3 indices par niveau
  - Déblocage progressif (délai: 0s, 30s, 60s)
  - Indices textuels
  - Formules mathématiques
  - Stratégies suggérées

Example:
  Hint 1 (immédiat): "1 cL = 10 mL"
  Hint 2 (30s): "50 mL = 5 cL"
  Hint 3 (60s): "Cliquez sur le bécher bleu puis le vert"
```

---

## ⚠️ Problèmes Identifiés {#problèmes-identifiés}

### 1. Bugs Mathématiques

```yaml
Bug_Critique_1:
  Description: "50 mL ne remplit pas correctement un bécher de 10 cL"
  Niveau: Monde 2, Niveau 1 (conversions-1)
  Cause_Probable: Conversion mL → cL incorrecte dans le code
  Impact: Les enfants apprennent des conversions fausses
  Priorité: 🔴 CRITIQUE

Bug_Critique_2:
  Description: "Conversion manquante: 1 L = 100 cL"
  Niveau: Aucun niveau n'enseigne cela
  Impact: Triangle de conversion incomplet
  Solution: Créer nouveau niveau entre litres-1 et litres-2
  Priorité: 🔴 CRITIQUE

Bug_Probable_3:
  Description: "Conversions visuelles incohérentes dans plusieurs niveaux"
  Impact: Confusion pour les élèves
  Priorité: 🟡 IMPORTANT
```

### 2. Difficultés Inadaptées au Primaire

```yaml
Problème_Pédagogique_1:
  Niveau_1:
    Concept: "Verser 50 mL"
    Pour_CP: "Trop abstrait - ils apprennent les nombres jusqu'à 100"
    Tolérance: "±0.1 mL = impossible pour un enfant de 6 ans"
    Solution: "Tolérance ±20 mL + repères visuels + 'Remplis le vert'"

Problème_Pédagogique_2:
  Monde_2:
    Pour_CE1: "Conversions trop tôt - ils découvrent le cm/m/kg"
    Pour_CE2: "Fractions décimales (3.75 cL) trop avancées"
    Solution: "Retarder au CE2/CM1 + progression plus douce"

Problème_Pédagogique_3:
  Monde_3:
    Pour_CM1: "Sauts de difficulté trop grands"
    Manque: "Niveau cL → L avant triple unité"
    Solution: "Ajouter niveaux intermédiaires"

Problème_Pédagogique_4:
  Monde_4:
    Pour_CM2: "Nombre d'or (1.618 L) = concept mathématique avancé"
    Pertinence: "Pas dans programme primaire"
    Solution: "Remplacer par défis pratiques (recettes, expériences)"
```

### 3. Expérience Utilisateur

```yaml
UX_Problème_1:
  Issue: "Pas de sélection d'âge au démarrage"
  Impact: "Tous les paramètres identiques pour tous les âges"
  Solution: "Profil joueur avec adaptation automatique"

UX_Problème_2:
  Issue: "Mondes bloqués sans explication"
  Impact: "Frustration pour exploration libre"
  Solution: "Mode exploration + mode progression"

UX_Problème_3:
  Issue: "Pas d'aide visuelle pour jeunes enfants"
  Impact: "Difficulté à comprendre les nombres"
  Solution: "Graduations colorées, labels explicites, audio"

UX_Problème_4:
  Issue: "Instructions textuelles uniquement"
  Impact: "CP en phase d'apprentissage de la lecture"
  Solution: "Pictogrammes, animations, instructions audio"
```

---

## 🔄 Restructuration Proposée {#restructuration-proposée}

### Nouvelle Structure : 4 Mondes par Âge

```
╔══════════════════════════════════════════════════════════╗
║  MONDE 1 : PREMIERS PAS (CP/CE1 - 6-8 ans)              ║
║  8 niveaux progressifs - Millilitres uniquement          ║
╠══════════════════════════════════════════════════════════╣
║                                                          ║
║  🎯 Objectif: Découvrir le versement et les volumes     ║
║  📊 Plage: 10-200 mL                                    ║
║  🎨 Style: Très visuel, coloré, ludique                 ║
║  ⚙️  Tolérance: ±20-30 mL                                ║
║  🔊 Audio: Instructions parlées                          ║
║  ✨ Aide: Graduations XXL, labels explicites            ║
║                                                          ║
║  Progression:                                            ║
║  1️⃣  Découverte (Remplis le vert!)                       ║
║  2️⃣  Moitié (Partage en deux)                            ║
║  3️⃣  Vider (Transvase tout)                              ║
║  4️⃣  Petit/Grand (Compare les tailles)                   ║
║  5️⃣  Addition simple (10 + 10 = ?)                       ║
║  6️⃣  Trouver 50 (Combine pour faire 50)                 ║
║  7️⃣  Remplis à ras bord (Capacité max)                   ║
║  8️⃣  Défi découverte (Mini-puzzle)                       ║
║                                                          ║
║  ⭐ Déblocage Monde 2: 16 étoiles sur 24                ║
╚══════════════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════════════╗
║  MONDE 2 : LES CENTILITRES (CE2 - 8-9 ans)              ║
║  7 niveaux - Introduction mL ↔ cL                        ║
╠══════════════════════════════════════════════════════════╣
║                                                          ║
║  🎯 Objectif: Comprendre et convertir mL ↔ cL           ║
║  📊 Plage: 10-200 mL / 1-20 cL                          ║
║  🎨 Style: Tableau de conversion visible                 ║
║  ⚙️  Tolérance: ±10 mL                                   ║
║  🔊 Audio: Explications conversions                      ║
║  ✨ Aide: Animation de conversion                        ║
║                                                          ║
║  Progression:                                            ║
║  1️⃣  Découverte cL (Qu'est-ce qu'un centilitre?)         ║
║  2️⃣  Équivalence (10 mL = 1 cL)                          ║
║  3️⃣  Conversion simple (50 mL → 5 cL)                    ║
║  4️⃣  Conversion inverse (8 cL → 80 mL)                   ║
║  5️⃣  Unités mixtes (30 mL + 5 cL = ?)                    ║
║  6️⃣  Addition mixte (Combine mL et cL)                   ║
║  7️⃣  Maître mL/cL (Défi final)                           ║
║                                                          ║
║  ⭐ Déblocage Monde 3: 14 étoiles sur 21                ║
╚══════════════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════════════╗
║  MONDE 3 : LES LITRES (CM1 - 9-10 ans)                  ║
║  8 niveaux - Triangle complet mL ↔ cL ↔ L               ║
╠══════════════════════════════════════════════════════════╣
║                                                          ║
║  🎯 Objectif: Maîtriser les 3 unités et conversions     ║
║  📊 Plage: 100-2000 mL / 10-200 cL / 0.1-2 L            ║
║  🎨 Style: Triangle de conversion interactif             ║
║  ⚙️  Tolérance: ±5 mL                                    ║
║  ✨ Aide: Calculatrice de conversion disponible         ║
║                                                          ║
║  Progression:                                            ║
║  1️⃣  Découverte L (Qu'est-ce qu'un litre?)               ║
║  2️⃣  Équivalence mL→L (1000 mL = 1 L)                    ║
║  3️⃣  🆕 Équivalence cL→L (100 cL = 1 L) [NOUVEAU!]       ║
║  4️⃣  Créer 1 litre (500 + 500)                           ║
║  5️⃣  Triangle (mL, cL, L ensemble)                       ║
║  6️⃣  Conversion multiple (Jongle entre 3 unités)         ║
║  7️⃣  Division de litre (2 L → parts égales)             ║
║  8️⃣  Maître des litres (Défi final)                      ║
║                                                          ║
║  ⭐ Déblocage Monde 4: 16 étoiles sur 24                ║
╚══════════════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════════════╗
║  MONDE 4 : EXPERT (CM2 - 10-11 ans)                     ║
║  7 niveaux - Défis pratiques et optimisation            ║
╠══════════════════════════════════════════════════════════╣
║                                                          ║
║  🎯 Objectif: Appliquer dans situations réelles          ║
║  📊 Plage: Toutes unités, volumes variés                 ║
║  🎨 Style: Contextes réels (recettes, expériences)       ║
║  ⚙️  Tolérance: ±2 mL                                    ║
║  ✨ Aide: Mode chronométré optionnel                     ║
║                                                          ║
║  Progression:                                            ║
║  1️⃣  La Recette (Dosages pour cuisine)                   ║
║  2️⃣  L'Expérience (Mélange scientifique)                 ║
║  3️⃣  Le Partage (Distribuer équitablement)               ║
║  4️⃣  L'Optimisation (Minimum de mouvements)              ║
║  5️⃣  La Précision (Mesures exactes)                      ║
║  6️⃣  Le Réseau (Transferts multiples)                    ║
║  7️⃣  Le Grand Défi (Synthèse totale)                     ║
║                                                          ║
║  🏆 Diplôme de Maître des Volumes!                       ║
╚══════════════════════════════════════════════════════════╝
```

### Système de Profil Joueur

```typescript
interface PlayerProfile {
  // Informations de base
  id: string;
  name: string;
  age: number;
  schoolLevel: 'CP' | 'CE1' | 'CE2' | 'CM1' | 'CM2';
  createdAt: Date;

  // Paramètres adaptatifs (calculés automatiquement)
  settings: {
    tolerance: number;              // ±20 mL (CP) → ±2 mL (CM2)
    visualAidsLevel: 'max' | 'medium' | 'min';
    audioInstructions: boolean;     // true pour CP/CE1
    showConversionTable: boolean;   // true à partir CE2
    showGraduations: boolean;       // true pour tous
    graduationStep: number;         // 10 mL (CP) → 5 mL (CM2)
    timedMode: boolean;             // false avant CM1
  };

  // Mondes disponibles (débloqués selon âge)
  availableWorlds: string[];

  // Progression
  progress: {
    worldsCompleted: string[];
    levelsCompleted: {
      levelId: string;
      stars: number;
      bestMoves: number;
      completedAt: Date;
    }[];
    totalStars: number;
    achievements: Achievement[];
  };
}

// Configuration automatique selon niveau scolaire
const AGE_SETTINGS = {
  CP: {
    tolerance: 20,
    visualAids: 'max',
    audio: true,
    worlds: ['premiers-pas'],
    graduationStep: 10,
  },
  CE1: {
    tolerance: 15,
    visualAids: 'max',
    audio: true,
    worlds: ['premiers-pas', 'centilitres'],
    graduationStep: 10,
  },
  CE2: {
    tolerance: 10,
    visualAids: 'medium',
    audio: false,
    worlds: ['premiers-pas', 'centilitres', 'litres'],
    graduationStep: 5,
  },
  CM1: {
    tolerance: 5,
    visualAids: 'medium',
    audio: false,
    worlds: ['premiers-pas', 'centilitres', 'litres', 'expert'],
    graduationStep: 5,
  },
  CM2: {
    tolerance: 2,
    visualAids: 'min',
    audio: false,
    worlds: ['premiers-pas', 'centilitres', 'litres', 'expert'],
    graduationStep: 2,
  },
};
```

---

## 📚 Scénarios Éducatifs par Niveau Scolaire {#scénarios-éducatifs}

### 🎒 CP (6-7 ans) - MONDE 1 UNIQUEMENT

#### Session Pédagogique Type (15 minutes)

```yaml
Contexte:
  - Classe entière sur TBI (Tableau Blanc Interactif)
  - OU usage individuel tablette/PC
  - Accompagnement enseignant recommandé

Phase_1_Découverte (5 min):
  Niveau_1:
    Titre: "Remplis le Bécher Vert!"
    Scénario: |
      "Bonjour! Je suis Pipette, ta guide des liquides!
      Regarde ces deux béchers: un bleu et un vert.
      Le bleu est plein, le vert est vide.

      🎯 Mission: Verse le liquide bleu dans le vert!

      💡 Aide:
      - Clique sur le bleu, puis sur le vert
      - OU glisse le bleu sur le vert
      - Regarde le liquide couler! 💧"

    Affichage:
      - Bécher bleu: 50 mL (rempli moitié)
      - Bécher vert: vide (capacité 100 mL)
      - Graduations XXL tous les 10 mL
      - Labels: "BLEU 50 mL" / "VERT vide"
      - Flèche animée: bleu → vert

    Tolérance: ±30 mL (impossible d'échouer)
    Success: "Bravo! Tu as versé le liquide! 🎉"

  Niveau_2:
    Titre: "Partage en Deux!"
    Scénario: |
      "Super! Maintenant un défi plus dur.
      Tu as UN grand bécher violet plein.
      Et DEUX petits béchers verts vides.

      🎯 Mission: Mets la même quantité dans chaque vert!

      💡 Conseil: Si le violet a 100, chaque vert doit avoir...?"

    Affichage:
      - Bécher violet: 100 mL (plein)
      - 2 béchers verts: vides (50 mL chacun)
      - Animation: violet se divise visuellement en 2

    Concept: Division par 2, égalité
    Success: "Parfait! Les deux verts ont la même quantité! 🎉"

Phase_2_Pratique (7 min):
  Niveaux_3_4_5:
    Progression: Vider → Remplir → Combiner
    Feedback: "Tu deviens un expert! Continue!"

Phase_3_Débrief (3 min):
  Questions_Enseignant:
    - "Qu'est-ce qui était facile?"
    - "Qu'est-ce qui était difficile?"
    - "Qui veut montrer le niveau 5 à la classe?"
```

#### Adaptations Spéciales CP

```yaml
Interface_Simplifiée:
  Texte:
    - Maximum 1 phrase courte
    - Police 24-28px minimum
    - Mots simples (verser, remplir, vide, plein)

  Visuel:
    - Graduations espacées (tous les 10 mL)
    - Couleurs primaires vives
    - Béchers "kawaii" (visages souriants)
    - Animations exagérées

  Audio:
    - Instructions vocales claires
    - Voix enfantine enjouée
    - Bruitages ludiques (splash, ding, applaudissements)

  Gameplay:
    - Impossible d'échouer vraiment
    - Tolérance énorme (±30 mL)
    - Encouragements constants
    - Pas de limite de temps
```

---

### 📖 CE1 (7-8 ans) - MONDES 1 & 2 (début)

#### Session Type (20 minutes)

```yaml
Phase_1_Révision_Monde_1 (5 min):
  - Refaire niveaux 1-3 rapidement
  - Objectif: 3 étoiles
  - Introduction: "Tu te souviens? Montre-moi!"

Phase_2_Découverte_Conversions (10 min):
  Monde_2_Niveau_1:
    Titre: "Le Centilitre Mystérieux"
    Scénario: |
      "Les scientifiques utilisent une autre unité: le CENTILITRE!
      On écrit 'cL' pour faire court.

      🔍 Découverte:
      Tu as un bécher avec 50 mL (millilitres).
      Tu vois le bécher vert? Il est gradué en cL (centilitres)!

      🎯 Mission: Verse les 50 mL dans le bécher cL.
      Combien de cL ça fait?

      💡 Secret: 1 cL = 10 mL
      Donc 50 mL = ? cL"

    Affichage:
      - Bécher bleu: "50 mL" (label très visible)
      - Bécher vert: graduations "1 cL, 2 cL, 3 cL..."
      - Tableau de conversion:
        ```
        10 mL = 1 cL
        20 mL = 2 cL
        30 mL = 3 cL
        40 mL = 4 cL
        50 mL = 5 cL ← OBJECTIF!
        ```
      - Animation: 10 mL "se transforment" en 1 cL

    Validation: Target = 5 cL (±1 cL acceptable)
    Success: "Bravo! 50 mL = 5 cL! Tu comprends les centilitres! 🎉"

Phase_3_Pratique (5 min):
  Niveaux_2_3:
    - Conversion simple (30 mL → 3 cL)
    - Conversion inverse (8 cL → 80 mL)
    - Tableau toujours visible en aide
```

---

### 📐 CE2 (8-9 ans) - MONDES 1, 2 & 3 (début)

#### Session Type (25 minutes)

```yaml
Phase_1_Maîtrise_Conversions_mL_cL (10 min):
  Monde_2_Niveaux_4_5_6_7:
    Focus: Unités mixtes + fractions simples

  Niveau_5:
    Titre: "Le Cocktail de Fruits"
    Scénario: |
      "Tu prépares un cocktail! 🍹
      La recette dit:
      - 30 mL de jus d'orange
      - 5 cL de jus de pomme

      🎯 Mission: Mets TOUT dans le grand verre.
      Combien de mL en TOTAL?

      💡 Aide: N'oublie pas, 1 cL = 10 mL!
      Donc 5 cL = ?"

    Calcul: 30 mL + 50 mL = 80 mL
    Contexte: Recette réelle, situation pratique
    Success: "Mmm, délicieux! 80 mL de cocktail! 🍹"

Phase_2_Introduction_Litre (10 min):
  Monde_3_Niveau_1:
    Titre: "La Grande Bouteille"
    Scénario: |
      "Connais-tu les bouteilles d'eau de 1 litre?
      1 litre (1 L) est une GRANDE quantité!

      🔍 Découverte:
      1 litre = 1000 millilitres!
      C'est comme 10 fois 100 mL!

      Tu as un bécher avec 500 mL.

      🎯 Mission: Verse dans la bouteille de 1 L.
      C'est combien de litre? (0.5 L = un demi-litre)"

    Affichage:
      - Bécher: "500 mL"
      - Bouteille: graduations "0.5 L" bien visible
      - Tableau:
        ```
        250 mL = 0.25 L (quart)
        500 mL = 0.5 L (demi) ←
        750 mL = 0.75 L (trois quarts)
        1000 mL = 1 L (entier)
        ```

    Success: "Exact! 500 mL = 0.5 L = un demi-litre! 💧"

Phase_3_Consolidation (5 min):
  - Récapitulatif interactif
  - Quiz vocal: "50 mL = ? cL" → Réponse: 5 cL
```

---

### 🧮 CM1 (9-10 ans) - MONDES 1, 2, 3 & 4 (début)

#### Session Type (30 minutes)

```yaml
Phase_1_Triangle_Complet (15 min):
  Monde_3_Niveau_3:
    Titre: "Le Triangle Magique" [NOUVEAU NIVEAU CRITIQUE]
    Scénario: |
      "Tu connais maintenant:
      • 1 cL = 10 mL ✅
      • 1 L = 1000 mL ✅

      Mais il manque un lien! 🤔

      ❓ QUESTION: Combien de cL dans 1 L?

      🧠 Réfléchis:
      - 1 L = 1000 mL
      - 1 cL = 10 mL
      - Donc 1 L = ? cL

      💡 Calcul: 1000 mL ÷ 10 mL = ?"

    Affichage:
      - Triangle interactif:
        ```
              1 L
             /   \
         1000 mL  ? cL  ← À DÉCOUVRIR
            \    /
            10 mL = 1 cL
        ```
      - Animation: 1 L se divise en 100 petits carrés de 1 cL
      - Bécher source: 50 cL
      - Bécher cible: vide (capacité 1 L)

    Mission: "Verse 50 cL dans le bécher L. Combien de litres?"
    Réponse: 0.5 L
    Success: "BRAVO! 100 cL = 1 L! Le triangle est complet! 🎉"

    Niveau_5:
    Titre: "Jongle avec les 3 Unités"
    Scénario: |
      "Maintenant tu es un pro! 🤹
      Tu as 3 béchers:
      - 750 mL de jus d'orange
      - 25 cL de sirop
      - 0.25 L d'eau pétillante

      🎯 Mission: Verse TOUT dans la bouteille de 2 L.
      Combien de litres au TOTAL?"

    Calcul:
      750 mL + 250 mL + 250 mL = 1250 mL = 1.25 L
    Success: "Champion! 1.25 L = 1 litre et quart! 🏆"

Phase_2_Défis_Pratiques (15 min):
  Monde_4_Niveaux_1_2:
    Contexte_Réel: Recettes de cuisine

  Niveau_1:
    Titre: "Le Gâteau au Chocolat"
    Scénario: |
      "Recette pour 4 personnes:
      - 200 mL de lait
      - 15 cL de crème
      - 0.1 L d'huile

      Mais tu reçois 6 personnes! 🎂

      🎯 Mission: Ajuste les quantités! (×1.5)

      💡 Calculs:
      - Lait: 200 × 1.5 = ?
      - Crème: 15 × 1.5 = ?
      - Huile: 0.1 × 1.5 = ?"

    Concepts: Proportionnalité + conversions
    Success: "Ton gâteau sera délicieux pour 6! 🎉"
```

---

### 🎓 CM2 (10-11 ans) - TOUS LES MONDES

#### Session Type (35 minutes)

```yaml
Phase_1_Maîtrise_Complète (15 min):
  Monde_3_Complet:
    - Tous les niveaux en mode "challenge"
    - Objectif: 3 étoiles partout
    - Introduction du mode chronométré

Phase_2_Défis_Experts (15 min):
  Monde_4_Contextes_Réels:

  Niveau_1:
    Titre: "L'Expérience Scientifique"
    Scénario: |
      "Tu es chimiste en herbe! 🧪

      Expérience: Créer une solution à 30% de sel.
      Base: 1 litre d'eau

      Pour 30%, tu dois ajouter:
      • 300 mL de solution saturée
      • 200 mL d'eau pure
      • 500 mL de mélange spécial

      🎯 Mission: Prépare les 3 béchers avec PRÉCISION!
      Tolérance: ±5 mL seulement!

      ⚠️ Attention: L'ordre compte!
      1. Solution saturée d'abord
      2. Puis eau pure
      3. Enfin mélange spécial"

    Concepts:
      - Précision
      - Séquence (ordre important)
      - Conversions multiples
    Success: "Expérience réussie! Tu es un vrai scientifique! 🔬"

  Niveau_2:
    Titre: "Le Partage Équitable"
    Scénario: |
      "Situation: Goûter d'anniversaire! 🎉
      Tu as 3 bouteilles:
      - 1.5 L de jus d'orange
      - 80 cL de sirop de fraise
      - 700 mL de limonade

      🎯 Mission: Partage ÉGALEMENT entre 5 verres.
      Chaque verre doit avoir exactement la même quantité!

      💡 Calcul:
      Total = ? mL
      Par verre = Total ÷ 5"

    Calcul: 1500 + 800 + 700 = 3000 mL ÷ 5 = 600 mL/verre
    Success: "Parfait! Tout le monde a 600 mL! Fair-play! ⚖️"

Phase_3_Défi_Ultime (5 min):
  Niveau_7:
    Titre: "Le Maître des Volumes - Diplôme Final"
    Scénario: |
      "C'est ton DERNIER défi! 🏆

      Tu as accès à TOUS les béchers et TOUTES les unités.

      🎯 Mission Finale:
      Crée EXACTEMENT 3 litres en utilisant:
      • Minimum 3 unités différentes (mL, cL, L)
      • Maximum 10 mouvements
      • Précision: ±10 mL

      💪 Prouve que tu maîtrises TOUT!"

    Difficulté: Expert
    Success: |
      "🎓 DIPLÔME DE MAÎTRE DES VOLUMES 🎓

      Félicitations [Nom]!
      Tu as complété Beaker Academy!

      Tu es maintenant un expert des mesures de volume!
      Tu peux:
      ✅ Convertir mL ↔ cL ↔ L
      ✅ Résoudre des problèmes complexes
      ✅ Appliquer dans la vie réelle

      Bravo champion! 🏆🎉"
```

---

## 🛠️ Plan d'Implémentation {#plan-implémentation}

### Phase 1: Corrections Critiques (Semaine 1-2)

```yaml
Priorité_Urgente:

  Task_1:
    Titre: "Corriger TOUS les bugs de conversion"
    Actions:
      - Vérifier conversion mL → cL dans beakerLogic
      - Vérifier conversion cL → L (actuellement absente)
      - Tester mathématiquement tous les niveaux
      - Créer suite de tests unitaires pour conversions
    Files:
      - src/modules/volume/hooks/useBeakerLogic.ts
      - src/modules/volume/levels/volumeLevels.ts
    Validation: Conversion 50 mL → 5 cL fonctionne

  Task_2:
    Titre: "Créer niveau manquant cL ↔ L"
    Actions:
      - Créer LEVEL_NEW_CL_TO_L (litres-1.5)
      - Insérer entre LEVEL_11 et LEVEL_12 actuels
      - Renommer les niveaux suivants (décalage)
      - Ajouter au WORLD_LITRES
    File: src/modules/volume/levels/volumeLevels.ts
    Validation: Triangle mL ↔ cL ↔ L complet

  Task_3:
    Titre: "Ajuster tolérances par défaut"
    Actions:
      - Modifier toutes les tolérances actuelles
      - CP/CE1: ±20 mL
      - CE2: ±10 mL
      - CM1: ±5 mL
      - CM2: ±2 mL
    Impact: 60+ modifications dans volumeLevels.ts
    Validation: Niveaux jouables par enfants
```

### Phase 2: Système de Profil (Semaine 3-4)

```yaml
Task_4:
  Titre: "Créer système de profil joueur"
  Components:
    - PlayerProfileScreen.tsx (écran sélection âge)
    - PlayerProfileStore.ts (Zustand store)
    - usePlayerProfile.ts (hook custom)
  Features:
    - Sélection âge/niveau scolaire
    - Calcul automatique des paramètres
    - Persistance localStorage
    - Migration des données existantes
  Validation: Profil sauvegardé et rechargé

Task_5:
  Titre: "Adapter gameplay selon profil"
  Actions:
    - Injecter tolérance depuis profil
    - Afficher/masquer aides visuelles
    - Activer/désactiver audio
    - Bloquer/débloquer mondes
  Files:
    - src/modules/volume/VolumeModule.tsx
    - src/modules/volume/hooks/useBeakerLogic.ts
  Validation: CP voit graduations XXL, CM2 graduations normales
```

### Phase 3: Restructuration Niveaux (Semaine 5-7)

```yaml
Task_6:
  Titre: "Créer nouveaux niveaux Monde 1 (CP/CE1)"
  Actions:
    - 8 niveaux progressifs (vs 5 actuels)
    - Simplifier objectifs (texte court)
    - Augmenter graduations
    - Ajouter labels explicites
    - Créer animations d'introduction
  Nouveaux_Niveaux:
    - premiers-pas-1 à premiers-pas-8
  Estimation: 3 jours

Task_7:
  Titre: "Restructurer Monde 2 (Conversions CE2)"
  Actions:
    - 7 niveaux (vs 5 actuels)
    - Progression plus douce
    - Ajouter niveau "Qu'est-ce qu'un cL?"
    - Intégrer tableau de conversion
    - Créer animations de conversion
  Nouveaux_Niveaux:
    - centilitres-1 à centilitres-7
  Estimation: 3 jours

Task_8:
  Titre: "Reconstruire Monde 3 (Litres CM1)"
  Actions:
    - 8 niveaux incluant cL→L manquant
    - Triangle interactif de conversion
    - Calculatrice de conversion optionnelle
    - Contextes pratiques (recettes)
  Nouveaux_Niveaux:
    - litres-1 à litres-8
  Estimation: 4 jours

Task_9:
  Titre: "Réinventer Monde 4 (Expert CM2)"
  Actions:
    - 7 niveaux avec contextes réels
    - Remplacer "nombre d'or" par expériences
    - Ajouter mode chronométré
    - Créer système de classement
  Nouveaux_Niveaux:
    - expert-1 à expert-7
  Estimation: 4 jours
```

### Phase 4: Améliorations UX (Semaine 8-10)

```yaml
Task_10:
  Titre: "Ajouter aides visuelles"
  Components:
    - GraduationsEnhanced.tsx (graduations colorées)
    - ConversionTable.tsx (tableau de conversion)
    - TriangleConverter.tsx (triangle interactif)
    - BeakerLabels.tsx (labels explicites)
  Validation: CP comprend les volumes visuellement

Task_11:
  Titre: "Implémenter instructions audio"
  Actions:
    - Enregistrer ou générer 30+ pistes audio
    - Créer AudioPlayer.tsx
    - Hook useAudioInstructions.ts
    - Activer/désactiver selon profil
  Languages: Français (voix enfantine)
  Validation: Audio fonctionne sur CP

Task_12:
  Titre: "Créer animations pédagogiques"
  Actions:
    - Animation: 10 mL → 1 cL (transformation visuelle)
    - Animation: 100 cL → 1 L (regroupement)
    - Animation: Triangle de conversion (liens animés)
    - Tutorial interactif niveau 1
  Tools: Framer Motion, Lottie
  Validation: Enfants comprennent conversions visuellement
```

### Phase 5: Tests & Déploiement (Semaine 11-12)

```yaml
Task_13:
  Titre: "Tests utilisateurs avec enfants"
  Protocole:
    - 5 enfants par niveau (CP à CM2)
    - Session 30 min observée
    - Questionnaire post-test
    - Collecte feedback parents/enseignants
  Metrics:
    - Taux de compréhension (objectif: >80%)
    - Taux de complétion (objectif: >70%)
    - Satisfaction (objectif: >4/5)
  Ajustements: Selon feedback

Task_14:
  Titre: "Optimisation performances"
  Actions:
    - Bundle size optimization
    - Lazy loading des mondes
    - Image optimization
    - Audio streaming
  Cible: <5s chargement initial

Task_15:
  Titre: "Documentation enseignant"
  Deliverables:
    - Guide pédagogique PDF
    - Fiches d'activités par niveau
    - Grille d'évaluation
    - Correspondance programmes scolaires
  Format: PDF téléchargeable
```

---

## 📊 Métriques de Succès

```yaml
Quantitative:
  Engagement:
    - Temps moyen par session: 15-25 min
    - Taux de retour: >60%
    - Niveaux complétés par session: 3-5

  Apprentissage:
    - Taux de réussite premier essai: >50%
    - Amélioration après indices: >80%
    - Rétention après 1 semaine: >70%

  Technique:
    - Bugs critiques: 0
    - Temps de chargement: <5s
    - Compatibilité: 95%+ navigateurs

Qualitative:
  Satisfaction:
    - Enfants: "C'est amusant!" (>80%)
    - Parents: "Éducatif et ludique" (>75%)
    - Enseignants: "Aligné programmes" (>85%)

  Compréhension:
    - "J'ai compris les conversions" (>80%)
    - "Je peux utiliser dans ma vie" (>70%)
    - "Je veux continuer à apprendre" (>85%)
```

---

## 🎯 Résumé Exécutif

### Points Clés

1. **Application pédagogique solide** avec architecture React moderne
2. **Bugs mathématiques critiques** à corriger en urgence
3. **Restructuration nécessaire** pour adaptation primaire français
4. **Système de profil essentiel** pour personnalisation par âge
5. **30 nouveaux niveaux** avec contextes réels et progression douce
6. **Aides visuelles/audio** pour accessibilité CP/CE1
7. **Timeline réaliste**: 12 semaines pour version complète

### Prochaine Étape Recommandée

**DÉCISION REQUISE**:

Veux-tu que je commence par:

**Option A**: Corriger les bugs mathématiques (2-3 jours)
- Fix conversion mL→cL
- Créer niveau cL→L manquant
- Ajuster tolérances

**Option B**: Créer le système de profil joueur (1 semaine)
- Interface sélection âge
- Paramètres adaptatifs
- Déblocage mondes selon âge

**Option C**: Restructurer immédiatement les niveaux (3-4 semaines)
- Créer les 30 nouveaux niveaux
- Scénarios éducatifs complets
- Tests avec enfants

**Ma recommandation**: **Option A** puis **Option B** puis **Option C**
Logique: Corriger d'abord les fondations mathématiques, puis adapter l'expérience, puis enrichir le contenu.

---

**Qu'en penses-tu? Quelle option préfères-tu?** 🎯
