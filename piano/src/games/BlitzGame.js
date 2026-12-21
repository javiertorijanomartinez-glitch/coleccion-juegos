/**
 * BlitzGame.js
 * Juego "Blitz de Lectura (60s)" (Sight-Reading Blitz):
 * Muestra notas en el Gran Pentagrama (Clave de Sol, Clave de Fa o Ambas)
 * sin luces en el teclado ni nombres, para entrenar lectura rápida real.
 * Compatible con teclado táctil, PC, MIDI externo y Micrófono acústico.
 */

const BLITZ_BEST_KEY = 'piano_movil_blitz_best';
const SOLFEGE_MAP = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
const DIATONIC_OFFSETS = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };

const TREBLE_NATURALS = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5'];
const TREBLE_SHARPS = ['C#4', 'D#4', 'F#4', 'G#4', 'A#4', 'C#5', 'D#5', 'F#5'];
const BASS_NATURALS = ['G2', 'A2', 'B2', 'C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4'];
const BASS_SHARPS = ['G#2', 'A#2', 'C#3', 'D#3', 'F#3', 'G#3', 'A#3'];

export class BlitzGame {
  constructor({ container, pianoKeyboard, audioEngine, onExit }) {
    this.container = container;
    this.keyboard = pianoKeyboard;
    this.audio = audioEngine;
    this.onExit = onExit;

    this.isRunning = false;
    this.clefMode = 'treble'; // 'treble' | 'bass' | 'both'
    this.includeSharps = false;
    this.notationType = 'solfege';

    this.timeLeft = 60;
    this.timerId = null;
    this.currentNote = null;
    this.hits = 0;
    this.mistakes = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.bestScore = this._loadBest();
    this.status = 'playing'; // 'playing' | 'finished'

    this._initDOM();
  }

  _loadBest() {
    try {
      return parseInt(localStorage.getItem(BLITZ_BEST_KEY) || '0', 10) || 0;
    } catch (e) {
      return 0;
    }
  }

  _saveBest(score) {
    if (score > this.bestScore) {
      this.bestScore = score;
      try { localStorage.setItem(BLITZ_BEST_KEY, String(score)); } catch (e) {}
    }
  }

  _initDOM() {
    this.container.innerHTML = `
      <div class="blitz-panel">
        <div class="blitz-hud">
          <div class="blitz-hud-left">
            <span class="blitz-title">🎯 Blitz 60s</span>
            <select id="blitzClefSelect" class="runner-select" title="Elegir clave">
              <option value="treble">🎼 Clave de Sol</option>
              <option value="bass">𝄢 Clave de Fa</option>
              <option value="both">🤚✋ Ambas Claves</option>
            </select>
            <button id="btnBlitzSharps" class="btn-pill" style="height:24px; padding:0 8px; font-size:0.7rem;">♯ Naturales</button>
          </div>
          <div class="blitz-hud-right">
            <span id="blitzTimer" class="blitz-timer">⏱️ 60s</span>
            <span class="invaders-stat">✅ <strong id="blitzHits">0</strong></span>
            <span class="invaders-stat">🔥 <strong id="blitzStreak">0</strong></span>
            <span class="invaders-stat">🏆 <strong id="blitzBest" style="color:var(--accent-gold);">${this.bestScore}</strong></span>
            <button id="btnBlitzRestart" class="btn-pill" style="height:24px; padding:0 8px; font-size:0.7rem;">🔄</button>
            <button id="btnBlitzExit" class="btn-pill" style="height:24px; padding:0 8px; font-size:0.7rem; border-color:var(--accent-rose); color:var(--accent-rose);">✕ Salir</button>
          </div>
        </div>

        <div class="blitz-stage">
          <svg id="blitzStaffSvg" viewBox="0 0 600 176" preserveAspectRatio="xMidYMid meet" class="blitz-svg"></svg>
          <div id="blitzFeedback" class="blitz-feedback"></div>
        </div>

        <div id="blitzEndOverlay" class="invaders-end-overlay hidden">
          <div class="invaders-end-title">🎯 ¡Tiempo terminado!</div>
          <div id="blitzEndStats" class="invaders-end-stats"></div>
          <div style="display:flex; gap:8px; justify-content:center; margin-top:10px;">
            <button id="btnBlitzPlayAgain" class="btn-pill" style="background:var(--accent-cyan); color:#0f172a; font-weight:700;">🔄 Jugar otros 60s</button>
            <button id="btnBlitzEndExit" class="btn-pill">Salir</button>
          </div>
        </div>
      </div>
    `;

    this.elClef = this.container.querySelector('#blitzClefSelect');
    this.elSharps = this.container.querySelector('#btnBlitzSharps');
    this.elTimer = this.container.querySelector('#blitzTimer');
    this.elHits = this.container.querySelector('#blitzHits');
    this.elStreak = this.container.querySelector('#blitzStreak');
    this.elBest = this.container.querySelector('#blitzBest');
    this.elSvg = this.container.querySelector('#blitzStaffSvg');
    this.elFeedback = this.container.querySelector('#blitzFeedback');
    this.elEndOverlay = this.container.querySelector('#blitzEndOverlay');
    this.elEndStats = this.container.querySelector('#blitzEndStats');

    this.elClef.addEventListener('change', () => {
      this.start(this.elClef.value, this.includeSharps);
    });
    this.elSharps.addEventListener('click', () => {
      this.includeSharps = !this.includeSharps;
      this.start(this.clefMode, this.includeSharps);
    });
    this.container.querySelector('#btnBlitzRestart').addEventListener('click', () => {
      this.start(this.clefMode, this.includeSharps);
    });
    this.container.querySelector('#btnBlitzPlayAgain').addEventListener('click', () => {
      this.start(this.clefMode, this.includeSharps);
    });
    this.container.querySelector('#btnBlitzExit').addEventListener('click', () => {
      this.stop();
      if (this.onExit) this.onExit();
    });
    this.container.querySelector('#btnBlitzEndExit').addEventListener('click', () => {
      this.stop();
      if (this.onExit) this.onExit();
    });
  }

  setNotation(type) {
    this.notationType = type === 'none' ? 'solfege' : type;
  }

  start(clefMode = 'treble', includeSharps = false) {
    this.stop();
    this.isRunning = true;
    this.status = 'playing';
    this.clefMode = clefMode;
    this.includeSharps = includeSharps;
    this.elClef.value = clefMode;
    this.elSharps.textContent = includeSharps ? '♯ + Sostenidos' : '♯ Naturales';
    this.elSharps.classList.toggle('active', includeSharps);

    this.timeLeft = 60;
    this.hits = 0;
    this.mistakes = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.elEndOverlay.classList.add('hidden');
    this.elFeedback.textContent = '';

    // Ajustar teclado según la clave elegida y apagar luces guía (lectura real)
    if (this.keyboard) {
      this.keyboard.clearTargetKeys();
      if (!this.keyboard.is88KeysMode && this.keyboard.setOctaveRange) {
        if (clefMode === 'treble') this.keyboard.setOctaveRange(4, 5);
        else if (clefMode === 'bass') this.keyboard.setOctaveRange(2, 4);
        else this.keyboard.setOctaveRange(2, 5);
      }
    }

    this._nextNote();
    this._updateHud();

    this.timerId = setInterval(() => {
      if (!this.isRunning || this.status !== 'playing') return;
      this.timeLeft--;
      this._updateHud();
      if (this.timeLeft <= 0) {
        this._finish();
      }
    }, 1000);
  }

  stop() {
    this.isRunning = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.keyboard) this.keyboard.clearTargetKeys();
  }

  _getPool() {
    let pool = [];
    if (this.clefMode === 'treble' || this.clefMode === 'both') {
      pool = pool.concat(TREBLE_NATURALS);
      if (this.includeSharps) pool = pool.concat(TREBLE_SHARPS);
    }
    if (this.clefMode === 'bass' || this.clefMode === 'both') {
      pool = pool.concat(BASS_NATURALS);
      if (this.includeSharps) pool = pool.concat(BASS_SHARPS);
    }
    return [...new Set(pool)];
  }

  _nextNote() {
    const pool = this._getPool();
    let candidate = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && candidate === this.currentNote) {
      candidate = pool[(pool.indexOf(candidate) + 1) % pool.length];
    }
    this.currentNote = candidate;
    this._renderStaff('neutral');
  }

  handleNoteDown(noteName, options = {}) {
    if (!this.isRunning || this.status !== 'playing') return;
    if (!options.silentAudio) {
      this.audio.playNote(noteName, options.velocity || 0.9);
    }

    if (noteName === this.currentNote) {
      this.hits++;
      this.streak++;
      if (this.streak > this.maxStreak) this.maxStreak = this.streak;
      this._saveBest(this.hits);
      this._showFeedback(`✅ ${this._formatNote(noteName)}`, '#22c55e');
      this._renderStaff('hit');
      this._updateHud();
      setTimeout(() => {
        if (this.isRunning && this.status === 'playing') {
          this._nextNote();
        }
      }, 140);
    } else {
      this.mistakes++;
      this.streak = 0;
      this._showFeedback(`❌ Tocaste ${this._formatNote(noteName)} • Era ${this._formatNote(this.currentNote)}`, '#f43f5e');
      this._renderStaff('miss');
      this._updateHud();
    }
  }

  handleNoteUp(noteName) {
    this.audio.stopNote(noteName);
  }

  _showFeedback(text, color) {
    this.elFeedback.textContent = text;
    this.elFeedback.style.color = color;
  }

  _finish() {
    this.status = 'finished';
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this._saveBest(this.hits);
    const total = this.hits + this.mistakes;
    const acc = total > 0 ? Math.round((this.hits / total) * 100) : 0;
    this.elBest.textContent = this.bestScore;
    this.elEndStats.textContent = `✅ ${this.hits} notas en 60s • Precisión: ${acc}% • Racha máx.: ${this.maxStreak} 🔥 • Récord: ${this.bestScore}`;
    this.elEndOverlay.classList.remove('hidden');
  }

  _updateHud() {
    this.elTimer.textContent = `⏱️ ${this.timeLeft}s`;
    this.elTimer.style.color = this.timeLeft <= 10 ? '#f43f5e' : 'var(--accent-cyan)';
    this.elHits.textContent = this.hits;
    this.elStreak.textContent = this.streak;
    this.elBest.textContent = this.bestScore;
  }

  _formatNote(noteName) {
    if (!noteName) return '';
    if (this.notationType === 'anglo') return noteName;
    const m = noteName.match(/^([A-G])(#?)([0-8])$/);
    if (!m) return noteName;
    return `${SOLFEGE_MAP[m[1]] || m[1]}${m[2] ? '♯' : ''}${m[3]}`;
  }

  _renderStaff(state = 'neutral') {
    const trebleTop = 28;
    const lineGap = 11;
    const stepSize = 5.5;
    const c4Y = 83;
    const bassTop = 94;

    const trebleLines = [0, 1, 2, 3, 4].map(i => `<line x1="60" y1="${trebleTop + i * lineGap}" x2="540" y2="${trebleTop + i * lineGap}" stroke="#64748b" stroke-width="1.4" />`).join('');
    const bassLines = [0, 1, 2, 3, 4].map(i => `<line x1="60" y1="${bassTop + i * lineGap}" x2="540" y2="${bassTop + i * lineGap}" stroke="#64748b" stroke-width="1.4" />`).join('');

    let noteHtml = '';
    if (this.currentNote) {
      const m = this.currentNote.match(/^([A-G])(#?)([0-8])$/);
      if (m) {
        const base = m[1];
        const isSharp = m[2] === '#';
        const oct = parseInt(m[3], 10);
        const step = (oct - 4) * 7 + DIATONIC_OFFSETS[base];
        const y = c4Y - step * stepSize;
        const x = 310;

        const color = state === 'hit' ? '#22c55e' : (state === 'miss' ? '#f43f5e' : '#fbbf24');
        const ledgers = [];
        if (step === 0) ledgers.push(c4Y);
        if (step >= 12) {
          for (let ly = trebleTop - lineGap; ly >= y - 1; ly -= lineGap) ledgers.push(ly);
        }
        if (step <= -14) {
          for (let ly = bassTop + 4 * lineGap + lineGap; ly <= y + 1; ly += lineGap) ledgers.push(ly);
        }

        const ledgerHtml = ledgers.map(ly => `<line x1="${x - 20}" y1="${ly}" x2="${x + 20}" y2="${ly}" stroke="${color}" stroke-width="2" />`).join('');
        const sharpHtml = isSharp ? `<text x="${x - 24}" y="${y + 6}" fill="${color}" font-size="20" font-weight="800">♯</text>` : '';
        const stemUp = step < 0 ? y >= 116 : y >= 50;
        const stemX = stemUp ? x + 9.5 : x - 9.5;
        const stemY2 = stemUp ? y - 32 : y + 32;

        noteHtml = `
          ${ledgerHtml}
          ${sharpHtml}
          <ellipse cx="${x}" cy="${y}" rx="11" ry="7.8" transform="rotate(-20, ${x}, ${y})" fill="${color}" />
          <line x1="${stemX}" y1="${y}" x2="${stemX}" y2="${stemY2}" stroke="${color}" stroke-width="2.5" />
        `;
      }
    }

    this.elSvg.innerHTML = `
      <rect x="0" y="0" width="600" height="176" rx="12" fill="rgba(15, 23, 42, 0.75)" />
      <line x1="60" y1="${trebleTop}" x2="60" y2="${bassTop + 4 * lineGap}" stroke="#94a3b8" stroke-width="2.5" />
      ${trebleLines}
      ${bassLines}
      <text x="74" y="67" fill="#e2e8f0" font-size="44" opacity="0.88">𝄞</text>
      <text x="76" y="132" fill="#e2e8f0" font-size="38" opacity="0.88">𝄢</text>
      ${noteHtml}
    `;
  }
}
