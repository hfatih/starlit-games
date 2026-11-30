/* SİS HATTI • maritime instruments */
(() => {
  'use strict';

  const shapes = {
    lighthouse: '<path d="M7 20.4h10L15 11.1H9L7 20.4Zm1-9.3h8M9.5 10.9v-5h5v5M8 5.9l4-3.6 4 3.6Zm-2.2 2L2.4 7m3.5 3.9-3.3 1.3m15.5-4.3 3.5-.9m-3.5 3.9 3.4 1.3M5.4 21.1h13.2M8.3 15.2l6.9-2.2M7.7 18.2l8.2-2.6"/>',
    wave: '<path d="M2.1 8.6c2.5 2.5 4.4 2.5 6.7 0s4.3-2.5 6.7 0 4.3 2.5 6.4 0M2.1 14.5c2.5 2.5 4.4 2.5 6.7 0s4.3-2.5 6.7 0 4.3 2.5 6.4 0"/>',
    anchor: '<circle cx="12" cy="4.9" r="2.2"/><path d="M12 7.2v13.5M8.3 11h7.4M2.9 14.1l1.1 3.6 2.5-1.9m14.6-1.7L20 17.7l-2.6-1.9M4.1 16.7c1.9 1.7 4.6 3.6 7.9 4s6.1-2.3 7.9-4"/>',
    sound: '<path d="M2.8 9.1h4.1l5.2-4.4v14.6l-5.2-4.4H2.8zM15.7 8.6a4.9 4.9 0 0 1 0 6.8m3-9.9a9.2 9.2 0 0 1 0 13"/>',
    mute: '<path d="M2.8 9.1h4.1l5.2-4.4v14.6l-5.2-4.4H2.8zM16.2 9.2l5.3 5.6m0-5.6-5.3 5.6"/>',
    book: '<path d="M2.6 4.3c3.2-.7 6.5-.1 9.4 1.8 2.8-1.9 6.2-2.5 9.4-1.8v14.6c-3.4-.7-6.6-.2-9.4 1.6-2.9-1.8-6-2.3-9.4-1.6zM12 6.1v14.4M5.4 8.2l3.8 1m5.9 0 3.4-1"/>',
    atlas: '<path d="m2.4 5 6.4-2.1 6.4 2.1 6.4-2.1v15.8l-6.4 2.4-6.4-2.4-6.4 2.4zM8.8 2.9v15.7m6.4-13.5v16"/>',
    chevron: '<path d="m8.7 5.7 6.4 6.3-6.4 6.3"/>',
    compass: '<circle cx="12" cy="12" r="9.1"/><path d="m16.8 7.2-3.1 6.5-6.5 3.1 3.1-6.5z"/>',
    beam: '<path d="m2.6 12.1 5.7-2v4zm7.8-3.9 10-4m-9.9 7.9h11.1m-11.1 3.8 9.9 4"/>',
    rotate: '<path d="M20.2 4.3v5.4h-5.4M20 9a8.3 8.3 0 1 0 .1 6.2"/>',
    undo: '<path d="M9 4.7 3.3 10 9 15.3M3.7 10h10.1a6.2 6.2 0 0 1 0 12"/>',
    reset: '<path d="M3.7 4.3v5.3h5.4M3.9 9a8.4 8.4 0 1 1 0 6.5"/>',
    bulb: '<path d="M8.4 16c0-2-3-3.2-3-6.9a6.6 6.6 0 0 1 13.2 0c0 3.7-3 4.9-3 6.9zm1 3h5.2m-4.1 2.2h3"/>',
    star: '<path d="m12 2.8 2.8 5.9 6.5 1-4.7 4.6 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.7-4.6 6.5-1z"/>',
    flag: '<path d="M5.2 21.2V3.4m0 .7c4.6-2.8 9.1 2.4 14.2-.3v10.1c-5 2.7-9.8-2.4-14.2.3"/>',
    radio: '<rect x="2.4" y="7.2" width="19.2" height="13.5" rx="2"/><path d="m4.8 7 12.8-4.4m-12 8.6h5.2m-5.2 3.2h3.7"/><circle cx="16.2" cy="14.4" r="3"/>',
    ship: '<path d="M2.7 15.1 12 12l9.3 3.1-2.7 4.4M5.8 19.5l-3.1-4.4m4.5-1.5V7.3h9.6v6.3M11 7.2V4.3h3.5v2.9m-11.9 13c1.7 1.5 3.4 1.4 5 0 1.5 1.4 3.5 1.4 5.1 0 1.4 1.4 3.2 1.4 4.6 0 1.6 1.4 3.2 1.4 4.4 0"/>',
    buoy: '<path d="m7.1 18.1 2-9.1h5.8l2 9.1M9 9h6m-6.7 4h7.4M12 3.2v3.6M2.1 19.6c1.7 1.4 3.4 1.4 5.1 0 1.6 1.4 3.2 1.4 4.9 0 1.7 1.4 3.3 1.4 4.9 0 1.8 1.4 3.3 1.4 4.9 0"/>',
    target: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.6"/><path d="M12 2v3.7m0 12.6V22M2 12h3.6m12.7 0H22"/>',
    x: '<path d="m5.5 5.5 13 13m0-13-13 13"/>',
    check: '<path d="m3.6 12.5 5.4 5.2L20.4 6.3"/>',
    menu: '<path d="M3.5 6.3h17m-17 5.7h17m-17 5.7h17"/>',
    key: '<circle cx="7.7" cy="8.1" r="4.3"/><path d="m10.8 11.2 9.4 9.4m-2.7-2.7 2.5-2.5m-5.3-.4 2.5-2.5"/>',
    moon: '<path d="M19.6 15.8A9 9 0 0 1 8.2 4.4 8.9 8.9 0 1 0 19.6 15.8Z"/>',
    sliders: '<path d="M3 5.6h4.4m4.2 0H21M3 12h10.3m4.2 0H21M3 18.4h2.8m4.2 0h11"/><circle cx="9.5" cy="5.6" r="2.1"/><circle cx="15.4" cy="12" r="2.1"/><circle cx="7.9" cy="18.4" r="2.1"/>',
    spark: '<path d="m12 2.5 2.1 6.4 6.8 2.5-6.8 2.4-2.1 7.7-2.4-7.7-6.5-2.4 6.5-2.5zM19 3.6l.6 2 .6-2m-1.8 1h2.5"/>',
    expand: '<path d="M3.7 9.2V3.7h5.5m5.6 0h5.5v5.5m0 5.6v5.5h-5.5m-5.6 0H3.7v-5.5"/>',
    prev: '<path d="m14.7 5.5-6.3 6.5 6.3 6.5"/>',
    next: '<path d="m9.3 5.5 6.3 6.5-6.3 6.5"/>',
    play: '<path d="m6.2 3.5 14 8.5-14 8.5z"/>',
    journal: '<rect x="5" y="2.7" width="14.5" height="18.6" rx="1.3"/><path d="M8.3 3v18M3.2 7H6m-2.8 5H6m-2.8 5H6m5.4-9.4h5.2m-5.2 3.2h4"/>',
    map: '<path d="m2.8 5.8 6-2.8 6.4 2.6 6-2.6v15l-6 2.7-6.4-2.7-6 2.7zM8.8 3v15m6.4-12.4v15.1"/>',
    dice: '<rect x="3.3" y="3.3" width="17.4" height="17.4" rx="3"/><g fill="currentColor" stroke="none"><circle cx="7.7" cy="7.7" r="1.25"/><circle cx="16.3" cy="7.7" r="1.25"/><circle cx="12" cy="12" r="1.25"/><circle cx="7.7" cy="16.3" r="1.25"/><circle cx="16.3" cy="16.3" r="1.25"/></g>',
    pointer: '<path d="m5.2 2.7 13.1 11.5-6.2.5 2.9 6-2.9 1.1-2.8-6-3.7 4z"/>',
    bolt: '<path d="m13.8 1.9-9 12h6.7l-1.3 8.2 9.2-13h-6.5z"/>'
  };

  function SisIcon(name, size = 20) {
    const pixels = Number.isFinite(size) ? Math.min(160, Math.max(8, size)) : 20;
    const shape = Object.hasOwn(shapes, name) ? shapes[name] : shapes.compass;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + pixels + '" height="' + pixels +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      shape + '</svg>';
  }

  class SisSound {
    constructor() {
      this.muted = false;
      this.visible = true;
      this.context = null;
      this.output = null;
      this.voices = new Set();
    }

    unlock() {
      if (this.muted || !this.visible) return;
      if (!this.context) {
        const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!Audio) return;
        try {
          this.context = new Audio();
          this.output = this.context.createGain();
          this.output.gain.value = 0.34;
          this.output.connect(this.context.destination);
        } catch {
          this.context = null;
          return;
        }
      }
      this._update();
    }

    _update() {
      if (!this.context || this.context.state === 'closed') return;
      const active = !this.muted && this.visible;
      if (!active) {
        for (const voice of this.voices) {
          try { voice.stop(); } catch { /* A previously stopped voice is already fading. */ }
        }
      }
      if (active && this.context.state !== 'running') this.context.resume().catch(() => {});
      if (!active && this.context.state !== 'suspended') this.context.suspend().catch(() => {});
    }

    setMuted(value) {
      this.muted = Boolean(value);
      this._update();
    }

    setVisible(value) {
      this.visible = Boolean(value);
      this._update();
    }

    _note(type, from, to, start, duration, level, attack = 0.008) {
      const context = this.context;
      const oscillator = context.createOscillator();
      const envelope = context.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(from, start);
      oscillator.frequency.exponentialRampToValueAtTime(to, start + duration);
      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.exponentialRampToValueAtTime(level, start + attack);
      envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(envelope);
      envelope.connect(this.output);
      this.voices.add(oscillator);
      oscillator.onended = () => {
        oscillator.disconnect();
        envelope.disconnect();
        this.voices.delete(oscillator);
      };
      oscillator.start(start);
      oscillator.stop(start + duration + 0.01);
    }

    _morse(start, pattern, pitch) {
      let offset = 0;
      for (const mark of pattern) {
        const duration = mark === '-' ? 0.17 : 0.068;
        this._note('sine', pitch, pitch, start + offset, duration, 0.2, 0.004);
        offset += duration + 0.055;
      }
    }

    play(name) {
      if (this.muted || !this.visible || !this.context || this.context.state === 'closed') return;
      const now = this.context.currentTime + 0.008;
      switch (name) {
        case 'rotate':
          this._note('triangle', 530, 170, now, 0.078, 0.23);
          this._note('sine', 830, 790, now + 0.008, 0.063, 0.13);
          break;
        case 'undo':
          this._note('triangle', 350, 155, now, 0.17, 0.24);
          break;
        case 'hint':
          this._morse(now, '..', 665);
          break;
        case 'send':
          this._morse(now, '.-', 735);
          this._note('sine', 146, 170, now, 0.36, 0.14, 0.06);
          break;
        case 'fail':
          this._morse(now, '..', 305);
          this._note('triangle', 140, 92, now + 0.12, 0.34, 0.18);
          break;
        case 'win':
          for (const [delay, pitch] of [[0, 392], [0.14, 494], [0.3, 587], [0.5, 784]]) {
            this._note('sine', pitch, pitch, now + delay, 0.64, 0.25);
            this._note('sine', pitch * 2.01, pitch * 2.01, now + delay, 0.18, 0.055);
          }
          break;
        case 'next':
          this._note('sine', 440, 494, now, 0.17, 0.19);
          this._note('sine', 587, 622, now + 0.1, 0.22, 0.18);
          break;
      }
    }
  }

  globalThis.SisIcon = SisIcon;
  globalThis.SisSound = SisSound;
})();
