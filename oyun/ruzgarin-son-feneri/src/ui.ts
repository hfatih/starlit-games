import type { Settings } from './save.ts'

export type Screen = 'loading' | 'title' | 'playing' | 'pause' | 'cinematic' | 'ending' | 'error'
export type Tutorial = 'move' | 'interact' | null

interface Actions {
  newGame(): void
  continueGame(): void
  pause(): void
  resume(): void
  interact(): void
  hint(): void
  skipFinal(): void
  returnToCoast(): void
  mainMenu(): void
  retry(): void
  changeSettings(settings: Settings): void
}

type Panel = 'pause' | 'settings' | 'confirm' | 'sign'

const tutorialText = {
  move: {
    desktop: 'WASD veya ok tuşlarıyla yürü. Etrafına bakmak için fareyle sürükle.',
    mobile: 'Yürümek için sol çubuğu kullan. Bakmak için sağ tarafı sürükle.',
  },
  interact: {
    desktop: 'Bir düzeneğe ya da tabelaya yaklaşıp E tuşuna bas.',
    mobile: 'Bir düzeneğe ya da tabelaya yaklaşıp Etkileş düğmesine dokun.',
  },
}

const puzzleNames = ['Rüzgârın İşaretleri', 'Kırık Işık', 'Üç Çanın Sesi']
const numberFormat = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 })

function element<T extends HTMLElement>(id: string): T {
  const result = document.getElementById(id)
  if (!result) throw new Error(`Arayüz öğesi bulunamadı (${id}).`)
  return result as T
}

function updateText(element: HTMLElement, text: string) {
  if (element.textContent !== text) element.textContent = text
}

export class GameUI {
  readonly canvas = element<HTMLCanvasElement>('game-canvas')
  readonly movePad = element<HTMLDivElement>('move-pad')
  readonly moveThumb = element<HTMLSpanElement>('move-thumb')
  readonly touchAction = element<HTMLButtonElement>('touch-action')

  private readonly controller = new AbortController()
  private readonly mobileMedia = matchMedia('(pointer: coarse), (max-width: 600px), (max-height: 460px)')
  private readonly screens = {
    loading: element('loading-screen'),
    title: element('title-screen'),
    playing: element('hud'),
    cinematic: element('cinematic-screen'),
    ending: element('ending-screen'),
    error: element('error-screen'),
  }
  private readonly dialog = element<HTMLDialogElement>('game-dialog')
  private readonly dialogTitle = element('dialog-title')
  private readonly panels = {
    pause: element('pause-panel'),
    settings: element('settings-panel'),
    confirm: element('confirm-panel'),
    sign: element('sign-panel'),
  }
  private readonly loadingText = element('loading-text')
  private readonly continueButton = element<HTMLButtonElement>('continue-game')
  private readonly newButton = element<HTMLButtonElement>('new-game')
  private readonly resumeButton = element<HTMLButtonElement>('resume')
  private readonly pauseButton = element<HTMLButtonElement>('pause-button')
  private readonly pauseSettings = element<HTMLButtonElement>('pause-settings')
  private readonly titleSettings = element<HTMLButtonElement>('title-settings')
  private readonly cancelNew = element<HTMLButtonElement>('cancel-new')
  private readonly closeSignButton = element<HTMLButtonElement>('close-sign')
  private readonly signText = element('sign-text')
  private readonly skipFinalButton = element<HTMLButtonElement>('skip-final')
  private readonly returnButton = element<HTMLButtonElement>('return-to-coast')
  private readonly retryButton = element<HTMLButtonElement>('retry')
  private readonly errorText = element('error-text')
  private readonly objective = element('objective-text')
  private readonly location = element('location-name')
  private readonly progress = [
    element('progress-wind'),
    element('progress-prism'),
    element('progress-bell'),
  ]
  private readonly warning = element('storage-warning')
  private readonly toast = element('toast')
  private readonly toastText = element('toast-text')
  private readonly target = element('target-card')
  private readonly targetLabel = element('target-label')
  private readonly tutorial = element('tutorial')
  private readonly desktopTutorial = element('tutorial-desktop')
  private readonly mobileTutorial = element('tutorial-mobile')
  private readonly volume = element<HTMLInputElement>('volume')
  private readonly volumeValue = element<HTMLOutputElement>('volume-value')
  private readonly muted = element<HTMLInputElement>('muted')
  private readonly sensitivity = element<HTMLInputElement>('sensitivity')
  private readonly sensitivityValue = element<HTMLOutputElement>('sensitivity-value')
  private readonly quality = element<HTMLSelectElement>('quality')
  private readonly reducedMotion = element<HTMLInputElement>('reduced-motion')

  private screen: Screen | null = null
  private panel: Panel | null = null
  private hasSave = false
  private returnFocus: HTMLElement | null = null
  private toastTimer: number | undefined
  private usesTouch = false

  constructor(private readonly actions: Actions) {
    const handle = (id: string, action: () => void) => {
      element(id).addEventListener('click', action, { signal: this.controller.signal })
    }

    handle('new-game', () => {
      if (this.hasSave) this.openDialog('confirm', 'Yeni oyun', this.cancelNew, this.newButton)
      else this.actions.newGame()
    })
    handle('continue-game', () => this.actions.continueGame())
    handle('title-settings', () => this.openSettings(this.titleSettings))
    handle('pause-settings', () => this.openSettings(this.pauseSettings))
    handle('pause-button', () => this.actions.pause())
    handle('resume', () => this.actions.resume())
    handle('pause-menu', () => this.actions.mainMenu())
    handle('settings-back', () => this.leaveSettings())
    handle('cancel-new', () => this.dismissDialog())
    handle('confirm-new', () => {
      this.dismissDialog(false)
      this.actions.newGame()
    })
    handle('hint-button', () => this.actions.hint())
    handle('touch-action', () => {
      if (!this.target.hidden) this.actions.interact()
    })
    handle('close-sign', () => this.closeSign())
    handle('skip-final', () => this.actions.skipFinal())
    handle('return-to-coast', () => this.actions.returnToCoast())
    handle('ending-menu', () => this.actions.mainMenu())
    handle('retry', () => this.actions.retry())

    const settingsChanged = () => {
      const settings: Settings = {
        volume: this.volume.valueAsNumber,
        muted: this.muted.checked,
        sensitivity: this.sensitivity.valueAsNumber,
        quality: this.quality.value as Settings['quality'],
        reducedMotion: this.reducedMotion.checked,
      }
      this.setSettings(settings)
      this.actions.changeSettings(settings)
    }
    for (const slider of [this.volume, this.sensitivity]) {
      slider.addEventListener('input', settingsChanged, { signal: this.controller.signal })
    }
    for (const field of [this.muted, this.quality, this.reducedMotion]) {
      field.addEventListener('change', settingsChanged, { signal: this.controller.signal })
    }

    this.dialog.addEventListener('cancel', (event) => {
      event.preventDefault()
      if (!this.closeOverlay() && this.panel === 'pause') this.actions.resume()
    }, { signal: this.controller.signal })

    this.setTarget(null)
    this.setTutorial(null)
    this.setMobile(this.mobileMedia.matches)
    this.mobileMedia.addEventListener('change', () => {
      this.setMobile(this.mobileMedia.matches)
    }, { signal: this.controller.signal })
  }

  get hasSign() { return this.panel === 'sign' }

  get mobile() { return this.usesTouch }

  get overlayOpen() { return this.panel !== null }

  setMobile(value: boolean) {
    this.usesTouch = value
    document.documentElement.dataset.mobile = String(value)
  }

  show(screen: Screen) {
    if (this.screen === screen) return
    this.dismissDialog(false)
    this.screen = screen
    document.documentElement.dataset.screen = screen
    for (const [name, section] of Object.entries(this.screens)) {
      section.hidden = name !== screen && !(name === 'playing' && screen === 'pause')
    }
    switch (screen) {
      case 'title':
        this.clearMessage()
        this.focus(this.hasSave ? this.continueButton : this.newButton)
        break
      case 'playing':
        this.focus(this.canvas)
        break
      case 'pause':
        this.openDialog('pause', 'Oyun duraklatıldı', this.resumeButton, this.pauseButton)
        break
      case 'cinematic':
        this.clearMessage()
        this.focus(this.skipFinalButton)
        break
      case 'ending':
        this.focus(this.returnButton)
        break
      case 'error':
        this.clearMessage()
        this.focus(this.retryButton)
        break
    }
  }

  setLoading(text: string) { updateText(this.loadingText, text) }

  setError(text: string) { updateText(this.errorText, text) }

  setSave(available: boolean) {
    this.hasSave = available
    this.continueButton.hidden = !available
    this.newButton.classList.toggle('primary', !available)
    this.newButton.classList.toggle('secondary', available)
  }

  setSettings(settings: Settings) {
    this.volume.valueAsNumber = settings.volume
    this.muted.checked = settings.muted
    this.sensitivity.valueAsNumber = settings.sensitivity
    this.quality.value = settings.quality
    this.reducedMotion.checked = settings.reducedMotion
    this.volumeValue.value = `%${Math.round(settings.volume * 100)}`
    this.sensitivityValue.value = `${numberFormat.format(settings.sensitivity)}×`
    document.documentElement.dataset.reducedMotion = String(settings.reducedMotion)
  }

  setObjective(text: string, progress: readonly boolean[]) {
    updateText(this.objective, text)
    for (const [index, marker] of this.progress.entries()) {
      const done = Boolean(progress[index])
      const complete = String(done)
      if (marker.dataset.complete === complete) continue
      marker.dataset.complete = complete
      marker.setAttribute('aria-label', `${puzzleNames[index]} ${done ? 'tamamlandı' : 'bekliyor'}`)
    }
  }

  setLocation(area: string, subtitle?: string) {
    updateText(this.location, area)
    if (subtitle) this.location.title = subtitle
    else this.location.removeAttribute('title')
  }

  setTarget(label: string | null) {
    if (label) updateText(this.targetLabel, label)
    this.target.hidden = !label
    this.touchAction.setAttribute('aria-disabled', String(!label))
  }

  setTutorial(tutorial: Tutorial) {
    this.tutorial.hidden = tutorial === null
    if (!tutorial) return
    const { desktop, mobile } = tutorialText[tutorial]
    updateText(this.desktopTutorial, desktop)
    updateText(this.mobileTutorial, mobile)
  }

  setStorageWarning(visible: boolean) {
    updateText(this.warning, visible ? 'Kayıt bu oturumda saklanıyor.' : '')
  }

  showHint(text: string) { this.showMessage(text, 6800) }

  notify(text: string) { this.showMessage(text, 3800) }

  showSign(title: string, text: string) {
    updateText(this.signText, text)
    const current = document.activeElement
    const returnTo = current instanceof HTMLElement ? current : this.canvas
    this.openDialog('sign', title, this.closeSignButton, returnTo)
  }

  closeSign(): boolean {
    if (this.panel !== 'sign') return false
    this.dismissDialog()
    return true
  }

  closeOverlay(): boolean {
    switch (this.panel) {
      case 'settings':
        this.leaveSettings()
        return true
      case 'confirm':
        this.dismissDialog()
        return true
      case 'sign':
        return this.closeSign()
      default:
        return false
    }
  }

  dispose() {
    this.controller.abort()
    this.clearMessage()
    this.dismissDialog(false)
  }

  private openSettings(from: HTMLElement) {
    this.openDialog('settings', 'Ayarlar', this.volume, from)
  }

  private leaveSettings() {
    if (this.screen === 'pause') {
      this.openDialog('pause', 'Oyun duraklatıldı', this.pauseSettings, this.pauseButton)
    } else {
      this.dismissDialog()
    }
  }

  private openDialog(panel: Panel, title: string, first: HTMLElement, returnTo: HTMLElement) {
    this.panel = panel
    this.returnFocus = returnTo
    updateText(this.dialogTitle, title)
    for (const [name, content] of Object.entries(this.panels)) content.hidden = name !== panel
    if (!this.dialog.open) this.dialog.showModal()
    this.focus(first)
  }

  private dismissDialog(restoreFocus = true) {
    if (!this.dialog.open) return
    const returnTo = this.returnFocus
    this.panel = null
    this.returnFocus = null
    this.dialog.close()
    if (restoreFocus && returnTo) this.focus(returnTo)
  }

  private focus(element: HTMLElement) { element.focus({ preventScroll: true }) }

  private showMessage(text: string, duration: number) {
    window.clearTimeout(this.toastTimer)
    this.toastText.textContent = text
    this.toast.dataset.visible = 'true'
    this.toastTimer = window.setTimeout(() => this.clearMessage(), duration)
  }

  private clearMessage() {
    window.clearTimeout(this.toastTimer)
    this.toastTimer = undefined
    this.toast.dataset.visible = 'false'
    updateText(this.toastText, '')
  }
}
