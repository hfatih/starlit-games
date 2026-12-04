import type { Settings } from './save'

type Ambience = 'shore' | 'cistern' | 'heights'

const mix: Record<Ambience, readonly [surf: number, wind: number, interior: number]> = {
  shore: [0.24, 0.075, 0],
  cistern: [0.025, 0.025, 0.11],
  heights: [0.12, 0.135, 0.015],
}

export class CoastalAudio {
  private context?: AudioContext
  private master?: GainNode
  private atmosphere?: GainNode
  private bands: GainNode[] = []
  private noise?: AudioBuffer
  private settings: Settings
  private area: Ambience = 'shore'
  private creakAt = 0
  private dropAt = 0

  constructor(settings: Settings) {
    this.settings = settings
  }

  async unlock() {
    try {
      if (!this.context) this.create()
      if (!document.hidden && this.context?.state === 'suspended') await this.context.resume()
    } catch {
      // Gameplay can continue when audio is unavailable.
    }
  }

  private create() {
    const context = new AudioContext()
    this.context = context
    this.master = context.createGain()
    this.master.gain.value = this.settings.muted ? 0 : this.settings.volume
    this.master.connect(context.destination)
    this.atmosphere = context.createGain()
    this.atmosphere.connect(this.master)
    const length = context.sampleRate * 5
    this.noise = context.createBuffer(1, length, context.sampleRate)
    const samples = this.noise.getChannelData(0)
    let seed = 8675309
    for (let i = 0; i < length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      samples[i] = seed / 2147483648 - 1
    }
    const source = context.createBufferSource()
    source.buffer = this.noise
    source.loop = true
    const filters: [BiquadFilterType, number, number][] = [
      ['lowpass', 560, 0.3],
      ['bandpass', 820, 0.7],
      ['bandpass', 220, 0.55],
    ]
    this.bands = filters.map(([type, frequency, q]) => {
      const filter = context.createBiquadFilter()
      filter.type = type
      filter.frequency.value = frequency
      filter.Q.value = q
      const gain = context.createGain()
      gain.gain.value = 0
      source.connect(filter).connect(gain).connect(this.atmosphere!)
      return gain
    })
    this.setArea(this.area)
    const tide = context.createOscillator()
    const swing = context.createGain()
    const swell = context.createGain()
    swell.gain.value = 0.7
    this.bands[0].disconnect()
    this.bands[0].connect(swell).connect(this.atmosphere)
    tide.frequency.value = 0.18
    swing.gain.value = 0.23
    tide.connect(swing).connect(swell.gain)
    source.start()
    tide.start()
  }

  apply(settings: Settings) {
    this.settings = settings
    const time = this.context?.currentTime ?? 0
    this.master?.gain.setTargetAtTime(settings.muted ? 0 : settings.volume, time, 0.06)
  }

  setArea(area: Ambience) {
    this.area = area
    const time = this.context?.currentTime ?? 0
    this.bands.forEach((band, i) => band.gain.setTargetAtTime(mix[area][i], time, 0.65))
  }

  update(millNearby: boolean) {
    if (this.context?.state !== 'running' || this.settings.muted) return
    const time = this.context.currentTime
    if (millNearby && time >= this.creakAt) {
      this.creakAt = time + 2.8
      this.tone(95, 0.36, 0.035, 'triangle', 67)
      this.tap(380, 0.18, 0.09)
    }
    if (this.area === 'cistern' && time >= this.dropAt) {
      this.dropAt = time + 3.2 + Math.sin(time) * 0.55
      this.tone(1360, 0.19, 0.045, 'sine', 610)
    }
  }

  step(wood: boolean, beat: number) {
    this.tap(wood ? 370 + 55 * beat : 1080 - 140 * beat, wood ? 0.12 : 0.083, 0.23)
    this.tone(wood ? 91 : 74, 0.08, 0.055, 'sine', 48)
  }

  mechanism(prism = false) {
    this.tap(prism ? 1240 : 560, 0.095, 0.17)
    if (prism) this.tone(635, 0.3, 0.09, 'sine', 925)
  }

  bell(hz: number) {
    this.tap(900, 0.12, 0.15)
    this.tone(hz, 1.35, 0.18, 'sine')
    this.tone(hz * 2.005, 0.82, 0.085, 'sine')
    this.tone(hz * 2.71, 0.59, 0.045, 'sine')
  }

  solve(final = false) {
    const context = this.context
    if (!context || !this.atmosphere) return
    const time = context.currentTime
    const gain = this.atmosphere.gain
    gain.cancelScheduledValues(time)
    gain.setTargetAtTime(0.35, time, 0.08)
    gain.setTargetAtTime(1, time + (final ? 2.7 : 0.55), 0.7)
    const notes = final ? [130.81, 196, 261.63, 329.63, 392] : [261.63, 392, 523.25]
    notes.forEach((hz, i) => this.tone(hz, final ? 3.7 : 0.85, final ? 0.12 : 0.13, 'sine', hz, i * (final ? 0.3 : 0.115)))
  }

  async visibility(hidden: boolean) {
    try {
      if (hidden && this.context?.state === 'running') await this.context.suspend()
      else if (!hidden && this.context?.state === 'suspended') await this.context.resume()
    } catch {
      // Browsers can defer resume until the next user gesture.
    }
  }

  dispose() {
    if (this.context && this.context.state !== 'closed') void this.context.close()
  }

  private tone(hz: number, duration: number, level: number, type: OscillatorType, endHz = hz, delay = 0) {
    const context = this.context
    if (!context || !this.master || this.settings.muted || context.state !== 'running') return
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    const time = context.currentTime + delay
    oscillator.type = type
    oscillator.frequency.setValueAtTime(hz, time)
    oscillator.frequency.exponentialRampToValueAtTime(endHz, time + duration * 0.65)
    envelope.gain.setValueAtTime(0.0001, time)
    envelope.gain.exponentialRampToValueAtTime(level, time + 0.015)
    envelope.gain.exponentialRampToValueAtTime(0.0001, time + duration)
    oscillator.connect(envelope).connect(this.master)
    oscillator.start(time)
    oscillator.stop(time + duration)
  }

  private tap(frequency: number, duration: number, level: number) {
    const context = this.context
    if (!context || !this.noise || !this.master || this.settings.muted || context.state !== 'running') return
    const sound = context.createBufferSource()
    sound.buffer = this.noise
    const filter = context.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = frequency
    filter.Q.value = 0.85
    const gain = context.createGain()
    const time = context.currentTime
    gain.gain.value = level
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration)
    sound.connect(filter).connect(gain).connect(this.master)
    sound.start(time, (time * 1.7) % 4)
    sound.stop(time + duration)
  }
}
