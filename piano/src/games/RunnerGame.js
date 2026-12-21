/**
 * RunnerGame.js
 * Juego "Piano Runner" progresivo: el corredor avanza por una pista musical
 * mientras la canción evoluciona vuelta tras vuelta:
 *   Nivel 1 (1 Mano) -> Nivel 2 (+ Mano Izquierda) -> Nivel 3 (+ Más notas) -> Nivel 4+ (+ Acordes y velocidad turbo).
 */

import { RUNNER_TRACKS } from './RunnerTracks.js';
import { getFingerColorInfo } from '../core/FingerColors.js';

const RUNNER_BEST_KEY = 'piano_movil_runner_best';
const SOLFEGE_MAP = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };

export class RunnerGame {
  constructor({ container, pianoKeyboard, audioEngine, onExit }) {
    this.container = container;
    this.keyboard = pianoKeyboard;
    this.audio = audioEngine;
    this.onExit = onExit;

    this.isRunning = false;
    this.mode = 'relax'; // 'relax' | 'arcade'
    this.track = RUNNER_TRACKS[0];
    this.notationType = 'solfege';

    this.lap = 1; // 1, 2, 3, 4, 5...
    this.currentBpm = 96;
    this.stepIndex = 0;
    this.currentSteps = [];
    this.pendingNotes = new Set();
    this.recentlyHitNotes = new Map();

    this.score = 0;
    this.combo = 0;
    this.lives = 3;
    this.bestScore = this._loadBest();
    this.status = 'playing'; // 'playing' | 'lost'

    // Animación visual del corredor
    this.runnerY = 0; // desplazamiento de salto
    this.runnerVy = 0;
    this.scrollOffset = 0;
    this.stepProgress = 0; // 0 (lejos a la derecha) -> 1 (encima del corredor)
    this.levelBannerText = '';
    this.levelBannerTimer = 0;
    this.hitFlash = 0;
    this.particles = [];
    this.bgOffset = 0;

    this.rafId = null;
    this.lastFrameTime = 0;

    this._initDOM();
  }

  _loadBest() {
    try {
      return parseInt(localStorage.getItem(RUNNER_BEST_KEY) || '0', 10) || 0;
    } catch (e) {
      return 0;
    }
  }

  _saveBest(score) {
    if (score > this.bestScore) {
      this.bestScore = score;
      try { localStorage.setItem(RUNNER_BEST_KEY, String(score)); } catch (e) {}
    }
  }

  _initDOM() {
    const optionsHtml = RUNNER_TRACKS.map(t => `<option value="${t.id}">${t.title}</option>`).join('');
    this.container.innerHTML = `
      <div class="runner-hud">
        <div class="runner-hud-left">
          <select id="runnerTrackSelect" class="runner-select" title="Elegir progresión">${optionsHtml}</select>
          <button id="btnRunnerModeToggle" class="btn-pill" style="height:24px; padding:0 8px; font-size:0.7rem;">🛡️ Relax</button>
          <span id="runnerLevelBadge" class="runner-level-badge">Nv.1 • 96 BPM</span>
        </div>
        <div class="runner-hud-right">
          <span id="runnerLives" class="invaders-lives">🛡️</span>
          <span class="invaders-stat">Pts: <strong id="runnerScore">0</strong></span>
          <span class="invaders-stat">Récord: <strong id="runnerBest" style="color:var(--accent-gold);">${this.bestScore}</strong></span>
          <button id="btnRunnerExit" class="btn-pill" style="height:24px; padding:0 8px; font-size:0.7rem; border-color:var(--accent-rose); color:var(--accent-rose);">✕ Salir</button>
        </div>
      </div>
      <canvas class="runner-canvas"></canvas>
      <div id="runnerEndOverlay" class="invaders-end-overlay hidden">
        <div class="invaders-end-title">🏃 ¡Carrera Terminada!</div>
        <div id="runnerEndStats" class="invaders-end-stats"></div>
        <div style="display:flex; gap:8px; justify-content:center; margin-top:10px;">
          <button id="btnRunnerRetry" class="btn-pill" style="background:var(--accent-cyan); color:#0f172a; font-weight:700;">🔄 Reintentar</button>
          <button id="btnRunnerEndExit" class="btn-pill">Salir</button>
        </div>
      </div>
    `;

    this.canvas = this.container.querySelector('.runner-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.elSelect = this.container.querySelector('#runnerTrackSelect');
    this.elModeBtn = this.container.querySelector('#btnRunnerModeToggle');
    this.elLevelBadge = this.container.querySelector('#runnerLevelBadge');
    this.elLives = this.container.querySelector('#runnerLives');
    this.elScore = this.container.querySelector('#runnerScore');
    this.elBest = this.container.querySelector('#runnerBest');
    this.elEndOverlay = this.container.querySelector('#runnerEndOverlay');
    this.elEndStats = this.container.querySelector('#runnerEndStats');

    this.elSelect.addEventListener('change', () => {
      this.start(this.elSelect.value, this.mode);
    });
    this.elModeBtn.addEventListener('click', () => {
      this.mode = this.mode === 'relax' ? 'arcade' : 'relax';
      this.start(this.track.id, this.mode);
    });
    this.container.querySelector('#btnRunnerExit').addEventListener('click', () => {
      this.stop();
      if (this.onExit) this.onExit();
    });
    this.container.querySelector('#btnRunnerEndExit').addEventListener('click', () => {
      this.stop();
      if (this.onExit) this.onExit();
    });
    this.container.querySelector('#btnRunnerRetry').addEventListener('click', () => {
      this.start(this.track.id, this.mode);
    });
  }

  setNotation(type) {
    this.notationType = type === 'none' ? 'solfege' : type;
  }

  start(trackId = null, mode = 'relax') {
    this.stop();
    const found = RUNNER_TRACKS.find(t => t.id === trackId) || RUNNER_TRACKS[0];
    this.track = found;
    this.mode = mode;
    this.elSelect.value = found.id;
    this.elModeBtn.textContent = mode === 'relax' ? '🛡️ Relax' : '❤️ Arcade';

    this.isRunning = true;
    this.status = 'playing';
    this.lap = 1;
    this.score = 0;
    this.combo = 0;
    this.lives = 3;
    this.runnerY = 0;
    this.runnerVy = 0;
    this.hitFlash = 0;
    this.particles = [];
    this.recentlyHitNotes.clear();
    this.elEndOverlay.classList.add('hidden');

    this._loadLap(1);
    this.lastFrameTime = performance.now();
    this._loop();
  }

  stop() {
    this.isRunning = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.keyboard) this.keyboard.clearTargetKeys();
  }

  _loadLap(lapNumber) {
    this.lap = lapNumber;
    const levelIdx = Math.min(this.track.levels.length - 1, lapNumber - 1);
    const levelData = this.track.levels[levelIdx];
    const extraTurbo = lapNumber > this.track.levels.length
      ? Math.pow(1.08, lapNumber - this.track.levels.length)
      : 1.0;

    this.currentBpm = Math.round(this.track.baseBpm * levelData.bpmMult * extraTurbo);
    this.currentSteps = levelData.steps;
    this.stepIndex = 0;
    this.stepProgress = 0;

    this.levelBannerText = lapNumber > this.track.levels.length
      ? `🔥 TURBO NIVEL ${lapNumber} (${this.currentBpm} BPM)`
      : `⬆️ ${levelData.label}`;
    this.levelBannerTimer = 2.2;

    // Ajustar rango de octavas del teclado para cubrir todas las notas del nivel (incluyendo bajos MI)
    if (this.keyboard && !this.keyboard.is88KeysMode && this.keyboard.setOctaveRange) {
      const octs = [];
      this.currentSteps.forEach(st => {
        st.notes.forEach(n => {
          const m = n.note && n.note.match(/([0-8])/);
          if (m) octs.push(parseInt(m[1], 10));
        });
      });
      if (octs.length > 0) {
        this.keyboard.setOctaveRange(Math.min(...octs), Math.max(...octs));
      }
    }

    this._prepareCurrentStep();
    this._updateHud();
  }

  _prepareCurrentStep() {
    const step = this.currentSteps[this.stepIndex];
    if (!step) return;
    this.pendingNotes = new Set(step.notes.map(n => n.note));
    if (this.keyboard) {
      this.keyboard.setTargetKeys(step.notes);
    }
  }

  handleNoteDown(noteName, options = {}) {
    if (!this.isRunning || this.status !== 'playing') return;
    if (!options.silentAudio) {
      this.audio.playNote(noteName, options.velocity || 0.9);
    }

    const now = Date.now();
    const lastHit = this.recentlyHitNotes.get(noteName) || 0;

    if (this.pendingNotes.has(noteName)) {
      if (now - lastHit < 70) return;
      this.recentlyHitNotes.set(noteName, now);
      this.pendingNotes.delete(noteName);

      if (this.pendingNotes.size === 0) {
        // ¡Paso completado! El corredor salta y recoge la gema
        this.combo++;
        const mult = Math.min(5, 1 + Math.floor(this.combo / 6));
        this.score += (50 + this.lap * 20) * mult;
        this._saveBest(this.score);

        // Salto del corredor y explosión de partículas
        this.runnerVy = -260;
        const step = this.currentSteps[this.stepIndex];
        const primary = step.notes[step.notes.length - 1];
        const cInfo = primary && primary.finger ? getFingerColorInfo(primary.finger, primary.hand) : null;
        this._spawnSparks(106, this._getTrackFloorY() - 20, cInfo ? cInfo.hex : '#38bdf8');

        this._advanceStep();
      } else {
        // Quedan notas del acorde: dejar solo las pendientes iluminadas
        const step = this.currentSteps[this.stepIndex];
        const remaining = step.notes.filter(n => this.pendingNotes.has(n.note));
        if (this.keyboard) this.keyboard.setTargetKeys(remaining);
      }
    } else if (now - lastHit > 260) {
      this.combo = 0;
      this.hitFlash = 0.4;
    }

    this._updateHud();
  }

  handleNoteUp(noteName) {
    this.audio.stopNote(noteName);
  }

  _advanceStep() {
    this.stepIndex++;
    this.stepProgress = 0;

    if (this.stepIndex >= this.currentSteps.length) {
      this._loadLap(this.lap + 1);
      return;
    }
    this._prepareCurrentStep();
  }

  _updateHud() {
    this.elLevelBadge.textContent = `Nv.${this.lap} • ${this.currentBpm} BPM`;
    this.elScore.textContent = this.score;
    this.elBest.textContent = this.bestScore;
    this.elLives.textContent = this.mode === 'relax'
      ? '🛡️'
      : '❤️'.repeat(Math.max(0, this.lives)) + '🖤'.repeat(Math.max(0, 3 - this.lives));
  }

  _spawnSparks(x, y, color) {
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 110;
      this.particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 30, color, life: 1, r: 2 + Math.random() * 2.5 });
    }
  }

  _getTrackFloorY() {
    const rect = this.container.getBoundingClientRect();
    return Math.max(80, rect.height - 26);
  }

  _formatLabel(noteName) {
    if (this.notationType === 'anglo') return noteName;
    const m = noteName && noteName.match(/^([A-G])(#?)([0-8])$/);
    if (!m) return noteName;
    return `${SOLFEGE_MAP[m[1]] || m[1]}${m[2] ? '♯' : ''}`;
  }

  _loop() {
    if (!this.isRunning) return;
    const now = performance.now();
    const dt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
    this.lastFrameTime = now;

    this._update(dt);
    this._render();
    this.rafId = requestAnimationFrame(() => this._loop());
  }

  _update(dt) {
    if (this.levelBannerTimer > 0) this.levelBannerTimer = Math.max(0, this.levelBannerTimer - dt);
    if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt * 2);

    // Física de salto del corredor
    this.runnerY += this.runnerVy * dt;
    this.runnerVy += 920 * dt;
    if (this.runnerY > 0) {
      this.runnerY = 0;
      this.runnerVy = 0;
    }

    // Partículas
    this.particles.forEach(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt * 2.4;
    });
    this.particles = this.particles.filter(p => p.life > 0);

    if (this.status !== 'playing') return;

    const step = this.currentSteps[this.stepIndex];
    if (!step) return;

    const stepDurationSec = Math.max(0.28, (60 / this.currentBpm) * (step.duration || 1));
    const speedRatio = 1 / (stepDurationSec * 1.35);

    // Fondo en movimiento
    const isBlockedRelax = this.mode === 'relax' && this.stepProgress >= 0.96;
    if (!isBlockedRelax) {
      this.bgOffset = (this.bgOffset + dt * (this.currentBpm * 1.1)) % 120;
      this.stepProgress += dt * speedRatio;
    }

    // En modo Arcade, si no tocas a tiempo pierdes 1 vida y salta al siguiente paso
    if (this.mode === 'arcade' && this.stepProgress >= 1.12) {
      this.combo = 0;
      this.lives--;
      this.hitFlash = 0.8;
      this._updateHud();

      if (this.lives <= 0) {
        this.status = 'lost';
        if (this.keyboard) this.keyboard.clearTargetKeys();
        this.elEndStats.textContent = `Nivel alcanzado: ${this.lap} (${this.currentBpm} BPM) • Puntuación: ${this.score}`;
        this.elEndOverlay.classList.remove('hidden');
      } else {
        this._advanceStep();
      }
    }
  }

  _render() {
    const rect = this.container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (this.canvas.width !== Math.round(w * dpr) || this.canvas.height !== Math.round(h * dpr)) {
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.canvas.style.width = `${w}px`;
      this.canvas.style.height = `${h}px`;
    }

    const ctx = this.ctx;
    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. Fondo temático según la pista
    const themeColors = {
      mountain: ['#0c1222', '#1e1b4b', '#312e81'],
      gold: ['#120f08', '#29200e', '#422006'],
      neon: ['#090717', '#1e1038', '#3b0764'],
      space: ['#050814', '#0f172a', '#1e293b'],
      christmas: ['#081429', '#0f2942', '#164e63']
    };
    const [c1, c2, c3] = themeColors[this.track.theme] || themeColors.space;
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, c1);
    bg.addColorStop(1, c2);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Siluetas de fondo desplazándose (montañas/bloques)
    const floorY = h - 24;
    ctx.fillStyle = c3;
    ctx.globalAlpha = 0.35;
    for (let x = -this.bgOffset; x < w + 120; x += 120) {
      ctx.beginPath();
      ctx.moveTo(x, floorY);
      ctx.lineTo(x + 60, floorY - 48);
      ctx.lineTo(x + 120, floorY);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 2. Suelo de la pista
    ctx.strokeStyle = this.hitFlash > 0 ? '#f43f5e' : 'rgba(56, 189, 248, 0.7)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(w, floorY);
    ctx.stroke();

    // 3. Corredor animado (a la izquierda, x = 96)
    const runnerX = 96;
    const ry = floorY - 16 + this.runnerY;

    // Estela
    ctx.save();
    const trailGrad = ctx.createLinearGradient(runnerX - 54, ry, runnerX, ry);
    trailGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    trailGrad.addColorStop(1, 'rgba(56, 189, 248, 0.65)');
    ctx.strokeStyle = trailGrad;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(runnerX - 54, ry);
    ctx.lineTo(runnerX - 8, ry);
    ctx.stroke();

    // Cuerpo del corredor
    ctx.fillStyle = '#38bdf8';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(runnerX, ry, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '15px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.track.theme === 'christmas' ? '🛷' : '🚀', runnerX, ry);
    ctx.restore();

    // 4. Próximas gemas / obstáculos de notas acercándose desde la derecha
    const spacingX = 92;
    const baseTargetX = runnerX + 34 + (1 - Math.min(1, this.stepProgress)) * spacingX;

    for (let i = 0; i < 8; i++) {
      const idx = this.stepIndex + i;
      if (idx >= this.currentSteps.length) break;
      const step = this.currentSteps[idx];
      const gx = baseTargetX + i * spacingX;
      if (gx > w + 40) break;

      const isCurrent = i === 0;
      const notesCount = step.notes.length;

      step.notes.forEach((n, nIdx) => {
        const gy = floorY - 22 - (nIdx * 26);
        const cInfo = n.finger ? getFingerColorInfo(n.finger, n.hand) : null;
        const color = cInfo ? cInfo.hex : (n.hand === 'left' ? '#38bdf8' : '#fbbf24');
        const txtColor = cInfo ? cInfo.textOnBadge : '#0f172a';
        const isPending = !isCurrent || this.pendingNotes.has(n.note);

        ctx.save();
        ctx.globalAlpha = isPending ? (isCurrent ? 1 : 0.78) : 0.25;
        if (isCurrent && isPending) {
          ctx.shadowColor = color;
          ctx.shadowBlur = 14;
        }
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(gx, gy, isCurrent ? 14 : 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = isCurrent ? 2 : 1;
        ctx.strokeStyle = isCurrent ? '#ffffff' : 'rgba(15,23,42,0.7)';
        ctx.stroke();

        ctx.fillStyle = txtColor;
        ctx.font = `800 ${isCurrent ? 9.5 : 8.5}px Inter, system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this._formatLabel(n.note), gx, gy);
        ctx.restore();
      });

      if (notesCount > 1 && isCurrent) {
        ctx.fillStyle = '#fde047';
        ctx.font = '800 9px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(notesCount >= 3 ? 'ACORDE' : '2 MANOS', gx, floorY - 22 - (notesCount * 26));
      }
    }

    // 5. Partículas
    this.particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 6. Banner de subida de nivel
    if (this.levelBannerTimer > 0 && this.levelBannerText) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, this.levelBannerTimer);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      const bw = Math.min(w - 24, 340);
      ctx.fillRect((w - bw) / 2, 38, bw, 32);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.5;
      ctx.strokeRect((w - bw) / 2, 38, bw, 32);
      ctx.fillStyle = '#fbbf24';
      ctx.font = '800 13px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.levelBannerText, w / 2, 54);
      ctx.restore();
    }

    ctx.restore();
  }
}
