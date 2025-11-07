# Game Sounds

This directory contains audio files for the Beaker Academy volume learning game.

## Sound Files Required

### Game Actions
- **pour.mp3** - Sound effect for pouring liquid between beakers
- **click.mp3** - UI interaction feedback (button clicks, selections)

### Feedback Sounds
- **success.mp3** - Level completion celebration sound
- **error.mp3** - Invalid action or mistake feedback
- **star.mp3** - Star achievement sound (played per star earned)
- **hint.mp3** - Hint activation sound

## Audio Specifications

- **Format**: MP3 (cross-browser compatibility)
- **Bit Rate**: 128 kbps or higher
- **Sample Rate**: 44.1 kHz
- **Duration**: 0.5-2 seconds for effects
- **Volume**: Normalized to -3dB to prevent clipping

## Volume Levels (default)

As defined in `useSound.ts`:
- Pour: 0.5 (50%)
- Success: 0.7 (70%)
- Error: 0.6 (60%)
- Star: 0.8 (80%)
- Click: 0.3 (30%)
- Hint: 0.5 (50%)

## Sources for Free Sound Effects

- [Freesound.org](https://freesound.org)
- [Zapsplat](https://www.zapsplat.com)
- [Mixkit](https://mixkit.co/free-sound-effects/)
- [BBC Sound Effects](https://sound-effects.bbcrewind.co.uk/)

## Placeholder Status

Currently using placeholder paths. Replace with actual audio files before production deployment.
