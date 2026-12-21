/**
 * WarmupExercises.js
 * Ejercicios diarios de calentamiento de 1 minuto (escalas, acordes, arpegios y Hanon)
 * con digitación pedagógica exacta de conservatorio.
 */

export const WARMUP_EXERCISES = [
  {
    id: 'warmup_scale_c',
    title: '🏋️ Escala de Do Mayor (Paso del pulgar)',
    subtitle: 'Ida y vuelta en 1 octava • Mano Derecha (1-2-3-1-2-3-4-5)',
    category: 'Calentamiento',
    bpm: 92,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'C4', duration: 1, hand: 'right', finger: 1 },
      { note: 'D4', duration: 1, hand: 'right', finger: 2 },
      { note: 'E4', duration: 1, hand: 'right', finger: 3 },
      { note: 'F4', duration: 1, hand: 'right', finger: 1 },
      { note: 'G4', duration: 1, hand: 'right', finger: 2 },
      { note: 'A4', duration: 1, hand: 'right', finger: 3 },
      { note: 'B4', duration: 1, hand: 'right', finger: 4 },
      { note: 'C5', duration: 2, hand: 'right', finger: 5 },
      { note: 'B4', duration: 1, hand: 'right', finger: 4 },
      { note: 'A4', duration: 1, hand: 'right', finger: 3 },
      { note: 'G4', duration: 1, hand: 'right', finger: 2 },
      { note: 'F4', duration: 1, hand: 'right', finger: 1 },
      { note: 'E4', duration: 1, hand: 'right', finger: 3 },
      { note: 'D4', duration: 1, hand: 'right', finger: 2 },
      { note: 'C4', duration: 2, hand: 'right', finger: 1 }
    ]
  },
  {
    id: 'warmup_scale_g',
    title: '🏋️ Escala de Sol Mayor (con Fa♯)',
    subtitle: 'Practica tecla negra F#4 • Mano Derecha',
    category: 'Calentamiento',
    bpm: 92,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'G4', duration: 1, hand: 'right', finger: 1 },
      { note: 'A4', duration: 1, hand: 'right', finger: 2 },
      { note: 'B4', duration: 1, hand: 'right', finger: 3 },
      { note: 'C5', duration: 1, hand: 'right', finger: 1 },
      { note: 'D5', duration: 1, hand: 'right', finger: 2 },
      { note: 'E5', duration: 1, hand: 'right', finger: 3 },
      { note: 'F#5', duration: 1, hand: 'right', finger: 4 },
      { note: 'G5', duration: 2, hand: 'right', finger: 5 },
      { note: 'F#5', duration: 1, hand: 'right', finger: 4 },
      { note: 'E5', duration: 1, hand: 'right', finger: 3 },
      { note: 'D5', duration: 1, hand: 'right', finger: 2 },
      { note: 'C5', duration: 1, hand: 'right', finger: 1 },
      { note: 'B4', duration: 1, hand: 'right', finger: 3 },
      { note: 'A4', duration: 1, hand: 'right', finger: 2 },
      { note: 'G4', duration: 2, hand: 'right', finger: 1 }
    ]
  },
  {
    id: 'warmup_chords_2hands',
    title: '🏋️ Acordes Básicos (Do - Fa - Sol - Do) 🤚✋',
    subtitle: 'Coordinación de 2 manos • Bajo + Tríada',
    category: 'Calentamiento',
    bpm: 80,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      // Do Mayor
      { duration: 2, hand: 'both', note: 'C4', notes: [{ note: 'C3', hand: 'left', finger: 5 }, { note: 'C4', hand: 'right', finger: 1 }, { note: 'E4', hand: 'right', finger: 3 }, { note: 'G4', hand: 'right', finger: 5 }] },
      { duration: 2, hand: 'both', note: 'C4', notes: [{ note: 'C3', hand: 'left', finger: 5 }, { note: 'C4', hand: 'right', finger: 1 }, { note: 'E4', hand: 'right', finger: 3 }, { note: 'G4', hand: 'right', finger: 5 }] },
      // Fa Mayor
      { duration: 2, hand: 'both', note: 'F4', notes: [{ note: 'F3', hand: 'left', finger: 2 }, { note: 'C4', hand: 'right', finger: 1 }, { note: 'F4', hand: 'right', finger: 3 }, { note: 'A4', hand: 'right', finger: 5 }] },
      { duration: 2, hand: 'both', note: 'F4', notes: [{ note: 'F3', hand: 'left', finger: 2 }, { note: 'C4', hand: 'right', finger: 1 }, { note: 'F4', hand: 'right', finger: 3 }, { note: 'A4', hand: 'right', finger: 5 }] },
      // Sol Mayor
      { duration: 2, hand: 'both', note: 'G4', notes: [{ note: 'G3', hand: 'left', finger: 1 }, { note: 'B3', hand: 'right', finger: 1 }, { note: 'D4', hand: 'right', finger: 2 }, { note: 'G4', hand: 'right', finger: 5 }] },
      { duration: 2, hand: 'both', note: 'G4', notes: [{ note: 'G3', hand: 'left', finger: 1 }, { note: 'B3', hand: 'right', finger: 1 }, { note: 'D4', hand: 'right', finger: 2 }, { note: 'G4', hand: 'right', finger: 5 }] },
      // Resolución Do Mayor
      { duration: 4, hand: 'both', note: 'C4', notes: [{ note: 'C3', hand: 'left', finger: 5 }, { note: 'C4', hand: 'right', finger: 1 }, { note: 'E4', hand: 'right', finger: 3 }, { note: 'G4', hand: 'right', finger: 5 }] }
    ]
  },
  {
    id: 'warmup_arpeggios',
    title: '🏋️ Arpegios (Do Mayor y La Menor)',
    subtitle: 'Extensión de dedos 1-2-3-5 • Fluidez',
    category: 'Calentamiento',
    bpm: 100,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // Arpegio Do Mayor
      { note: 'C4', duration: 0.5, hand: 'right', finger: 1 },
      { note: 'E4', duration: 0.5, hand: 'right', finger: 2 },
      { note: 'G4', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'C5', duration: 0.5, hand: 'right', finger: 5 },
      { note: 'G4', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'E4', duration: 0.5, hand: 'right', finger: 2 },
      { note: 'C4', duration: 1, hand: 'right', finger: 1 },
      // Arpegio La Menor
      { note: 'A4', duration: 0.5, hand: 'right', finger: 1 },
      { note: 'C5', duration: 0.5, hand: 'right', finger: 2 },
      { note: 'E5', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'A5', duration: 0.5, hand: 'right', finger: 5 },
      { note: 'E5', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'C5', duration: 0.5, hand: 'right', finger: 2 },
      { note: 'A4', duration: 1, hand: 'right', finger: 1 },
      // Arpegio Fa Mayor
      { note: 'F4', duration: 0.5, hand: 'right', finger: 1 },
      { note: 'A4', duration: 0.5, hand: 'right', finger: 2 },
      { note: 'C5', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'F5', duration: 0.5, hand: 'right', finger: 5 },
      { note: 'C5', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'A4', duration: 0.5, hand: 'right', finger: 2 },
      { note: 'F4', duration: 1, hand: 'right', finger: 1 },
      // Cierre Do Mayor
      { note: 'C4', duration: 0.5, hand: 'right', finger: 1 },
      { note: 'E4', duration: 0.5, hand: 'right', finger: 2 },
      { note: 'G4', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'C5', duration: 2, hand: 'right', finger: 5 }
    ]
  },
  {
    id: 'warmup_hanon_1',
    title: '🏋️ Hanon Nº 1 (Agilidad 5 dedos)',
    subtitle: 'El clásico universal de independencia de dedos',
    category: 'Calentamiento',
    bpm: 108,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      // Compás 1 (desde Do)
      { note: 'C4', duration: 0.5, hand: 'right', finger: 1 },
      { note: 'E4', duration: 0.5, hand: 'right', finger: 2 },
      { note: 'F4', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'G4', duration: 0.5, hand: 'right', finger: 4 },
      { note: 'A4', duration: 0.5, hand: 'right', finger: 5 },
      { note: 'G4', duration: 0.5, hand: 'right', finger: 4 },
      { note: 'F4', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'E4', duration: 0.5, hand: 'right', finger: 2 },
      // Compás 2 (desde Re)
      { note: 'D4', duration: 0.5, hand: 'right', finger: 1 },
      { note: 'F4', duration: 0.5, hand: 'right', finger: 2 },
      { note: 'G4', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'A4', duration: 0.5, hand: 'right', finger: 4 },
      { note: 'B4', duration: 0.5, hand: 'right', finger: 5 },
      { note: 'A4', duration: 0.5, hand: 'right', finger: 4 },
      { note: 'G4', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'F4', duration: 0.5, hand: 'right', finger: 2 },
      // Compás 3 (desde Mi)
      { note: 'E4', duration: 0.5, hand: 'right', finger: 1 },
      { note: 'G4', duration: 0.5, hand: 'right', finger: 2 },
      { note: 'A4', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'B4', duration: 0.5, hand: 'right', finger: 4 },
      { note: 'C5', duration: 0.5, hand: 'right', finger: 5 },
      { note: 'B4', duration: 0.5, hand: 'right', finger: 4 },
      { note: 'A4', duration: 0.5, hand: 'right', finger: 3 },
      { note: 'G4', duration: 0.5, hand: 'right', finger: 2 },
      // Cierre
      { note: 'C4', duration: 2, hand: 'right', finger: 1 }
    ]
  }
];
