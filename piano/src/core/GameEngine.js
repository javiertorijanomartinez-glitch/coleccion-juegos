/**
 * GameEngine.js
 * Orquestador principal de la experiencia de juego:
 * Controla los modos (Libre, Guiado/Aprender, Escuchar/Demo),
 * el selector estricto de manos para práctica (Ambas, Solo Derecha, Solo Izquierda),
 * pausa/reanudación real, botón rebobinar, y ejecución polifónica en compás.
 */

export class GameEngine {
  constructor({ audioEngine, metronome, staffVisualizer, waterfallVisualizer = null, pianoKeyboard, songManager, lessonManager = null, lessonValidator = null }) {
    this.audio = audioEngine;
    this.metronome = metronome;
    this.staff = staffVisualizer;
    this.waterfall = waterfallVisualizer;
    this.keyboard = pianoKeyboard;
    this.songs = songManager;
    this.lessonManager = lessonManager;
    this.lessonValidator = lessonValidator;

    // Bucle de práctica A-B
    this.loopStart = null;
    this.loopEnd = null;

    this.mode = 'free'; // 'free', 'learn', 'demo', 'lesson'
    this.practiceHand = 'both'; // 'both', 'right', 'left'
    this.currentNoteIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.learnHits = 0;
    this.learnMistakes = 0;
    this.speedMultiplier = 1.0;

    // Conjunto de notas requeridas pendientes en el pulso actual de aprendizaje
    this.pendingTargetNotes = new Set();
    // Registro de aciertos recientes para evitar falsos errores por rebote táctil o nota mantenida
    this.recentlyHitNotes = new Map();

    // Estado de ritmo guiado con metrónomo y espera en modo Aprender
    this.learnStepCompleted = false;
    this.learnStepStartTime = 0;
    this.learnStepDurationMs = 500;
    this.learnAnimFrameId = null;
    this.learnFinishTimeoutId = null;
    this.learnMetronomeAutoStarted = false;

    // Cuenta atrás inicial (1, 2, 3, 4)
    this.countdownValue = null;
    this.countdownTimerId = null;

    // Estado de reproducción automática (Demo)
    this.isPlayingDemo = false;
    this.demoTimeoutId = null;

    // Callbacks a la interfaz de usuario
    this.onStateChange = null;

    this._setupLessonEvents();
  }

  setMode(newMode) {
    this.stopDemo();
    this._stopLearnTempoLoop();
    this._cancelCountdown();

    // Si salimos de modo Guiado y habíamos arrancado el metrónomo automáticamente, detenerlo
    if (this.mode === 'learn' && newMode !== 'learn' && this.learnMetronomeAutoStarted) {
      this.metronome.stop();
      this.learnMetronomeAutoStarted = false;
    }

    this.mode = newMode;
    this.currentNoteIndex = 0;
    this.streak = 0;
    this.learnHits = 0;
    this.learnMistakes = 0;
    this.recentlyHitNotes.clear();

    if (newMode === 'free') {
      this.staff.clearTargetNote();
      if (this.waterfall) this.waterfall.clearTargetNote();
      this.keyboard.clearTargetKeys();
    } else if (newMode === 'learn') {
      this.score = 0;
      const song = this.songs.getCurrentSong();
      if (song) {
        this.metronome.setBpm(Math.round((song.bpm || 100) * this.speedMultiplier));
        this.metronome.setTimeSignature(song.timeSignature || 4);
      }
      if (!this.metronome.isPlaying) {
        this.metronome.start();
        this.learnMetronomeAutoStarted = true;
      }
      this._updateLearnTarget();
      this._startLearnTempoLoop();
      this._startLearnCountdown();
    } else if (newMode === 'demo') {
      this.startDemo();
    } else if (newMode === 'lesson') {
      this._startLessonMode();
    }

    this._notifyState();
  }

  setSpeedMultiplier(multiplier) {
    const valid = [0.5, 0.75, 1.0].includes(multiplier) ? multiplier : 1.0;
    this.speedMultiplier = valid;
    const song = this.songs.getCurrentSong();
    const baseBpm = (song && song.bpm) ? song.bpm : 100;
    this.metronome.setBpm(Math.round(baseBpm * this.speedMultiplier));
    this._notifyState();
    return this.metronome.bpm;
  }

  setPracticeHand(hand) {
    if (['both', 'right', 'left'].includes(hand)) {
      this.practiceHand = hand;
      if (this.mode === 'learn') {
        this._updateLearnTarget();
      } else if (this.mode === 'demo') {
        if (!this.isPlayingDemo) {
          this._showDemoTarget();
        }
      }
      this._notifyState();
    }
  }

  setSong(songId) {
    this.stopDemo();
    const song = this.songs.selectSong(songId);
    if (song) {
      this.currentNoteIndex = 0;
      this.loopStart = null;
      this.loopEnd = null;
      this.streak = 0;
      this.learnHits = 0;
      this.learnMistakes = 0;
      this._cancelCountdown();
      this.metronome.setBpm(Math.round((song.bpm || 100) * this.speedMultiplier));
      this.metronome.setTimeSignature(song.timeSignature || 4);

      // 1. Actualizar compás dinámico en el pentagrama
      if (this.staff && this.staff.setTimeSignature) {
        this.staff.setTimeSignature(song.timeSignature || 4, song.timeSignatureDenom || 4);
      }

      // 2. Adaptar número de octavas del teclado según todas las notas de la canción
      if (song.notes && song.notes.length > 0 && this.keyboard) {
        if (!this.keyboard.is88KeysMode && this.keyboard.setOctaveRange) {
          const octaves = [];
          song.notes.forEach(step => {
            const list = (Array.isArray(step.notes) && step.notes.length > 0) ? step.notes : [step];
            list.forEach(n => {
              const noteStr = n.note || n;
              if (typeof noteStr === 'string') {
                const m = noteStr.match(/([0-8])/);
                if (m) octaves.push(parseInt(m[1]));
              }
            });
          });

          if (octaves.length > 0) {
            const minOct = Math.min(...octaves);
            const maxOct = Math.max(...octaves);
            this.keyboard.setOctaveRange(minOct, maxOct);
          }
        } else if (this.keyboard.scrollToNote && song.notes[0]) {
          const firstNote = song.notes[0].note || (song.notes[0].notes && song.notes[0].notes[0]?.note);
          if (firstNote) this.keyboard.scrollToNote(firstNote);
        }
      }

      if (this.mode === 'learn') {
        this.score = 0;
        this.recentlyHitNotes.clear();
        this._stopLearnTempoLoop();
        if (!this.metronome.isPlaying) {
          this.metronome.start();
          this.learnMetronomeAutoStarted = true;
        }
        this._updateLearnTarget();
        this._startLearnTempoLoop();
        this._startLearnCountdown();
      } else if (this.mode === 'demo') {
        this.startDemo();
      }
    }
    this._notifyState();
  }

  _isLeftHandNote(noteName) {
    if (!noteName) return false;
    const m = noteName.match(/^([A-G]#?)([0-8])$/);
    if (!m) return false;
    return parseInt(m[2]) < 4;
  }

  _filterNotesByHand(notesList, hand) {
    if (!Array.isArray(notesList)) return [];
    if (!hand || hand === 'both') return notesList;
    if (hand === 'right') {
      return notesList.filter(n => (n.hand === 'right' || (!n.hand && n.note && !this._isLeftHandNote(n.note))));
    }
    if (hand === 'left') {
      return notesList.filter(n => (n.hand === 'left' || (!n.hand && n.note && this._isLeftHandNote(n.note))));
    }
    return notesList;
  }

  _getRequiredNotesForStep(step) {
    if (!step) return [];
    const stepNotes = (Array.isArray(step.notes) && step.notes.length > 0)
      ? step.notes
      : [{ note: step.note, hand: step.hand || (this._isLeftHandNote(step.note) ? 'left' : 'right') }];

    return this._filterNotesByHand(stepNotes, this.practiceHand);
  }

  /**
   * Manejador invocado cuando se pulsa una tecla en el piano (pantalla, teclado PC, MIDI externo o micrófono).
   */
  handleNoteDown(noteName, velocity = 0.9, options = {}) {
    // 1. Reproducir sonido con dinámica (salvo si viene de micrófono acústico para evitar eco)
    if (!options.silentAudio) {
      this.audio.playNote(noteName, velocity);
    }
    this.staff.noteOn(noteName);

    // 2. Registrar en grabadora si está activa
    if (this.songs.isRecording) {
      this.songs.recordNoteEvent(noteName);
    }

    // 3. Evaluar acierto en modo Lección / Tutorial
    if (this.mode === 'lesson' && this.lessonValidator) {
      this.lessonValidator.handleNoteOn(noteName, velocity);
      this._notifyState();
      return;
    }

    // 4. Evaluar acierto en modo Guiado / Aprender
    if (this.mode === 'learn') {
      const song = this.songs.getCurrentSong();
      if (!song || !song.notes || song.notes.length === 0) return;

      // Si el usuario empieza a tocar durante la cuenta atrás, cancelarla y aceptar la nota al instante
      if (this.countdownValue !== null) {
        this._cancelCountdown();
      }

      const now = Date.now();
      const lastHitAt = this.recentlyHitNotes.get(noteName) || 0;

      // Si el paso actual ya fue acertado y la partitura está avanzando suavemente al ritmo
      // hacia la siguiente nota, permitimos adelantarse ligeramente (>= 30% del pulso)
      if (this.learnStepCompleted) {
        const elapsed = performance.now() - this.learnStepStartTime;
        const progress = this.learnStepDurationMs > 0 ? (elapsed / this.learnStepDurationMs) : 1;

        // Evitar falso error si el usuario tocó la misma nota recién acertada dentro del pulso
        if (now - lastHitAt < 320) {
          return;
        }

        if (progress >= 0.30 && this.currentNoteIndex + 1 < song.notes.length) {
          const nextStep = song.notes[this.currentNoteIndex + 1];
          const nextRequired = this._getRequiredNotesForStep(nextStep);
          if (nextRequired.some(n => n.note === noteName)) {
            // Avanzar al siguiente paso y procesar este acierto inmediatamente
            this.currentNoteIndex++;
            this._updateLearnTarget();
            // Continuar abajo para registrar el acierto de noteName en el nuevo paso
          } else {
            // Nota distinta mientras avanza el compás: solo marcar error si no estaba en el paso recién tocado
            const prevStep = song.notes[this.currentNoteIndex];
            const wasInPrev = prevStep && prevStep.notes && prevStep.notes.some(n => n.note === noteName);
            if (!wasInPrev) {
              this.streak = 0;
              this.learnMistakes++;
              this._flashErrorKey(noteName);
              this._notifyState();
            }
            return;
          }
        } else {
          // Aún muy pronto dentro de la duración de la nota recién tocada: ignorar sin marcar error
          return;
        }
      }

      if (this.pendingTargetNotes.has(noteName)) {
        // Evitar que un rebote de <75ms dispare dos veces la misma nota repetida
        if (now - lastHitAt < 75) {
          return;
        }
        this.recentlyHitNotes.set(noteName, now);

        // Acierto de una nota requerida en este pulso
        this.pendingTargetNotes.delete(noteName);
        if (this.staff.createHitParticle) {
          this.staff.createHitParticle(noteName);
        }

        this.score += 10 + Math.min(this.streak * 2, 20);
        this.streak++;
        this.learnHits++;
        if (this.streak > this.maxStreak) this.maxStreak = this.streak;

        // Si se han completado todas las notas requeridas de este pulso/acorde,
        // reproducimos el acompañamiento de la otra mano (si aplica) y avanzamos al ritmo
        if (this.pendingTargetNotes.size === 0) {
          const currentStep = song.notes[this.currentNoteIndex];
          const bpm = this.metronome.bpm || song.bpm || 100;
          const durationBeats = (currentStep && currentStep.duration) ? currentStep.duration : 1;

          // Acompañamiento automático de la mano no practicada
          this._playAccompanimentForStep(currentStep, bpm);

          this.learnStepCompleted = true;
          this.learnStepStartTime = performance.now();
          this.learnStepDurationMs = Math.max(180, (60 / bpm) * 1000 * durationBeats);

          // Limpiar resaltado del paso ya acertado y pre-iluminar suavemente el siguiente
          if (this.currentNoteIndex + 1 >= song.notes.length) {
            // Limitar la duración final para mostrar la celebración sin esperas largas
            this.learnStepDurationMs = Math.min(this.learnStepDurationMs, 450);
            this.keyboard.clearTargetKeys();
          } else {
            const nextRequired = this._getRequiredNotesForStep(song.notes[this.currentNoteIndex + 1]);
            this.keyboard.setTargetKeys(nextRequired);
          }
        } else {
          // Aún quedan notas del acorde: actualizar teclas resaltadas restantes conservando dedo/mano
          const currentStep = song.notes[this.currentNoteIndex];
          const requiredAll = this._getRequiredNotesForStep(currentStep);
          const remainingTargets = requiredAll.filter(n => this.pendingTargetNotes.has(n.note));
          this.keyboard.setTargetKeys(remainingTargets);
        }
      } else {
        // Gracia de 300ms para la nota recién acertada (evita falsos rojos al no haber soltado aún)
        if (now - lastHitAt < 300) {
          return;
        }

        // Verificar si la nota pertenece al pulso pero no era requerida por el filtro de mano
        const currentStep = song.notes[this.currentNoteIndex];
        const isInStep = currentStep && currentStep.notes && currentStep.notes.some(n => n.note === noteName);

        if (!isInStep) {
          // Error: nota fuera del compás
          this.streak = 0;
          this.learnMistakes++;
          this._flashErrorKey(noteName);
        }
      }
      this._notifyState();
    }
  }

  handleNoteUp(noteName) {
    this.audio.stopNote(noteName);
    this.staff.noteOff(noteName);
    if (this.mode === 'lesson' && this.lessonValidator) {
      this.lessonValidator.handleNoteOff(noteName);
    }
  }

  toggleLoopAB() {
    const song = this.songs.getCurrentSong();
    if (!song || !song.notes || song.notes.length < 2) return { loopStart: null, loopEnd: null };

    if (this.loopStart === null) {
      this.loopStart = Math.min(this.currentNoteIndex, song.notes.length - 2);
      this.loopEnd = null;
    } else if (this.loopEnd === null) {
      if (this.currentNoteIndex > this.loopStart + 1) {
        this.loopEnd = Math.min(this.currentNoteIndex, song.notes.length - 1);
      } else {
        this.loopEnd = Math.min(song.notes.length - 1, this.loopStart + 8);
      }
      this.currentNoteIndex = this.loopStart;
      if (this.mode === 'learn') {
        this._updateLearnTarget();
      } else if (this.mode === 'demo' && !this.isPlayingDemo) {
        this._showDemoTarget();
      }
    } else {
      this.loopStart = null;
      this.loopEnd = null;
    }

    this._notifyState();
    return { loopStart: this.loopStart, loopEnd: this.loopEnd };
  }

  _updateLearnTarget() {
    this.learnStepCompleted = false;
    const song = this.songs.getCurrentSong();
    if (!song || !song.notes || this.currentNoteIndex >= song.notes.length) {
      this.staff.clearTargetNote();
      if (this.waterfall) this.waterfall.clearTargetNote();
      this.keyboard.clearTargetKeys();
      return;
    }

    // Si estamos al inicio de la canción y la mano elegida no tiene ninguna nota en toda la canción,
    // volver automáticamente a 'both' para evitar saltar la canción entera y darla por completada
    if (this.currentNoteIndex === 0 && (this.practiceHand === 'left' || this.practiceHand === 'right')) {
      const hasAnyNoteForHand = song.notes.some(step => this._getRequiredNotesForStep(step).length > 0);
      if (!hasAnyNoteForHand) {
        this.practiceHand = 'both';
      }
    }

    const currentStep = song.notes[this.currentNoteIndex];
    const requiredNotes = this._getRequiredNotesForStep(currentStep);

    // Si este pulso solo tiene notas de la otra mano (acompañamiento), tocarlas al ritmo y avanzar
    if (requiredNotes.length === 0 && (this.practiceHand === 'right' || this.practiceHand === 'left')) {
      const bpm = this.metronome.bpm || song.bpm || 100;
      const durationBeats = (currentStep && currentStep.duration) ? currentStep.duration : 1;
      this._playAccompanimentForStep(currentStep, bpm);

      const pastSteps = song.notes.slice(Math.max(0, this.currentNoteIndex - 3), this.currentNoteIndex);
      const upcoming = song.notes.slice(this.currentNoteIndex + 1, this.currentNoteIndex + 8);
      this.pendingTargetNotes = new Set();
      this.staff.setTargetNote(currentStep, upcoming, this.practiceHand, pastSteps);
      if (this.waterfall) this.waterfall.setTargetNote(currentStep, upcoming, this.practiceHand);
      this.keyboard.clearTargetKeys();

      this.learnStepCompleted = true;
      this.learnStepStartTime = performance.now();
      this.learnStepDurationMs = Math.max(180, (60 / bpm) * 1000 * durationBeats);
      return;
    }

    const pastSteps = song.notes.slice(Math.max(0, this.currentNoteIndex - 3), this.currentNoteIndex);
    const upcoming = song.notes.slice(this.currentNoteIndex + 1, this.currentNoteIndex + 8);

    this.pendingTargetNotes = new Set(requiredNotes.map(n => n.note));

    // En el pentagrama y cascada mostramos la partitura deslizante
    this.staff.setTargetNote(currentStep, upcoming, this.practiceHand, pastSteps);
    if (this.waterfall) this.waterfall.setTargetNote(currentStep, upcoming, this.practiceHand);

    // En el teclado resaltamos SOLO las teclas de la mano seleccionada (con dedo/color)
    this.keyboard.setTargetKeys(requiredNotes);
  }

  _startLearnTempoLoop() {
    this._stopLearnTempoLoop();
    const tick = () => {
      if (this.mode !== 'learn') {
        this.learnAnimFrameId = null;
        return;
      }

      if (this.learnStepCompleted) {
        const song = this.songs.getCurrentSong();
        const elapsed = performance.now() - this.learnStepStartTime;
        const progress = this.learnStepDurationMs > 0 ? (elapsed / this.learnStepDurationMs) : 1;

        if (progress >= 1) {
          this.currentNoteIndex++;
          if (this.loopStart !== null && this.loopEnd !== null && this.currentNoteIndex > this.loopEnd) {
            this.currentNoteIndex = this.loopStart;
          }
          if (!song || !song.notes || this.currentNoteIndex >= song.notes.length) {
            this._handleSongCompleted();
            return;
          }
          this._updateLearnTarget();
          this._notifyState();
        } else {
          if (this.staff && this.staff.setBeatProgress) {
            this.staff.setBeatProgress(progress);
          }
          if (this.waterfall && this.waterfall.setBeatProgress) {
            this.waterfall.setBeatProgress(progress);
          }
        }
      }

      this.learnAnimFrameId = requestAnimationFrame(tick);
    };
    this.learnAnimFrameId = requestAnimationFrame(tick);
  }

  _stopLearnTempoLoop() {
    if (this.learnAnimFrameId) {
      cancelAnimationFrame(this.learnAnimFrameId);
      this.learnAnimFrameId = null;
    }
    if (this.learnFinishTimeoutId) {
      clearTimeout(this.learnFinishTimeoutId);
      this.learnFinishTimeoutId = null;
    }
    this.learnStepCompleted = false;
  }

  /**
   * Reproduce suavemente las notas de la otra mano cuando el usuario practica solo Derecha o solo Izquierda.
   */
  _playAccompanimentForStep(step, bpm = 100) {
    if (!step || (this.practiceHand !== 'right' && this.practiceHand !== 'left')) return;
    const otherHand = this.practiceHand === 'right' ? 'left' : 'right';
    const allStepNotes = (Array.isArray(step.notes) && step.notes.length > 0)
      ? step.notes
      : [{ note: step.note, hand: step.hand || (this._isLeftHandNote(step.note) ? 'left' : 'right') }];
    const accompNotes = this._filterNotesByHand(allStepNotes, otherHand);
    if (accompNotes.length === 0) return;

    const durBeats = step.duration || 1;
    const releaseMs = Math.max(160, (60 / bpm) * 1000 * durBeats * 0.9);

    accompNotes.forEach(n => {
      if (!n.note) return;
      this.audio.playNote(n.note, 0.48);
      if (this.keyboard && this.keyboard.pressVisualKey) {
        this.keyboard.pressVisualKey(n.note);
      }
      setTimeout(() => {
        this.audio.stopNote(n.note);
        if (this.keyboard && this.keyboard.releaseVisualKey) {
          this.keyboard.releaseVisualKey(n.note);
        }
      }, releaseMs);
    });
  }

  /**
   * Cuenta atrás visual de 1 compás (1, 2, 3, 4) al iniciar modo Guiado.
   */
  _startLearnCountdown() {
    this._cancelCountdown();
    const song = this.songs.getCurrentSong();
    const beats = (song && song.timeSignature) ? song.timeSignature : 4;
    const bpm = this.metronome.bpm || (song && song.bpm) || 100;
    const beatMs = Math.max(250, Math.round(60000 / bpm));

    let current = 1;
    const stepCountdown = () => {
      if (this.mode !== 'learn') {
        this._cancelCountdown();
        return;
      }
      if (current <= beats) {
        this.countdownValue = current;
        this._notifyState();
        current++;
        this.countdownTimerId = setTimeout(stepCountdown, beatMs);
      } else {
        this.countdownValue = null;
        this.countdownTimerId = null;
        this._notifyState();
      }
    };

    stepCountdown();
  }

  _cancelCountdown() {
    if (this.countdownTimerId) {
      clearTimeout(this.countdownTimerId);
      this.countdownTimerId = null;
    }
    if (this.countdownValue !== null) {
      this.countdownValue = null;
    }
  }

  _flashErrorKey(noteName) {
    const el = document.querySelector(`.piano-key[data-note="${noteName}"]`);
    if (el) {
      el.classList.add('error-shake');
      setTimeout(() => el.classList.remove('error-shake'), 400);
    }
  }

  _handleSongCompleted() {
    this._stopLearnTempoLoop();
    this._cancelCountdown();
    if (this.learnMetronomeAutoStarted) {
      this.metronome.stop();
      this.learnMetronomeAutoStarted = false;
    }
    this.staff.clearTargetNote();
    if (this.waterfall) this.waterfall.clearTargetNote();
    this.keyboard.clearTargetKeys();

    const song = this.songs.getCurrentSong();
    const totalAttempts = this.learnHits + this.learnMistakes;
    const accuracy = totalAttempts > 0 ? Math.round((this.learnHits / totalAttempts) * 100) : 100;
    const completionStats = song ? this.songs.recordSongCompletion(song.id, this.score, accuracy) : { earnedStars: 3 };

    if (this.onStateChange) {
      this.onStateChange({
        mode: this.mode,
        practiceHand: this.practiceHand,
        currentSong: song,
        noteIndex: this.currentNoteIndex,
        totalNotes: song && song.notes ? song.notes.length : 0,
        score: this.score,
        streak: this.streak,
        hits: this.learnHits,
        mistakes: this.learnMistakes,
        maxStreak: this.maxStreak,
        accuracy,
        earnedStars: completionStats.earnedStars,
        speedMultiplier: this.speedMultiplier,
        loopStart: this.loopStart,
        loopEnd: this.loopEnd,
        countdownValue: null,
        isMetronomePlaying: this.metronome.isPlaying,
        isFinished: true
      });
    }
  }

  // --- MODO DEMO / ESCUCHA (REPRODUCCIÓN SIMULTÁNEA A 2 MANOS, PAUSA Y REBOBINADO) ---

  toggleDemoPause() {
    if (this.mode !== 'demo') {
      this.setMode('demo');
      return;
    }

    if (this.isPlayingDemo) {
      // Pausar reproducción conservando el pulso actual
      this.isPlayingDemo = false;
      if (this.demoTimeoutId) {
        clearTimeout(this.demoTimeoutId);
        this.demoTimeoutId = null;
      }
      this._showDemoTarget();
      this._notifyState();
    } else {
      // Reanudar desde el pulso actual
      this.resumeDemo();
    }
  }

  resumeDemo() {
    const song = this.songs.getCurrentSong();
    if (!song || !song.notes || song.notes.length === 0) return;

    if (this.currentNoteIndex >= song.notes.length) {
      this.currentNoteIndex = 0;
    }

    this.isPlayingDemo = true;
    this._playDemoStep();
    this._notifyState();
  }

  rewind(steps = 4) {
    if (this.mode === 'lesson' && this.lessonValidator) {
      this.lessonValidator.rewindStep();
      this._notifyState();
      return;
    }

    const song = this.songs.getCurrentSong();
    if (!song || !song.notes || song.notes.length === 0) return;

    this.currentNoteIndex = Math.max(0, this.currentNoteIndex - steps);

    if (this.mode === 'learn') {
      this._updateLearnTarget();
    } else if (this.mode === 'demo') {
      if (this.isPlayingDemo) {
        if (this.demoTimeoutId) {
          clearTimeout(this.demoTimeoutId);
          this.demoTimeoutId = null;
        }
        this._playDemoStep();
      } else {
        this._showDemoTarget();
      }
    }
    this._notifyState();
  }

  _showDemoTarget() {
    const song = this.songs.getCurrentSong();
    if (!song || !song.notes || this.currentNoteIndex >= song.notes.length) {
      this.staff.clearTargetNote();
      if (this.waterfall) this.waterfall.clearTargetNote();
      this.keyboard.clearTargetKeys();
      return;
    }

    const currentStep = song.notes[this.currentNoteIndex];
    const pastSteps = song.notes.slice(Math.max(0, this.currentNoteIndex - 3), this.currentNoteIndex);
    const upcoming = song.notes.slice(this.currentNoteIndex + 1, this.currentNoteIndex + 8);

    const stepNotes = (Array.isArray(currentStep.notes) && currentStep.notes.length > 0)
      ? currentStep.notes
      : [{ note: currentStep.note, hand: currentStep.hand || (this._isLeftHandNote(currentStep.note) ? 'left' : 'right') }];

    const filteredNotes = this._filterNotesByHand(stepNotes, this.practiceHand);

    this.staff.setTargetNote(currentStep, upcoming, this.practiceHand, pastSteps);
    if (this.waterfall) this.waterfall.setTargetNote(currentStep, upcoming, this.practiceHand);
    this.keyboard.setTargetKeys(filteredNotes);
  }

  startDemo() {
    this.stopDemo();
    const song = this.songs.getCurrentSong();
    if (!song || !song.notes || song.notes.length === 0) return;

    this.isPlayingDemo = true;
    this.currentNoteIndex = 0;
    this._playDemoStep();
  }

  _playDemoStep() {
    if (!this.isPlayingDemo) return;

    const song = this.songs.getCurrentSong();
    if (!song || !song.notes || this.currentNoteIndex >= song.notes.length) {
      this.stopDemo();
      this._notifyState();
      return;
    }

    const currentStep = song.notes[this.currentNoteIndex];
    const pastSteps = song.notes.slice(Math.max(0, this.currentNoteIndex - 3), this.currentNoteIndex);
    const upcoming = song.notes.slice(this.currentNoteIndex + 1, this.currentNoteIndex + 8);

    const stepNotes = (Array.isArray(currentStep.notes) && currentStep.notes.length > 0)
      ? currentStep.notes
      : [{ note: currentStep.note, hand: currentStep.hand || (this._isLeftHandNote(currentStep.note) ? 'left' : 'right'), duration: currentStep.duration || 1 }];

    // Filtro estricto de notas por mano
    const filteredNotes = this._filterNotesByHand(stepNotes, this.practiceHand);

    // 1. Mostrar en pentagrama y cascada
    this.staff.setTargetNote(currentStep, upcoming, this.practiceHand, pastSteps);
    if (this.waterfall) this.waterfall.setTargetNote(currentStep, upcoming, this.practiceHand);

    // 2. Resaltar en el teclado SOLO las teclas de la mano seleccionada
    this.keyboard.setTargetKeys(filteredNotes);

    // 3. Reproducir audio y presionar visualmente SOLO las notas de la mano seleccionada
    filteredNotes.forEach(n => {
      this.audio.playNote(n.note, 0.85);
      this.keyboard.pressVisualKey(n.note);
      if (this.staff.createHitParticle) {
        this.staff.createHitParticle(n.note);
      }
    });

    const msPerBeat = 60000 / (this.metronome.bpm || song.bpm || 100);
    const stepDurationMs = Math.max(160, (currentStep.duration || 1) * msPerBeat);
    const releaseTimeMs = Math.min(stepDurationMs * 0.85, stepDurationMs - 35);

    // Liberar teclas visuales y audio antes del siguiente pulso
    setTimeout(() => {
      filteredNotes.forEach(n => {
        this.audio.stopNote(n.note);
        this.keyboard.releaseVisualKey(n.note);
      });
    }, releaseTimeMs);

    this.currentNoteIndex++;
    if (this.loopStart !== null && this.loopEnd !== null && this.currentNoteIndex > this.loopEnd) {
      this.currentNoteIndex = this.loopStart;
    }
    this._notifyState();

    this.demoTimeoutId = setTimeout(() => {
      this._playDemoStep();
    }, stepDurationMs);
  }

  stopDemo() {
    if (this.isPlayingDemo) {
      this.isPlayingDemo = false;
      if (this.demoTimeoutId) {
        clearTimeout(this.demoTimeoutId);
        this.demoTimeoutId = null;
      }
      this.staff.clearTargetNote();
      if (this.waterfall) this.waterfall.clearTargetNote();
      this.keyboard.clearTargetKeys();
    }
  }

  restart() {
    this.stopDemo();
    this._stopLearnTempoLoop();
    this._cancelCountdown();
    this.currentNoteIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.learnHits = 0;
    this.learnMistakes = 0;
    this.recentlyHitNotes.clear();

    if (this.mode === 'learn') {
      const song = this.songs.getCurrentSong();
      if (song) {
        this.metronome.setBpm(Math.round((song.bpm || 100) * this.speedMultiplier));
        this.metronome.setTimeSignature(song.timeSignature || 4);
      }
      if (!this.metronome.isPlaying) {
        this.metronome.start();
        this.learnMetronomeAutoStarted = true;
      }
      this._updateLearnTarget();
      this._startLearnTempoLoop();
      this._startLearnCountdown();
    } else if (this.mode === 'demo') {
      this.startDemo();
    }
    this._notifyState();
  }

  // --- MODO LECCIONES / TUTORIAL DIDÁCTICO ---

  _setupLessonEvents() {
    if (!this.lessonValidator) return;

    this.lessonValidator.onTargetUpdate = (step) => {
      if (this.mode === 'lesson') {
        this._updateLessonTarget(step);
      }
    };

    this.lessonValidator.onSuccess = (feedback) => {
      if (feedback && feedback.playedNote && this.staff.createHitParticle) {
        this.staff.createHitParticle(feedback.playedNote);
      }
    };

    this.lessonValidator.onMistake = (err) => {
      if (err && err.played) {
        this._flashErrorKey(err.played);
      }
    };
  }

  setLesson(lessonId) {
    if (this.lessonManager) {
      const lesson = this.lessonManager.selectLesson(lessonId);
      if (lesson && this.lessonValidator) {
        this.lessonValidator.loadLesson(lesson);
        if (this.mode === 'lesson') {
          this._startLessonMode();
        }
      }
    }
  }

  _startLessonMode() {
    this.stopDemo();
    const lesson = this.lessonManager ? this.lessonManager.getCurrentLesson() : null;
    if (!lesson || !this.lessonValidator) return;

    this.lessonValidator.loadLesson(lesson);
    if (this.metronome) {
      this.metronome.setBpm(lesson.tempo || 70);
      const num = lesson.timeSignature ? lesson.timeSignature.num : 4;
      this.metronome.setTimeSignature(num);
    }
    if (this.staff && this.staff.setTimeSignature) {
      const num = lesson.timeSignature ? lesson.timeSignature.num : 4;
      const denom = lesson.timeSignature ? lesson.timeSignature.denom : 4;
      this.staff.setTimeSignature(num, denom);
    }

    const initialStep = this.lessonValidator.getCurrentStep();
    this._updateLessonTarget(initialStep);
    this._notifyState();
  }

  _updateLessonTarget(step) {
    if (!step) {
      this.staff.clearTargetNote();
      if (this.waterfall) this.waterfall.clearTargetNote();
      this.keyboard.clearTargetKeys();
      return;
    }

    const lesson = this.lessonManager ? this.lessonManager.getCurrentLesson() : null;
    const stepIdx = this.lessonValidator ? this.lessonValidator.currentStepIndex : 0;
    const allSteps = (lesson && lesson.steps) ? lesson.steps : [];

    // 1. Teclado: construir teclas diana con indicador de dedo (1 al 5)
    let keyTargets = [];
    if (Array.isArray(step.targetNotes)) {
      const fingers = step.fingers || [];
      keyTargets = step.targetNotes.map((n, idx) => ({
        note: n,
        hand: step.hand || (this._isLeftHandNote(n) ? 'left' : 'right'),
        finger: fingers[idx] || step.finger || null
      }));
    } else if (Array.isArray(step.notes)) {
      keyTargets = step.notes.map(n => ({
        note: n.note,
        hand: n.hand || (this._isLeftHandNote(n.note) ? 'left' : 'right'),
        finger: n.finger || step.finger || null
      }));
    } else if (step.note) {
      keyTargets = [{
        note: step.note,
        hand: step.hand || (this._isLeftHandNote(step.note) ? 'left' : 'right'),
        finger: step.finger || null
      }];
    }

    this.keyboard.setTargetKeys(keyTargets);

    // 2. Pentagrama: notas pasadas, actual y próximas
    const pastSteps = allSteps.slice(Math.max(0, stepIdx - 3), stepIdx).map(s => {
      if (s.notes) return s.notes;
      if (s.targetNotes) return s.targetNotes.map(n => ({ note: n, hand: s.hand }));
      return [{ note: s.note, hand: s.hand }];
    });

    const upcomingSteps = allSteps.slice(stepIdx + 1, stepIdx + 8).map(s => {
      if (s.notes) return s.notes;
      if (s.targetNotes) return s.targetNotes.map(n => ({ note: n, hand: s.hand }));
      return [{ note: s.note, hand: s.hand }];
    });

    const currentStaffStep = {
      note: keyTargets[0]?.note,
      hand: step.hand || 'both',
      notes: keyTargets
    };

    this.staff.setTargetNote(currentStaffStep, upcomingSteps, step.hand || 'both', pastSteps);
  }

  _notifyState() {
    if (this.onStateChange) {
      const song = this.songs.getCurrentSong();
      const lesson = this.lessonManager ? this.lessonManager.getCurrentLesson() : null;
      const step = this.lessonValidator ? this.lessonValidator.getCurrentStep() : null;
      const stepIdx = this.lessonValidator ? this.lessonValidator.currentStepIndex : 0;
      const totalSteps = (lesson && lesson.steps) ? lesson.steps.length : 0;

      this.onStateChange({
        mode: this.mode,
        practiceHand: this.practiceHand,
        currentSong: song,
        noteIndex: this.currentNoteIndex,
        totalNotes: song && song.notes ? song.notes.length : 0,
        score: this.score,
        streak: this.streak,
        isPlayingDemo: this.isPlayingDemo,
        isMetronomePlaying: this.metronome.isPlaying,
        speedMultiplier: this.speedMultiplier,
        loopStart: this.loopStart,
        loopEnd: this.loopEnd,
        countdownValue: this.countdownValue,
        isFinished: song && song.notes && this.currentNoteIndex >= song.notes.length,
        // Datos de lección pedagógica
        currentLesson: lesson,
        lessonStep: step,
        lessonStepIndex: stepIdx,
        lessonTotalSteps: totalSteps
      });
    }
  }
}
