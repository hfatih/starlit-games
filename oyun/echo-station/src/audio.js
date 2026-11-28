const effects = {
  step: [.20, 155, 61, .25, 1.0], crouch: [.14, 114, 51, .12, 1.3], land: [.28, 117, 43, .32, .9],
  breath: [.54, 620, 170, .13, .8], metal: [1.32, 702, 56, .26, 4],
  spark: [.22, 2150, 528, .15, 1.1], locker: [.34, 426, 66, .31, 1.3],
  door: [.75, 360, 45, .25, 1.8], deny: [.22, 488, 187, .13, 4],
  pickup: [.19, 998, 746, .098, 4.6], terminal: [.40, 989, 259, .13, 5],
  air: [.69, 917, 108, .19, 1.3], reload: [.40, 1768, 115, .20, 2.5],
  pistol: [.29, 1437, 65, .53, .95], shotgun: [.55, 1001, 38, .74, .74], energy: [.25, 1874, 101, .43, 4],
  tool: [.24, 414, 116, .31, 1], impact: [.16, 3011, 133, .15, 1.3],
  empty: [.11, 2181, 300, .13, .7], hurt: [.40, 191, 41, .47, .8],
  creature: [.79, 215, 54, .36, 1.8], alert: [.55, 594, 109, .44, 2.1],
  scuttle: [.23, 265, 61, .28, 1.4], strike: [.33, 459, 88, .51, 1.3],
  pain: [.41, 439, 63, .46, 2], death: [.61, 213, 33, .43, .98], alarm: [1, 318, 128, .27, 7],
};

export class Sound {
  constructor() {
    this.context = null;
    this.volume = .65;
    this.nextAmbient = 8;
    this.nextBreath = 0;
  }

  async start() {
    if (!this.context) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      this.context = new Audio();
      const c = this.context;
      this.master = c.createGain();
      this.master.gain.value = this.volume;
      const limiter = c.createDynamicsCompressor();
      this.master.connect(limiter).connect(c.destination);
      this.ambience = c.createGain();
      this.ambience.gain.value = .0001;
      this.ambience.connect(this.master);
      this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const wash = c.createBufferSource();
      wash.buffer = this.noise;
      wash.loop = true;
      const low = c.createBiquadFilter();
      low.type = 'lowpass';
      low.frequency.value = 185;
      wash.connect(low).connect(this.ambience);
      wash.start();
      for (const hz of [33, 49.7, 56.1]) {
        const hum = c.createOscillator();
        const mix = c.createGain();
        hum.frequency.value = hz;
        hum.type = hz === 33 ? 'sine' : 'triangle';
        mix.gain.value = hz === 33 ? .31 : .09;
        hum.connect(mix).connect(this.ambience);
        hum.start();
      }
    }
    if (this.context.state === 'suspended') await this.context.resume();
  }

  setVolume(volume) {
    this.volume = volume;
    if (this.context) this.master.gain.setTargetAtTime(volume, this.context.currentTime, .07);
  }

  active(playing) {
    if (this.context) this.ambience.gain.setTargetAtTime(playing ? .22 : .0001, this.context.currentTime, .43);
  }

  fx(id, x, z, loudness = 1) {
    const c = this.context;
    if (!c || c.state !== 'running') return;
    const [duration, frequency, pitch, level, resonance] = effects[id];
    const now = c.currentTime;
    const noise = c.createBufferSource(), filter = c.createBiquadFilter(), tone = c.createOscillator();
    const output = c.createGain(), toneGain = c.createGain();
    noise.buffer = this.noise;
    noise.playbackRate.value = .81 + Math.random() * .36;
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(frequency, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(frequency * .39, 35), now + duration);
    filter.Q.value = resonance;
    tone.type = ['creature', 'alert', 'energy', 'alarm'].includes(id) ? 'sawtooth' : 'sine';
    tone.frequency.setValueAtTime(pitch * (id === 'pickup' ? .72 : 1.43), now);
    tone.frequency.exponentialRampToValueAtTime(pitch, now + duration * .60);
    toneGain.gain.value = id === 'air' || id === 'breath' ? .024 : .21;
    tone.connect(toneGain).connect(output);
    noise.connect(filter).connect(output);
    output.gain.setValueAtTime(.001, now);
    output.gain.exponentialRampToValueAtTime(level * loudness, now + .018);
    output.gain.exponentialRampToValueAtTime(.001, now + duration);
    if (x === undefined) output.connect(this.master);
    else {
      const panner = c.createPanner();
      panner.panningModel = 'HRTF';
      panner.distanceModel = 'inverse';
      panner.refDistance = 2.1;
      panner.rolloffFactor = 1.1;
      panner.positionX.value = x;
      panner.positionY.value = .86;
      panner.positionZ.value = z;
      output.connect(panner).connect(this.master);
    }
    noise.start(now, Math.random() * .65, duration);
    tone.start();
    tone.stop(now + duration);
  }

  update(t, player, camera, vacuum, final) {
    if (!this.context) return;
    const l = this.context.listener;
    l.positionX.value = player.x;
    l.positionY.value = camera.position.y;
    l.positionZ.value = player.z;
    l.forwardX.value = -Math.sin(player.yaw) * Math.cos(player.pitch);
    l.forwardY.value = Math.sin(player.pitch);
    l.forwardZ.value = -Math.cos(player.yaw) * Math.cos(player.pitch);
    l.upY.value = 1;
    if (t > this.nextAmbient) {
      this.nextAmbient = t + (final ? 5 : 9 + Math.random() * 7);
      this.fx(final ? 'alarm' : vacuum ? 'spark' : 'metal', player.x + (Math.random() - .5) * 13, player.z + 5);
    }
    if (t > this.nextBreath && (player.stamina < 50 || player.oxygen < 43)) {
      this.nextBreath = t + (player.oxygen < 34 ? .81 : 1.46);
      this.fx('breath', undefined, undefined, player.oxygen < 25 ? 2 : 1.2);
    }
  }
}
