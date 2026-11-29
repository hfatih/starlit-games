// All sounds are synthesized locally. A user gesture opens the audio graph once.
export class RaceAudio {
  private context?: AudioContext;
  private master?: GainNode;
  private motor?: OscillatorNode;
  private turbine?: OscillatorNode;
  private engineGain?: GainNode;
  private turbineGain?: GainNode;
  private filter?: BiquadFilterNode;
  private noise?: AudioBuffer;
  enabled = true;

  unlock() {
    if (!this.enabled) return;
    try {
      if (!this.context) this.build();
      if (this.context?.state === 'suspended') void this.context.resume().catch(() => {});
    } catch { /* The race also runs without audio hardware. */ }
  }

  private build() {
    const ctx = this.context = new AudioContext();
    const master = this.master = ctx.createGain();
    master.gain.value = .48;
    master.connect(ctx.destination);
    const filter = this.filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 380;
    filter.Q.value = .8;
    filter.connect(master);
    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0;
    this.engineGain.connect(filter);
    this.motor = ctx.createOscillator();
    this.motor.type = 'sawtooth';
    this.motor.frequency.value = 40;
    this.motor.connect(this.engineGain);
    this.motor.start();
    this.turbineGain = ctx.createGain();
    this.turbineGain.gain.value = 0;
    this.turbineGain.connect(master);
    this.turbine = ctx.createOscillator();
    this.turbine.type = 'triangle';
    this.turbine.connect(this.turbineGain);
    this.turbine.start();
    const noise = this.noise = ctx.createBuffer(1, Math.round(ctx.sampleRate * .2), ctx.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }

  toggle(enabled: boolean) {
    this.enabled = enabled;
    if (enabled) this.unlock();
    if (this.context && this.master) {
      this.master.gain.setTargetAtTime(enabled ? .48 : 0, this.context.currentTime, .02);
    }
  }

  engine(speed: number, turbo: boolean, running: boolean) {
    const ctx = this.context;
    if (!ctx || !this.enabled) return;
    const t = ctx.currentTime;
    this.motor!.frequency.setTargetAtTime(34 + speed * 1.15, t, .12);
    this.filter!.frequency.setTargetAtTime(210 + speed * 9 + (turbo ? 450 : 0), t, .15);
    this.engineGain!.gain.setTargetAtTime(running ? .07 : 0, t, .08);
    this.turbine!.frequency.setTargetAtTime(205 + speed * 3.4, t, .12);
    this.turbineGain!.gain.setTargetAtTime(running && turbo ? .06 : 0, t, .06);
  }

  private note(frequency: number, delay: number, duration: number, volume = .18) {
    const ctx = this.context;
    if (!ctx || !this.enabled) return;
    const t = ctx.currentTime + delay;
    const tone = ctx.createOscillator(), envelope = ctx.createGain();
    tone.type = 'sine';
    tone.frequency.value = frequency;
    envelope.gain.setValueAtTime(.0001, t);
    envelope.gain.exponentialRampToValueAtTime(volume, t+.012);
    envelope.gain.exponentialRampToValueAtTime(.0001, t+duration);
    tone.connect(envelope).connect(this.master!);
    tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
    tone.start(t);
    tone.stop(t + duration + .01);
  }

  count(go = false) { this.note(go ? 792 : 396, 0, go ? .38 : .16); }
  charge() { this.note(690, 0, .12, .09); this.note(980, .09, .18, .08); }
  finish() { [396, 495, 594, 792].forEach((f, i) => this.note(f, .12*i, .46)); }
  scrape() {
    const ctx = this.context;
    if (!ctx || !this.noise || !this.enabled) return;
    const src = ctx.createBufferSource(), gain = ctx.createGain(), filter = ctx.createBiquadFilter();
    src.buffer = this.noise;
    filter.type = 'bandpass';
    filter.frequency.value = 1370;
    gain.gain.setValueAtTime(.28, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime+.17);
    src.connect(filter).connect(gain).connect(this.master!);
    src.onended = () => { src.disconnect(); filter.disconnect(); gain.disconnect(); };
    src.start(); src.stop(ctx.currentTime+.18);
  }
}
