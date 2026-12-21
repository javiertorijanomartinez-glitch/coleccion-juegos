/**
 * SongManager.js
 * Gestión integral de canciones: biblioteca predefinida, canciones importadas
 * (JSON o MIDI), almacenamiento local y grabadora de interpretaciones.
 */

import { SONG_LIBRARY } from './songLibrary.js';
import { WARMUP_EXERCISES } from './WarmupExercises.js';
import { MidiParser } from './MidiParser.js';
import { assignFingeringToSteps } from '../core/FingerColors.js';

const STORAGE_KEY = 'piano_movil_custom_songs';
const PROGRESS_STORAGE_KEY = 'piano_movil_song_progress';

export class SongManager {
  constructor() {
    this.library = [...SONG_LIBRARY];
    this.warmups = [...WARMUP_EXERCISES];
    this.customSongs = this._loadCustomSongs();
    this.songProgress = this._loadSongProgress();
    this.currentSongId = this.library[0].id;

    // Estado del grabador
    this.isRecording = false;
    this.recordedEvents = [];
    this.recordStartTime = 0;
  }

  _normalizeSong(song) {
    if (!song) return song;
    if (song._normalized) return song;

    if (Array.isArray(song.notes)) {
      song.notes = song.notes.map(item => {
        if (typeof item === 'string') {
          return {
            note: item,
            hand: 'right',
            duration: 1,
            notes: [{ note: item, hand: 'right', duration: 1 }]
          };
        }
        if (Array.isArray(item.notes) && item.notes.length > 0) {
          const hasLeft = item.notes.some(n => n.hand === 'left');
          const hasRight = item.notes.some(n => n.hand === 'right');
          const hand = item.hand || ((hasLeft && hasRight) ? 'both' : (hasLeft ? 'left' : 'right'));
          const primaryNote = item.note || item.notes[item.notes.length - 1].note;
          return {
            ...item,
            note: primaryNote,
            hand: hand,
            duration: item.duration || 1,
            notes: item.notes.map(n => ({
              note: n.note,
              hand: n.hand || (n.note && parseInt(n.note.slice(-1)) < 4 ? 'left' : 'right'),
              duration: n.duration || item.duration || 1
            }))
          };
        }
        const hand = item.hand || (item.note && parseInt(item.note.slice(-1)) < 4 ? 'left' : 'right');
        return {
          ...item,
          note: item.note,
          hand: hand,
          duration: item.duration || 1,
          notes: [{ note: item.note, hand: hand, duration: item.duration || 1, finger: item.finger }]
        };
      });
      assignFingeringToSteps(song.notes);
      // Precalcular posición acumulada en beats para dibujar barras de compás exactas
      let beatAcc = 0;
      song.notes.forEach(step => {
        step.beatStart = beatAcc;
        beatAcc += (step.duration || 1);
      });
    }
    song._normalized = true;
    return song;
  }

  getAllSongs() {
    return [...this.library, ...this.customSongs];
  }

  getWarmupExercises() {
    return this.warmups.map(w => this._normalizeSong(w));
  }

  getCurrentSong() {
    const all = [...this.library, ...this.customSongs, ...this.warmups];
    const song = all.find(s => s.id === this.currentSongId) || this.library[0];
    return this._normalizeSong(song);
  }

  selectSong(id) {
    const all = [...this.library, ...this.customSongs, ...this.warmups];
    const song = all.find(s => s.id === id);
    if (song) {
      this.currentSongId = id;
      return this._normalizeSong(song);
    }
    return null;
  }

  _loadCustomSongs() {
    try {
      if (typeof localStorage === 'undefined') return [];
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn('Error leyendo canciones locales:', e);
      return [];
    }
  }

  _saveCustomSongs() {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.customSongs));
    } catch (e) {
      console.warn('Error guardando canciones locales:', e);
    }
  }

  _loadSongProgress() {
    try {
      if (typeof localStorage === 'undefined') return {};
      const data = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  }

  _saveSongProgress() {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(this.songProgress));
    } catch (e) {
      console.warn('Error guardando progreso de canciones:', e);
    }
  }

  getSongProgress(songId) {
    return this.songProgress[songId] || { stars: 0, bestScore: 0, bestAccuracy: 0, completedCount: 0, favorite: false };
  }

  recordSongCompletion(songId, score, accuracy) {
    if (!songId) return { stars: 1, bestScore: score, bestAccuracy: accuracy };
    const prev = this.getSongProgress(songId);
    const stars = accuracy >= 92 ? 3 : (accuracy >= 75 ? 2 : 1);
    const updated = {
      stars: Math.max(prev.stars || 0, stars),
      bestScore: Math.max(prev.bestScore || 0, score || 0),
      bestAccuracy: Math.max(prev.bestAccuracy || 0, accuracy || 0),
      completedCount: (prev.completedCount || 0) + 1,
      favorite: Boolean(prev.favorite)
    };
    this.songProgress[songId] = updated;
    this._saveSongProgress();
    return { ...updated, earnedStars: stars };
  }

  toggleFavorite(songId) {
    if (!songId) return false;
    const prev = this.getSongProgress(songId);
    const nextFav = !prev.favorite;
    this.songProgress[songId] = { ...prev, favorite: nextFav };
    this._saveSongProgress();
    return nextFav;
  }

  /**
   * Importa una canción desde archivo JSON.
   */
  async loadFromJsonFile(file) {
    const text = await file.text();
    const songData = JSON.parse(text);

    if (!songData.title || !Array.isArray(songData.notes) || songData.notes.length === 0) {
      throw new Error('Formato JSON inválido. Debe contener "title" y lista de "notes".');
    }

    const newSong = {
      id: 'custom_' + Date.now(),
      title: songData.title,
      bpm: songData.bpm || 100,
      timeSignature: songData.timeSignature || 4,
      timeSignatureDenom: songData.timeSignatureDenom || 4,
      difficulty: songData.difficulty || 'Personalizada',
      notes: songData.notes
    };

    this.customSongs.push(newSong);
    this._saveCustomSongs();
    this.currentSongId = newSong.id;
    return newSong;
  }

  /**
   * Importa una canción desde archivo MIDI (.mid).
   */
  async loadFromMidiFile(file) {
    const buffer = await file.arrayBuffer();
    const newSong = MidiParser.parse(buffer, file.name);

    this.customSongs.push(newSong);
    this._saveCustomSongs();
    this.currentSongId = newSong.id;
    return newSong;
  }

  /**
   * Carga una canción desde un buffer MIDI descargado de internet.
   */
  loadFromOnlineBuffer(buffer, songTitle) {
    const parsedSong = MidiParser.parse(buffer, songTitle || 'Canción Online');
    parsedSong.category = 'Online (BitMidi)';

    const existingIndex = this.customSongs.findIndex(s => s.title === parsedSong.title);
    if (existingIndex !== -1) {
      this.customSongs[existingIndex] = parsedSong;
    } else {
      this.customSongs.push(parsedSong);
    }

    this._saveCustomSongs();
    this.currentSongId = parsedSong.id;
    return parsedSong;
  }

  /**
   * Importa desde texto con secuencia de notas (ej: "C4 D4 E4 C4 | E4 F4 G4")
   */
  importFromText(title, textNoteString, bpm = 100) {
    const rawTokens = textNoteString.replace(/\|/g, ' ').trim().split(/\s+/);
    const validNotes = [];

    const noteRegex = /^[A-Ga-g][#b]?[2-6]$/;

    for (const token of rawTokens) {
      const upper = token.toUpperCase();
      if (noteRegex.test(upper)) {
        validNotes.push({ note: upper, duration: 1 });
      }
    }

    if (validNotes.length === 0) {
      throw new Error('No se detectaron notas válidas en el texto. Usa formato ej: C4 D4 E4 G4');
    }

    const newSong = {
      id: 'custom_' + Date.now(),
      title: title || 'Melodía Escrita',
      bpm: bpm || 100,
      timeSignature: 4,
      difficulty: 'Personalizada',
      notes: validNotes
    };

    this.customSongs.push(newSong);
    this._saveCustomSongs();
    this.currentSongId = newSong.id;
    return newSong;
  }

  deleteCustomSong(id) {
    this.customSongs = this.customSongs.filter(s => s.id !== id);
    this._saveCustomSongs();
    if (this.currentSongId === id) {
      this.currentSongId = this.library[0].id;
    }
  }

  // --- MÓDULO DE GRABACIÓN ---

  startRecording() {
    this.isRecording = true;
    this.recordedEvents = [];
    this.recordStartTime = performance.now();
  }

  cancelRecording() {
    this.isRecording = false;
    this.recordedEvents = [];
  }

  getRecordedCount() {
    return this.recordedEvents ? this.recordedEvents.length : 0;
  }

  recordNoteEvent(noteName) {
    if (!this.isRecording) return;
    const time = performance.now() - this.recordStartTime;
    this.recordedEvents.push({ note: noteName, time });
  }

  stopRecording(songTitle = 'Mi Grabación') {
    if (!this.isRecording) return null;
    this.isRecording = false;

    if (this.recordedEvents.length === 0) return null;

    // Calcular duraciones aproximadas en beats asumiendo 100 BPM (600ms por beat)
    const msPerBeat = 600;
    const formattedNotes = [];

    for (let i = 0; i < this.recordedEvents.length; i++) {
      const current = this.recordedEvents[i];
      const nextTime = i < this.recordedEvents.length - 1
        ? this.recordedEvents[i + 1].time
        : current.time + 600;

      const durationMs = Math.max(200, nextTime - current.time);
      let durationBeats = Math.round((durationMs / msPerBeat) * 2) / 2;
      durationBeats = Math.max(0.5, Math.min(4, durationBeats));

      formattedNotes.push({
        note: current.note,
        duration: durationBeats
      });
    }

    const newSong = {
      id: 'custom_rec_' + Date.now(),
      title: songTitle,
      bpm: 100,
      timeSignature: 4,
      difficulty: 'Grabada',
      notes: formattedNotes
    };

    this.customSongs.push(newSong);
    this._saveCustomSongs();
    this.currentSongId = newSong.id;
    return newSong;
  }

  /**
   * Exporta la canción activa a un archivo descargable .json
   */
  exportCurrentSong() {
    const song = this.getCurrentSong();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(song, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${song.title.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }
}
