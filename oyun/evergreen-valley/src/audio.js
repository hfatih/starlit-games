// The score and ambience use locally synthesized audio, so play works offline.
const score = [
  [50, 57, 62, 66, 69], [43, 55, 59, 62, 69],
  [47, 54, 59, 62, 66], [45, 57, 61, 64, 69],
  [43, 55, 59, 62, 67], [50, 57, 62, 66, 69],
  [40, 55, 59, 64, 67], [45, 57, 62, 64, 69],
]
const phrases = [
  [[0, 0], [.75, 2], [1.5, 4], [2.75, 3], [3.5, 1]],
  [[0, 0], [1, 1], [1.75, 2], [2.5, 3]],
  [[0, 0], [.75, 1], [1.75, 4], [3, 2]],
  [[0, 0], [1.5, 1], [2, 2], [3.25, 3]],
]
const midiHz = note => 440 * 2 ** ((note - 69) / 12)
const between = (min, max) => min + Math.random() * (max - min)
const floor = .0001

export function createAudio() {
  let audio, master, musicBus, buffer, breeze, rain, stream, motor, motorPitch
  let wanted = false
  let nextMix = 0, nextBird = 2, nextBar = 2, bar = 0, nextThunder = 10
  const settings = { volume: .72, muted: false, music: true }

  function gainTo(destination, volume = 1) {
    const node = audio.createGain()
    node.gain.value = volume
    node.connect(destination)
    return node
  }

  function noiseBed(type, frequency, resonance) {
    const filter = audio.createBiquadFilter()
    filter.type = type
    filter.frequency.value = frequency
    filter.Q.value = resonance
    const gain = gainTo(master, 0)
    filter.connect(gain)
    const source = audio.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.connect(filter)
    source.start(0, Math.random() * buffer.duration)
    return gain.gain
  }

  function initialize() {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return
    audio = new Audio({ latencyHint: 'interactive' })
    master = gainTo(audio.destination, 0)
    musicBus = gainTo(master, settings.music ? 1 : 0)

    // A short reflected note gives the dry plucked strings a sense of space.
    const delay = audio.createDelay(.5)
    const reflected = gainTo(master, .11)
    delay.delayTime.value = .17
    musicBus.connect(delay)
    delay.connect(reflected)

    buffer = audio.createBuffer(1, audio.sampleRate * 3, audio.sampleRate)
    const samples = buffer.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
    breeze = noiseBed('lowpass', 360, .4)
    rain = noiseBed('highpass', 1600, .5)
    stream = noiseBed('bandpass', 1500, .65)

    const engineTone = audio.createBiquadFilter()
    engineTone.type = 'lowpass'
    engineTone.frequency.value = 300
    const engineGain = gainTo(master, 0)
    engineTone.connect(engineGain)
    const engine = audio.createOscillator()
    engine.type = 'sawtooth'
    engine.frequency.value = 40
    engine.connect(engineTone)
    engine.start()
    motor = engineGain.gain
    motorPitch = engine.frequency
  }

  function configure(options = {}) {
    const { volume, muted, music } = options
    if (typeof volume === 'number' && Number.isFinite(volume)) {
      settings.volume = Math.min(1, Math.max(0, volume))
    }
    if (typeof muted === 'boolean') settings.muted = muted
    if (typeof music === 'boolean') settings.music = music
    if (!audio) return
    const now = audio.currentTime
    master.gain.setTargetAtTime(settings.muted ? 0 : settings.volume, now, .025)
    musicBus.gain.setTargetAtTime(settings.music ? 1 : 0, now, .04)
  }

  async function unlock() {
    wanted = true
    if (document.hidden) return
    try {
      if (!audio) initialize()
      if (!audio) return
      if (audio.state !== 'running') await audio.resume()
      if (!wanted || document.hidden) {
        await audio.suspend()
        return
      }
      configure()
    } catch {
      // A later trusted gesture can retry if the browser defers playback.
    }
  }

  function suspend() {
    wanted = false
    if (audio && audio.state === 'running') audio.suspend().catch(() => {})
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (audio?.state === 'running') audio.suspend().catch(() => {})
    } else if (wanted) unlock()
  })

  function tone(at, seconds, startHz, endHz, amplitude, type = 'sine', destination = master) {
    const oscillator = audio.createOscillator()
    const gain = gainTo(destination, floor)
    oscillator.type = type
    oscillator.frequency.setValueAtTime(startHz, at)
    oscillator.frequency.exponentialRampToValueAtTime(endHz, at + seconds * .83)
    gain.gain.setValueAtTime(floor, at)
    gain.gain.exponentialRampToValueAtTime(amplitude, at + Math.min(.014, seconds / 4))
    gain.gain.exponentialRampToValueAtTime(floor, at + seconds)
    oscillator.connect(gain)
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect() }
    oscillator.start(at)
    oscillator.stop(at + seconds + .01)
  }

  function noise(at, seconds, frequency, amplitude, type = 'bandpass') {
    const source = audio.createBufferSource()
    source.buffer = buffer
    const filter = audio.createBiquadFilter()
    filter.type = type
    filter.frequency.value = frequency
    filter.Q.value = .8
    const gain = gainTo(master, floor)
    gain.gain.setValueAtTime(floor, at)
    gain.gain.exponentialRampToValueAtTime(amplitude, at + Math.min(.017, seconds / 3))
    gain.gain.exponentialRampToValueAtTime(floor, at + seconds)
    source.connect(filter)
    filter.connect(gain)
    source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect() }
    source.start(at, between(0, 2))
    source.stop(at + seconds + .01)
  }

  function effect(kind) {
    if (!wanted || !audio || audio.state !== 'running' || settings.muted || document.hidden) return
    const now = audio.currentTime
    switch (kind) {
      case 'step': case 'footstep': case 'run': case 'land': case 'jump': {
        const weight = kind === 'land' ? 1.45 : kind === 'run' ? 1.18 : .82
        noise(now, .12, between(360, 620), .2 * weight, 'lowpass')
        noise(now + .023, .09, between(1150, 1850), .045 * weight)
        break
      }
      case 'till': case 'hoe': case 'mine': case 'build': case 'repair':
        noise(now, .16, 430, .37, 'lowpass')
        tone(now + .012, .13, kind === 'mine' ? 1150 : 270, 170, .10, 'triangle')
        break
      case 'swing': case 'tool':
        noise(now, .19, 1200, .08)
        break
      case 'water': case 'waterAnimal': case 'fish': case 'refuel':
        noise(now, .42, 1700, .19)
        for (let i = 0; i < 3; i++) {
          const hz = between(500, 1300)
          tone(now + .045 * i, .095, hz, hz * .55, .04)
        }
        break
      case 'plant': case 'seed': case 'weed': case 'forage': case 'fertilize': case 'feed':
        noise(now, .17, 2200, .14)
        noise(now + .055, .12, 700, .22)
        break
      case 'harvest': case 'collect': case 'pickup': case 'craft':
        noise(now, .12, 1700, .17)
        tone(now + .028, .17, 520, 515, .07, 'triangle')
        tone(now + .11, .22, 780, 777, .053, 'triangle')
        break
      case 'chicken': case 'animal': case 'adopt':
        tone(now, .13, 545, 310, .08, 'triangle')
        tone(now + .15, .12, 600, 390, .07, 'triangle')
        break
      case 'cow':
        tone(now, .65, 160, 96, .08, 'triangle')
        break
      case 'enter': case 'exit':
        noise(now, .16, 340, .3, 'lowpass')
        tone(now, .18, 120, 55, .12, 'triangle')
        break
      case 'buy': case 'sell': case 'deliver': case 'research': case 'village':
        tone(now, .145, 780, 778, .075)
        tone(now + .075, .26, 1040, 1035, .065)
        break
      case 'tractor': case 'drive': case 'tractorWork': break
      default:
        tone(now, .083, 385, 295, .04, 'triangle')
    }
  }

  function playBar(now) {
    const chord = score[bar % score.length]
    const rhythm = phrases[bar % phrases.length]
    const beat = .88
    for (const [offset, voice] of rhythm) {
      const hz = midiHz(chord[voice])
      const at = now + .018 + offset * beat
      const strength = voice === 0 ? .088 : .061
      tone(at, 1.31, hz * 1.002, hz, strength, 'triangle', musicBus)
      tone(at, .42, hz * 2, hz * 1.997, strength * .24, 'sine', musicBus)
    }
    bar++
    return beat * 4 + (bar % 4 === 0 ? 5 : 0)
  }

  function ambience(dt, env = {}, ctx = {}) {
    if (!wanted || !audio || audio.state !== 'running' || document.hidden) return
    const now = audio.currentTime
    if (now < nextMix) return
    nextMix = now + .24
    const weather = env.weatherId || 'sunny'
    const wet = /storm|rain/i.test(weather)
    const storm = /storm/.test(weather)
    const windy = /wind|storm/.test(weather)
    const day = (env.hour ?? 10) >= 5 && (env.hour ?? 10) < 20
    const location = ctx.location || ''
    breeze.setTargetAtTime((windy ? .22 : .066) * (1 + .21 * Math.sin(now * .36)), now, .75)
    rain.setTargetAtTime(wet ? (storm ? .11 : .065) : 0, now, 1)
    stream.setTargetAtTime(location === 'water' ? .085 : 0, now, .85)
    motor.setTargetAtTime(ctx.driving ? .082 : 0, now, .14)
    motorPitch.setTargetAtTime(45 + 3 * Math.sin(now * 2.2), now, .27)
    if (settings.muted || settings.volume === 0) return

    if (now >= nextBird) {
      if (!wet && day) {
        const hz = between(2150, 3150)
        const level = location === 'forest' ? .038 : .026
        tone(now, .13, hz, hz * 1.28, level)
        tone(now + .17, .13, hz * 1.18, hz * .88, level * .9)
        if (Math.random() < .38) tone(now + .38, .15, hz, hz * 1.1, level * .84)
      } else if (!wet && env.seasonId !== 'winter') {
        for (let i = 0; i < 3; i++) tone(now + i * .052, .039, 2690, 2810, .014)
      }
      nextBird = now + between(4, 10)
    }
    if (storm && now >= nextThunder) {
      noise(now, 1.7, 85, .38, 'lowpass')
      noise(now + .41, 1.4, 140, .24, 'lowpass')
      nextThunder = now + between(14, 28)
    }
    if (settings.music && now >= nextBar) nextBar = now + playBar(now)
  }

  return { unlock, effect, ambience, configure, suspend }
}
