/**
 * FingerColors.js
 * Asignación automática de posición de mano (digitación 1-5) y paleta de colores por dedo.
 *
 * Orden de colores de izquierda a derecha en ambas manos:
 *   Verde -> Amarillo -> Lila -> Azul -> Rojo
 *
 * Mano Derecha (MD):
 *   1 (Pulgar/Gordo): Verde
 *   2 (Índice):       Amarillo
 *   3 (Corazón):      Lila
 *   4 (Anular):       Azul
 *   5 (Meñique):      Rojo
 *
 * Mano Izquierda (MI):
 *   5 (Meñique):      Verde
 *   4 (Anular):       Amarillo
 *   3 (Corazón):      Lila
 *   2 (Índice):       Azul
 *   1 (Pulgar/Gordo): Rojo
 */

export const SLOT_PALETTE = [
  {
    name: 'verde',
    hex: '#22c55e',
    light: '#bbf7d0',
    mid: '#4ade80',
    dark: '#15803d',
    glow: 'rgba(34, 197, 94, 0.7)',
    textOnBadge: '#052e16'
  },
  {
    name: 'amarillo',
    hex: '#eab308',
    light: '#fef08a',
    mid: '#facc15',
    dark: '#a16207',
    glow: 'rgba(234, 179, 8, 0.7)',
    textOnBadge: '#422006'
  },
  {
    name: 'lila',
    hex: '#a855f7',
    light: '#e9d5ff',
    mid: '#c084fc',
    dark: '#7e22ce',
    glow: 'rgba(168, 85, 247, 0.7)',
    textOnBadge: '#ffffff'
  },
  {
    name: 'azul',
    hex: '#3b82f6',
    light: '#bfdbfe',
    mid: '#60a5fa',
    dark: '#1d4ed8',
    glow: 'rgba(59, 130, 246, 0.7)',
    textOnBadge: '#ffffff'
  },
  {
    name: 'rojo',
    hex: '#ef4444',
    light: '#fecaca',
    mid: '#f87171',
    dark: '#b91c1c',
    glow: 'rgba(239, 68, 68, 0.7)',
    textOnBadge: '#ffffff'
  }
];

const DIATONIC_OFFSETS = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };

/**
 * Convierte un nombre de nota (ej. 'C4', 'F#4') en índice diatónico (tecla blanca base).
 */
export function noteToDiatonic(noteName) {
  if (!noteName || typeof noteName !== 'string') return 28; // C4
  const m = noteName.match(/^([A-G])(#?)([0-8])$/);
  if (!m) return 28;
  const base = m[1];
  const oct = parseInt(m[3], 10);
  return oct * 7 + DIATONIC_OFFSETS[base];
}

/**
 * Devuelve el índice de color (0..4: Verde, Amarillo, Lila, Azul, Rojo)
 * para un dedo (1..5) y una mano ('right' | 'left').
 */
export function getColorSlotForFinger(finger, hand = 'right') {
  const f = Math.max(1, Math.min(5, parseInt(finger, 10) || 1));
  return hand === 'left' ? (5 - f) : (f - 1);
}

/**
 * Devuelve la información de color para un dedo y mano.
 */
export function getFingerColorInfo(finger, hand = 'right') {
  if (!finger) return null;
  const slot = getColorSlotForFinger(finger, hand);
  return SLOT_PALETTE[slot] || SLOT_PALETTE[0];
}

/**
 * Calcula la mejor posición de mano (ancla diatónica para los 5 dedos)
 * para una ventana de notas próximas, buscando mantener la mano estable.
 */
function findBestAnchor(windowDiatonics, currentAnchor, targetDiatonic) {
  // Candidatos válidos donde targetDiatonic queda dentro de [anchor, anchor + 4]
  let bestAnchor = targetDiatonic - 2;
  let bestScore = -Infinity;

  for (let offset = 0; offset <= 4; offset++) {
    const anchor = targetDiatonic - offset;
    let covered = 0;
    for (let i = 0; i < windowDiatonics.length; i++) {
      const d = windowDiatonics[i];
      if (d >= anchor && d <= anchor + 4) {
        // Las notas más cercanas pesan más
        covered += (windowDiatonics.length - i);
      }
    }
    // Penalizar cambios bruscos de posición respecto al ancla anterior
    const shiftPenalty = currentAnchor !== null ? Math.abs(anchor - currentAnchor) * 1.6 : 0;
    const score = covered * 2 - shiftPenalty;
    if (score > bestScore) {
      bestScore = score;
      bestAnchor = anchor;
    }
  }

  return bestAnchor;
}

/**
 * Asigna dedos (1..5) automáticamente a una lista normalizada de pasos de canción,
 * respetando cualquier campo `finger` que ya venga definido.
 */
export function assignFingeringToSteps(steps) {
  if (!Array.isArray(steps) || steps.length === 0) return steps;

  ['right', 'left'].forEach(hand => {
    // Recolectar secuencia de notas de esta mano para lookahead
    const handEntries = [];
    steps.forEach((step, stepIdx) => {
      const notesArr = Array.isArray(step.notes) ? step.notes : [];
      const matching = notesArr.filter(n => (n.hand || 'right') === hand);
      if (matching.length > 0) {
        handEntries.push({ stepIdx, notes: matching });
      }
    });

    if (handEntries.length === 0) return;

    let anchor = null;

    handEntries.forEach((entry, idx) => {
      // Ordenar notas simultáneas de grave a agudo
      const sorted = [...entry.notes].sort((a, b) => noteToDiatonic(a.note) - noteToDiatonic(b.note));

      // Construir ventana de lookahead (próximas 16 notas de esta mano para detectar toda la frase)
      const windowDiatonics = [];
      for (let j = idx; j < Math.min(handEntries.length, idx + 16); j++) {
        handEntries[j].notes.forEach(n => windowDiatonics.push(noteToDiatonic(n.note)));
      }

      if (sorted.length === 1) {
        const item = sorted[0];
        const d = noteToDiatonic(item.note);

        if (item.finger) {
          // Respetar dedo explícito y actualizar ancla de mano
          const slot = getColorSlotForFinger(item.finger, hand);
          anchor = d - slot;
        } else {
          if (anchor === null || d < anchor || d > anchor + 4) {
            anchor = findBestAnchor(windowDiatonics, anchor, d);
          }
          const slot = Math.max(0, Math.min(4, d - anchor));
          item.finger = hand === 'left' ? (5 - slot) : (slot + 1);
        }
      } else {
        // Acorde de varias notas en la misma mano
        const minD = noteToDiatonic(sorted[0].note);
        const maxD = noteToDiatonic(sorted[sorted.length - 1].note);
        if (anchor === null || minD < anchor || maxD > anchor + 4) {
          anchor = minD;
        }
        let lastSlot = -1;
        sorted.forEach((item, chordIdx) => {
          if (item.finger) {
            lastSlot = getColorSlotForFinger(item.finger, hand);
            return;
          }
          const d = noteToDiatonic(item.note);
          let slot = Math.max(0, Math.min(4, d - anchor));
          if (slot <= lastSlot) {
            slot = Math.min(4, lastSlot + 1);
          }
          // Dejar espacio si quedan notas en el acorde
          const remaining = sorted.length - 1 - chordIdx;
          if (4 - slot < remaining) {
            slot = Math.max(lastSlot + 1, 4 - remaining);
          }
          slot = Math.max(0, Math.min(4, slot));
          lastSlot = slot;
          item.finger = hand === 'left' ? (5 - slot) : (slot + 1);
        });
      }
    });
  });

  // Propagar `finger` principal al objeto step para compatibilidad
  steps.forEach(step => {
    if (Array.isArray(step.notes) && step.notes.length > 0 && !step.finger) {
      step.finger = step.notes[step.notes.length - 1].finger;
    }
  });

  return steps;
}
