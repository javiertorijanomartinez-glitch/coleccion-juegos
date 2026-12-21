/**
 * RunnerTracks.js
 * 5 pistas progresivas de 4 niveles para Piano Runner (y sus melodías para Simón Musical).
 * Cada pista evoluciona vuelta tras vuelta:
 *   Nivel 1: Melodía base (Mano Derecha)
 *   Nivel 2: + Mano Izquierda (bajos) y más velocidad
 *   Nivel 3: + Más notas (doble densidad / arpegios)
 *   Nivel 4+: + Acordes completos y velocidad turbo creciente
 */

import { assignFingeringToSteps } from '../core/FingerColors.js';

function normalizeSteps(rawSteps) {
  const normalized = rawSteps.map(item => {
    if (Array.isArray(item.notes) && item.notes.length > 0) {
      const hasLeft = item.notes.some(n => n.hand === 'left');
      const hasRight = item.notes.some(n => n.hand === 'right');
      const hand = item.hand || ((hasLeft && hasRight) ? 'both' : (hasLeft ? 'left' : 'right'));
      return {
        duration: item.duration || 1,
        hand,
        note: item.note || item.notes[item.notes.length - 1].note,
        notes: item.notes.map(n => ({
          note: n.note,
          hand: n.hand || (parseInt(n.note.slice(-1), 10) < 4 ? 'left' : 'right'),
          duration: n.duration || item.duration || 1,
          finger: n.finger
        }))
      };
    }
    const hand = item.hand || (parseInt(item.note.slice(-1), 10) < 4 ? 'left' : 'right');
    return {
      duration: item.duration || 1,
      hand,
      note: item.note,
      notes: [{ note: item.note, hand, duration: item.duration || 1, finger: item.finger }]
    };
  });
  return assignFingeringToSteps(normalized);
}

export const RUNNER_TRACKS = [
  // 1. EN LA GRUTA DEL REY DE LA MONTAÑA (Edvard Grieg - La menor)
  {
    id: 'mountain_king',
    title: '🏔️ Gruta del Rey de la Montaña',
    composer: 'Edvard Grieg',
    theme: 'mountain',
    baseBpm: 96,
    simonNotes: ['A4', 'B4', 'C5', 'D5', 'E5', 'C5', 'E5', 'D#5', 'B4', 'D#5', 'D5', 'A#4', 'D5', 'A4', 'B4', 'C5', 'D5', 'E5', 'C5', 'E5', 'A5', 'G5', 'E5', 'C5', 'E5', 'G5'],
    levels: [
      {
        label: 'Nivel 1: Sigilo (Mano Derecha)',
        bpmMult: 1.0,
        steps: normalizeSteps([
          { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 0.5 },
          { note: 'E5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'E5', duration: 1 },
          { note: 'D#5', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'D#5', duration: 1 },
          { note: 'D5', duration: 0.5 }, { note: 'A#4', duration: 0.5 }, { note: 'D5', duration: 1 },
          { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 0.5 },
          { note: 'E5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'E5', duration: 0.5 }, { note: 'A5', duration: 0.5 },
          { note: 'G5', duration: 0.5 }, { note: 'E5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'E5', duration: 0.5 },
          { note: 'G5', duration: 2 }
        ])
      },
      {
        label: 'Nivel 2: + Bajos Mano Izquierda',
        bpmMult: 1.14,
        steps: normalizeSteps([
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'E3', hand: 'left' }, { note: 'C5', hand: 'right' }] }, { note: 'D5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'E5', hand: 'right' }] }, { note: 'C5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'E5', hand: 'right' }] },
          { duration: 0.5, notes: [{ note: 'B2', hand: 'left' }, { note: 'D#5', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'D#5', hand: 'right' }] },
          { duration: 0.5, notes: [{ note: 'A#2', hand: 'left' }, { note: 'D5', hand: 'right' }] }, { note: 'A#4', duration: 0.5 },
          { duration: 1, notes: [{ note: 'F3', hand: 'left' }, { note: 'D5', hand: 'right' }] },
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'E3', hand: 'left' }, { note: 'C5', hand: 'right' }] }, { note: 'D5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'E5', hand: 'right' }] }, { note: 'C5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'E3', hand: 'left' }, { note: 'E5', hand: 'right' }] }, { note: 'A5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'C3', hand: 'left' }, { note: 'G5', hand: 'right' }] }, { note: 'E5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'G2', hand: 'left' }, { note: 'C5', hand: 'right' }] }, { note: 'E5', duration: 0.5 },
          { duration: 2, notes: [{ note: 'C3', hand: 'left' }, { note: 'G5', hand: 'right' }] }
        ])
      },
      {
        label: 'Nivel 3: + Persecución Rápida',
        bpmMult: 1.28,
        steps: normalizeSteps([
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'E3', hand: 'left' }, { note: 'C5', hand: 'right' }] }, { note: 'D5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'E5', hand: 'right' }] }, { note: 'C5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'E3', hand: 'left' }, { note: 'E5', hand: 'right' }] }, { note: 'C5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'B2', hand: 'left' }, { note: 'D#5', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'E3', hand: 'left' }, { note: 'D#5', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'A#2', hand: 'left' }, { note: 'D5', hand: 'right' }] }, { note: 'A#4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'F3', hand: 'left' }, { note: 'D5', hand: 'right' }] }, { note: 'A#4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'E3', hand: 'left' }, { note: 'C5', hand: 'right' }] }, { note: 'D5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'E5', hand: 'right' }] }, { note: 'C5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'E3', hand: 'left' }, { note: 'E5', hand: 'right' }] }, { note: 'A5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'C3', hand: 'left' }, { note: 'G5', hand: 'right' }] }, { note: 'E5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'G2', hand: 'left' }, { note: 'C5', hand: 'right' }] }, { note: 'E5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'C3', hand: 'left' }, { note: 'G5', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'E5', hand: 'right' }] }
        ])
      },
      {
        label: 'Nivel 4: ¡Clímax con Acordes!',
        bpmMult: 1.42,
        steps: normalizeSteps([
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }, { note: 'C5', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'E3', hand: 'left' }, { note: 'C5', hand: 'right' }] }, { note: 'D5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'C5', hand: 'right' }, { note: 'E5', hand: 'right' }] }, { note: 'C5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'C5', hand: 'right' }, { note: 'E5', hand: 'right' }] },
          { duration: 0.5, notes: [{ note: 'B2', hand: 'left' }, { note: 'B4', hand: 'right' }, { note: 'D#5', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'B4', hand: 'right' }, { note: 'D#5', hand: 'right' }] },
          { duration: 0.5, notes: [{ note: 'A#2', hand: 'left' }, { note: 'A#4', hand: 'right' }, { note: 'D5', hand: 'right' }] }, { note: 'A#4', duration: 0.5 },
          { duration: 1, notes: [{ note: 'F3', hand: 'left' }, { note: 'A#4', hand: 'right' }, { note: 'D5', hand: 'right' }] },
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }, { note: 'C5', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'E3', hand: 'left' }, { note: 'C5', hand: 'right' }] }, { note: 'D5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'C5', hand: 'right' }, { note: 'E5', hand: 'right' }] }, { note: 'A5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'C3', hand: 'left' }, { note: 'E5', hand: 'right' }, { note: 'G5', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'C5', hand: 'right' }, { note: 'E5', hand: 'right' }] }
        ])
      }
    ]
  },

  // 2. CANON EN RE MAYOR (Pachelbel)
  {
    id: 'canon_runner',
    title: '🎼 Canon en Re Mayor',
    composer: 'Pachelbel',
    theme: 'gold',
    baseBpm: 88,
    simonNotes: ['F#4', 'E4', 'D4', 'C#4', 'B4', 'A4', 'B4', 'C#5', 'D5', 'C#5', 'B4', 'A4', 'G4', 'F#4', 'G4', 'E4'],
    levels: [
      {
        label: 'Nivel 1: Melodía Clásica (1 Mano)',
        bpmMult: 1.0,
        steps: normalizeSteps([
          { note: 'F#4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'D4', duration: 1 }, { note: 'C#4', duration: 1 },
          { note: 'B3', duration: 1, hand: 'right' }, { note: 'A3', duration: 1, hand: 'right' }, { note: 'B3', duration: 1, hand: 'right' }, { note: 'C#4', duration: 1 }
        ])
      },
      {
        label: 'Nivel 2: + Bajo del Canon (2 Manos)',
        bpmMult: 1.12,
        steps: normalizeSteps([
          { duration: 1, notes: [{ note: 'D3', hand: 'left' }, { note: 'F#4', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'E4', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'B2', hand: 'left' }, { note: 'D4', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'F#2', hand: 'left' }, { note: 'C#4', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'G2', hand: 'left' }, { note: 'B3', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'D2', hand: 'left' }, { note: 'A3', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'G2', hand: 'left' }, { note: 'B3', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'C#4', hand: 'right' }] }
        ])
      },
      {
        label: 'Nivel 3: + Corcheas Rápidas',
        bpmMult: 1.24,
        steps: normalizeSteps([
          { duration: 0.5, notes: [{ note: 'D3', hand: 'left' }, { note: 'D4', hand: 'right' }] }, { note: 'F#4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'F#4', hand: 'right' }] }, { note: 'D4', duration: 0.5 }, { note: 'F#4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'B2', hand: 'left' }, { note: 'D4', hand: 'right' }] }, { note: 'B3', duration: 0.5, hand: 'right' }, { note: 'D4', duration: 0.5 }, { note: 'F#4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'G2', hand: 'left' }, { note: 'G4', hand: 'right' }] }, { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 0.5 }
        ])
      },
      {
        label: 'Nivel 4: + Acordes y Turbo',
        bpmMult: 1.36,
        steps: normalizeSteps([
          { duration: 0.5, notes: [{ note: 'D3', hand: 'left' }, { note: 'D4', hand: 'right' }, { note: 'F#4', hand: 'right' }] }, { note: 'A4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'C#4', hand: 'right' }, { note: 'E4', hand: 'right' }] }, { note: 'A4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'B2', hand: 'left' }, { note: 'D4', hand: 'right' }, { note: 'F#4', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'F#2', hand: 'left' }, { note: 'C#4', hand: 'right' }, { note: 'F#4', hand: 'right' }] }, { note: 'A4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'G2', hand: 'left' }, { note: 'D4', hand: 'right' }, { note: 'G4', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'D2', hand: 'left' }, { note: 'D4', hand: 'right' }, { note: 'F#4', hand: 'right' }] }, { note: 'A4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'G2', hand: 'left' }, { note: 'D4', hand: 'right' }, { note: 'G4', hand: 'right' }] }, { note: 'B4', duration: 0.5 },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'C#4', hand: 'right' }, { note: 'E4', hand: 'right' }] }
        ])
      }
    ]
  },

  // 3. TETRIS (Korobeiniki)
  {
    id: 'tetris_runner',
    title: '🧱 Tetris (Korobeiniki)',
    composer: 'Tradicional',
    theme: 'neon',
    baseBpm: 112,
    simonNotes: ['E5', 'B4', 'C5', 'D5', 'C5', 'B4', 'A4', 'A4', 'C5', 'E5', 'D5', 'C5', 'B4', 'C5', 'D5', 'E5', 'C5', 'A4', 'A4'],
    levels: [
      {
        label: 'Nivel 1: Tema Principal (1 Mano)',
        bpmMult: 1.0,
        steps: normalizeSteps([
          { note: 'E5', duration: 1 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 1 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 },
          { note: 'A4', duration: 1 }, { note: 'A4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'E5', duration: 1 }, { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
          { note: 'B4', duration: 1.5 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 1 }, { note: 'E5', duration: 1 },
          { note: 'C5', duration: 1 }, { note: 'A4', duration: 1 }, { note: 'A4', duration: 1 }
        ])
      },
      {
        label: 'Nivel 2: + Bajo Ruso (2 Manos)',
        bpmMult: 1.12,
        steps: normalizeSteps([
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'E5', hand: 'right' }] }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'D5', hand: 'right' }] }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] }, { note: 'A4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'E5', hand: 'right' }] }, { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
          { duration: 1.5, notes: [{ note: 'E3', hand: 'left' }, { note: 'B4', hand: 'right' }] }, { note: 'C5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'D5', hand: 'right' }] }, { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'E5', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'C5', hand: 'right' }] }, { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] }
        ])
      },
      {
        label: 'Nivel 3: + Parte B Rápida',
        bpmMult: 1.24,
        steps: normalizeSteps([
          { duration: 1, notes: [{ note: 'D3', hand: 'left' }, { note: 'D5', hand: 'right' }] }, { note: 'F5', duration: 0.5 }, { note: 'A5', duration: 1 }, { note: 'G5', duration: 0.5 }, { note: 'F5', duration: 0.5 },
          { duration: 1.5, notes: [{ note: 'C3', hand: 'left' }, { note: 'E5', hand: 'right' }] }, { note: 'C5', duration: 0.5 }, { note: 'E5', duration: 1 }, { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'B4', hand: 'right' }] }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 1 }, { note: 'E5', duration: 1 },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'C5', hand: 'right' }] }, { note: 'A4', duration: 1 }, { note: 'A4', duration: 1 }
        ])
      },
      {
        label: 'Nivel 4: ¡Acordes Arcade Turbo!',
        bpmMult: 1.38,
        steps: normalizeSteps([
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'B4', hand: 'right' }, { note: 'E5', hand: 'right' }] }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'B4', hand: 'right' }, { note: 'D5', hand: 'right' }] }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }, { note: 'C5', hand: 'right' }] }, { note: 'C5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'C5', hand: 'right' }, { note: 'E5', hand: 'right' }] }, { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'G#4', hand: 'right' }, { note: 'B4', hand: 'right' }] }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'B4', hand: 'right' }, { note: 'E5', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }, { note: 'C5', hand: 'right' }] },
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }, { note: 'E5', hand: 'right' }] }
        ])
      }
    ]
  },

  // 4. PROGRESIÓN ÉPICA (La menor - Fa - Do - Sol)
  {
    id: 'epic_progression',
    title: '⚡ Progresión Épica (Am-F-C-G)',
    composer: 'Original Runner',
    theme: 'space',
    baseBpm: 96,
    simonNotes: ['A4', 'C5', 'E5', 'A4', 'F4', 'A4', 'C5', 'F4', 'G4', 'C5', 'E5', 'G4', 'G4', 'B4', 'D5', 'G4'],
    levels: [
      {
        label: 'Nivel 1: Pulso Épico (1 Mano)',
        bpmMult: 1.0,
        steps: normalizeSteps([
          { note: 'A4', duration: 1 }, { note: 'C5', duration: 1 }, { note: 'E5', duration: 2 },
          { note: 'F4', duration: 1 }, { note: 'A4', duration: 1 }, { note: 'C5', duration: 2 },
          { note: 'G4', duration: 1 }, { note: 'C5', duration: 1 }, { note: 'E5', duration: 2 },
          { note: 'G4', duration: 1 }, { note: 'B4', duration: 1 }, { note: 'D5', duration: 2 }
        ])
      },
      {
        label: 'Nivel 2: + Bajos Profundos (2 Manos)',
        bpmMult: 1.14,
        steps: normalizeSteps([
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] }, { note: 'C5', duration: 1 }, { note: 'E5', duration: 2 },
          { duration: 1, notes: [{ note: 'F2', hand: 'left' }, { note: 'F4', hand: 'right' }] }, { note: 'A4', duration: 1 }, { note: 'C5', duration: 2 },
          { duration: 1, notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }] }, { note: 'C5', duration: 1 }, { note: 'E5', duration: 2 },
          { duration: 1, notes: [{ note: 'G2', hand: 'left' }, { note: 'G4', hand: 'right' }] }, { note: 'B4', duration: 1 }, { note: 'D5', duration: 2 }
        ])
      },
      {
        label: 'Nivel 3: + Arpegios en Corcheas',
        bpmMult: 1.26,
        steps: normalizeSteps([
          { duration: 0.5, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] }, { note: 'C5', duration: 0.5 }, { note: 'E5', duration: 0.5 }, { note: 'A5', duration: 0.5 }, { note: 'E5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'F2', hand: 'left' }, { note: 'F4', hand: 'right' }] }, { note: 'A4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'F5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'A4', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }] }, { note: 'C5', duration: 0.5 }, { note: 'E5', duration: 0.5 }, { note: 'G5', duration: 0.5 }, { note: 'E5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
          { duration: 0.5, notes: [{ note: 'G2', hand: 'left' }, { note: 'G4', hand: 'right' }] }, { note: 'B4', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'G5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'B4', duration: 0.5 }
        ])
      },
      {
        label: 'Nivel 4: ¡Acordes de Cine Turbo!',
        bpmMult: 1.4,
        steps: normalizeSteps([
          { duration: 1, notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }, { note: 'C5', hand: 'right' }, { note: 'E5', hand: 'right' }] }, { note: 'A5', duration: 0.5 }, { note: 'E5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'F2', hand: 'left' }, { note: 'F4', hand: 'right' }, { note: 'A4', hand: 'right' }, { note: 'C5', hand: 'right' }] }, { note: 'F5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }, { note: 'C5', hand: 'right' }, { note: 'E5', hand: 'right' }] }, { note: 'G5', duration: 0.5 }, { note: 'E5', duration: 0.5 },
          { duration: 1, notes: [{ note: 'G2', hand: 'left' }, { note: 'G4', hand: 'right' }, { note: 'B4', hand: 'right' }, { note: 'D5', hand: 'right' }] }, { note: 'G5', duration: 0.5 }, { note: 'D5', duration: 0.5 }
        ])
      }
    ]
  },

  // 5. CAROL OF THE BELLS (Especial Navidad)
  {
    id: 'carol_runner',
    title: '🎄 Carol of the Bells',
    composer: 'M. Leontovych',
    theme: 'christmas',
    baseBpm: 118,
    simonNotes: ['G4', 'F#4', 'G4', 'E4', 'G4', 'F#4', 'G4', 'E4', 'B4', 'A4', 'B4', 'G4', 'E5', 'D5', 'E5', 'C5', 'D5', 'C5', 'D5', 'B4'],
    levels: [
      {
        label: 'Nivel 1: Ostinato Navideño (1 Mano)',
        bpmMult: 1.0,
        steps: normalizeSteps([
          { note: 'G4', duration: 1 }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
          { note: 'G4', duration: 1 }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
          { note: 'G4', duration: 1 }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
          { note: 'G4', duration: 1 }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 }
        ])
      },
      {
        label: 'Nivel 2: + Bajos Descendentes (2 Manos)',
        bpmMult: 1.12,
        steps: normalizeSteps([
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'G4', hand: 'right' }] }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
          { duration: 1, notes: [{ note: 'D3', hand: 'left' }, { note: 'G4', hand: 'right' }] }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
          { duration: 1, notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }] }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
          { duration: 1, notes: [{ note: 'B2', hand: 'left' }, { note: 'G4', hand: 'right' }] }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 }
        ])
      },
      {
        label: 'Nivel 3: + Subida Melódica Rápida',
        bpmMult: 1.24,
        steps: normalizeSteps([
          { duration: 1, notes: [{ note: 'B2', hand: 'left' }, { note: 'B4', hand: 'right' }] }, { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'G4', duration: 1 },
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'B4', hand: 'right' }] }, { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'G4', duration: 1 },
          { duration: 1, notes: [{ note: 'D3', hand: 'left' }, { note: 'E5', hand: 'right' }] }, { note: 'D5', duration: 0.5 }, { note: 'E5', duration: 0.5 }, { note: 'C5', duration: 1 },
          { duration: 1, notes: [{ note: 'C3', hand: 'left' }, { note: 'D5', hand: 'right' }] }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'B4', duration: 1 }
        ])
      },
      {
        label: 'Nivel 4: ¡Campanas con Acordes Turbo!',
        bpmMult: 1.38,
        steps: normalizeSteps([
          { duration: 1, notes: [{ note: 'E3', hand: 'left' }, { note: 'E4', hand: 'right' }, { note: 'G4', hand: 'right' }] }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
          { duration: 1, notes: [{ note: 'D3', hand: 'left' }, { note: 'D4', hand: 'right' }, { note: 'G4', hand: 'right' }] }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
          { duration: 1, notes: [{ note: 'C3', hand: 'left' }, { note: 'E4', hand: 'right' }, { note: 'G4', hand: 'right' }] }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
          { duration: 1, notes: [{ note: 'B2', hand: 'left' }, { note: 'D#4', hand: 'right' }, { note: 'G4', hand: 'right' }] }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 }
        ])
      }
    ]
  }
];

export const SIMON_PRESETS = [
  { id: 'random_easy', label: '🎲 Aleatorio (Do–Sol)', type: 'random', notes: ['C4', 'D4', 'E4', 'F4', 'G4'] },
  { id: 'random_pro', label: '🎲 Aleatorio (1 Octava)', type: 'random', notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'] },
  { id: 'scale_c', label: '🎼 Escala Do Mayor', type: 'fixed', notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'B4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4'] },
  { id: 'scale_g', label: '🎼 Escala Sol Mayor (Fa♯)', type: 'fixed', notes: ['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F#5', 'G5', 'F#5', 'E5', 'D5', 'C5', 'B4', 'A4', 'G4'] },
  { id: 'scale_d', label: '🎼 Escala Re Mayor (Fa♯, Do♯)', type: 'fixed', notes: ['D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'C#5', 'D5', 'C#5', 'B4', 'A4', 'G4', 'F#4', 'E4', 'D4'] },
  { id: 'scale_f', label: '🎼 Escala Fa Mayor (Si♭)', type: 'fixed', notes: ['F4', 'G4', 'A4', 'A#4', 'C5', 'D5', 'E5', 'F5', 'E5', 'D5', 'C5', 'A#4', 'A4', 'G4', 'F4'] },
  { id: 'scale_am', label: '🎼 Escala La Menor', type: 'fixed', notes: ['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'G5', 'F5', 'E5', 'D5', 'C5', 'B4', 'A4'] },
  { id: 'scale_penta_c', label: '🎼 Pentatónica de Do', type: 'fixed', notes: ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'A4', 'G4', 'E4', 'D4', 'C4'] },
  ...RUNNER_TRACKS.map(t => ({
    id: `track_${t.id}`,
    label: t.title,
    type: 'fixed',
    notes: t.simonNotes
  }))
];
