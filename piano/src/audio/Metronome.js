/**
 * Metronome.js
 * Metrónomo de alta precisión temporal con Web Audio API.
 * Emplea programación anticipada (lookahead) para garantizar precisión milimétrica en el ritmo.
 */

export class Metronome {
  constructor(audioContext) {
    this.ctx = audioContext;
    this.bpm = 100;
    this.beatsPerBar = 4;
    this.currentBeat = 0;
    this.isPlaying = false;
    this.volume = 0.8;
    this.isMuted = false;
    this.rhythmStyle = 'click'; // 'click', 'pop', 'waltz', 'christmas', 'electro'

    // Callbacks para la interfaz gráfica
    this.onTick = null; // function(beatIndex, isAccent, nextTickTime)

    // Variables internas del planificador de audio
    this.lookahead = 25.0; // ms de anticipación para calcular notas
    this.scheduleAheadTime = 0.1; // segundos hacia el futuro para programar Web Audio
    this.nextNoteTime = 0.0;
    this.timerId = null;

    // Detección de Tap Tempo
    this.tapTimes = [];
  }

  setAudioContext(ctx) {
    this.ctx = ctx;
  }

  setBpm(bpm) {
    this.bpm = Math.max(30, Math.min(260, Math.round(bpm)));
  }

  setTimeSignature(beats) {
    this.beatsPerBar = beats;
    this.currentBeat = 0;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  setRhythmStyle(style) {
    const valid = ['click', 'pop', 'waltz', 'christmas', 'electro'];
    if (valid.includes(style)) {
      this.rhythmStyle = style;
    }
    return this.rhythmStyle;
  }

  _playKick(time, gainMult = 0.8) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.11);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(gainMult * this.volume, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(time);
    osc.stop(time + 0.18);
  }

  _playSnare(time, gainMult = 0.45) {
    const bufSize = Math.floor(this.ctx.sampleRate * 0.12);
    const buffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1100, time);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainMult * this.volume, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(time);
  }

  _playHiHat(time, gainMult = 0.22) {
    const bufSize = Math.floor(this.ctx.sampleRate * 0.045);
    const buffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.22));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(6500, time);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainMult * this.volume, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(time);
  }

  _playSleighBell(time, isAccent = false) {
    // Cascabeles navideños: ruido agudo brillante + dos tonos metálicos
    this._playHiHat(time, isAccent ? 0.34 : 0.2);
    [2600, 3950].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime((isAccent ? 0.14 : 0.08) * this.volume * (idx === 0 ? 1 : 0.7), time + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.14);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + 0.15);
    });
  }

  start() {
    if (this.isPlaying) return;
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) this.ctx = new AudioContextClass();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    if (!this.ctx) return;

    this.isPlaying = true;
    this.currentBeat = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.05;

    this.timerId = setInterval(() => this._scheduler(), this.lookahead);
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    clearInterval(this.timerId);
    this.timerId = null;
    this.currentBeat = 0;
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  /**
   * Registra un toque manual para calcular el tempo promedio (Tap Tempo).
   */
  tap() {
    const now = performance.now();
    this.tapTimes.push(now);

    // Conservar solo toques de los últimos 2.5 segundos
    this.tapTimes = this.tapTimes.filter(t => now - t < 2500);

    if (this.tapTimes.length >= 2) {
      const intervals = [];
      for (let i = 1; i < this.tapTimes.length; i++) {
        intervals.push(this.tapTimes[i] - this.tapTimes[i - 1]);
      }
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const calculatedBpm = Math.round(60000 / avgInterval);
      this.setBpm(calculatedBpm);
      return this.bpm;
    }
    return null;
  }

  _scheduler() {
    if (!this.isPlaying || !this.ctx) return;

    while (this.nextNoteTime < this.ctx.currentTime + this.scheduleAheadTime) {
      this._scheduleNote(this.currentBeat, this.nextNoteTime);
      this._nextNote();
    }
  }

  _nextNote() {
    const secondsPerBeat = 60.0 / this.bpm;
    this.nextNoteTime += secondsPerBeat;
    this.currentBeat = (this.currentBeat + 1) % this.beatsPerBar;
  }

  _scheduleNote(beatNumber, time) {
    const isAccent = beatNumber === 0;

    // 1. Sonido según estilo de ritmo seleccionado
    if (!this.isMuted) {
      const halfBeat = (60.0 / this.bpm) * 0.5;
      if (this.rhythmStyle === 'pop') {
        if (isAccent) {
          this._playKick(time, 0.85);
        } else if (beatNumber === 1 || beatNumber === 3) {
          this._playSnare(time, 0.48);
        } else {
          this._playKick(time, 0.72);
        }
        this._playHiHat(time, 0.2);
        this._playHiHat(time + halfBeat, 0.14);
      } else if (this.rhythmStyle === 'waltz') {
        if (isAccent) {
          this._playKick(time, 0.8);
        } else {
          this._playSnare(time, 0.25);
          this._playHiHat(time, 0.18);
        }
      } else if (this.rhythmStyle === 'christmas') {
        if (isAccent) this._playKick(time, 0.6);
        this._playSleighBell(time, isAccent);
        this._playSleighBell(time + halfBeat, false);
      } else if (this.rhythmStyle === 'electro') {
        this._playKick(time, isAccent ? 0.9 : 0.75);
        if (beatNumber % 2 === 1) this._playSnare(time, 0.42);
        this._playHiHat(time + halfBeat, 0.24);
      } else {
        // Click clásico de metrónomo
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.frequency.setValueAtTime(isAccent ? 1200 : 800, time);
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.linearRampToValueAtTime(isAccent ? 0.7 * this.volume : 0.45 * this.volume, time + 0.002);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + (isAccent ? 0.08 : 0.05));
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(time);
        osc.stop(time + 0.1);
      }
    }

    // 2. Notificar a la UI en el momento exacto
    const delayMs = Math.max(0, (time - this.ctx.currentTime) * 1000);
    setTimeout(() => {
      if (this.isPlaying && this.onTick) {
        this.onTick(beatNumber, isAccent);
      }
    }, delayMs);
  }
}
