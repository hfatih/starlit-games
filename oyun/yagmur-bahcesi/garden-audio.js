const MUTE_KEY = 'starlit.yagmur-bahcesi.muted';
const NOTE = semitones => 261.63 * 2 ** (semitones / 12);
const MELODY = [0, 7, 9, 4, 7, 12, 9, 4, 2, 9, 7, 2, 4, 7, 4, 0];
const QUIET = 0.0001;

export class GardenAudio {
  constructor() {
    this.context = null;
    this.water = 0;
    this.phrase = 0;
    this.nextBird = 5;
    this.nextNote = 0;
    try {
      this.muted = globalThis.localStorage?.getItem(MUTE_KEY) === '1';
    } catch {
      this.muted = false;
    }
  }

  start() {
    if (!this.context) {
      const AudioContext = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!AudioContext) return false;
      try {
        this.context = new AudioContext();
        this.build();
      } catch {
        this.context?.close().catch(() => {});
        this.context = null;
        return false;
      }
      globalThis.setInterval(() => this.ambience(), 350);
    }
    if (this.context.state === 'suspended') this.context.resume().catch(() => {});
    return true;
  }

  build() {
    const ctx = this.context;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.74;
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -15;
    compressor.knee.value = 20;
    this.master.connect(compressor).connect(ctx.destination);

    this.echo = ctx.createGain();
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.142;
    const warm = ctx.createBiquadFilter();
    warm.frequency.value = 2200;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.24;
    const wet = ctx.createGain();
    wet.gain.value = 0.19;
    this.echo.connect(delay).connect(warm).connect(wet).connect(this.master);
    warm.connect(feedback).connect(delay);

    const count = Math.floor(ctx.sampleRate * 4);
    const buffer = ctx.createBuffer(1, count, ctx.sampleRate);
    const samples = buffer.getChannelData(0);
    let soft = 0;
    for (let i = 0; i < count; i++) {
      const white = Math.random() * 2 - 1;
      soft = soft * 0.78 + white * 0.22;
      const edge = Math.min(1, i / 96, (count - i - 1) / 96);
      samples[i] = (soft * 0.76 + white * 0.24) * edge;
    }
    const stream = ctx.createBufferSource();
    stream.buffer = buffer;
    stream.loop = true;
    const rainfall = ctx.createBiquadFilter();
    rainfall.type = 'lowpass';
    rainfall.frequency.value = 1750;
    rainfall.Q.value = 0.45;
    const rainVolume = ctx.createGain();
    rainVolume.gain.value = 0.035;
    stream.connect(rainfall).connect(rainVolume).connect(this.master);

    this.waterFilter = ctx.createBiquadFilter();
    this.waterFilter.type = 'bandpass';
    this.waterFilter.frequency.value = 500 + this.water * 330;
    this.waterFilter.Q.value = 0.53;
    this.waterVolume = ctx.createGain();
    this.waterVolume.gain.value = this.water * 0.18;
    stream.connect(this.waterFilter).connect(this.waterVolume).connect(this.master);

    const ripples = ctx.createOscillator();
    ripples.frequency.value = 0.33;
    const rippleDepth = ctx.createGain();
    rippleDepth.gain.value = 95;
    ripples.connect(rippleDepth).connect(this.waterFilter.frequency);
    ripples.start();
    stream.start();
  }

  setWater(amount) {
    const water = Math.max(0, Math.min(1, Number(amount) || 0));
    if (Math.abs(this.water - water) < 0.004) return;
    this.water = water;
    if (!this.context) return;
    const now = this.context.currentTime;
    this.waterVolume.gain.setTargetAtTime(water * 0.18, now, 0.2);
    this.waterFilter.frequency.setTargetAtTime(500 + water * 330, now, 0.3);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.context) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.74, this.context.currentTime, 0.035);
    try {
      globalThis.localStorage?.setItem(MUTE_KEY, this.muted ? '1' : '0');
    } catch {
      // Keep the setting for this session if browser storage is unavailable.
    }
    return this.muted;
  }

  voice(frequency, { amp, duration = 0.42, delay = 0, attack = 0.009, type = 'sine', end = frequency, echo = true }) {
    const ctx = this.context;
    const when = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const volume = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, when);
    if (end !== frequency) oscillator.frequency.exponentialRampToValueAtTime(end, when + duration * 0.75);
    volume.gain.setValueAtTime(QUIET, when);
    volume.gain.linearRampToValueAtTime(amp, when + attack);
    volume.gain.exponentialRampToValueAtTime(amp * 0.21, when + duration * 0.44);
    volume.gain.exponentialRampToValueAtTime(QUIET, when + duration);
    oscillator.connect(volume).connect(this.master);
    if (echo) volume.connect(this.echo);
    oscillator.start(when);
    oscillator.stop(when + duration + 0.015);
    oscillator.onended = () => {
      oscillator.disconnect();
      volume.disconnect();
    };
  }

  pluck(semitones, amp, delay = 0, duration = 0.52) {
    const pitch = NOTE(semitones);
    this.voice(pitch, { amp, delay, duration, type: 'triangle' });
    this.voice(pitch * 2.005, { amp: amp * 0.23, delay, duration: duration * 0.5 });
  }

  ambience() {
    const ctx = this.context;
    if (this.muted || ctx.state !== 'running' || globalThis.document?.hidden) return;
    const now = ctx.currentTime;
    if (now >= this.nextNote) {
      const index = this.phrase % MELODY.length;
      this.pluck(MELODY[index], 0.017 + this.water * 0.008, 0, 0.96);
      if (index % 4 === 0) this.pluck(MELODY[index] - 12, 0.018, 0.12, 1.25);
      this.phrase++;
      this.nextNote = now + (index % 4 === 3 ? 1.7 : 0.88);
    }
    if (now >= this.nextBird) {
      const chirp = 1420 + Math.random() * 400;
      this.voice(chirp * 0.75, { end: chirp, amp: 0.012, duration: 0.14, attack: 0.025, echo: false });
      this.voice(chirp * 0.91, { end: chirp * 0.64, amp: 0.015, duration: 0.18, attack: 0.03, delay: 0.13, echo: false });
      this.nextBird = now + 8 + Math.random() * 9;
    }
  }

  play(name) {
    if (!this.context || this.muted) return;
    switch (name) {
      case 'turn':
        this.voice(570, { end: 325, amp: 0.068, duration: 0.12, attack: 0.004, type: 'triangle', echo: false });
        break;
      case 'undo':
        this.pluck(7, 0.053, 0, 0.32);
        this.pluck(2, 0.05, 0.055, 0.36);
        break;
      case 'hint':
        this.pluck(7, 0.059, 0, 0.48);
        this.pluck(14, 0.066, 0.12, 0.54);
        break;
      case 'bloom':
        [4, 7, 12, 16].forEach((note, index) => this.pluck(note, 0.069 - index * 0.007, index * 0.061, 0.66));
        break;
      case 'level':
        this.pluck(0, 0.064, 0, 0.42);
        this.pluck(7, 0.061, 0.092, 0.56);
        break;
      case 'win':
        this.pluck(-12, 0.076, 0, 1.1);
        [0, 4, 7, 12, 16, 19].forEach((note, index) => this.pluck(note, 0.08 - index * 0.006, index * 0.11, 1.24));
        break;
    }
  }
}

const audio = new GardenAudio();
export default audio;
