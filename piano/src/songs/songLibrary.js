/**
 * songLibrary.js
 * Colección de canciones para aprender y tocar en el piano.
 * Incluye canciones infantiles, clásicas, bandas sonoras de cine y videojuegos.
 */

export const SONG_LIBRARY = [
  // --- INFANTILES Y TRADICIONALES ---
  {
    id: 'estrellita',
    title: 'Estrellita dónde estás',
    category: 'Infantil',
    bpm: 96,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'C4', duration: 1 }, { note: 'C4', duration: 1 },
      { note: 'G4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'A4', duration: 1 }, { note: 'A4', duration: 1 },
      { note: 'G4', duration: 2 },
      { note: 'F4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'E4', duration: 1 }, { note: 'E4', duration: 1 },
      { note: 'D4', duration: 1 }, { note: 'D4', duration: 1 },
      { note: 'C4', duration: 2 },
      { note: 'G4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'F4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'E4', duration: 1 }, { note: 'E4', duration: 1 },
      { note: 'D4', duration: 2 },
      { note: 'G4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'F4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'E4', duration: 1 }, { note: 'E4', duration: 1 },
      { note: 'D4', duration: 2 },
      { note: 'C4', duration: 1 }, { note: 'C4', duration: 1 },
      { note: 'G4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'A4', duration: 1 }, { note: 'A4', duration: 1 },
      { note: 'G4', duration: 2 },
      { note: 'F4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'E4', duration: 1 }, { note: 'E4', duration: 1 },
      { note: 'D4', duration: 1 }, { note: 'D4', duration: 1 },
      { note: 'C4', duration: 2 }
    ]
  },
  {
    id: 'cumpleanos',
    title: 'Cumpleaños Feliz',
    category: 'Infantil',
    bpm: 110,
    timeSignature: 3,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'C4', duration: 0.75 }, { note: 'C4', duration: 0.25 },
      { note: 'D4', duration: 1 }, { note: 'C4', duration: 1 },
      { note: 'F4', duration: 1 }, { note: 'E4', duration: 2 },
      { note: 'C4', duration: 0.75 }, { note: 'C4', duration: 0.25 },
      { note: 'D4', duration: 1 }, { note: 'C4', duration: 1 },
      { note: 'G4', duration: 1 }, { note: 'F4', duration: 2 },
      { note: 'C4', duration: 0.75 }, { note: 'C4', duration: 0.25 },
      { note: 'C5', duration: 1 }, { note: 'A4', duration: 1 },
      { note: 'F4', duration: 1 }, { note: 'E4', duration: 1 },
      { note: 'D4', duration: 2 },
      { note: 'A#4', duration: 0.75 }, { note: 'A#4', duration: 0.25 },
      { note: 'A4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'G4', duration: 1 }, { note: 'F4', duration: 2 }
    ]
  },
  {
    id: 'frere_jacques',
    title: 'Campanitas del Lugar / Martinillo',
    category: 'Infantil',
    bpm: 108,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'C4', duration: 1 }, { note: 'D4', duration: 1 },
      { note: 'E4', duration: 1 }, { note: 'C4', duration: 1 },
      { note: 'C4', duration: 1 }, { note: 'D4', duration: 1 },
      { note: 'E4', duration: 1 }, { note: 'C4', duration: 1 },
      { note: 'E4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'G4', duration: 2 },
      { note: 'E4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'G4', duration: 2 },
      { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 },
      { note: 'E4', duration: 1 }, { note: 'C4', duration: 1 },
      { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 },
      { note: 'E4', duration: 1 }, { note: 'C4', duration: 1 },
      { note: 'C4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'C4', duration: 2 },
      { note: 'C4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'C4', duration: 2 }
    ]
  },

  // --- NAVIDAD ---
  {
    id: 'jingle_bells',
    title: 'Jingle Bells (Dulce Navidad)',
    category: 'Navidad',
    bpm: 124,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'E4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'E4', duration: 2 },
      { note: 'E4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'E4', duration: 2 },
      { note: 'E4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'C4', duration: 1.5 }, { note: 'D4', duration: 0.5 },
      { note: 'E4', duration: 3 },
      { note: 'F4', duration: 1 }, { note: 'F4', duration: 1 }, { note: 'F4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'F4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'E4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
      { note: 'E4', duration: 1 }, { note: 'D4', duration: 1 }, { note: 'D4', duration: 1 }, { note: 'E4', duration: 1 },
      { note: 'D4', duration: 2 }, { note: 'G4', duration: 2 }
    ]
  },
  {
    id: 'campana_sobre_campana',
    title: 'Campana sobre campana',
    category: 'Navidad',
    bpm: 108,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // Campana sobre campana, y sobre campana una
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 },
      { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 1 }, { note: 'D4', duration: 1 },
      { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 0.5 },
      { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 2 },
      // Asómate a la ventana, verás al Niño en la cuna
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 },
      { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 1 }, { note: 'D4', duration: 1 },
      { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 0.5 },
      { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 2 },
      // Belén, campanas de Belén
      { note: 'B4', duration: 1 }, { note: 'D5', duration: 2 },
      { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 1.5 },
      // Que los ángeles tocan, qué nueva me traéis
      { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G4', duration: 0.5 }, { note: 'F#4', duration: 0.5 }, { note: 'A4', duration: 1 },
      { note: 'D4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 },
      { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 1.5 }
    ]
  },
  {
    id: 'peces_en_el_rio',
    title: 'Los peces en el río',
    category: 'Navidad',
    bpm: 112,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // La Virgen se está peinando entre cortina y cortina
      { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G#4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 1 }, { note: 'E4', duration: 1 },
      { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 },
      { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 1 }, { note: 'A4', duration: 1 },
      // Sus cabellos son de oro y el peine de plata fina
      { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G#4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 1 }, { note: 'E4', duration: 1 },
      { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 2 },
      // Pero mira cómo beben los peces en el río
      { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 2 },
      // Pero mira cómo beben por ver al Dios nacido
      { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 2 },
      // Beben y beben y vuelven a beber
      { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G#4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 1 },
      { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 },
      { note: 'A4', duration: 2 }
    ]
  },
  {
    id: 'noche_de_paz',
    title: 'Noche de Paz (Silent Night) 🤚✋',
    category: 'Navidad',
    bpm: 78,
    timeSignature: 3,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      // Noche de paz, noche de amor
      { duration: 1.5, hand: 'both', note: 'G4', notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'A4', notes: [{ note: 'A4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 3, hand: 'both', note: 'E4', notes: [{ note: 'C3', hand: 'left' }, { note: 'E4', hand: 'right' }] },
      { duration: 1.5, hand: 'both', note: 'G4', notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'A4', notes: [{ note: 'A4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 3, hand: 'both', note: 'E4', notes: [{ note: 'C3', hand: 'left' }, { note: 'E4', hand: 'right' }] },
      // Todo duerme en derredor
      { duration: 2, hand: 'both', note: 'D5', notes: [{ note: 'G2', hand: 'left' }, { note: 'D5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'D5', notes: [{ note: 'D5', hand: 'right' }] },
      { duration: 3, hand: 'both', note: 'B4', notes: [{ note: 'G2', hand: 'left' }, { note: 'B4', hand: 'right' }] },
      { duration: 2, hand: 'both', note: 'C5', notes: [{ note: 'C3', hand: 'left' }, { note: 'C5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'C5', notes: [{ note: 'C5', hand: 'right' }] },
      { duration: 3, hand: 'both', note: 'G4', notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      // Entre los astros que esparcen su luz
      { duration: 2, hand: 'both', note: 'A4', notes: [{ note: 'F2', hand: 'left' }, { note: 'A4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'A4', notes: [{ note: 'A4', hand: 'right' }] },
      { duration: 1.5, hand: 'both', note: 'C5', notes: [{ note: 'F2', hand: 'left' }, { note: 'C5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'A4', notes: [{ note: 'A4', hand: 'right' }] },
      { duration: 1.5, hand: 'both', note: 'G4', notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'A4', notes: [{ note: 'A4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 3, hand: 'both', note: 'E4', notes: [{ note: 'C3', hand: 'left' }, { note: 'E4', hand: 'right' }] },
      // Bella anunciando al Niñito Jesús
      { duration: 2, hand: 'both', note: 'A4', notes: [{ note: 'F2', hand: 'left' }, { note: 'A4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'A4', notes: [{ note: 'A4', hand: 'right' }] },
      { duration: 1.5, hand: 'both', note: 'C5', notes: [{ note: 'F2', hand: 'left' }, { note: 'C5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'A4', notes: [{ note: 'A4', hand: 'right' }] },
      { duration: 1.5, hand: 'both', note: 'G4', notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'A4', notes: [{ note: 'A4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 3, hand: 'both', note: 'E4', notes: [{ note: 'C3', hand: 'left' }, { note: 'E4', hand: 'right' }] },
      // Brilla la estrella de paz
      { duration: 2, hand: 'both', note: 'D5', notes: [{ note: 'G2', hand: 'left' }, { note: 'D5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'D5', notes: [{ note: 'D5', hand: 'right' }] },
      { duration: 1.5, hand: 'both', note: 'F5', notes: [{ note: 'G2', hand: 'left' }, { note: 'F5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'D5', notes: [{ note: 'D5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 3, hand: 'both', note: 'C5', notes: [{ note: 'C3', hand: 'left' }, { note: 'C5', hand: 'right' }] },
      { duration: 3, hand: 'both', note: 'E5', notes: [{ note: 'C3', hand: 'left' }, { note: 'E5', hand: 'right' }] },
      // Brilla la estrella de paz (final)
      { duration: 1.5, hand: 'both', note: 'C5', notes: [{ note: 'C3', hand: 'left' }, { note: 'C5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'E4', notes: [{ note: 'E4', hand: 'right' }] },
      { duration: 1.5, hand: 'both', note: 'G4', notes: [{ note: 'G2', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'F4', notes: [{ note: 'F4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'D4', notes: [{ note: 'D4', hand: 'right' }] },
      { duration: 3, hand: 'both', note: 'C4', notes: [{ note: 'C3', hand: 'left' }, { note: 'C4', hand: 'right' }] }
    ]
  },
  {
    id: 'burrito_sabanero',
    title: 'Mi Burrito Sabanero',
    category: 'Navidad',
    bpm: 116,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // Con mi burrito sabanero voy camino de Belén
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 1 },
      { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'C4', duration: 0.5 }, { note: 'D4', duration: 1 },
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 1 },
      { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
      { note: 'C4', duration: 2 },
      // Si me ven, si me ven, voy camino de Belén
      { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 1 },
      { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 1 },
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 1 },
      { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 1 },
      { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 1 },
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 2 },
      // Tuki tuki tuki tuki, tuki tuki tuki ta
      { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 2 }
    ]
  },
  {
    id: 'arre_borriquito',
    title: 'Arre Borriquito',
    category: 'Navidad',
    bpm: 118,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // Arre borriquito, arre burro arre
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
      // Anda más deprisa que llegamos tarde
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 0.5 },
      { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 1 },
      // Arre borriquito, vamos a Belén
      { note: 'F4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
      { note: 'F4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'D4', duration: 1 },
      // Que mañana es fiesta y al otro también
      { note: 'F4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 1 },
      // Repetición final
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
      { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 2 }
    ]
  },
  {
    id: 'blanca_navidad',
    title: 'Blanca Navidad (White Christmas)',
    category: 'Navidad',
    bpm: 84,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      // I'm dreaming of a white Christmas
      { note: 'E4', duration: 2 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
      { note: 'D#4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 2 },
      { note: 'F#4', duration: 1 }, { note: 'G4', duration: 3 },
      // Just like the ones I used to know
      { note: 'A4', duration: 1 }, { note: 'B4', duration: 1 }, { note: 'C5', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'A4', duration: 1 }, { note: 'G4', duration: 1 }, { note: 'F4', duration: 1 }, { note: 'E4', duration: 2 },
      // Where the treetops glisten and children listen
      { note: 'C4', duration: 1 }, { note: 'D4', duration: 1 }, { note: 'E4', duration: 1.5 }, { note: 'E4', duration: 0.5 },
      { note: 'E4', duration: 1 }, { note: 'G4', duration: 1 }, { note: 'F4', duration: 2 },
      { note: 'C4', duration: 1 }, { note: 'D4', duration: 1 }, { note: 'E4', duration: 1.5 }, { note: 'E4', duration: 0.5 },
      { note: 'E4', duration: 1 }, { note: 'F4', duration: 1 }, { note: 'D4', duration: 3 },
      // To hear sleigh bells in the snow
      { note: 'D4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'F4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'F4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'D4', duration: 1 }, { note: 'C4', duration: 3 }
    ]
  },
  {
    id: 'fum_fum_fum',
    title: '25 de Diciembre (Fum, Fum, Fum)',
    category: 'Navidad',
    bpm: 112,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // Veinticinco de diciembre, fum, fum, fum
      { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 },
      { note: 'A4', duration: 0.5 }, { note: 'G#4', duration: 0.5 }, { note: 'A4', duration: 1 },
      { note: 'B4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'A4', duration: 2 },
      // Veinticinco de diciembre, fum, fum, fum
      { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 },
      { note: 'A4', duration: 0.5 }, { note: 'G#4', duration: 0.5 }, { note: 'A4', duration: 1 },
      { note: 'B4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'A4', duration: 2 },
      // Un niñito muy bonito ha nacido en un portal
      { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 0.5 },
      { note: 'E5', duration: 1 }, { note: 'E5', duration: 1 },
      { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'B4', duration: 1 }, { note: 'E4', duration: 1 },
      // Con su carita de rosa parece una flor hermosa, fum, fum, fum
      { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 0.5 },
      { note: 'E5', duration: 1 }, { note: 'E5', duration: 1 },
      { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'G#4', duration: 0.5 },
      { note: 'A4', duration: 1 }, { note: 'B4', duration: 1 }, { note: 'A4', duration: 2 }
    ]
  },
  {
    id: 'we_wish_you_merry_christmas',
    title: 'We Wish You a Merry Christmas',
    category: 'Navidad',
    bpm: 132,
    timeSignature: 3,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // We wish you a Merry Christmas (1)
      { note: 'G4', duration: 1 }, { note: 'C5', duration: 1 }, { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 0.5 },
      { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 1 }, { note: 'A4', duration: 1 },
      // We wish you a Merry Christmas (2)
      { note: 'A4', duration: 1 }, { note: 'D5', duration: 1 }, { note: 'D5', duration: 0.5 }, { note: 'E5', duration: 0.5 },
      { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 1 }, { note: 'G4', duration: 1 },
      // We wish you a Merry Christmas (3)
      { note: 'G4', duration: 1 }, { note: 'E5', duration: 1 }, { note: 'E5', duration: 0.5 }, { note: 'F5', duration: 0.5 },
      { note: 'E5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 1 }, { note: 'A4', duration: 1 },
      // And a Happy New Year
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 1 }, { note: 'D5', duration: 1 },
      { note: 'B4', duration: 1 }, { note: 'C5', duration: 2 },
      // Good tidings we bring to you and your kin
      { note: 'G4', duration: 1 }, { note: 'C5', duration: 1 }, { note: 'C5', duration: 1 }, { note: 'C5', duration: 1 }, { note: 'B4', duration: 2 },
      { note: 'B4', duration: 1 }, { note: 'C5', duration: 1 }, { note: 'B4', duration: 1 }, { note: 'A4', duration: 1 }, { note: 'G4', duration: 2 },
      // Good tidings for Christmas and a Happy New Year
      { note: 'D5', duration: 1 }, { note: 'E5', duration: 1 }, { note: 'D5', duration: 1 }, { note: 'C5', duration: 1 },
      { note: 'G5', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'G4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 1 }, { note: 'D5', duration: 1 },
      { note: 'B4', duration: 1 }, { note: 'C5', duration: 2 }
    ]
  },
  {
    id: 'deck_the_halls',
    title: 'Deck the Halls',
    category: 'Navidad',
    bpm: 120,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // Deck the halls with boughs of holly, fa la la la la, la la la la
      { note: 'G4', duration: 1.5 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 1 }, { note: 'D4', duration: 1 },
      { note: 'C4', duration: 1 }, { note: 'D4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'C4', duration: 1 },
      { note: 'D4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
      { note: 'E4', duration: 1.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 1 },
      { note: 'B3', duration: 1, hand: 'right' }, { note: 'C4', duration: 2 },
      // 'Tis the season to be jolly, fa la la la la, la la la la
      { note: 'G4', duration: 1.5 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 1 }, { note: 'D4', duration: 1 },
      { note: 'C4', duration: 1 }, { note: 'D4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'C4', duration: 1 },
      { note: 'D4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
      { note: 'E4', duration: 1.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 1 },
      { note: 'B3', duration: 1, hand: 'right' }, { note: 'C4', duration: 2 },
      // Don we now our gay apparel, fa la la, la la la, la la la
      { note: 'D4', duration: 1.5 }, { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 1 }, { note: 'D4', duration: 1 },
      { note: 'E4', duration: 1.5 }, { note: 'F4', duration: 0.5 }, { note: 'G4', duration: 1 }, { note: 'D4', duration: 1 },
      { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'G4', duration: 1 },
      { note: 'A4', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 1 },
      { note: 'B4', duration: 1 }, { note: 'A4', duration: 1 }, { note: 'G4', duration: 2 },
      // Troll the ancient Yuletide carol, fa la la la la, la la la la
      { note: 'G4', duration: 1.5 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 1 }, { note: 'D4', duration: 1 },
      { note: 'C4', duration: 1 }, { note: 'D4', duration: 1 }, { note: 'E4', duration: 1 }, { note: 'C4', duration: 1 },
      { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G4', duration: 1.5 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 1 }, { note: 'D4', duration: 1 }, { note: 'C4', duration: 2 }
    ]
  },
  {
    id: 'o_christmas_tree',
    title: 'O Christmas Tree (Oh Árbol de Navidad)',
    category: 'Navidad',
    bpm: 96,
    timeSignature: 3,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // O Christmas tree, O Christmas tree, how lovely are thy branches
      { note: 'G4', duration: 1 }, { note: 'C5', duration: 1.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 1 },
      { note: 'D5', duration: 1 }, { note: 'E5', duration: 1.5 }, { note: 'E5', duration: 0.5 }, { note: 'E5', duration: 1.5 },
      { note: 'E5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'E5', duration: 0.5 },
      { note: 'F5', duration: 1 }, { note: 'B4', duration: 1 }, { note: 'D5', duration: 1 }, { note: 'C5', duration: 2 },
      // Repetición
      { note: 'G4', duration: 1 }, { note: 'C5', duration: 1.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 1 },
      { note: 'D5', duration: 1 }, { note: 'E5', duration: 1.5 }, { note: 'E5', duration: 0.5 }, { note: 'E5', duration: 1.5 },
      { note: 'E5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'E5', duration: 0.5 },
      { note: 'F5', duration: 1 }, { note: 'B4', duration: 1 }, { note: 'D5', duration: 1 }, { note: 'C5', duration: 2 },
      // Your boughs so green in summertime, stay bravely green in wintertime
      { note: 'G5', duration: 0.5 }, { note: 'G5', duration: 0.5 }, { note: 'E5', duration: 0.5 }, { note: 'A5', duration: 1.5 },
      { note: 'G5', duration: 0.5 }, { note: 'G5', duration: 0.5 }, { note: 'F5', duration: 0.5 }, { note: 'F5', duration: 1.5 },
      { note: 'F5', duration: 0.5 }, { note: 'F5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'G5', duration: 1.5 },
      { note: 'F5', duration: 0.5 }, { note: 'F5', duration: 0.5 }, { note: 'E5', duration: 0.5 }, { note: 'E5', duration: 1.5 },
      // O Christmas tree, O Christmas tree, how lovely are thy branches
      { note: 'G4', duration: 1 }, { note: 'C5', duration: 1.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 1 },
      { note: 'D5', duration: 1 }, { note: 'E5', duration: 1.5 }, { note: 'E5', duration: 0.5 }, { note: 'E5', duration: 1.5 },
      { note: 'E5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'E5', duration: 0.5 },
      { note: 'F5', duration: 1 }, { note: 'B4', duration: 1 }, { note: 'D5', duration: 1 }, { note: 'C5', duration: 2 }
    ]
  },
  {
    id: 'joy_to_the_world',
    title: 'Joy to the World',
    category: 'Navidad',
    bpm: 110,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // Joy to the world, the Lord is come
      { note: 'C5', duration: 1 }, { note: 'B4', duration: 0.75 }, { note: 'A4', duration: 0.25 },
      { note: 'G4', duration: 1.5 }, { note: 'F4', duration: 0.5 },
      { note: 'E4', duration: 1 }, { note: 'D4', duration: 1 }, { note: 'C4', duration: 1.5 },
      // Let earth receive her King
      { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 1.5 }, { note: 'A4', duration: 0.5 },
      { note: 'B4', duration: 1.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 2 },
      // Let every heart prepare Him room
      { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G4', duration: 0.75 }, { note: 'F4', duration: 0.25 }, { note: 'E4', duration: 0.5 },
      { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G4', duration: 0.75 }, { note: 'F4', duration: 0.25 }, { note: 'E4', duration: 1 },
      // And heaven and nature sing, and heaven and nature sing
      { note: 'E4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'G4', duration: 1.5 },
      { note: 'F4', duration: 0.25 }, { note: 'E4', duration: 0.25 },
      { note: 'D4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 1.5 },
      // And heaven, and heaven and nature sing
      { note: 'E4', duration: 0.25 }, { note: 'D4', duration: 0.25 }, { note: 'C4', duration: 0.5 }, { note: 'C5', duration: 1 },
      { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 0.75 }, { note: 'F4', duration: 0.25 },
      { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 1 },
      { note: 'D4', duration: 1 }, { note: 'C4', duration: 2 }
    ]
  },
  {
    id: 'carol_of_the_bells',
    title: 'Carol of the Bells 🤚✋',
    category: 'Navidad',
    bpm: 156,
    timeSignature: 3,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      // Ostinato principal (4 compases con bajo descendente)
      { duration: 1, hand: 'both', note: 'G4', notes: [{ note: 'E3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'F#4', notes: [{ note: 'F#4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'E4', notes: [{ note: 'E4', hand: 'right' }] },

      { duration: 1, hand: 'both', note: 'G4', notes: [{ note: 'E3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'F#4', notes: [{ note: 'F#4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'E4', notes: [{ note: 'E4', hand: 'right' }] },

      { duration: 1, hand: 'both', note: 'G4', notes: [{ note: 'D3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'F#4', notes: [{ note: 'F#4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'E4', notes: [{ note: 'E4', hand: 'right' }] },

      { duration: 1, hand: 'both', note: 'G4', notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'F#4', notes: [{ note: 'F#4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'E4', notes: [{ note: 'E4', hand: 'right' }] },

      // Subida melódica
      { duration: 1, hand: 'both', note: 'B4', notes: [{ note: 'B2', hand: 'left' }, { note: 'B4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'A4', notes: [{ note: 'A4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },

      { duration: 1, hand: 'both', note: 'B4', notes: [{ note: 'E3', hand: 'left' }, { note: 'B4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'A4', notes: [{ note: 'A4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },

      { duration: 1, hand: 'both', note: 'E5', notes: [{ note: 'D3', hand: 'left' }, { note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'D5', notes: [{ note: 'D5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'C5', notes: [{ note: 'C5', hand: 'right' }] },

      { duration: 1, hand: 'both', note: 'D5', notes: [{ note: 'C3', hand: 'left' }, { note: 'D5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'C5', notes: [{ note: 'C5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'D5', notes: [{ note: 'D5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },

      // Pasaje rápido ("Merry, merry, merry, merry Christmas")
      { duration: 0.5, hand: 'both', note: 'G4', notes: [{ note: 'E3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'F#4', notes: [{ note: 'F#4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'E4', notes: [{ note: 'E4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'F#4', notes: [{ note: 'F#4', hand: 'right' }] },

      { duration: 0.5, hand: 'both', note: 'G4', notes: [{ note: 'D3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'E4', notes: [{ note: 'E4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'F#4', notes: [{ note: 'F#4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'E4', notes: [{ note: 'E4', hand: 'right' }] },

      // Cierre
      { duration: 1, hand: 'both', note: 'G4', notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'F#4', notes: [{ note: 'F#4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'E4', notes: [{ note: 'E4', hand: 'right' }] },

      { duration: 1, hand: 'both', note: 'G4', notes: [{ note: 'B2', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'F#4', notes: [{ note: 'F#4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'G4', notes: [{ note: 'G4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'E4', notes: [{ note: 'E4', hand: 'right' }] },

      { duration: 3, hand: 'both', note: 'E4', notes: [{ note: 'E3', hand: 'left' }, { note: 'E4', hand: 'right' }] }
    ]
  },
  {
    id: 'feliz_navidad',
    title: 'Feliz Navidad (José Feliciano)',
    category: 'Navidad',
    bpm: 136,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // Feliz Navidad (1)
      { note: 'G4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'A4', duration: 2 },
      // Feliz Navidad (2)
      { note: 'G4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 },
      { note: 'D4', duration: 2 },
      // Feliz Navidad, próspero año y felicidad
      { note: 'G4', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'A4', duration: 1 }, { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
      { note: 'E4', duration: 1.5 }, { note: 'C4', duration: 1.5 },
      // I wanna wish you a Merry Christmas (1)
      { note: 'E5', duration: 0.5 }, { note: 'E5', duration: 0.5 }, { note: 'E5', duration: 0.5 }, { note: 'E5', duration: 0.5 },
      { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'A4', duration: 1.5 },
      // I wanna wish you a Merry Christmas (2)
      { note: 'D5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'D5', duration: 0.5 }, { note: 'D5', duration: 0.5 },
      { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 }, { note: 'G4', duration: 1.5 },
      // I wanna wish you a Merry Christmas (3)
      { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 1 },
      // From the bottom of my heart
      { note: 'A4', duration: 0.5 }, { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 2 }
    ]
  },
  {
    id: 'la_cucaracha',
    title: 'La Cucaracha',
    category: 'Tradicional',
    bpm: 120,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'C4', duration: 0.5 }, { note: 'C4', duration: 0.5 }, { note: 'C4', duration: 0.5 },
      { note: 'F4', duration: 1.5 }, { note: 'A4', duration: 1 },
      { note: 'C4', duration: 0.5 }, { note: 'C4', duration: 0.5 }, { note: 'C4', duration: 0.5 },
      { note: 'F4', duration: 1.5 }, { note: 'A4', duration: 1 },
      { note: 'F4', duration: 1 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
      { note: 'C4', duration: 2 }
    ]
  },
  {
    id: 'cielito_lindo',
    title: 'Cielito Lindo',
    category: 'Tradicional',
    bpm: 112,
    timeSignature: 3,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      { note: 'C5', duration: 1.5 }, { note: 'C5', duration: 0.5 },
      { note: 'A4', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'C5', duration: 1.5 }, { note: 'C5', duration: 0.5 },
      { note: 'A4', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'G4', duration: 2 },
      { note: 'A4', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'C5', duration: 1 }, { note: 'D5', duration: 1 },
      { note: 'C5', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'A4', duration: 2 }, { note: 'G4', duration: 2 }
    ]
  },

  // --- CLÁSICA Y 2 MANOS ---
  {
    id: 'canon_pachelbel',
    title: 'Canon en Re Mayor (Pachelbel) 🤚✋',
    category: 'Clásica (2 Manos)',
    bpm: 84,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      // Compás 1: D3 (izq) y F#4 (der) suenan a la vez en tiempo 1
      { duration: 1, hand: 'both', note: 'F#4', notes: [{ note: 'D3', hand: 'left' }, { note: 'F#4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'E4', notes: [{ note: 'E4', hand: 'right' }] },
      { duration: 1, hand: 'both', note: 'D4', notes: [{ note: 'A2', hand: 'left' }, { note: 'D4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'C#4', notes: [{ note: 'C#4', hand: 'right' }] },

      // Compás 2
      { duration: 1, hand: 'both', note: 'B3', notes: [{ note: 'B2', hand: 'left' }, { note: 'B3', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'A3', notes: [{ note: 'A3', hand: 'right' }] },
      { duration: 1, hand: 'both', note: 'B3', notes: [{ note: 'F#2', hand: 'left' }, { note: 'B3', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'C#4', notes: [{ note: 'C#4', hand: 'right' }] },

      // Compás 3
      { duration: 1, hand: 'both', note: 'D4', notes: [{ note: 'G2', hand: 'left' }, { note: 'D4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'C#4', notes: [{ note: 'C#4', hand: 'right' }] },
      { duration: 1, hand: 'both', note: 'B3', notes: [{ note: 'D2', hand: 'left' }, { note: 'B3', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'A3', notes: [{ note: 'A3', hand: 'right' }] },

      // Compás 4
      { duration: 1, hand: 'both', note: 'G3', notes: [{ note: 'G2', hand: 'left' }, { note: 'G3', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'F#3', notes: [{ note: 'F#3', hand: 'right' }] },
      { duration: 1, hand: 'both', note: 'E3', notes: [{ note: 'A2', hand: 'left' }, { note: 'E3', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'A3', notes: [{ note: 'A3', hand: 'right' }] },

      // Cierre cadencia
      { duration: 2, hand: 'both', note: 'D4', notes: [{ note: 'D3', hand: 'left' }, { note: 'D4', hand: 'right' }] }
    ]
  },
  {
    id: 'claro_luna',
    title: 'Claro de Luna (Moonlight Sonata - Beethoven) 🤚✋',
    category: 'Clásica (2 Manos)',
    bpm: 60,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      // Compás 1: Bajo C#2 y primera nota del arpegio G#4 a la vez
      { duration: 0.67, hand: 'both', note: 'G#4', notes: [{ note: 'C#2', hand: 'left' }, { note: 'G#4', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'C#5', notes: [{ note: 'C#5', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 0.67, hand: 'both', note: 'G#4', notes: [{ note: 'C#3', hand: 'left' }, { note: 'G#4', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'C#5', notes: [{ note: 'C#5', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },

      // Compás 2
      { duration: 0.67, hand: 'both', note: 'G#4', notes: [{ note: 'B2', hand: 'left' }, { note: 'G#4', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 0.67, hand: 'both', note: 'G#4', notes: [{ note: 'B1', hand: 'left' }, { note: 'G#4', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },

      // Compás 3
      { duration: 0.67, hand: 'both', note: 'A4', notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'C#5', notes: [{ note: 'C#5', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 0.67, hand: 'both', note: 'A4', notes: [{ note: 'A1', hand: 'left' }, { note: 'A4', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'C#5', notes: [{ note: 'C#5', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },

      // Compás 4
      { duration: 0.67, hand: 'both', note: 'G#4', notes: [{ note: 'G#2', hand: 'left' }, { note: 'G#4', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'C#5', notes: [{ note: 'C#5', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'D#5', notes: [{ note: 'D#5', hand: 'right' }] },
      { duration: 0.67, hand: 'both', note: 'F#4', notes: [{ note: 'G#1', hand: 'left' }, { note: 'F#4', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'C#5', notes: [{ note: 'C#5', hand: 'right' }] },
      { duration: 0.67, hand: 'right', note: 'D#5', notes: [{ note: 'D#5', hand: 'right' }] },

      // Resolución
      { duration: 2, hand: 'both', note: 'E5', notes: [{ note: 'C#2', hand: 'left' }, { note: 'E5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'D#5', notes: [{ note: 'D#5', hand: 'right' }] },
      { duration: 3, hand: 'right', note: 'C#5', notes: [{ note: 'C#5', hand: 'right' }] }
    ]
  },
  {
    id: 'himno_alegria',
    title: 'Himno a la Alegría (Beethoven)',
    category: 'Clásica',
    bpm: 104,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'E4', duration: 1, hand: 'right' }, { note: 'E4', duration: 1, hand: 'right' },
      { note: 'F4', duration: 1, hand: 'right' }, { note: 'G4', duration: 1, hand: 'right' },
      { note: 'G4', duration: 1, hand: 'right' }, { note: 'F4', duration: 1, hand: 'right' },
      { note: 'E4', duration: 1, hand: 'right' }, { note: 'D4', duration: 1, hand: 'right' },
      { note: 'C4', duration: 1, hand: 'right' }, { note: 'C4', duration: 1, hand: 'right' },
      { note: 'D4', duration: 1, hand: 'right' }, { note: 'E4', duration: 1, hand: 'right' },
      { note: 'E4', duration: 1.5, hand: 'right' }, { note: 'D4', duration: 0.5, hand: 'right' },
      { note: 'D4', duration: 2, hand: 'right' },
      { note: 'E4', duration: 1, hand: 'right' }, { note: 'E4', duration: 1, hand: 'right' },
      { note: 'F4', duration: 1, hand: 'right' }, { note: 'G4', duration: 1, hand: 'right' },
      { note: 'G4', duration: 1, hand: 'right' }, { note: 'F4', duration: 1, hand: 'right' },
      { note: 'E4', duration: 1, hand: 'right' }, { note: 'D4', duration: 1, hand: 'right' },
      { note: 'C4', duration: 1, hand: 'right' }, { note: 'C4', duration: 1, hand: 'right' },
      { note: 'D4', duration: 1, hand: 'right' }, { note: 'E4', duration: 1, hand: 'right' },
      { note: 'D4', duration: 1.5, hand: 'right' }, { note: 'C4', duration: 0.5, hand: 'right' },
      { note: 'C4', duration: 2, hand: 'right' }
    ]
  },
  {
    id: 'para_elisa',
    title: 'Para Elisa (Für Elise - Beethoven) 🤚✋',
    category: 'Clásica (2 Manos)',
    bpm: 116,
    timeSignature: 3,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      { duration: 0.5, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'D#5', notes: [{ note: 'D#5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'D#5', notes: [{ note: 'D#5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'D5', notes: [{ note: 'D5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'C5', notes: [{ note: 'C5', hand: 'right' }] },
      // Entrada del bajo en mano izquierda junto con la melodía
      { duration: 0.5, hand: 'both', note: 'C4', notes: [{ note: 'A2', hand: 'left' }, { note: 'C4', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'E4', notes: [{ note: 'E3', hand: 'left' }, { note: 'E4', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'A4', notes: [{ note: 'A3', hand: 'left' }, { note: 'A4', hand: 'right' }] },
      { duration: 1.0, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'E4', notes: [{ note: 'E2', hand: 'left' }, { note: 'E4', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'G#4', notes: [{ note: 'E3', hand: 'left' }, { note: 'G#4', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'B4', notes: [{ note: 'G#3', hand: 'left' }, { note: 'B4', hand: 'right' }] },
      { duration: 1.0, hand: 'right', note: 'C5', notes: [{ note: 'C5', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'E4', notes: [{ note: 'A2', hand: 'left' }, { note: 'E4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'D#5', notes: [{ note: 'D#5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'D#5', notes: [{ note: 'D#5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'D5', notes: [{ note: 'D5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'C5', notes: [{ note: 'C5', hand: 'right' }] },
      { duration: 2.0, hand: 'both', note: 'A4', notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] }
    ]
  },

  // --- VIDEOJUEGOS Y CULTURA POP ---
  {
    id: 'super_mario',
    title: 'Super Mario Bros (Tema Principal)',
    category: 'Videojuegos',
    bpm: 130,
    timeSignature: 4,
    difficulty: 'Medio',
    notes: [
      { note: 'E5', duration: 0.5 }, { note: 'E5', duration: 0.5 },
      { note: 'E5', duration: 1 },
      { note: 'C5', duration: 0.5 }, { note: 'E5', duration: 1 },
      { note: 'G5', duration: 1.5 },
      { note: 'G4', duration: 1.5 },
      { note: 'C5', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'E4', duration: 1 }, { note: 'A4', duration: 0.75 },
      { note: 'B4', duration: 0.75 }, { note: 'A#4', duration: 0.5 },
      { note: 'A4', duration: 1 }, { note: 'G4', duration: 0.75 },
      { note: 'E5', duration: 0.75 }, { note: 'G5', duration: 0.75 },
      { note: 'A5', duration: 1 }, { note: 'F5', duration: 0.5 },
      { note: 'G5', duration: 1 }, { note: 'E5', duration: 1 },
      { note: 'C5', duration: 0.5 }, { note: 'D5', duration: 0.5 },
      { note: 'B4', duration: 1.5 }
    ]
  },
  {
    id: 'tetris',
    title: 'Tetris (Korobeiniki)',
    category: 'Videojuegos',
    bpm: 128,
    timeSignature: 4,
    difficulty: 'Medio',
    notes: [
      { note: 'E5', duration: 1 }, { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'D5', duration: 1 }, { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 },
      { note: 'A4', duration: 1 }, { note: 'A4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'E5', duration: 1 }, { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'B4', duration: 1.5 }, { note: 'C5', duration: 0.5 },
      { note: 'D5', duration: 1 }, { note: 'E5', duration: 1 },
      { note: 'C5', duration: 1 }, { note: 'A4', duration: 1 },
      { note: 'A4', duration: 2 },
      { note: 'D5', duration: 1 }, { note: 'F5', duration: 0.5 }, { note: 'A5', duration: 1 },
      { note: 'G5', duration: 0.5 }, { note: 'F5', duration: 0.5 },
      { note: 'E5', duration: 1.5 }, { note: 'C5', duration: 0.5 },
      { note: 'E5', duration: 1 }, { note: 'D5', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'B4', duration: 1.5 }, { note: 'C5', duration: 0.5 },
      { note: 'D5', duration: 1 }, { note: 'E5', duration: 1 },
      { note: 'C5', duration: 1 }, { note: 'A4', duration: 1 },
      { note: 'A4', duration: 2 }
    ]
  },
  {
    id: 'bella_ciao',
    title: 'Bella Ciao',
    category: 'Popular',
    bpm: 120,
    timeSignature: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'E4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'A4', duration: 1 },
      { note: 'E4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'A4', duration: 1 },
      { note: 'E4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'A4', duration: 0.5 },
      { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 },
      { note: 'A4', duration: 1 }, { note: 'E5', duration: 2 },
      { note: 'E5', duration: 0.75 }, { note: 'D5', duration: 0.25 },
      { note: 'E5', duration: 0.75 }, { note: 'F5', duration: 0.25 },
      { note: 'E5', duration: 1 }, { note: 'D5', duration: 1 },
      { note: 'C5', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'E5', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'C5', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'A4', duration: 2 }
    ]
  },

  // --- CINE Y SERIES ---
  {
    id: 'star_wars',
    title: 'Star Wars (Marcha Imperial)',
    category: 'Cine',
    bpm: 104,
    timeSignature: 4,
    difficulty: 'Medio',
    notes: [
      { note: 'G4', duration: 1 }, { note: 'G4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'D#4', duration: 0.75 }, { note: 'A#4', duration: 0.25 },
      { note: 'G4', duration: 1 }, { note: 'D#4', duration: 0.75 }, { note: 'A#4', duration: 0.25 },
      { note: 'G4', duration: 2 },
      { note: 'D5', duration: 1 }, { note: 'D5', duration: 1 }, { note: 'D5', duration: 1 },
      { note: 'D#5', duration: 0.75 }, { note: 'A#4', duration: 0.25 },
      { note: 'F#4', duration: 1 }, { note: 'D#4', duration: 0.75 }, { note: 'A#4', duration: 0.25 },
      { note: 'G4', duration: 2 },
      { note: 'G5', duration: 1 }, { note: 'G4', duration: 0.75 }, { note: 'G4', duration: 0.25 },
      { note: 'G5', duration: 1 }, { note: 'F#5', duration: 0.75 }, { note: 'F5', duration: 0.25 },
      { note: 'E5', duration: 0.5 }, { note: 'D#5', duration: 0.5 }, { note: 'E5', duration: 1 }
    ]
  },
  {
    id: 'piratas_caribe',
    title: 'Piratas del Caribe (He\'s a Pirate)',
    category: 'Cine',
    bpm: 126,
    timeSignature: 4,
    difficulty: 'Medio',
    notes: [
      { note: 'D4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 1 },
      { note: 'F4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'F4', duration: 0.5 },
      { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
      { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 0.5 },
      { note: 'D4', duration: 1.5 },
      { note: 'D4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'F4', duration: 1 },
      { note: 'F4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'F4', duration: 0.5 },
      { note: 'G4', duration: 0.5 }, { note: 'E4', duration: 1 },
      { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 }, { note: 'C4', duration: 0.5 },
      { note: 'D4', duration: 2 }
    ]
  },
  {
    id: 'titanic',
    title: 'Titanic (My Heart Will Go On)',
    category: 'Cine',
    bpm: 98,
    timeSignature: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'F4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'G4', duration: 1.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'F4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'A4', duration: 1.5 }, { note: 'A#4', duration: 0.5 },
      { note: 'A4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'F4', duration: 1 }, { note: 'G4', duration: 1 },
      { note: 'G4', duration: 1.5 }, { note: 'A4', duration: 0.5 },
      { note: 'G4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'F4', duration: 1 }, { note: 'E4', duration: 1 },
      { note: 'F4', duration: 2 }
    ]
  },
  {
    id: 'harry_potter',
    title: 'Harry Potter (Tema de Hedwig)',
    category: 'Cine',
    bpm: 108,
    timeSignature: 3,
    difficulty: 'Medio',
    notes: [
      { note: 'B4', duration: 1 },
      { note: 'E5', duration: 1.5 }, { note: 'G5', duration: 0.5 },
      { note: 'F#5', duration: 1 }, { note: 'E5', duration: 2 },
      { note: 'B5', duration: 1 }, { note: 'A5', duration: 2.5 },
      { note: 'F#5', duration: 2.5 },
      { note: 'E5', duration: 1.5 }, { note: 'G5', duration: 0.5 },
      { note: 'F#5', duration: 1 }, { note: 'D#5', duration: 2 },
      { note: 'F5', duration: 1 }, { note: 'B4', duration: 3 }
    ]
  },
  {
    id: 'el_padrino',
    title: 'El Padrino (Love Theme)',
    category: 'Cine',
    bpm: 92,
    timeSignature: 4,
    difficulty: 'Medio',
    notes: [
      { note: 'E4', duration: 1 }, { note: 'A4', duration: 1 },
      { note: 'C5', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'A4', duration: 1 }, { note: 'C5', duration: 1 },
      { note: 'A4', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'A4', duration: 1 }, { note: 'F4', duration: 1 },
      { note: 'G4', duration: 1 }, { note: 'E4', duration: 2 },
      { note: 'E4', duration: 1 }, { note: 'A4', duration: 1 },
      { note: 'C5', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'A4', duration: 1 }, { note: 'C5', duration: 1 },
      { note: 'A4', duration: 1 }, { note: 'B4', duration: 1 },
      { note: 'A4', duration: 1 }, { note: 'E4', duration: 1 },
      { note: 'D#4', duration: 1 }, { note: 'D4', duration: 2 }
    ]
  },
  {
    id: 'pantera_rosa',
    title: 'La Pantera Rosa',
    category: 'Cine',
    bpm: 110,
    timeSignature: 4,
    difficulty: 'Medio',
    notes: [
      { note: 'D#4', duration: 0.5 }, { note: 'E4', duration: 1.5 },
      { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 1.5 },
      { note: 'D#4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
      { note: 'F#4', duration: 0.5 }, { note: 'G4', duration: 0.5 },
      { note: 'C5', duration: 0.5 }, { note: 'B4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'G4', duration: 0.5 },
      { note: 'B4', duration: 0.5 }, { note: 'A#4', duration: 2 },
      { note: 'A4', duration: 0.5 }, { note: 'G4', duration: 0.5 },
      { note: 'E4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
      { note: 'E4', duration: 2 }
    ]
  },

  // --- PROGRESIONES CLÁSICAS Y ÉPICAS (CONCORDANCIA CON RUNNER Y SIMÓN) ---
  {
    id: 'gruta_rey_montana',
    title: 'En la Gruta del Rey de la Montaña (Grieg) 🤚✋',
    category: 'Clásica (2 Manos)',
    bpm: 104,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      { duration: 0.5, hand: 'both', note: 'A4', notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'C5', notes: [{ note: 'E3', hand: 'left' }, { note: 'C5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'D5', notes: [{ note: 'D5', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'E5', notes: [{ note: 'A2', hand: 'left' }, { note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'C5', notes: [{ note: 'C5', hand: 'right' }] },
      { duration: 1, hand: 'both', note: 'E5', notes: [{ note: 'E3', hand: 'left' }, { note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'D#5', notes: [{ note: 'B2', hand: 'left' }, { note: 'D#5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 1, hand: 'both', note: 'D#5', notes: [{ note: 'E3', hand: 'left' }, { note: 'D#5', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'D5', notes: [{ note: 'A#2', hand: 'left' }, { note: 'D5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'A#4', notes: [{ note: 'A#4', hand: 'right' }] },
      { duration: 1, hand: 'both', note: 'D5', notes: [{ note: 'F3', hand: 'left' }, { note: 'D5', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'A4', notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'C5', notes: [{ note: 'E3', hand: 'left' }, { note: 'C5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'D5', notes: [{ note: 'D5', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'E5', notes: [{ note: 'A2', hand: 'left' }, { note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'C5', notes: [{ note: 'C5', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'E5', notes: [{ note: 'E3', hand: 'left' }, { note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'A5', notes: [{ note: 'A5', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'G5', notes: [{ note: 'C3', hand: 'left' }, { note: 'G5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 0.5, hand: 'both', note: 'C5', notes: [{ note: 'G2', hand: 'left' }, { note: 'C5', hand: 'right' }] },
      { duration: 0.5, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 2, hand: 'both', note: 'G5', notes: [{ note: 'C3', hand: 'left' }, { note: 'G5', hand: 'right' }] }
    ]
  },
  {
    id: 'progresion_epica',
    title: 'Progresión Épica (Am - F - C - G) 🤚✋',
    category: 'Popular',
    bpm: 100,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      // La menor
      { duration: 1, hand: 'both', note: 'A4', notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'C5', notes: [{ note: 'C5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'A5', notes: [{ note: 'A5', hand: 'right' }] },
      // Fa Mayor
      { duration: 1, hand: 'both', note: 'F4', notes: [{ note: 'F2', hand: 'left' }, { note: 'F4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'A4', notes: [{ note: 'A4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'C5', notes: [{ note: 'C5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'F5', notes: [{ note: 'F5', hand: 'right' }] },
      // Do Mayor
      { duration: 1, hand: 'both', note: 'G4', notes: [{ note: 'C3', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'C5', notes: [{ note: 'C5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'E5', notes: [{ note: 'E5', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'G5', notes: [{ note: 'G5', hand: 'right' }] },
      // Sol Mayor
      { duration: 1, hand: 'both', note: 'G4', notes: [{ note: 'G2', hand: 'left' }, { note: 'G4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'B4', notes: [{ note: 'B4', hand: 'right' }] },
      { duration: 1, hand: 'right', note: 'D5', notes: [{ note: 'D5', hand: 'right' }] },
      { duration: 2, hand: 'both', note: 'A4', notes: [{ note: 'A2', hand: 'left' }, { note: 'A4', hand: 'right' }, { note: 'C5', hand: 'right' }, { note: 'E5', hand: 'right' }] }
    ]
  },

  // --- ESCALAS BÁSICAS ---
  {
    id: 'escala_do_mayor',
    title: 'Escala de Do Mayor (1 Octava)',
    category: 'Escalas',
    bpm: 92,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'C4', duration: 1, hand: 'right', finger: 1 }, { note: 'D4', duration: 1, hand: 'right', finger: 2 },
      { note: 'E4', duration: 1, hand: 'right', finger: 3 }, { note: 'F4', duration: 1, hand: 'right', finger: 1 },
      { note: 'G4', duration: 1, hand: 'right', finger: 2 }, { note: 'A4', duration: 1, hand: 'right', finger: 3 },
      { note: 'B4', duration: 1, hand: 'right', finger: 4 }, { note: 'C5', duration: 2, hand: 'right', finger: 5 },
      { note: 'B4', duration: 1, hand: 'right', finger: 4 }, { note: 'A4', duration: 1, hand: 'right', finger: 3 },
      { note: 'G4', duration: 1, hand: 'right', finger: 2 }, { note: 'F4', duration: 1, hand: 'right', finger: 1 },
      { note: 'E4', duration: 1, hand: 'right', finger: 3 }, { note: 'D4', duration: 1, hand: 'right', finger: 2 },
      { note: 'C4', duration: 2, hand: 'right', finger: 1 }
    ]
  },
  {
    id: 'escala_sol_mayor',
    title: 'Escala de Sol Mayor (con Fa♯)',
    category: 'Escalas',
    bpm: 92,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'G4', duration: 1, hand: 'right', finger: 1 }, { note: 'A4', duration: 1, hand: 'right', finger: 2 },
      { note: 'B4', duration: 1, hand: 'right', finger: 3 }, { note: 'C5', duration: 1, hand: 'right', finger: 1 },
      { note: 'D5', duration: 1, hand: 'right', finger: 2 }, { note: 'E5', duration: 1, hand: 'right', finger: 3 },
      { note: 'F#5', duration: 1, hand: 'right', finger: 4 }, { note: 'G5', duration: 2, hand: 'right', finger: 5 },
      { note: 'F#5', duration: 1, hand: 'right', finger: 4 }, { note: 'E5', duration: 1, hand: 'right', finger: 3 },
      { note: 'D5', duration: 1, hand: 'right', finger: 2 }, { note: 'C5', duration: 1, hand: 'right', finger: 1 },
      { note: 'B4', duration: 1, hand: 'right', finger: 3 }, { note: 'A4', duration: 1, hand: 'right', finger: 2 },
      { note: 'G4', duration: 2, hand: 'right', finger: 1 }
    ]
  },
  {
    id: 'escala_re_mayor',
    title: 'Escala de Re Mayor (Fa♯, Do♯)',
    category: 'Escalas',
    bpm: 92,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      { note: 'D4', duration: 1, hand: 'right', finger: 1 }, { note: 'E4', duration: 1, hand: 'right', finger: 2 },
      { note: 'F#4', duration: 1, hand: 'right', finger: 3 }, { note: 'G4', duration: 1, hand: 'right', finger: 1 },
      { note: 'A4', duration: 1, hand: 'right', finger: 2 }, { note: 'B4', duration: 1, hand: 'right', finger: 3 },
      { note: 'C#5', duration: 1, hand: 'right', finger: 4 }, { note: 'D5', duration: 2, hand: 'right', finger: 5 },
      { note: 'C#5', duration: 1, hand: 'right', finger: 4 }, { note: 'B4', duration: 1, hand: 'right', finger: 3 },
      { note: 'A4', duration: 1, hand: 'right', finger: 2 }, { note: 'G4', duration: 1, hand: 'right', finger: 1 },
      { note: 'F#4', duration: 1, hand: 'right', finger: 3 }, { note: 'E4', duration: 1, hand: 'right', finger: 2 },
      { note: 'D4', duration: 2, hand: 'right', finger: 1 }
    ]
  },
  {
    id: 'escala_fa_mayor',
    title: 'Escala de Fa Mayor (Si♭ / La♯)',
    category: 'Escalas',
    bpm: 92,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Medio',
    notes: [
      { note: 'F4', duration: 1, hand: 'right', finger: 1 }, { note: 'G4', duration: 1, hand: 'right', finger: 2 },
      { note: 'A4', duration: 1, hand: 'right', finger: 3 }, { note: 'A#4', duration: 1, hand: 'right', finger: 4 },
      { note: 'C5', duration: 1, hand: 'right', finger: 1 }, { note: 'D5', duration: 1, hand: 'right', finger: 2 },
      { note: 'E5', duration: 1, hand: 'right', finger: 3 }, { note: 'F5', duration: 2, hand: 'right', finger: 4 },
      { note: 'E5', duration: 1, hand: 'right', finger: 3 }, { note: 'D5', duration: 1, hand: 'right', finger: 2 },
      { note: 'C5', duration: 1, hand: 'right', finger: 1 }, { note: 'A#4', duration: 1, hand: 'right', finger: 4 },
      { note: 'A4', duration: 1, hand: 'right', finger: 3 }, { note: 'G4', duration: 1, hand: 'right', finger: 2 },
      { note: 'F4', duration: 2, hand: 'right', finger: 1 }
    ]
  },
  {
    id: 'escala_la_menor',
    title: 'Escala de La Menor (Natural)',
    category: 'Escalas',
    bpm: 92,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'A4', duration: 1, hand: 'right', finger: 1 }, { note: 'B4', duration: 1, hand: 'right', finger: 2 },
      { note: 'C5', duration: 1, hand: 'right', finger: 3 }, { note: 'D5', duration: 1, hand: 'right', finger: 1 },
      { note: 'E5', duration: 1, hand: 'right', finger: 2 }, { note: 'F5', duration: 1, hand: 'right', finger: 3 },
      { note: 'G5', duration: 1, hand: 'right', finger: 4 }, { note: 'A5', duration: 2, hand: 'right', finger: 5 },
      { note: 'G5', duration: 1, hand: 'right', finger: 4 }, { note: 'F5', duration: 1, hand: 'right', finger: 3 },
      { note: 'E5', duration: 1, hand: 'right', finger: 2 }, { note: 'D5', duration: 1, hand: 'right', finger: 1 },
      { note: 'C5', duration: 1, hand: 'right', finger: 3 }, { note: 'B4', duration: 1, hand: 'right', finger: 2 },
      { note: 'A4', duration: 2, hand: 'right', finger: 1 }
    ]
  },
  {
    id: 'escala_pentatonica_do',
    title: 'Escala Pentatónica de Do (Improvisación)',
    category: 'Escalas',
    bpm: 100,
    timeSignature: 4,
    timeSignatureDenom: 4,
    difficulty: 'Fácil',
    notes: [
      { note: 'C4', duration: 1, hand: 'right', finger: 1 }, { note: 'D4', duration: 1, hand: 'right', finger: 2 },
      { note: 'E4', duration: 1, hand: 'right', finger: 3 }, { note: 'G4', duration: 1, hand: 'right', finger: 4 },
      { note: 'A4', duration: 1, hand: 'right', finger: 5 }, { note: 'C5', duration: 2, hand: 'right', finger: 5 },
      { note: 'A4', duration: 1, hand: 'right', finger: 4 }, { note: 'G4', duration: 1, hand: 'right', finger: 3 },
      { note: 'E4', duration: 1, hand: 'right', finger: 2 }, { note: 'D4', duration: 1, hand: 'right', finger: 1 },
      { note: 'C4', duration: 2, hand: 'right', finger: 1 }
    ]
  }
];
