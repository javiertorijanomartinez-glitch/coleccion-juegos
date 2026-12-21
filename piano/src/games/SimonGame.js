/**
 * SimonGame.js
 * Juego "Simón Musical": la app toca una secuencia creciente de notas
 * y el usuario debe repetirla (en modo Fácil con luces, o modo Pro solo de oído).
 * Soporta modo Aleatorio, Escalas clásicas (Do, Sol, La menor) y las 5 canciones progresivas.
 */

import { SIMON_PRESETS } from './RunnerTracks.js';

const SIMON_STORAGE_KEY = 'piano_movil_simon_best';
const SOLFEGE_MAP = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };

export class SimonGame {
  constructor({ container, pianoKeyboard, audioEngine, onExit }) {
    this.container = container;
    this.keyboard = pianoKeyboard;
    this.audio = audioEngine;
    this.onExit = onExit;

    this.isRunning = false;
    this.difficulty = 'easy'; // 'easy' (luces) | 'pro' (solo oído)
    this.preset = SIMON_PRESETS[0];
    this.sequence = [];
    this.playerIndex = 0;
    this.isPlayingSequence = false;
    this.timeouts = [];
    this.bestRound = this._loadBest();

    this._initDOM();
  }

  _loadBest() {
    try {
      return parseInt(localStorage.getItem(SIMON_STORAGE_KEY) || '0', 10) || 0;
    } catch (e) {
      return 0;
    }
  }

  _saveBest(round) {
    if (round > this.bestRound) {
      this.bestRound = round;
      try { localStorage.setItem(SIMON_STORAGE_KEY, String(round)); } catch (e) {}
    }
  }

  _initDOM() {
    const presetOptions = SIMON_PRESETS.map(p => `<option value="${p.id}">${p.label}</option>`).join('');
    this.container.innerHTML = `
      <div class="simon-panel">
        <div class="simon-header">
          <div class="simon-title">
            <span>🧠 Simón</span>
            <select id="simonPresetSelect" class="runner-select" title="Elegir escala o canción">${presetOptions}</select>
            <button id="btnSimonDiffToggle" class="simon-badge" style="cursor:pointer;">💡 Luces</button>
          </div>
          <div class="simon-stats">
            <span>Ronda: <strong id="simonRound">1</strong></span>
            <span>•</span>
            <span>Récord: <strong id="simonBest" style="color:var(--accent-gold);">${this.bestRound}</strong></span>
          </div>
          <div class="simon-actions">
            <button id="btnSimonReplaySeq" class="btn-pill" style="height:26px; font-size:0.72rem;">🔊 Repetir</button>
            <button id="btnSimonRestart" class="btn-pill" style="height:26px; font-size:0.72rem;">🔄 Nueva</button>
            <button id="btnSimonExit" class="btn-pill" style="height:26px; font-size:0.72rem; border-color:var(--accent-rose); color:var(--accent-rose);">✕ Salir</button>
          </div>
        </div>
        <div id="simonStatus" class="simon-status">👂 Escucha la secuencia...</div>
        <div id="simonDots" class="simon-dots"></div>
      </div>
    `;

    this.elPresetSelect = this.container.querySelector('#simonPresetSelect');
    this.elDiffBadge = this.container.querySelector('#btnSimonDiffToggle');
    this.elRound = this.container.querySelector('#simonRound');
    this.elBest = this.container.querySelector('#simonBest');
    this.elStatus = this.container.querySelector('#simonStatus');
    this.elDots = this.container.querySelector('#simonDots');

    this.elPresetSelect.addEventListener('change', () => {
      this.start(this.difficulty, this.elPresetSelect.value);
    });
    this.elDiffBadge.addEventListener('click', () => {
      this.difficulty = this.difficulty === 'easy' ? 'pro' : 'easy';
      this.start(this.difficulty, this.preset.id);
    });
    this.container.querySelector('#btnSimonReplaySeq').addEventListener('click', () => {
      if (this.isRunning && !this.isPlayingSequence) {
        this._playSequence();
      }
    });
    this.container.querySelector('#btnSimonRestart').addEventListener('click', () => {
      this.start(this.difficulty, this.preset.id);
    });
    this.container.querySelector('#btnSimonExit').addEventListener('click', () => {
      this.stop();
      if (this.onExit) this.onExit();
    });
  }

  start(difficulty = 'easy', presetId = null) {
    this.stop();
    this.isRunning = true;
    this.difficulty = difficulty;
    const defaultId = difficulty === 'pro' ? 'random_pro' : 'random_easy';
    const found = SIMON_PRESETS.find(p => p.id === (presetId || defaultId)) || SIMON_PRESETS[0];
    this.preset = found;
    this.elPresetSelect.value = found.id;

    this.sequence = [];
    this.playerIndex = 0;

    // Ajustar rango de octavas según las notas del preset seleccionado
    if (this.keyboard && !this.keyboard.is88KeysMode && this.keyboard.setOctaveRange) {
      const octs = found.notes.map(n => parseInt(n.slice(-1), 10)).filter(n => !isNaN(n));
      if (octs.length > 0) {
        this.keyboard.setOctaveRange(Math.min(...octs), Math.max(...octs));
      }
    }

    this.elDiffBadge.textContent = difficulty === 'pro' ? '🎧 Solo Oído' : '💡 Con Luces';
    this._nextRound();
  }

  stop() {
    this.isRunning = false;
    this.isPlayingSequence = false;
    this.timeouts.forEach(t => clearTimeout(t));
    this.timeouts = [];
    if (this.keyboard) this.keyboard.clearTargetKeys();
  }

  _nextRound() {
    if (!this.isRunning) return;

    if (this.preset.type === 'fixed') {
      const nextIdx = this.sequence.length;
      if (nextIdx >= this.preset.notes.length) {
        this._saveBest(this.sequence.length);
        this.elBest.textContent = this.bestRound;
        this.elStatus.textContent = `🎉 ¡Completaste "${this.preset.label}" de memoria (${this.sequence.length} notas)!`;
        this.elStatus.style.color = '#22c55e';
        this.isPlayingSequence = false;
        return;
      }
      this.sequence.push(this.preset.notes[nextIdx]);
    } else {
      const pool = this.preset.notes;
      const nextNote = pool[Math.floor(Math.random() * pool.length)];
      this.sequence.push(nextNote);
    }

    this.playerIndex = 0;
    const totalSuffix = this.preset.type === 'fixed' ? `/${this.preset.notes.length}` : '';
    this.elRound.textContent = `${this.sequence.length}${totalSuffix}`;
    this.elBest.textContent = this.bestRound;
    this._renderDots();

    const t = setTimeout(() => this._playSequence(), 500);
    this.timeouts.push(t);
  }

  _playSequence() {
    if (!this.isRunning) return;
    this.isPlayingSequence = true;
    this.playerIndex = 0;
    this.elStatus.textContent = '👂 Escucha con atención...';
    this.elStatus.style.color = 'var(--accent-cyan)';
    if (this.keyboard) this.keyboard.clearTargetKeys();

    const stepMs = 560;
    this.sequence.forEach((note, idx) => {
      const t1 = setTimeout(() => {
        if (!this.isRunning) return;
        this.audio.playNote(note, 0.85);
        if (this.difficulty === 'easy' && this.keyboard) {
          this.keyboard.pressVisualKey(note);
        }
        this._highlightDot(idx);
      }, idx * stepMs);

      const t2 = setTimeout(() => {
        this.audio.stopNote(note);
        if (this.keyboard) this.keyboard.releaseVisualKey(note);
      }, idx * stepMs + 380);

      this.timeouts.push(t1, t2);
    });

    const tDone = setTimeout(() => {
      if (!this.isRunning) return;
      this.isPlayingSequence = false;
      this.elStatus.textContent = `🎹 ¡Tu turno! Repite ${this.sequence.length} nota${this.sequence.length > 1 ? 's' : ''}`;
      this.elStatus.style.color = 'var(--accent-gold)';
      this._renderDots();
    }, this.sequence.length * stepMs + 140);
    this.timeouts.push(tDone);
  }

  handleNoteDown(noteName, options = {}) {
    if (!this.isRunning || this.isPlayingSequence) return;
    if (!options.silentAudio) {
      this.audio.playNote(noteName, options.velocity || 0.9);
    }

    const expected = this.sequence[this.playerIndex];
    if (noteName === expected) {
      this.playerIndex++;
      this._renderDots();

      if (this.playerIndex >= this.sequence.length) {
        this._saveBest(this.sequence.length);
        this.elBest.textContent = this.bestRound;
        this.elStatus.textContent = '✅ ¡Perfecto! Siguiente nota...';
        this.elStatus.style.color = '#22c55e';
        this.isPlayingSequence = true;
        const t = setTimeout(() => this._nextRound(), 800);
        this.timeouts.push(t);
      }
    } else {
      const expectedLbl = this._formatNote(expected);
      this.elStatus.textContent = `💥 ¡Ups! Era ${expectedLbl}. Llegaste a ${this.sequence.length}. Pulsa 🔊 Repetir o 🔄 Nueva.`;
      this.elStatus.style.color = 'var(--accent-rose)';
      this.playerIndex = 0;
      this._renderDots();
    }
  }

  handleNoteUp(noteName) {
    this.audio.stopNote(noteName);
  }

  _formatNote(noteName) {
    const m = noteName && noteName.match(/^([A-G])(#?)([0-8])$/);
    if (!m) return noteName;
    return `${SOLFEGE_MAP[m[1]] || m[1]}${m[2] ? '♯' : ''}${m[3]}`;
  }

  _renderDots() {
    this.elDots.innerHTML = this.sequence.map((_, idx) => {
      const done = idx < this.playerIndex;
      return `<span class="simon-dot${done ? ' done' : ''}" data-idx="${idx}">${idx + 1}</span>`;
    }).join('');
  }

  _highlightDot(activeIdx) {
    this.elDots.querySelectorAll('.simon-dot').forEach((d, idx) => {
      d.classList.toggle('playing', idx === activeIdx);
    });
  }
}
