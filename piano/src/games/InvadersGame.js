/**
 * InvadersGame.js
 * Modo arcade "Piano Invaders": marcianitos (o regalos navideños en canciones de Navidad)
 * bajan por las columnas exactas de cada tecla del piano. Al tocar la tecla correcta,
 * un rayo láser destruye al invasor y suena la canción.
 */

import { getFingerColorInfo } from '../core/FingerColors.js';

const SOLFEGE_MAP = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };

export class InvadersGame {
  constructor({ container, keyboardContainer, pianoKeyboard, audioEngine, onExit, onFinish }) {
    this.container = container;
    this.keyboardContainer = keyboardContainer;
    this.keyboard = pianoKeyboard;
    this.audio = audioEngine;
    this.onExit = onExit;
    this.onFinish = onFinish;

    this.isRunning = false;
    this.mode = 'relax'; // 'relax' | 'arcade'
    this.song = null;
    this.isChristmas = false;
    this.notationType = 'solfege';

    this.invaders = [];
    this.activeIndex = 0;
    this.lasers = [];
    this.particles = [];
    this.stars = [];

    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.lives = 3;
    this.shieldFlash = 0;
    this.status = 'playing'; // 'playing' | 'won' | 'lost'

    this.rafId = null;
    this.lastFrameTime = 0;

    this._initDOM();
  }

  _initDOM() {
    this.container.innerHTML = `
      <div class="invaders-hud">
        <div class="invaders-hud-left">
          <span id="invadersTitle" class="invaders-title">👾 Piano Invaders</span>
          <span id="invadersLives" class="invaders-lives">❤️❤️❤️</span>
        </div>
        <div class="invaders-hud-right">
          <span class="invaders-stat">Puntos: <strong id="invadersScore">0</strong></span>
          <span class="invaders-stat">Combo: <strong id="invadersCombo">x1</strong></span>
          <button id="btnInvadersRestart" class="btn-pill" style="height:24px; padding:0 8px; font-size:0.7rem;">🔄</button>
          <button id="btnInvadersExit" class="btn-pill" style="height:24px; padding:0 8px; font-size:0.7rem; border-color:var(--accent-rose); color:var(--accent-rose);">✕ Salir</button>
        </div>
      </div>
      <canvas class="invaders-canvas"></canvas>
      <div id="invadersOverlay" class="invaders-end-overlay hidden">
        <div id="invadersEndTitle" class="invaders-end-title">🎉 ¡Misión Cumplida!</div>
        <div id="invadersEndStats" class="invaders-end-stats"></div>
        <div style="display:flex; gap:8px; justify-content:center; margin-top:10px;">
          <button id="btnInvadersPlayAgain" class="btn-pill" style="background:var(--accent-cyan); color:#0f172a; font-weight:700;">🔄 Jugar otra vez</button>
          <button id="btnInvadersOverlayExit" class="btn-pill">Salir</button>
        </div>
      </div>
    `;

    this.canvas = this.container.querySelector('.invaders-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.elTitle = this.container.querySelector('#invadersTitle');
    this.elLives = this.container.querySelector('#invadersLives');
    this.elScore = this.container.querySelector('#invadersScore');
    this.elCombo = this.container.querySelector('#invadersCombo');
    this.elOverlay = this.container.querySelector('#invadersOverlay');
    this.elEndTitle = this.container.querySelector('#invadersEndTitle');
    this.elEndStats = this.container.querySelector('#invadersEndStats');

    this.container.querySelector('#btnInvadersExit').addEventListener('click', () => {
      this.stop();
      if (this.onExit) this.onExit();
    });
    this.container.querySelector('#btnInvadersOverlayExit').addEventListener('click', () => {
      this.stop();
      if (this.onExit) this.onExit();
    });
    this.container.querySelector('#btnInvadersRestart').addEventListener('click', () => {
      if (this.song) this.start(this.song, this.mode);
    });
    this.container.querySelector('#btnInvadersPlayAgain').addEventListener('click', () => {
      if (this.song) this.start(this.song, this.mode);
    });
  }

  setNotation(type) {
    this.notationType = type === 'none' ? 'solfege' : type;
  }

  start(song, mode = 'relax') {
    if (!song || !song.notes || song.notes.length === 0) return;
    this.stop();

    this.song = song;
    this.mode = mode;
    this.isChristmas = (song.category || '').toLowerCase().includes('navidad');
    this.isRunning = true;
    this.status = 'playing';
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.lives = 3;
    this.shieldFlash = 0;
    this.lasers = [];
    this.particles = [];
    this.activeIndex = 0;

    // Construir lista de invasores a partir de las notas de la canción
    const bpm = song.bpm || 100;
    const pixelsPerBeat = 58;
    let yCursor = 34; // Primer invasor aparece arriba visible enseguida
    this.invaders = [];

    song.notes.forEach((step, idx) => {
      const notesList = (Array.isArray(step.notes) && step.notes.length > 0)
        ? step.notes
        : [{ note: step.note, hand: step.hand || 'right', finger: step.finger }];
      // En Piano Invaders tomamos la nota principal (o todas si es acorde)
      const primary = notesList[notesList.length - 1];
      if (!primary || !primary.note) return;

      const hand = primary.hand || 'right';
      const finger = primary.finger || null;
      const colorInfo = finger ? getFingerColorInfo(finger, hand) : null;
      const color = colorInfo ? colorInfo.hex : (hand === 'left' ? '#38bdf8' : '#fbbf24');

      this.invaders.push({
        id: idx,
        note: primary.note,
        hand,
        finger,
        color,
        textColor: colorInfo ? colorInfo.textOnBadge : '#0f172a',
        y: yCursor,
        alive: true,
        missed: false,
        emoji: this.isChristmas ? ['🎁', '❄️', '🎄', '⭐'][idx % 4] : ['👾', '🛸', '👽', '☄️'][idx % 4]
      });

      const dur = step.duration || 1;
      yCursor -= Math.max(46, dur * pixelsPerBeat);
    });

    // Velocidad de caída proporcional al BPM (suave y jugable)
    this.fallSpeedPxPerSec = Math.max(28, Math.min(72, (bpm / 60) * 34));

    // Estrellas / copos de fondo
    this.stars = Array.from({ length: 36 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 2,
      s: 0.04 + Math.random() * 0.12
    }));

    this.elOverlay.classList.add('hidden');
    this.elTitle.textContent = `${this.isChristmas ? '🎄 Regalos Musicales' : '👾 Piano Invaders'} • ${song.title}`;
    this._updateHud();
    this._highlightCurrentInvader();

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

  handleNoteDown(noteName, options = {}) {
    if (!this.isRunning || this.status !== 'playing') return;

    if (!options.silentAudio) {
      this.audio.playNote(noteName, options.velocity || 0.9);
    }
    const current = this.invaders[this.activeIndex];
    if (!current || !current.alive) return;

    const keyRect = this._getKeyCoords(noteName);
    const containerRect = this.container.getBoundingClientRect();
    const hitLineY = containerRect.height - 16;

    if (noteName === current.note) {
      // ¡Disparo láser certero!
      const targetX = keyRect ? keyRect.cx : containerRect.width / 2;
      const targetY = Math.max(24, current.y);
      this.lasers.push({ x: targetX, y1: hitLineY, y2: targetY, color: current.color, alpha: 1 });
      this._spawnExplosion(targetX, targetY, current.color);

      current.alive = false;
      this.combo++;
      if (this.combo > this.maxCombo) this.maxCombo = this.combo;
      const mult = Math.min(4, 1 + Math.floor(this.combo / 5));
      this.score += 100 * mult;

      this._advanceInvader();
    } else {
      // Disparo fallado
      this.combo = 0;
      this.shieldFlash = 0.45;
      if (keyRect) {
        this.lasers.push({ x: keyRect.cx, y1: hitLineY, y2: hitLineY - 50, color: '#f43f5e', alpha: 0.85 });
      }
    }

    this._updateHud();
  }

  handleNoteUp(noteName) {
    this.audio.stopNote(noteName);
  }

  _advanceInvader() {
    this.activeIndex++;
    while (this.activeIndex < this.invaders.length && !this.invaders[this.activeIndex].alive) {
      this.activeIndex++;
    }

    if (this.activeIndex >= this.invaders.length) {
      this._endGame('won');
      return;
    }

    // Si el siguiente invasor aún está muy arriba fuera de pantalla, acercarlo suavemente
    const next = this.invaders[this.activeIndex];
    if (next && next.y < 24) {
      const shift = 24 - next.y;
      for (let i = this.activeIndex; i < this.invaders.length; i++) {
        this.invaders[i].y += shift;
      }
    }

    this._highlightCurrentInvader();
  }

  _highlightCurrentInvader() {
    const current = this.invaders[this.activeIndex];
    if (current && this.keyboard) {
      this.keyboard.setTargetKeys([{ note: current.note, hand: current.hand, finger: current.finger }]);
    }
  }

  _endGame(result) {
    this.status = result;
    if (this.keyboard) this.keyboard.clearTargetKeys();
    this.elEndTitle.textContent = result === 'won'
      ? (this.isChristmas ? '🎄 ¡Navidad Salvada!' : '🎉 ¡Misión Cumplida!')
      : '💥 ¡Escudo destruido!';
    this.elEndStats.textContent = `Puntuación: ${this.score} • Combo máx.: x${Math.min(4, 1 + Math.floor(this.maxCombo / 5))} (${this.maxCombo} seguidas)`;
    this.elOverlay.classList.remove('hidden');
    if (this.onFinish) this.onFinish({ result, score: this.score, maxCombo: this.maxCombo });
  }

  _updateHud() {
    this.elScore.textContent = this.score;
    const mult = Math.min(4, 1 + Math.floor(this.combo / 5));
    this.elCombo.textContent = `x${mult}`;
    this.elLives.textContent = this.mode === 'relax' ? '🛡️ Relax' : '❤️'.repeat(Math.max(0, this.lives)) + '🖤'.repeat(Math.max(0, 3 - this.lives));
  }

  _spawnExplosion(x, y, color) {
    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.3;
      const speed = 50 + Math.random() * 120;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        life: 1.0,
        r: 2.5 + Math.random() * 2.5
      });
    }
  }

  _getKeyCoords(noteName) {
    if (!this.keyboardContainer) return null;
    const keyEl = this.keyboardContainer.querySelector(`.piano-key[data-note="${noteName}"]`);
    if (!keyEl) return null;
    const cr = this.container.getBoundingClientRect();
    const kr = keyEl.getBoundingClientRect();
    return { x: kr.left - cr.left, w: kr.width, cx: kr.left - cr.left + kr.width / 2 };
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
    const rect = this.container.getBoundingClientRect();
    const shieldY = rect.height - 26;

    // Fondo estrellas / nieve
    this.stars.forEach(s => {
      s.y += s.s * dt;
      if (s.y > 1) { s.y = 0; s.x = Math.random(); }
    });

    if (this.shieldFlash > 0) this.shieldFlash = Math.max(0, this.shieldFlash - dt * 1.8);

    // Láseres y partículas
    this.lasers.forEach(l => l.alpha -= dt * 4.5);
    this.lasers = this.lasers.filter(l => l.alpha > 0);

    this.particles.forEach(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt * 2.2;
    });
    this.particles = this.particles.filter(p => p.life > 0);

    if (this.status !== 'playing') return;

    const active = this.invaders[this.activeIndex];
    if (!active) return;

    // En modo Relax, si el invasor activo llega al escudo, todo el pelotón se frena esperándote
    const isBlockedByRelax = this.mode === 'relax' && active.y >= shieldY - 14;
    if (!isBlockedByRelax) {
      const dy = this.fallSpeedPxPerSec * dt;
      for (let i = this.activeIndex; i < this.invaders.length; i++) {
        if (this.invaders[i].alive) {
          this.invaders[i].y += dy;
        }
      }
    }

    // En modo Arcade, comprobar si el invasor activo impacta el escudo
    if (this.mode === 'arcade' && active.y >= shieldY) {
      active.alive = false;
      active.missed = true;
      this.combo = 0;
      this.lives--;
      this.shieldFlash = 0.8;
      this._updateHud();

      if (this.lives <= 0) {
        this._endGame('lost');
      } else {
        this._advanceInvader();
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

    // 1. Fondo espacial / invernal
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, this.isChristmas ? '#081429' : '#050814');
    bg.addColorStop(1, this.isChristmas ? '#102542' : '#0f172a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // 2. Estrellas o copos de nieve
    ctx.fillStyle = this.isChristmas ? 'rgba(224, 242, 254, 0.65)' : 'rgba(148, 163, 184, 0.55)';
    this.stars.forEach(s => {
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // 3. Línea de escudo inferior
    const shieldY = h - 14;
    ctx.strokeStyle = this.shieldFlash > 0
      ? `rgba(244, 63, 94, ${0.4 + this.shieldFlash * 0.6})`
      : 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = this.shieldFlash > 0 ? 3.5 : 2;
    ctx.beginPath();
    ctx.moveTo(0, shieldY);
    ctx.lineTo(w, shieldY);
    ctx.stroke();

    // 4. Láseres
    this.lasers.forEach(l => {
      ctx.save();
      ctx.globalAlpha = l.alpha;
      ctx.strokeStyle = l.color;
      ctx.lineWidth = 4;
      ctx.shadowColor = l.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(l.x, l.y1);
      ctx.lineTo(l.x, l.y2);
      ctx.stroke();
      ctx.restore();
    });

    // 5. Invasores visibles
    for (let i = this.activeIndex; i < Math.min(this.invaders.length, this.activeIndex + 10); i++) {
      const inv = this.invaders[i];
      if (!inv.alive || inv.y < -25 || inv.y > h + 20) continue;

      const coords = this._getKeyCoords(inv.note);
      if (!coords) continue;

      const isCurrent = i === this.activeIndex;
      const cx = coords.cx;
      const cy = inv.y;
      const radius = isCurrent ? 18 : 14;

      ctx.save();
      if (isCurrent) {
        ctx.shadowColor = inv.color;
        ctx.shadowBlur = 16;
      }

      // Cuerpo neón del invasor con color del dedo
      ctx.fillStyle = inv.color;
      ctx.globalAlpha = isCurrent ? 0.95 : 0.72;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = isCurrent ? 2.5 : 1.2;
      ctx.strokeStyle = isCurrent ? '#ffffff' : 'rgba(15,23,42,0.7)';
      ctx.stroke();

      // Icono marcianito / regalo encima
      ctx.globalAlpha = 1;
      ctx.font = `${isCurrent ? 16 : 13}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(inv.emoji, cx, cy - 2);

      // Etiqueta de nota + dedo debajo
      ctx.font = `800 ${isCurrent ? 10 : 9}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = '#f8fafc';
      const lbl = inv.finger ? `${this._formatLabel(inv.note)} (${inv.finger})` : this._formatLabel(inv.note);
      ctx.fillText(lbl, cx, cy + radius + 9);
      ctx.restore();
    }

    // 6. Partículas de explosión
    this.particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    ctx.restore();
  }
}
