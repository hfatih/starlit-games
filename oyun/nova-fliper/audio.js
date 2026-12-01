/* NOVA FLİPER: a small, sample-free arcade sound board. */
(() => {
  'use strict';

  const polyphony = 18;
  const minimumGap = {
    flipper: 0.036, bumper: 0.048, sling: 0.065, light: 0.055,
    bank: 0.32, launch: 0.26, drain: 0.38, save: 0.38, won: 0.8, lost: 0.8, select: 0.055
  };

  class NovaSound {
    constructor() {
      this.muted = false;
      this.visible = true;
      this.context = null;
      this.output = null;
      this.noise = null;
      this.voices = new Set();
      this.last = new Map();
      this.pitchStep = 0;
    }

    unlock() {
      if (this.muted || !this.visible) return;
      if (!this.context) {
        const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!Audio) return;
        try {
          this.context = new Audio();
          this.output = this.context.createGain();
          this.output.gain.value = 0.31;
          this.output.connect(this.context.destination);
          const length = Math.ceil(this.context.sampleRate * 0.35);
          this.noise = this.context.createBuffer(1, length, this.context.sampleRate);
          const data = this.noise.getChannelData(0);
          // The same short strip of noise drives the plunger, coils and metal contacts.
          for (let i = 0; i < length; i++) data[i] = 2 * Math.random() - 1;
        } catch {
          if (this.context) this.context.close().catch(() => {});
          this.context = null;
          return;
        }
      }
      this._sync();
    }

    setMuted(value) {
      this.muted = Boolean(value);
      this._sync();
    }

    setVisible(value) {
      this.visible = Boolean(value);
      this._sync();
    }

    _sync() {
      if (!this.context || this.context.state === 'closed') return;
      if (!this.muted && this.visible) {
        this.context.resume().catch(() => {});
      } else {
        for (const voice of Array.from(this.voices)) this._stop(voice);
        this.last.clear();
        this.context.suspend().catch(() => {});
      }
    }

    _stop(voice) {
      if (!this.voices.delete(voice)) return;
      voice.source.onended = null;
      try { voice.source.stop(); } catch { /* Voice fell silent between frames. */ }
      this._disconnect(voice);
    }

    _disconnect(voice) {
      voice.source.disconnect();
      if (voice.filter) voice.filter.disconnect();
      voice.envelope.disconnect();
    }

    _schedule(source, filter, start, duration, amplitude, attack) {
      while (this.voices.size >= polyphony) this._stop(this.voices.values().next().value);
      const envelope = this.context.createGain();
      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.exponentialRampToValueAtTime(amplitude, start + attack);
      envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      if (filter) {
        source.connect(filter);
        filter.connect(envelope);
      } else {
        source.connect(envelope);
      }
      envelope.connect(this.output);
      const voice = {source, filter, envelope};
      this.voices.add(voice);
      source.onended = () => {
        if (this.voices.delete(voice)) this._disconnect(voice);
      };
      source.start(start);
      source.stop(start + duration + 0.012);
    }

    _tone(shape, a, b, start, duration, level, attack = 0.005) {
      const oscillator = this.context.createOscillator();
      oscillator.type = shape;
      oscillator.frequency.setValueAtTime(a, start);
      oscillator.frequency.exponentialRampToValueAtTime(b, start + duration);
      this._schedule(oscillator, null, start, duration, level, attack);
    }

    _strike(frequency, end, start, duration, level) {
      const source = this.context.createBufferSource();
      source.buffer = this.noise;
      const filter = this.context.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 1.25;
      filter.frequency.setValueAtTime(frequency, start);
      filter.frequency.exponentialRampToValueAtTime(end, start + duration);
      this._schedule(source, filter, start, duration, level, 0.002);
    }

    _notes(notes, start, interval, duration, level) {
      notes.forEach((pitch, i) => {
        const when = start + i * interval;
        this._tone('sine', pitch, pitch, when, duration, level);
        this._tone('sine', pitch * 2.01, pitch * 2.01, when, duration * 0.29, level * 0.21);
      });
    }

    play(eventType) {
      if (!this.visible || this.muted || !this.context || this.context.state === 'closed') return;
      if (!Object.hasOwn(minimumGap, eventType)) return;
      const now = this.context.currentTime;
      if (now - (this.last.get(eventType) ?? -Infinity) < minimumGap[eventType]) return;
      this.last.set(eventType, now);
      const start = now + 0.005;
      switch (eventType) {
        case 'launch':
          this._strike(1800, 550, start, 0.14, 0.49);
          this._tone('triangle', 102, 265, start, 0.22, 0.28);
          break;
        case 'flipper':
          this._strike(1650, 620, start, 0.056, 0.43);
          this._tone('triangle', 144, 62, start, 0.084, 0.31);
          break;
        case 'sling':
          this._strike(1150, 560, start, 0.056, 0.25);
          this._tone('triangle', 313, 110, start, 0.13, 0.33);
          break;
        case 'bumper': {
          const pitch = [392, 494, 440, 587][this.pitchStep++ % 4];
          this._tone('sine', pitch * 1.16, pitch, start, 0.22, 0.39);
          this._tone('triangle', pitch / 2, pitch / 2.2, start, 0.069, 0.25);
          break;
        }
        case 'light':
          this._notes([740], start, 0, 0.28, 0.29);
          break;
        case 'bank':
          this._notes([440, 554.4, 659.3, 880], start, 0.077, 0.27, 0.24);
          break;
        case 'drain':
          this._strike(570, 165, start, 0.17, 0.34);
          this._tone('sine', 196, 63, start + 0.03, 0.45, 0.32);
          break;
        case 'save':
          this._notes([523.3, 659.3, 784], start, 0.086, 0.32, 0.23);
          break;
        case 'won':
          this._notes([392, 494, 587.3, 784, 988], start, 0.135, 0.6, 0.24);
          break;
        case 'lost':
          this._notes([330, 294, 247, 165], start, 0.17, 0.45, 0.23);
          break;
        case 'select':
          this._tone('sine', 570, 650, start, 0.075, 0.19);
          break;
      }
    }
  }

  globalThis.NovaSound = NovaSound;
})();
