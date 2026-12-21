/**
 * MicPitchDetector.js
 * Detector de notas de piano en tiempo real a través del micrófono (Web Audio API + algoritmo YIN).
 * Permite practicar en un piano acústico o teclado externo sin cables MIDI.
 */

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export class MicPitchDetector {
  constructor() {
    this.ctx = null;
    this.stream = null;
    this.source = null;
    this.analyser = null;
    this.buffer = null;
    this.isListening = false;
    this.rafId = null;

    // Estabilidad y anti-rebote
    this.rmsThreshold = 0.018;
    this.lastDetectedNote = null;
    this.candidateNote = null;
    this.candidateFrames = 0;
    this.requiredStableFrames = 3;
    this.silenceFrames = 0;

    // Callbacks
    this.onNoteOn = null;
    this.onNoteOff = null;
    this.onPitchUpdate = null; // (noteName | null, freq) => {}
    this.onError = null;
  }

  async start() {
    if (this.isListening) return true;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (this.onError) this.onError('Tu navegador no soporta acceso al micrófono (requiere HTTPS).');
      return false;
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        }
      });

      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContextClass();
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      this.source = this.ctx.createMediaStreamSource(this.stream);
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      this.analyser.smoothingTimeConstant = 0.1;
      this.source.connect(this.analyser);

      this.buffer = new Float32Array(this.analyser.fftSize);
      this.isListening = true;
      this.lastDetectedNote = null;
      this.candidateNote = null;
      this.candidateFrames = 0;
      this.silenceFrames = 0;

      this._loop();
      return true;
    } catch (err) {
      if (this.onError) {
        this.onError('No se pudo activar el micrófono. Comprueba los permisos del navegador.');
      }
      this.stop();
      return false;
    }
  }

  stop() {
    this.isListening = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.lastDetectedNote && this.onNoteOff) {
      this.onNoteOff(this.lastDetectedNote);
    }
    this.lastDetectedNote = null;
    this.candidateNote = null;
    this.candidateFrames = 0;

    if (this.source) {
      try { this.source.disconnect(); } catch (e) {}
      this.source = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach(t => t.stop());
      this.stream = null;
    }
    if (this.ctx) {
      try { this.ctx.close(); } catch (e) {}
      this.ctx = null;
    }
    if (this.onPitchUpdate) this.onPitchUpdate(null, 0);
  }

  async toggle() {
    if (this.isListening) {
      this.stop();
      return false;
    }
    return await this.start();
  }

  _loop() {
    if (!this.isListening || !this.analyser) return;

    this.analyser.getFloatTimeDomainData(this.buffer);
    const freq = this._detectPitchYIN(this.buffer, this.ctx.sampleRate);

    if (freq > 55 && freq < 2200) {
      const noteName = this._frequencyToNoteName(freq);
      this.silenceFrames = 0;

      if (noteName === this.candidateNote) {
        this.candidateFrames++;
      } else {
        this.candidateNote = noteName;
        this.candidateFrames = 1;
      }

      if (this.candidateFrames >= this.requiredStableFrames && noteName !== this.lastDetectedNote) {
        if (this.lastDetectedNote && this.onNoteOff) {
          this.onNoteOff(this.lastDetectedNote);
        }
        this.lastDetectedNote = noteName;
        if (this.onNoteOn) this.onNoteOn(noteName);
        if (this.onPitchUpdate) this.onPitchUpdate(noteName, freq);
      }
    } else {
      this.silenceFrames++;
      this.candidateNote = null;
      this.candidateFrames = 0;
      if (this.silenceFrames > 5 && this.lastDetectedNote) {
        if (this.onNoteOff) this.onNoteOff(this.lastDetectedNote);
        this.lastDetectedNote = null;
        if (this.onPitchUpdate) this.onPitchUpdate(null, 0);
      }
    }

    this.rafId = requestAnimationFrame(() => this._loop());
  }

  /**
   * Algoritmo YIN simplificado para detección precisa de frecuencia fundamental en piano.
   */
  _detectPitchYIN(buf, sampleRate) {
    const size = buf.length;
    let rms = 0;
    for (let i = 0; i < size; i++) {
      rms += buf[i] * buf[i];
    }
    rms = Math.sqrt(rms / size);
    if (rms < this.rmsThreshold) return -1;

    const halfSize = Math.floor(size / 2);
    const yinBuffer = new Float32Array(halfSize);

    // 1. Función de diferencia
    for (let tau = 1; tau < halfSize; tau++) {
      let sum = 0;
      for (let i = 0; i < halfSize; i++) {
        const diff = buf[i] - buf[i + tau];
        sum += diff * diff;
      }
      yinBuffer[tau] = sum;
    }

    // 2. Diferencia media acumulativa normalizada
    yinBuffer[0] = 1;
    let runningSum = 0;
    for (let tau = 1; tau < halfSize; tau++) {
      runningSum += yinBuffer[tau];
      yinBuffer[tau] = runningSum > 0 ? (yinBuffer[tau] * tau) / runningSum : 1;
    }

    // 3. Umbral absoluto (0.14 para notas claras de piano)
    const threshold = 0.14;
    let tauEstimate = -1;
    for (let tau = 2; tau < halfSize; tau++) {
      if (yinBuffer[tau] < threshold) {
        while (tau + 1 < halfSize && yinBuffer[tau + 1] < yinBuffer[tau]) {
          tau++;
        }
        tauEstimate = tau;
        break;
      }
    }

    if (tauEstimate === -1) return -1;

    // 4. Interpolación parabólica para precisión en décimas de Hz
    let betterTau = tauEstimate;
    if (tauEstimate > 0 && tauEstimate < halfSize - 1) {
      const s0 = yinBuffer[tauEstimate - 1];
      const s1 = yinBuffer[tauEstimate];
      const s2 = yinBuffer[tauEstimate + 1];
      const denom = 2 * (2 * s1 - s2 - s0);
      if (Math.abs(denom) > 1e-6) {
        betterTau = tauEstimate + (s2 - s0) / denom;
      }
    }

    return sampleRate / betterTau;
  }

  _frequencyToNoteName(freq) {
    const midi = Math.round(69 + 12 * Math.log2(freq / 440));
    if (midi < 21 || midi > 108) return null;
    const note = NOTE_NAMES[midi % 12];
    const oct = Math.floor(midi / 12) - 1;
    return `${note}${oct}`;
  }
}
