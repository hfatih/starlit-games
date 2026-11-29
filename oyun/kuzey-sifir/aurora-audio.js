const MUTE_KEY = 'starlit.aurora.muted';
const FLOOR = 0.0001;
const STEPS = [0, 7, 12, 14, 19, 24];
const BASS = [43.65, 51.91, 58.27, 46.25];

function unit(value) {
  return Math.max(0, Math.min(1, Number(value) || 0));
}

function loadMute() {
  try {
    return globalThis.localStorage?.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export class AuroraAudio {
  constructor() {
    this.muted = loadMute();
    this.context = null;
    this.state = { speed: 0, boost: 0, threat: 0, active: false };
    this.lastMix = -1;
    this.nextNote = 0;
    this.nextPulse = 0;
    this.phrase = 0;
  }

  start() {
    if (!this.context) {
      const AudioContext = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!AudioContext) return false;

      try {
        this.context = new AudioContext();
        this.buildGraph();
      } catch {
        this.context?.close().catch(() => {});
        this.context = null;
        return false;
      }
    }

    if (this.context.state !== 'running') this.context.resume().catch(() => {});
    return true;
  }

  buildGraph() {
    const ctx = this.context;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.7;
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.ratio.value = 3;
    this.master.connect(compressor).connect(ctx.destination);

    const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 1.65), ctx.sampleRate);
    for (let channel = 0; channel < impulse.numberOfChannels; channel++) {
      const samples = impulse.getChannelData(channel);
      let filtered = 0;
      for (let i = 0; i < samples.length; i++) {
        filtered = filtered * 0.48 + (Math.random() * 2 - 1) * 0.52;
        const progress = i / samples.length;
        samples[i] = filtered * (1 - progress) ** 3.1 * Math.min(1, progress * 55);
      }
    }

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = impulse;
    const reverbGain = ctx.createGain();
    reverbGain.gain.value = 0.23;
    this.reverb.connect(reverbGain).connect(this.master);

    this.noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 3), ctx.sampleRate);
    const noise = this.noise.getChannelData(0);
    let previous = 0;
    for (let i = 0; i < noise.length; i++) {
      previous += ((Math.random() * 2 - 1) - previous) * 0.34;
      const edge = Math.min(1, i / 128, (noise.length - i - 1) / 128);
      noise[i] = previous * edge;
    }

    const wind = ctx.createBufferSource();
    wind.buffer = this.noise;
    wind.loop = true;
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 220;
    this.windFilter.Q.value = 0.48;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.07;
    wind.connect(this.windFilter).connect(this.windGain).connect(this.master);
    wind.start();

    this.engine = ctx.createOscillator();
    this.engine.type = 'triangle';
    this.engine.frequency.value = 43.65;
    this.engineOvertone = ctx.createOscillator();
    this.engineOvertone.type = 'sine';
    this.engineOvertone.frequency.value = 87.5;
    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.36;
    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0;
    this.engine.connect(this.engineGain).connect(this.master);
    this.engineOvertone.connect(overtoneGain).connect(this.engineGain);
    this.engine.start();
    this.engineOvertone.start();

    const drift = ctx.createOscillator();
    drift.frequency.value = 0.18;
    const driftDepth = ctx.createGain();
    driftDepth.gain.value = 30;
    drift.connect(driftDepth).connect(this.windFilter.frequency);
    drift.start();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.context) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.7, this.context.currentTime, 0.045);
    }
    try {
      globalThis.localStorage?.setItem(MUTE_KEY, this.muted ? '1' : '0');
    } catch {
      // The in-memory setting still works if browser storage is unavailable.
    }
    return this.muted;
  }

  setState({ speed = this.state.speed, boost = this.state.boost, threat = this.state.threat, active = this.state.active } = {}) {
    this.state = { speed: unit(speed), boost: unit(boost), threat: unit(threat), active: Boolean(active) };
    const ctx = this.context;
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    if (now - this.lastMix < 0.05) return;
    this.lastMix = now;

    const drive = this.state.active ? this.state.speed : 0;
    const surge = this.state.active ? this.state.boost : 0;
    const danger = this.state.active ? this.state.threat : 0;
    this.windFilter.frequency.setTargetAtTime(215 + drive * 290 + surge * 260 + danger * 170, now, 0.15);
    this.windGain.gain.setTargetAtTime(0.075 + drive * 0.12 + surge * 0.12 + danger * 0.09, now, 0.16);
    const pitch = 43.65 + drive * 29 + surge * 18;
    this.engine.frequency.setTargetAtTime(pitch, now, 0.11);
    this.engineOvertone.frequency.setTargetAtTime(pitch * 2.017, now, 0.11);
    this.engineGain.gain.setTargetAtTime(this.state.active ? 0.014 + drive * 0.024 + surge * 0.025 : 0, now, 0.13);

    if (!this.muted && now >= this.nextNote) {
      const root = BASS[Math.floor(this.phrase / STEPS.length) % BASS.length];
      const step = STEPS[(this.phrase * 5) % STEPS.length];
      const pan = Math.sin(this.phrase * 1.9) * 0.6;
      const sustain = this.state.active ? 0.09 : 0.065;
      this.tone(root * 4 * 2 ** (step / 12), { duration: 2.6, amp: sustain * 0.34, attack: 0.36, space: 0.7, pan });
      if (this.phrase % 3 === 0) {
        this.tone(root, { duration: 3.5, amp: sustain * 0.32, attack: 0.64, space: 0.25, type: 'triangle' });
      }
      this.phrase++;
      this.nextNote = now + (this.state.active ? 1.85 : 2.65);
    }

    if (!this.muted && danger > 0.29 && now >= this.nextPulse) {
      const amp = 0.035 + danger * 0.067;
      this.tone(77, { end: 37, duration: 0.32, amp, attack: 0.024, type: 'triangle' });
      this.tone(69, { end: 39, duration: 0.22, amp: amp * 0.46, attack: 0.022, delay: 0.16 });
      this.nextPulse = now + 1.43 - danger * 0.79;
    }
  }

  route(source, envelope, space, pan) {
    source.connect(envelope);
    let output = envelope;
    if (pan && this.context.createStereoPanner) {
      output = this.context.createStereoPanner();
      output.pan.value = pan;
      envelope.connect(output);
    }
    output.connect(this.master);

    let send;
    if (space) {
      send = this.context.createGain();
      send.gain.value = space;
      output.connect(send).connect(this.reverb);
    }

    return () => {
      source.disconnect();
      envelope.disconnect();
      if (output !== envelope) output.disconnect();
      send?.disconnect();
    };
  }

  tone(frequency, { end = frequency, duration = 0.4, delay = 0, amp = 0.12, attack = 0.025, type = 'sine', space = 0.2, pan = 0 } = {}) {
    const ctx = this.context;
    const when = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const envelope = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, when);
    oscillator.frequency.exponentialRampToValueAtTime(end, when + duration);
    envelope.gain.setValueAtTime(FLOOR, when);
    envelope.gain.linearRampToValueAtTime(amp, when + attack);
    envelope.gain.exponentialRampToValueAtTime(amp * 0.29, when + attack + (duration - attack) * 0.46);
    envelope.gain.exponentialRampToValueAtTime(FLOOR, when + duration);
    oscillator.onended = this.route(oscillator, envelope, space, pan);
    oscillator.start(when);
    oscillator.stop(when + duration + 0.02);
  }

  sweep({ frequency, end, duration, amp, type = 'bandpass', space = 0.13 }) {
    const ctx = this.context;
    const when = ctx.currentTime;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const envelope = ctx.createGain();
    source.buffer = this.noise;
    filter.type = type;
    filter.Q.value = 0.75;
    filter.frequency.setValueAtTime(frequency, when);
    filter.frequency.exponentialRampToValueAtTime(end, when + duration);
    envelope.gain.setValueAtTime(FLOOR, when);
    envelope.gain.linearRampToValueAtTime(amp, when + duration * 0.13);
    envelope.gain.exponentialRampToValueAtTime(amp * 0.22, when + duration * 0.58);
    envelope.gain.exponentialRampToValueAtTime(FLOOR, when + duration);
    const disconnectFilter = this.route(filter, envelope, space, 0);
    source.connect(filter);
    source.onended = () => {
      source.disconnect();
      disconnectFilter();
    };
    source.start(when, Math.random());
    source.stop(when + duration + 0.02);
  }

  chord(notes, { duration, spacing, amp, space, type = 'sine' }) {
    notes.forEach((note, i) => {
      this.tone(note, { duration, delay: i * spacing, amp, space, type, pan: Math.sin(i * 2) * 0.45 });
    });
  }

  play(name) {
    if (!this.context || this.muted) return;

    switch (name) {
      case 'start':
        this.sweep({ frequency: 340, end: 1350, duration: 0.9, amp: 0.22 });
        this.chord([130.81, 196, 261.63, 392], { duration: 0.95, spacing: 0.095, amp: 0.068, space: 0.55 });
        break;
      case 'menu':
      case 'click':
      case 'pause':
      case 'resume':
        this.tone(440, { end: 520, duration: 0.16, amp: 0.064, space: 0.3, type: 'triangle' });
        break;
      case 'core':
      case 'collect':
        this.chord([392, 523.25, 659.25, 783.99], { duration: 0.65, spacing: 0.055, amp: 0.10, space: 0.62 });
        this.tone(1174.66, { delay: 0.13, duration: 0.42, amp: 0.045, attack: 0.01, space: 0.4 });
        break;
      case 'hit':
      case 'damage':
        this.sweep({ frequency: 1250, end: 115, duration: 0.36, amp: 0.52, type: 'lowpass' });
        this.tone(112, { end: 37, amp: 0.19, duration: 0.39, attack: 0.01, type: 'triangle' });
        break;
      case 'boost':
        this.sweep({ frequency: 170, end: 650, duration: 0.65, amp: 0.32 });
        this.tone(52, { end: 97, amp: 0.12, duration: 0.55, type: 'triangle' });
        break;
      case 'scan':
        this.tone(280, { end: 760, duration: 0.46, amp: 0.083, attack: 0.045, space: 0.58 });
        this.tone(540, { end: 990, duration: 0.33, delay: 0.14, amp: 0.052, space: 0.7 });
        break;
      case 'unlock':
      case 'extract':
      case 'extraction':
        this.tone(98, { end: 146.83, amp: 0.085, duration: 1.1, attack: 0.16, type: 'triangle' });
        this.chord([293.66, 440, 587.33, 880], { duration: 1.4, spacing: 0.12, amp: 0.074, space: 0.65 });
        break;
      case 'win':
      case 'victory':
        this.sweep({ frequency: 180, end: 940, duration: 1.45, amp: 0.19 });
        this.chord([130.81, 261.63, 392, 523.25, 659.25, 1046.5], { duration: 2.2, spacing: 0.145, amp: 0.079, space: 0.77 });
        break;
      case 'lose':
      case 'loss':
      case 'defeat':
        this.sweep({ frequency: 510, end: 98, duration: 1.3, amp: 0.31 });
        this.chord([261.63, 233.08, 155.56, 77.78], { duration: 1.6, spacing: 0.15, amp: 0.076, space: 0.66, type: 'triangle' });
        break;
    }
  }
}

export const audio = new AuroraAudio();
export default audio;
