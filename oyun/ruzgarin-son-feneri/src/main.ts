import {
  ACESFilmicToneMapping, PCFSoftShadowMap, PerspectiveCamera, Scene,
  SRGBColorSpace, Vector3, WebGLRenderer, MathUtils, Mesh, InstancedMesh,
  type BufferGeometry, type Material, type Texture,
} from 'three'
import { CoastalAudio } from './audio'
import { Input, type InputFrame } from './input'
import { createMechanisms, type Target } from './mechanisms'
import { Player } from './player'
import {
  BELL_IDS, BELL_TONES, HINTS, OBJECTIVES, createPuzzles, lightLighthouse, ringBell, stageOf, turnPrism, turnWind,
  type PuzzleState, type Stage,
} from './puzzles'
import { GameStorage, checkpointFor, type Checkpoint, type Settings } from './save'
import { GameUI } from './ui'
import { createWorld, finalView, titleView } from './world'
import './style.css'

type Mode = 'loading' | 'title' | 'playing' | 'pause' | 'cinematic' | 'ending' | 'error'
const STEP = 1 / 120
const INTRO_SECONDS = 1.65
const FINALE_SECONDS = 6
const ZERO_INPUT: InputFrame = { moveX: 0, moveY: 0, orbitX: 0, orbitY: 0, turn: 0 }
const OPENING_EYE = new Vector3(...titleView.eye)
const OPENING_LOOK = new Vector3(...titleView.target)
const FINALE_EYE = new Vector3(...finalView.eye)
const FINALE_LOOK = new Vector3(...finalView.target)
const SOLVE_MESSAGES = {
  wind: 'Değirmen yeniden dönüyor. Cam Sarnıç’ın kapısı açıldı.',
  light: 'Işık alıcıya ulaştı. Taş köprü karşı kıyıya uzanıyor.',
  bells: 'Üç taş işaret de parladı. Fener kapısı açıldı.',
}
const ease = (value: number) => value * value * (3 - 2 * value)

class LighthouseGame {
  private readonly ui: GameUI
  private readonly listeners = new AbortController()
  private readonly audio: CoastalAudio
  private readonly scene = new Scene()
  private readonly camera = new PerspectiveCamera(50, 1, 0.12, 310)
  private renderer?: WebGLRenderer
  private world?: ReturnType<typeof createWorld>
  private mechanisms?: ReturnType<typeof createMechanisms>
  private player?: Player
  private input?: Input
  private state = createPuzzles()
  private settings: Settings
  private mode: Mode = 'loading'
  private renderHandle = 0
  private recoveryTimer = 0
  private priorMode: Mode = 'title'
  private contextLost = false
  private disposed = false
  private elapsed = 0
  private worldTime = 0
  private lastTime = 0
  private carry = 0
  private intro = 0
  private finale = 0
  private runCheckpoint: Checkpoint = 'dock'
  private hints: Partial<Record<Stage, number>> = {}
  private tutorial: 'move' | 'interact' | null = null
  private area = ''
  private currentTarget?: Target
  private currentLabel: string | null = null
  private high = false
  private footTravel = 0
  private footBeat = 0
  private safeTime = 0
  private readonly lastSafe = new Vector3()
  private readonly cameraEye = new Vector3()
  private readonly cameraLook = new Vector3()
  private readonly startEye = new Vector3()
  private readonly startLook = new Vector3()
  private readonly motionEye = new Vector3()
  private readonly motionLook = new Vector3()
  private readonly direction = new Vector3()
  private readonly toTarget = new Vector3()

  constructor(private readonly restart: () => void, private readonly storage: GameStorage) {
    this.settings = storage.getSettings()
    this.audio = new CoastalAudio(this.settings)
    this.ui = new GameUI({
      newGame: () => this.start(false),
      continueGame: () => this.start(true),
      pause: () => this.pause(),
      resume: () => this.resume(),
      interact: () => this.interact(),
      hint: () => this.hint(),
      skipFinal: () => this.endFinale(),
      returnToCoast: () => this.resume(),
      mainMenu: () => this.title(),
      retry: () => this.restart(),
      changeSettings: settings => this.applySettings(settings),
    })
    this.ui.setSettings(this.settings)
    this.ui.setStorageWarning(!this.storage.available)
    this.ui.setLoading('Kıyı hazırlanıyor…')
    this.show('loading')
    const signal = this.listeners.signal
    window.addEventListener('resize', this.resize, { signal })
    window.addEventListener('pagehide', event => {
      if (!event.persisted) this.dispose()
    }, { signal })
    document.addEventListener('visibilitychange', this.visibility, { signal })
    document.addEventListener('pointerdown', this.unlockAudio, { signal })
    document.addEventListener('keydown', this.unlockAudio, { signal })
    this.ui.canvas.addEventListener('webglcontextlost', this.loseContext, { signal })
    this.ui.canvas.addEventListener('webglcontextrestored', this.restoreContext, { signal })
    this.renderHandle = requestAnimationFrame(() => this.boot())
  }

  private boot() {
    if (this.disposed) return
    this.renderHandle = 0
    const context = this.ui.canvas.getContext('webgl2', {
      alpha: false,
      antialias: true,
      depth: true,
      powerPreference: 'high-performance',
    })
    if (!context) {
      this.fail('Bu tarayıcıda WebGL 2 başlatılamıyor. Donanım hızlandırmayı açıp yeniden deneyin.')
      return
    }
    try {
      this.renderer = new WebGLRenderer({ canvas: this.ui.canvas, context })
      this.renderer.outputColorSpace = SRGBColorSpace
      this.renderer.toneMapping = ACESFilmicToneMapping
      this.renderer.toneMappingExposure = 1.13
      this.renderer.shadowMap.type = PCFSoftShadowMap
      this.ui.setLoading('İskele ve patikalar kuruluyor…')
      this.world = createWorld(this.scene)
      this.renderHandle = requestAnimationFrame(() => this.finishBoot())
    } catch (error) {
      console.error(error)
      this.fail('Kıyının 3B sahnesi hazırlanırken bir sorun oluştu.')
    }
  }

  private finishBoot() {
    if (this.disposed || !this.world) return
    this.renderHandle = 0
    try {
      this.mechanisms = createMechanisms(this.scene)
      this.player = new Player(this.camera, this.world)
      this.scene.add(this.player.model)
      this.input = new Input(this.ui.canvas, this.ui.movePad, this.ui.moveThumb, {
        interact: () => this.interact(),
        hint: () => this.hint(),
        pause: () => this.pauseKey(),
      })
      this.resize()
      this.title()
      if (import.meta.env.MODE === 'test') {
        Object.defineProperty(window, '__fenerTest', {
          configurable: true,
          value: () => ({
            mode: this.mode, coordinates: this.player!.position.toArray(), yaw: this.player!.yaw,
            target: this.currentTarget?.id, progress: this.state.progress,
            prism: this.state.prism, wind: this.state.wind, bells: this.state.bells,
            access: [this.mechanisms!.windGateReady, this.mechanisms!.bridgeReady, this.mechanisms!.bellGateReady],
            drawCalls: this.renderer!.info.render.calls, triangles: this.renderer!.info.render.triangles,
          }),
        })
      }
      this.renderHandle = requestAnimationFrame(this.frame)
    } catch (error) {
      console.error(error)
      this.fail('Oyun dünyası hazırlanırken bir sorun oluştu.')
    }
  }

  private unlockAudio = () => { void this.audio.unlock() }

  private visibility = () => {
    this.lastTime = 0
    this.carry = 0
    this.input?.clear()
    this.player?.clearMotion()
    void this.audio.visibility(document.hidden)
  }

  private loseContext = (event: Event) => {
    event.preventDefault()
    if (this.disposed) return
    this.contextLost = true
    this.priorMode = this.mode
    this.input?.setEnabled(false)
    this.input?.clear()
    this.player?.clearMotion()
    window.clearTimeout(this.recoveryTimer)
    this.ui.setLoading('Grafik bağlantısı yeniden kuruluyor…')
    this.ui.show('loading')
    this.recoveryTimer = window.setTimeout(() => {
      if (this.contextLost) {
        this.ui.setError('Grafik bağlantısı geri gelmedi. Kayıt noktasından yeniden başlatabilirsiniz.')
        this.ui.show('error')
      }
    }, 4500)
  }

  private restoreContext = () => {
    if (this.disposed) return
    window.clearTimeout(this.recoveryTimer)
    this.contextLost = false
    this.lastTime = 0
    this.carry = 0
    if (!this.player) {
      this.restart()
      return
    }
    this.resize()
    this.show(this.priorMode)
  }

  private fail(message: string) {
    this.ui.setError(message)
    this.show('error')
  }

  private resize = () => {
    const { innerWidth: width, innerHeight: height } = window
    this.camera.aspect = Math.max(1, width) / Math.max(1, height)
    this.camera.fov = width < height ? 58 : 50
    this.camera.updateProjectionMatrix()
    this.applyQuality()
  }

  private show(mode: Mode) {
    this.mode = mode
    this.ui.show(mode)
    this.refreshInput()
  }

  private refreshInput() {
    this.input?.setEnabled(this.mode === 'playing' && !this.ui.hasSign && !this.intro && !this.contextLost)
  }

  private applySettings(settings: Settings) {
    this.settings = settings
    this.ui.setSettings(settings)
    this.audio.apply(settings)
    this.storage.saveSettings(settings)
    this.ui.setStorageWarning(!this.storage.available)
    this.applyQuality()
    if (settings.reducedMotion && this.mode === 'cinematic') this.endFinale()
  }

  private applyQuality() {
    if (!this.renderer) return
    const autoHigh = !this.ui.mobile && (navigator.hardwareConcurrency || 4) > 4
    this.high = this.settings.quality === 'high' || (this.settings.quality === 'auto' && autoHigh)
    const ratio = this.high ? Math.min(devicePixelRatio || 1, 1.5) : Math.min(devicePixelRatio || 1, 0.9)
    this.renderer.setPixelRatio(ratio)
    this.renderer.setSize(Math.max(1, innerWidth), Math.max(1, innerHeight), false)
    this.renderer.shadowMap.enabled = this.high
    this.player?.setHighQuality(this.high)
  }

  private title() {
    if (!this.mechanisms || !this.player) return
    this.intro = 0
    this.finale = 0
    this.state = createPuzzles()
    this.ui.setSave(Boolean(this.storage.getSave()))
    this.ui.setTutorial(null)
    this.ui.closeSign()
    this.mechanisms.sync(this.state, true)
    this.mechanisms.setFinale(0)
    this.world?.setLit(false, 0)
    this.place('dock')
    this.setCamera(OPENING_EYE, OPENING_LOOK)
    this.currentTarget = undefined
    this.setTargetLabel(null)
    this.audio.setArea('shore')
    this.show('title')
  }

  private start(resume: boolean) {
    if (this.mode !== 'title' || !this.world || !this.mechanisms || !this.player || this.contextLost) return
    const saved = resume ? this.storage.getSave() : null
    if (resume && !saved) return
    this.state = createPuzzles(saved?.progress)
    this.elapsed = saved?.elapsedSeconds ?? 0
    this.runCheckpoint = saved?.checkpoint ?? 'dock'
    this.hints = {}
    this.tutorial = saved ? null : 'move'
    this.mechanisms.sync(this.state, true)
    const lit = this.state.progress.lighthouse
    this.mechanisms.setFinale(lit ? 1 : 0)
    this.world.setLit(lit, lit ? 1 : 0)
    this.syncAccess()
    this.place(this.runCheckpoint)
    this.save()
    this.updateObjective()
    this.updateArea(true)
    this.ui.setTutorial(this.tutorial)
    this.startEye.copy(this.camera.position)
    this.camera.getWorldDirection(this.direction)
    this.startLook.copy(this.camera.position).addScaledVector(this.direction, 18)
    this.intro = !resume && !this.settings.reducedMotion ? INTRO_SECONDS : 0
    this.show('playing')
    if (!this.intro) this.player.render(0, ZERO_INPUT, this.settings, false, true)
  }

  private place(checkpoint: Checkpoint) {
    if (!this.player || !this.world) return
    const [x, y, z] = this.world.checkpoints[checkpoint]
    this.player.reset(x, y, z, Math.PI)
    this.lastSafe.set(x, y, z)
    this.footTravel = 0
    this.safeTime = 0
    this.carry = 0
  }

  private save() {
    this.storage.save({
      version: 1, progress: this.state.progress,
      checkpoint: this.runCheckpoint, elapsedSeconds: this.elapsed,
    })
    this.ui.setSave(true)
    this.ui.setStorageWarning(!this.storage.available)
  }

  private pauseKey() {
    if (this.contextLost) return
    if (this.ui.closeOverlay()) {
      this.input?.clear()
      this.refreshInput()
      return
    }
    if (this.mode === 'pause') this.resume()
    else if (this.mode === 'playing') this.pause()
    else if (this.mode === 'cinematic') this.endFinale()
  }

  private pause() {
    if (this.mode !== 'playing' || this.contextLost) return
    this.input?.clear()
    this.player?.clearMotion()
    this.show('pause')
  }

  private resume() {
    if ((this.mode !== 'pause' && this.mode !== 'ending') || this.contextLost) return
    const afterEnding = this.mode === 'ending'
    this.show('playing')
    if (afterEnding) this.player?.render(0, ZERO_INPUT, this.settings, false, true)
  }

  private hint() {
    if (this.mode !== 'playing' || this.ui.hasSign || this.contextLost) return
    const stage = stageOf(this.state.progress)
    const index = Math.min(this.hints[stage] ?? 0, 2)
    this.hints[stage] = index + 1
    this.ui.showHint(HINTS[stage][index])
  }

  private interact() {
    if (this.mode !== 'playing' || this.contextLost || this.intro || !this.mechanisms || !this.player) return
    if (this.ui.closeSign()) {
      this.refreshInput()
      return
    }
    this.findTarget()
    const target = this.currentTarget
    if (!target) return
    this.player.lookToward(target.position)
    if (this.tutorial === 'interact') {
      this.tutorial = null
      this.ui.setTutorial(null)
    }
    if (target.kind === 'sign') {
      this.input?.clear()
      this.player.clearMotion()
      this.ui.showSign(target.title(this.state), target.text ?? '')
      this.refreshInput()
      return
    }
    if (target.kind === 'gate') {
      this.ui.notify(target.text ?? 'Geçit henüz açılmadı.')
      return
    }
    if (target.kind === 'lever') {
      if (this.state.progress.bells && !this.state.progress.lighthouse) this.beginFinale()
      else if (this.state.progress.lighthouse) this.ui.notify('Fener denizi aydınlatıyor.')
      return
    }
    const index = target.index
    if (index === undefined) return
    if (target.kind === 'wind') {
      const result = turnWind(this.state, index)
      if (result.moved) this.audio.mechanism()
      this.receive(result, 'wind')
    } else if (target.kind === 'prism') {
      const result = turnPrism(this.state, index)
      if (result.moved) this.audio.mechanism(true)
      this.receive(result, 'light')
    } else if (target.kind === 'bell') {
      const bell = BELL_IDS[index]
      if (!bell) return
      const result = ringBell(this.state, bell)
      if (result.moved) {
        this.mechanisms.ring(index)
        this.audio.bell(BELL_TONES[bell])
      }
      this.receive(result, 'bells')
      if (result.wrong) this.ui.notify('Ses dağıldı. Baştan dene.')
    }
    this.findTarget()
  }

  private receive(result: { state: PuzzleState, moved: boolean, solved: boolean }, puzzle: keyof typeof SOLVE_MESSAGES) {
    if (!result.moved && !result.solved) return
    this.state = result.state
    this.mechanisms?.sync(this.state)
    if (result.solved) {
      this.runCheckpoint = checkpointFor(this.state.progress)
      this.save()
      this.updateObjective()
      this.ui.notify(SOLVE_MESSAGES[puzzle])
      this.audio.solve()
    }
  }

  private beginFinale() {
    const result = lightLighthouse(this.state)
    if (!result.solved) return
    this.state = result.state
    this.runCheckpoint = 'lighthouse'
    this.save()
    this.updateObjective()
    this.mechanisms?.sync(this.state)
    this.mechanisms?.setFinale(0)
    this.input?.clear()
    this.player?.clearMotion()
    this.setTargetLabel(null)
    this.startEye.copy(this.camera.position)
    this.camera.getWorldDirection(this.direction)
    this.startLook.copy(this.camera.position).addScaledVector(this.direction, 5)
    this.finale = 0
    this.audio.solve(true)
    this.show('cinematic')
    if (this.settings.reducedMotion) this.endFinale()
  }

  private endFinale() {
    if (this.mode !== 'cinematic') return
    this.mechanisms?.setFinale(1)
    this.world?.setLit(true, 1)
    this.setCamera(FINALE_EYE, FINALE_LOOK)
    this.show('ending')
  }

  private setCamera(eye: Vector3, look: Vector3) {
    this.camera.position.copy(eye)
    this.camera.lookAt(look)
    this.camera.updateMatrixWorld()
  }

  private updateObjective() {
    const { wind, light, bells } = this.state.progress
    this.ui.setObjective(OBJECTIVES[stageOf(this.state.progress)], [wind, light, bells])
  }

  private updateArea(force = false) {
    if (!this.player) return
    const { x, z } = this.player.position
    const label = z < -17 ? 'Kırık İskele'
      : z < -2 ? 'Kıyı Patikası'
        : x < -9 && z >= 9 && z < 19 ? 'Seyir Çıkıntısı'
          : z < 17.5 ? 'Rüzgâr Terası'
            : z < 35 ? 'Cam Sarnıç'
              : z < 43 ? 'Taş Köprü'
                : z < 59 ? 'Çan Avlusu' : 'Fener Odası'
    if (label === this.area && !force) return
    this.area = label
    this.ui.setLocation(label)
    this.audio.setArea(z >= 17.5 && z < 35 ? 'cistern' : z < -17 ? 'shore' : 'heights')
  }

  private syncAccess() {
    if (!this.mechanisms) return
    this.world?.setAccess(this.mechanisms.windGateReady, this.mechanisms.bridgeReady, this.mechanisms.bellGateReady)
  }

  private findTarget() {
    if (!this.player || !this.mechanisms || this.ui.hasSign || this.intro) return
    const feet = this.player.position
    this.camera.getWorldDirection(this.direction)
    let best: Target | undefined
    let score = Infinity
    for (const target of this.mechanisms.targets) {
      if (target.available && !target.available(this.state)) continue
      this.toTarget.copy(target.position).sub(feet)
      this.toTarget.y -= 1.05
      const distance = this.toTarget.length()
      const held = this.currentTarget === target
      if (distance > (held ? 2.18 : 2.02) || !this.player.canSee(target.position)) continue
      const offCenter = 1 - this.direction.dot(this.toTarget.normalize())
      const rank = distance + offCenter * 0.23 - (held ? 0.13 : 0)
      if (rank < score) {
        best = target
        score = rank
      }
    }
    this.currentTarget = best
    this.setTargetLabel(best ? best.title(this.state) : null)
  }

  private setTargetLabel(value: string | null) {
    if (value === this.currentLabel) return
    this.currentLabel = value
    this.ui.setTarget(value)
  }

  private stepMovement(dt: number, input: InputFrame) {
    if (!this.player || !this.world) return
    const moving = !this.ui.hasSign && !this.intro
    this.carry += dt
    let steps = 0
    while (this.carry >= STEP && steps++ < 12) {
      this.player.step(STEP, moving ? input : ZERO_INPUT)
      this.carry -= STEP
    }
    if (steps >= 12) this.carry = 0
    const { x, y, z } = this.player.position
    if (this.player.fell) {
      const p = this.lastSafe
      this.player.reset(p.x, p.y, p.z, this.player.yaw)
      this.player.render(0, ZERO_INPUT, this.settings, false, true)
      this.ui.notify('Son güvenli noktaya döndün.')
      this.audio.mechanism()
      return
    }
    if (this.player.grounded && moving) {
      this.safeTime += dt
      if (this.safeTime >= 0.24
        && this.world.floorAt(x + 0.72, z) !== undefined && this.world.floorAt(x - 0.72, z) !== undefined
        && this.world.floorAt(x, z + 0.72) !== undefined && this.world.floorAt(x, z - 0.72) !== undefined) {
        this.lastSafe.set(x, y, z)
        this.safeTime = 0
      }
      if (this.runCheckpoint === 'dock'
        && Math.hypot(x - this.world.checkpoints.terrace[0], z - this.world.checkpoints.terrace[2]) < 1.3) {
        this.runCheckpoint = 'terrace'
        this.save()
      }
      if (this.player.speed > 0.18) {
        this.footTravel += this.player.speed * dt
        if (this.footTravel >= 0.96) {
          this.footTravel %= 0.96
          this.audio.step(z < -17 || (z > 15.5 && z < 19), this.footBeat++ % 2)
        }
        if (this.tutorial === 'move' && this.player.speed > 0.6) {
          this.tutorial = 'interact'
          this.ui.setTutorial('interact')
        }
      }
    }
  }

  private animateIntro(dt: number) {
    if (!this.player) return
    this.intro = Math.max(0, this.intro - dt)
    this.player.render(dt, ZERO_INPUT, this.settings, false, true)
    this.cameraEye.copy(this.camera.position)
    this.camera.getWorldDirection(this.direction)
    this.cameraLook.copy(this.camera.position).addScaledVector(this.direction, 5)
    const fraction = ease(1 - this.intro / INTRO_SECONDS)
    this.motionEye.copy(this.startEye).lerp(this.cameraEye, fraction)
    this.motionLook.copy(this.startLook).lerp(this.cameraLook, fraction)
    this.setCamera(this.motionEye, this.motionLook)
    if (!this.intro) this.refreshInput()
  }

  private animateFinale(dt: number) {
    this.finale = Math.min(FINALE_SECONDS, this.finale + dt)
    const fraction = this.finale / FINALE_SECONDS
    this.motionEye.copy(this.startEye).lerp(FINALE_EYE, ease(Math.min(1, fraction * 1.65)))
    this.motionLook.copy(this.startLook).lerp(FINALE_LOOK, ease(Math.min(1, fraction * 1.65)))
    this.setCamera(this.motionEye, this.motionLook)
    this.mechanisms?.setFinale(fraction)
    this.world?.setLit(true, MathUtils.clamp((fraction - 0.27) / 0.67, 0, 1))
    if (this.finale >= FINALE_SECONDS) this.endFinale()
  }

  private frame = (time: number) => {
    if (this.disposed) return
    this.renderHandle = requestAnimationFrame(this.frame)
    const dt = this.lastTime ? Math.min((time - this.lastTime) / 1000, 0.1) : 0
    this.lastTime = time
    if (this.contextLost || document.hidden || this.mode === 'error') return
    const player = this.player
    const gameInMotion = this.mode !== 'pause'
    if (gameInMotion) {
      this.worldTime += dt
      const detailPosition = this.high ? undefined : this.mode === 'playing' ? player?.position : this.camera.position
      this.mechanisms?.update(dt, this.worldTime, this.settings.reducedMotion, detailPosition)
      this.world?.update(dt, this.worldTime, this.high, player?.position, this.settings.reducedMotion)
      this.syncAccess()
    }
    if (this.mode === 'playing' && player && this.input) {
      if (!this.state.progress.lighthouse) this.elapsed += dt
      this.refreshInput()
      const input = this.input.read()
      this.stepMovement(dt, input)
      if (this.intro) this.animateIntro(dt)
      else player.render(dt, this.ui.hasSign ? ZERO_INPUT : input, this.settings, !this.ui.hasSign)
      this.updateArea()
      if (!this.ui.hasSign) this.findTarget()
      this.audio.update(this.area === 'Rüzgâr Terası' && this.state.progress.wind)
    } else if (this.mode === 'cinematic') {
      player?.animate(dt, false, this.settings.reducedMotion)
      this.animateFinale(dt)
    } else if (this.mode === 'title' || this.mode === 'ending') {
      player?.animate(dt, false, this.settings.reducedMotion)
    }
    this.renderer?.render(this.scene, this.camera)
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    this.listeners.abort()
    window.clearTimeout(this.recoveryTimer)
    cancelAnimationFrame(this.renderHandle)
    this.input?.dispose()
    this.ui.dispose()
    this.audio.dispose()
    this.player?.dispose()
    this.world?.dispose()
    const geometries = new Set<BufferGeometry>()
    const materials = new Set<Material>()
    const textures = new Set<Texture>()
    this.scene.traverse(object => {
      if (object instanceof InstancedMesh) object.dispose()
      if (object instanceof Mesh) {
        geometries.add(object.geometry)
        const list = Array.isArray(object.material) ? object.material : [object.material]
        for (const material of list) materials.add(material)
      }
    })
    for (const geometry of geometries) geometry.dispose()
    for (const material of materials) {
      for (const value of Object.values(material)) if (value?.isTexture) textures.add(value)
      material.dispose()
    }
    for (const texture of textures) texture.dispose()
    this.scene.clear()
    this.renderer?.dispose()
  }
}

let game: LighthouseGame | undefined
const storage = new GameStorage()
function mount() {
  if (game) {
    game.dispose()
    const canvas = document.querySelector('#game-canvas')
    if (canvas) canvas.replaceWith(canvas.cloneNode())
  }
  game = new LighthouseGame(mount, storage)
}
mount()
import.meta.hot?.dispose(() => game?.dispose())
