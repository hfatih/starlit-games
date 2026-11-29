import './style.css'
import { track } from './track'
import { formatTime } from './race'

export interface Settings {
  sound: boolean
  ghost: boolean
  reducedMotion: boolean
  quality: 'high' | 'low'
}
export interface HudData {
  lap: number
  time: number
  speed: number
  energy: number
  sector: string
  hint?: string
  warning?: string
  invalid?: boolean
  turbo?: boolean
}
export interface ResultData {
  total: number
  laps: { time: number; valid: boolean }[]
  valid: boolean
  bestLap: number | null
  bestRace: number | null
  medal?: string | null
  newRace?: boolean
  newLap?: boolean
}
interface Actions {
  start(): void
  pause(): void
  resume(): void
  recover(): void
  menu(): void
  settings(value: Settings): void
  retry(): void
}

const icons: Record<string, string> = {
  volume: '<path d="M4 10h3l5-4v12l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7m2-10a8.5 8.5 0 0 1 0 13"/>',
  mute: '<path d="M4 10h3l5-4v12l-5-4H4z"/><path d="m17 10 4 4m0-4-4 4"/>',
  full: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
  exitfull: '<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',
  gamepad: '<path d="M7.3 7h9.4c1.8 0 2.8 1.3 3.4 3.8l1 4.5c.7 3.1-1.7 4.3-3.6 2.4L15 15H9l-2.6 2.7c-2 1.9-4.3.7-3.6-2.4l1-4.5C4.4 8.3 5.5 7 7.3 7Z"/><path d="M6 11h4m-2-2v4m7.5-2h.2m2.1 1.7h.2"/>',
  settings: '<path d="M4 7h8m5 0h3M4 17h3m5 0h8"/><circle cx="14.5" cy="7" r="2.5"/><circle cx="9.5" cy="17" r="2.5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  play: '<path d="m7 4 13 8-13 8Z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="3.5"/>',
  bolt: '<path d="m14 2-9 12h6l-1 8 9-13h-6z" fill="currentColor" stroke="none"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5.5 9h.4m3.4 0h.4m3.4 0h.4m3.4 0h.4M6 12h.4m3.4 0h.4m3.4 0h.4M8 15h8"/>',
  flag: '<path d="M5 21V4m0 1c5-4 9 3 15-1v10c-6 4-10-3-15 1"/>',
  clock: '<circle cx="12" cy="13" r="7.5"/><path d="M10 2h4m-2 0v3m0 3v5l3.5 2"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  touch: '<path d="M8 12V5a2 2 0 0 1 4 0v7-3a2 2 0 0 1 3.7-1 2 2 0 0 1 3.1 1.7c1.7-.2 2.2 1.5 2.2 2.9v1.5c0 4.3-2 7.4-5.3 7.4h-2.8c-2 0-3.5-.8-5-2.8L4 14c-1.6-2.2 1.2-4 3-2.4L8 13"/>',
}
const icon = (name: string) => '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + '</svg>'
const brand = '<span class="brand" aria-label="Starlit Games"><svg viewBox="0 0 43 40" fill="none" aria-hidden="true"><path d="M19 1h10l-6.8 12H36l-8.5 8H7l7.3-8h-6L19 1Z" fill="currentColor"/><path d="M21 39H11l7.3-13H5l6.2-5h22l-7.6 9h5.1L21 39Z" fill="currentColor"/><path d="m33 1-3 6h5l4-6Z" fill="currentColor"/></svg><span>STARLIT <b>GAMES</b></span></span>'

function loadSettings(): Settings {
  const fallback: Settings = {
    sound: true, ghost: true, reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    quality: matchMedia('(pointer: coarse)').matches ? 'low' : 'high',
  }
  try {
    const stored = JSON.parse(localStorage.getItem('neon-akinti:settings') || '{}')
    for (const key of ['sound', 'ghost', 'reducedMotion'] as const) {
      if (typeof stored?.[key] === 'boolean') fallback[key] = stored[key]
    }
    if (stored?.quality === 'high' || stored?.quality === 'low') fallback.quality = stored.quality
  } catch { /* Settings remain available in this session. */ }
  return fallback
}

function circuitMap() {
  const vertices = Array.from({ length: 96 }, (_, i) => {
    const { x, z } = track.at(track.length * i / 96).center
    return { x: x + z * 0.45, y: -z * 0.62 + x * 0.21 }
  })
  const xs = vertices.map(p => p.x), ys = vertices.map(p => p.y)
  const x = Math.min(...xs), y = Math.min(...ys)
  const w = Math.max(...xs) - x, h = Math.max(...ys) - y
  const path = vertices.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join('') + 'Z'
  return '<svg class="circuit-outline" aria-label="Liman pistinin şekli" role="img" viewBox="' + [x - 25, y - 25, w + 50, h + 50].join(' ') + '"><path d="' + path + '" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" vector-effect="non-scaling-stroke"/><circle cx="' + vertices[0].x + '" cy="' + vertices[0].y + '" r="13" fill="#ff7a3d" stroke="#191f27" stroke-width="5"/></svg>'
}

const settingsRows = [
  ['sound', 'Ses', 'Motor ve yarış sesleri'],
  ['ghost', 'Hayalet araç', 'En iyi turunun izini göster'],
  ['reducedMotion', 'Azaltılmış hareket', 'Sabit görüş açısı ve sakin geçişler'],
] as const

export function createUI(actions: Actions) {
  const root = document.querySelector<HTMLElement>('#ui')!
  const settings = loadSettings()
  const distance = (track.length / 1000).toLocaleString('tr-TR', { maximumFractionDigits: 1, minimumFractionDigits: 1 })
  root.innerHTML = `
    <div class="scene-shade" aria-hidden="true"></div>
    <header class="topbar"><div class="identity">${brand}</div><div class="utilities">
      <button type="button" class="square" data-action="sound"></button>
      <button type="button" class="square" data-action="fullscreen" aria-label="Tam ekran" title="Tam ekran">${icon('full')}</button>
    </div></header>
    <section class="home-view" aria-label="Ana menü">
      <div class="menu-copy">
        <div class="mode-kicker"><span class="speed-stripes" aria-hidden="true"><i></i><i></i><i></i></span>ZAMANA KARŞI</div>
        <h1 aria-label="Neon Akıntı"><span>NEON</span><span>AKINTI</span></h1>
        <p class="intro">Yağmur altındaki limanda, zamana karşı üç tur.</p>
        <div class="menu-actions">
          <button type="button" class="start-btn" data-action="start">${icon('play')}<span>Yarışa başla</span><kbd>ENTER</kbd></button>
          <div class="menu-secondary"><button type="button" class="secondary" data-action="controls">${icon('gamepad')}Kontroller</button>
          <button type="button" class="secondary" data-action="settings">${icon('settings')}Ayarlar</button></div>
        </div>
      </div>
      <div class="menu-bottom">
        <div class="input-guide desktop-guide">${icon('keyboard')}<span><kbd>WASD</kbd> Sürüş</span><i></i><span><kbd>SPACE</kbd> Turbo</span></div>
        <div class="input-guide touch-guide">${icon('touch')} Dokunmatik sürüş</div>
        <aside class="track-card" aria-label="Pist bilgileri"><div class="map-drawing">${circuitMap()}</div><div class="track-details"><span class="micro">PİST</span><strong>Liman Pisti</strong><span class="track-spec">${distance} KM <i></i> 3 TUR</span></div></aside>
      </div>
      <div class="menu-record" hidden>${icon('clock')}<span>En iyi yarış</span> <strong></strong></div>
    </section>
    <section class="race-view" aria-label="Yarış göstergeleri">
      <div class="race-top"><div class="timing"><div class="lap-label"><span>TUR</span> <b data-hud="lap">1</b><small>/ 3</small></div><time data-hud="time">00:00.000</time><div class="sector-name" data-hud="sector"></div></div>
      <button class="square pause-btn" type="button" data-action="pause" aria-label="Duraklat" title="Duraklat (Esc)">${icon('pause')}</button></div>
      <div class="countdown" role="status"></div>
      <div class="race-bottom"><div class="dash"><div class="speed-readout"><strong data-hud="speed">0</strong><span>KM/SA</span></div><div class="turbo-gauge"><div><span>${icon('bolt')} TURBO</span><b data-hud="energy">45%</b></div><div class="energy-track" role="meter" aria-label="Turbo enerjisi" aria-valuemin="0" aria-valuemax="100"><i></i></div></div></div></div>
      <div class="alerts" aria-live="polite"><span data-hud="warning" class="warning"></span><span data-hud="hint"></span><span data-hud="invalid" class="warning"></span></div>
      <div class="touch-controls"><div><button data-drive="left" aria-label="Sola dön">${icon('left')}</button><button data-drive="right" aria-label="Sağa dön">${icon('right')}</button></div><div><button data-drive="brake">Fren</button><button data-drive="turbo">${icon('bolt')} Turbo</button></div></div>
    </section>
    <section class="panel-wrap" hidden><div class="game-panel"></div></section>
    <dialog class="game-dialog" aria-labelledby="dialog-title"><div class="dialog-head"><h2 id="dialog-title"></h2><button class="square close" type="button" data-action="close-dialog" aria-label="Kapat">${icon('close')}</button></div><div class="dialog-body"></div></dialog>`
  const $ = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)!
  const dialog = $<HTMLDialogElement>('dialog'), body = $('.dialog-body'), panel = $('.game-panel')
  const chart = $('.energy-track'), bar = $('.energy-track i')
  const hudNodes = new Map(Array.from(root.querySelectorAll<HTMLElement>('[data-hud]')).map(n => [n.dataset.hud, n]))
  const soundBtn = $<HTMLButtonElement>('[data-action="sound"]')
  const fullBtn = $<HTMLButtonElement>('[data-action="fullscreen"]')
  const timer = $('.countdown')
  const update = (element: HTMLElement, value: string) => { if (element.textContent !== value) element.textContent = value }
  const setHud = (key: string, value: string) => update(hudNodes.get(key)!, value)
  let mode: 'menu' | 'race' | 'pause' | 'results' | 'error' = 'menu'

  function changeMode(next: typeof mode) {
    if (dialog.open) dialog.close()
    mode = next
    root.dataset.screen = next
    $('.panel-wrap').hidden = !['pause', 'results', 'error'].includes(next)
    if (next === 'race' && document.activeElement instanceof HTMLElement) document.activeElement.blur()
  }
  function applySettings(notify = true) {
    document.documentElement.classList.toggle('reduced-motion', settings.reducedMotion)
    soundBtn.innerHTML = icon(settings.sound ? 'volume' : 'mute')
    soundBtn.setAttribute('aria-pressed', String(settings.sound))
    soundBtn.title = settings.sound ? 'Sesi kapat' : 'Sesi aç'
    soundBtn.setAttribute('aria-label', soundBtn.title)
    if (notify) {
      try { localStorage.setItem('neon-akinti:settings', JSON.stringify(settings)) } catch { /* Session still works. */ }
      actions.settings({ ...settings })
    }
  }
  function updateFullscreen() {
    const active = Boolean(document.fullscreenElement)
    fullBtn.title = active ? 'Tam ekrandan çık' : 'Tam ekran'
    fullBtn.setAttribute('aria-label', fullBtn.title)
    fullBtn.setAttribute('aria-pressed', String(active))
    fullBtn.innerHTML = icon(active ? 'exitfull' : 'full')
  }
  fullBtn.hidden = !document.fullscreenEnabled
  document.addEventListener('fullscreenchange', updateFullscreen)
  applySettings(false)

  function openDialog(type: 'settings' | 'controls') {
    $('#dialog-title').textContent = type === 'settings' ? 'Ayarlar' : 'Kontroller'
    if (type === 'settings') {
      body.innerHTML = settingsRows.map(([key, title, sub]) =>
        `<label class="pref"><span><b>${title}</b><small>${sub}</small></span><input type="checkbox" data-pref="${key}" ${settings[key] ? 'checked' : ''}/><i aria-hidden="true"></i></label>`).join('')
        + `<label class="pref"><span><b>Görüntü kalitesi</b></span><span class="select-wrap"><select data-pref="quality" aria-label="Görüntü kalitesi"><option value="high">Yüksek</option><option value="low">Düşük</option></select></span></label>`
      $<HTMLSelectElement>('[data-pref="quality"]').value = settings.quality
    } else {
      const keys = [['Yön ver', 'A / D', '← / →'], ['Hızlan', 'W', '↑'], ['Fren · yönle birlikte drift', 'S', '↓'], ['Turbo', 'SPACE'], ['Piste dön', 'R'], ['Duraklat', 'ESC']]
      body.innerHTML = '<div class="controls-list">' + keys.map(([label, ...bindings]) => '<div><span>' + label + '</span><span>' + bindings.map(k => '<kbd>' + k + '</kbd>').join(' ') + '</span></div>').join('') + '</div><p class="touch-explain">' + icon('touch') + '<span>Dokunmatikte gaz otomatik. Sol düğmelerle dön, sağdaki düğmelerle fren veya turbo kullan.</span></p>'
    }
    dialog.showModal()
  }
  body.addEventListener('change', event => {
    const input = event.target as HTMLInputElement | HTMLSelectElement
    if (input.dataset.pref === 'quality') settings.quality = input.value === 'low' ? 'low' : 'high'
    else if (input instanceof HTMLInputElement) {
      const pref = input.dataset.pref
      if (pref === 'sound' || pref === 'reducedMotion' || pref === 'ghost') settings[pref] = input.checked
    }
    applySettings()
  })
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const r = dialog.getBoundingClientRect()
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close()
  })
  root.addEventListener('click', event => {
    const name = (event.target as Element).closest<HTMLButtonElement>('button[data-action]')?.dataset.action
    switch (name) {
      case 'start': actions.start(); break
      case 'resume': actions.resume(); break
      case 'pause': actions.pause(); break
      case 'recover': actions.recover(); break
      case 'menu': actions.menu(); break
      case 'retry': actions.retry(); break
      case 'sound': settings.sound = !settings.sound; applySettings(); break
      case 'controls': case 'settings': openDialog(name); break
      case 'close-dialog': dialog.close(); break
      case 'fullscreen':
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
        else document.documentElement.requestFullscreen().catch(() => {})
        break
    }
  })
  window.addEventListener('keydown', event => {
    if (event.code === 'Enter' && !event.repeat && mode === 'menu' && !dialog.open && !(event.target as Element).closest?.('button, input, select')) {
      event.preventDefault()
      actions.start()
    }
  })
  const command = (name: string, label: string, primary = false) => `<button type="button" class="${primary ? 'start-btn' : 'secondary'}" data-action="${name}">${primary ? icon('play') : ''}${label}</button>`
  const focusPanel = () => panel.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true })
  function menu(best?: number | null) {
    changeMode('menu')
    $('.menu-record').hidden = best == null
    $('.menu-record strong').textContent = formatTime(best)
    timer.textContent = ''
  }
  menu()
  return {
    settings, menu,
    escape() {
      if (!dialog.open) return false
      dialog.close()
      return true
    },
    countdown(value: string) {
      if (mode !== 'race') changeMode('race')
      update(timer, value)
      timer.classList.toggle('go', value === 'BAŞLA')
    },
    race() { if (mode !== 'race') changeMode('race'); timer.textContent = '' },
    hud(data: HudData) {
      setHud('lap', String(data.lap))
      setHud('time', formatTime(data.time))
      setHud('speed', String(Math.round(Math.abs(data.speed) * 3.6)))
      setHud('sector', data.sector)
      const energy = Math.round(Math.max(0, Math.min(100, data.energy)))
      setHud('energy', energy + '%')
      if (chart.getAttribute('aria-valuenow') !== String(energy)) {
        bar.style.transform = 'scaleX(' + energy / 100 + ')'
        chart.setAttribute('aria-valuenow', String(energy))
      }
      chart.classList.toggle('boosting', Boolean(data.turbo))
      setHud('hint', data.hint || '')
      setHud('warning', data.warning || '')
      setHud('invalid', data.invalid ? 'Rekor dışı' : '')
    },
    pause(canRecover = true) {
      changeMode('pause')
      panel.innerHTML = '<h2>Yarış duraklatıldı</h2><div class="panel-actions">' + command('resume', 'Devam et', true) + (canRecover ? command('recover', 'Piste dön') : '') + '<div class="paired">' + command('settings', 'Ayarlar') + command('controls', 'Kontroller') + '</div>' + command('menu', 'Ana menü') + '</div>'
      focusPanel()
    },
    results(data: ResultData) {
      changeMode('results')
      const table = data.laps.map((lap, i) => `<div><span>Tur ${i + 1} ${lap.valid ? '' : '<small>Rekor dışı</small>'}</span><strong>${formatTime(lap.time)}</strong></div>`).join('')
      panel.innerHTML = `<div class="small-title">${icon('flag')} YARIŞ SONUCU</div><h2>Finiş</h2><div class="finish-time">${formatTime(data.total)}</div><div class="result-tags"></div><div class="result-table">${table}<div class="best-row"><span>En hızlı geçerli tur</span><strong>${formatTime(data.bestLap)}</strong></div><div><span>En iyi yarış</span><strong>${formatTime(data.bestRace)}</strong></div></div><div class="panel-actions">${command('start', 'Tekrar yarış', true)}${command('menu', 'Ana menü')}</div>`
      const tags = [data.valid ? data.medal : 'Rekor dışı', data.newRace ? 'Yeni yarış rekoru' : '', data.newLap ? 'Yeni tur rekoru' : ''].filter(Boolean)
      for (const tag of tags) { const el = document.createElement('span'); el.textContent = tag!; $('.result-tags').append(el) }
      focusPanel()
    },
    error(message: string) {
      changeMode('error')
      panel.innerHTML = '<h2>Oyun görüntülenemiyor</h2><p class="error-message"></p><div class="panel-actions">' + command('retry', 'Yeniden dene', true) + '</div>'
      $('.error-message').textContent = message
      focusPanel()
    }
  }
}
