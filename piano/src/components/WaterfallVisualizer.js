/**
 * WaterfallVisualizer.js
 * Vista alternativa estilo Synthesia (notas cayendo verticalmente sobre cada tecla real del piano).
 * Respeta los colores por dedo (FingerColors.js), la duración de cada nota y el ritmo con espera.
 */

import { getFingerColorInfo } from '../core/FingerColors.js';

const SOLFEGE_MAP = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };

export class WaterfallVisualizer {
  constructor(containerElement, keyboardContainerElement) {
    this.container = containerElement;
    this.keyboardContainer = keyboardContainerElement;
    this.visible = false;
    this.notationType = 'solfege';

    this.currentStep = null;
    this.upcomingSteps = [];
    this.targetHand = 'both';
    this.beatProgress = 0;

    this.canvas = document.createElement('canvas');
    this.canvas.className = 'waterfall-canvas';
    this.ctx = this.canvas.getContext('2d');
    this.container.innerHTML = '';
    this.container.appendChild(this.canvas);

    this._onResize = () => {
      if (this.visible) this.render();
    };
    window.addEventListener('resize', this._onResize);
  }

  setVisible(isVisible) {
    this.visible = Boolean(isVisible);
    this.container.classList.toggle('hidden', !this.visible);
    if (this.visible) {
      this.render();
    }
  }

  setNotation(type) {
    this.notationType = type === 'none' ? 'solfege' : type;
    if (this.visible) this.render();
  }

  setTargetNote(currentStep, upcomingNotes = [], hand = 'both') {
    this.currentStep = currentStep;
    this.upcomingSteps = upcomingNotes || [];
    this.targetHand = hand || 'both';
    this.beatProgress = 0;
    if (this.visible) this.render();
  }

  clearTargetNote() {
    this.currentStep = null;
    this.upcomingSteps = [];
    this.beatProgress = 0;
    if (this.visible) this.render();
  }

  setBeatProgress(progress = 0) {
    this.beatProgress = Math.max(0, Math.min(1, progress));
    if (this.visible) this.render();
  }

  _formatNoteLabel(noteName) {
    if (!noteName) return '';
    if (this.notationType === 'anglo') return noteName;
    const m = noteName.match(/^([A-G])(#?)([0-8])$/);
    if (!m) return noteName;
    return `${SOLFEGE_MAP[m[1]] || m[1]}${m[2] ? '♯' : ''}`;
  }

  _isLeftHandNote(noteName) {
    const m = noteName && noteName.match(/^([A-G]#?)([0-8])$/);
    return m ? parseInt(m[2], 10) < 4 : false;
  }

  _filterNotesByHand(notesList, hand) {
    if (!Array.isArray(notesList)) return [];
    if (!hand || hand === 'both') return notesList;
    return notesList.filter(n => {
      const h = n.hand || (n.note && this._isLeftHandNote(n.note) ? 'left' : 'right');
      return h === hand;
    });
  }

  _extractNotes(step) {
    if (!step) return [];
    if (Array.isArray(step)) return step;
    if (Array.isArray(step.notes) && step.notes.length > 0) return step.notes;
    if (step.note) return [{ note: step.note, hand: step.hand, finger: step.finger, duration: step.duration }];
    return [];
  }

  _drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  render() {
    if (!this.visible || !this.container) return;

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

    // 1. Fondo degradado oscuro
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#070b14');
    bgGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Guías verticales por tecla C (octava) alineadas con el teclado real
    const keyMap = new Map();
    if (this.keyboardContainer) {
      const keys = this.keyboardContainer.querySelectorAll('.piano-key[data-note]');
      keys.forEach(k => {
        const kr = k.getBoundingClientRect();
        const x = kr.left - rect.left;
        const kw = kr.width;
        const note = k.dataset.note;
        if (x + kw >= 0 && x <= w) {
          keyMap.set(note, { x, w: kw, isBlack: k.classList.contains('black-key') });
          if (/^C[0-8]$/.test(note)) {
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
          }
        }
      });
    }

    // 3. Línea de impacto inferior
    const hitLineY = h - 10;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, hitLineY);
    ctx.lineTo(w, hitLineY);
    ctx.stroke();

    // 4. Dibujar notas cayendo (actual + próximas)
    if (this.currentStep) {
      const pixelsPerBeat = Math.max(32, Math.min(54, h * 0.28));
      const currentDur = (this.currentStep && this.currentStep.duration) ? this.currentStep.duration : 1;
      const stepsToDraw = [this.currentStep, ...this.upcomingSteps.slice(0, 10)];

      let beatCursor = -(this.beatProgress * currentDur);

      stepsToDraw.forEach((step, idx) => {
        const dur = (step && step.duration) ? step.duration : 1;
        const rawNotes = this._extractNotes(step);
        const filtered = this._filterNotesByHand(rawNotes, this.targetHand);

        const bottomY = hitLineY - (beatCursor * pixelsPerBeat);
        const barH = Math.max(20, (dur * pixelsPerBeat) - 4);
        const topY = bottomY - barH;

        if (bottomY >= 0 && topY <= h) {
          filtered.forEach(n => {
            const noteName = typeof n === 'string' ? n : n.note;
            const pos = keyMap.get(noteName);
            if (!pos) return;

            const hand = (typeof n === 'object' && n.hand) ? n.hand : (this._isLeftHandNote(noteName) ? 'left' : 'right');
            const finger = (typeof n === 'object' && n.finger) ? n.finger : null;
            const fingerInfo = finger ? getFingerColorInfo(finger, hand) : null;
            const color = fingerInfo ? fingerInfo.hex : (hand === 'left' ? '#38bdf8' : '#fbbf24');
            const textColor = fingerInfo ? fingerInfo.textOnBadge : '#0f172a';

            const pad = pos.isBlack ? 1 : 2.5;
            const bx = pos.x + pad;
            const bw = Math.max(12, pos.w - pad * 2);

            ctx.save();
            if (idx === 0) {
              ctx.shadowColor = color;
              ctx.shadowBlur = 12;
            }
            this._drawRoundedRect(ctx, bx, topY, bw, barH, 6);
            ctx.fillStyle = color;
            ctx.globalAlpha = idx === 0 ? 0.96 : 0.84;
            ctx.fill();

            ctx.lineWidth = idx === 0 ? 2 : 1;
            ctx.strokeStyle = idx === 0 ? '#ffffff' : 'rgba(15, 23, 42, 0.6)';
            ctx.stroke();
            ctx.restore();

            // Etiqueta de dedo y nota dentro de la barra
            ctx.fillStyle = textColor;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const label = finger ? `${finger}·${this._formatNoteLabel(noteName)}` : this._formatNoteLabel(noteName);
            const fontSize = bw < 24 ? 9 : 11;
            ctx.font = `800 ${fontSize}px Inter, system-ui, sans-serif`;
            ctx.fillText(bw < 28 && finger ? `${finger}` : label, bx + bw / 2, topY + barH / 2);
          });
        }

        beatCursor += dur;
      });
    } else {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
      ctx.font = '600 13px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Elige una canción y pulsa Guiado o Escuchar para ver las notas caer', w / 2, h / 2);
    }

    ctx.restore();
  }
}
