import './style.css'
import { coursePreview, courses, getCourse, type CourseId } from './track'
import { cars, type CarKind } from './cars'
import { formatTime } from './race'

export interface Settings {
  sound: boolean
  ghost: boolean
  reducedMotion: boolean
  quality: 'high' | 'low'
}
export type RaceMode = 'single' | 'cup'
export interface Selection { courseId: CourseId; carKind: CarKind; mode: RaceMode }
export interface Standing { name: string; player: boolean; time?: number | null; points?: number }
export interface HudData {
  position?: number
  item?: string | null
  round?: number
  courseName?: string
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
  position?: number
  standings?: Standing[]
  cupStandings?: Standing[]
  round?: number
  courseName?: string
  hasNextRound?: boolean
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
  choose(courseId: CourseId, carKind: CarKind, mode: RaceMode): void
  useItem(): void
  nextRound(): void
  start(): void
  pause(): void
  resume(): void
  recover(): void
  menu(): void
  settings(value: Settings): void
  retry(): void
}

const icons: Record<string, string> = {
  trophy: '<path d="M7 4h10v5c0 3-2 5-5 6-3-1-5-3-5-6ZM7 6H4v2c0 2 1.5 3.5 4 4m9-6h3v2c0 2-1.5 3.5-4 4m-4 3v4m-4 1h8"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.6 2.6 0 1 1 3.6 2.4c-.95.44-1.2 1.1-1.2 2.2m0 2.5h.02"/>',
  edit: '<path d="M4 7h16M4 17h16"/><rect x="7" y="4" width="3" height="6" rx=".7" fill="currentColor"/><rect x="14" y="14" width="3" height="6" rx=".7" fill="currentColor"/>',
  box: '<path d="m3.5 7.5 8.5-4 8.5 4v9l-8.5 4-8.5-4zM3.5 7.5l8.5 4 8.5-4m-8.5 4v9"/>',
  shield: '<path d="M12 2.5 20 6v6c0 4.1-3.8 7.2-8 9.5-4.2-2.3-8-5.4-8-9.5V6z"/>',
  wave: '<path d="M2 12c3-6 5-6 8 0s5 6 8 0l4-4M2 18c3-6 5-6 8 0"/>',
  check: '<path d="m5 12 4.3 4.2L19 7"/>',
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
const brand = '<span class="brand" aria-label="Starlit Games"><svg viewBox="0 0 50 40" aria-hidden="true"><path fill="#dd422d" d="m0 32 11-25h15l-4 8h-7l-3 5h9l-5 12z"/><path fill="currentColor" d="m23 32 11-25h15l-4 8h-7l-2 4h7l-6 13z"/><path fill="#dd422d" d="M5 36h32l-1.4 3H3.5z"/></svg><span>STARLIT <b>GAMES</b></span></span>'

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


const km = (metres: number) => (metres / 1000).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2}) + ' km'
const escapeText = (s: string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function routeOutline(id: CourseId) {
  const p = coursePreview(id)
  return `<svg viewBox="0 0 112 80" aria-hidden="true"><path d="${p.path}" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${p.start.x}" cy="${p.start.y}" r="4.8" fill="var(--red)" stroke="var(--paper)" stroke-width="2"/></svg>`
}

function carSide(id: CarKind) {
  const profiles: Record<CarKind,string> = {
    rally:'M8 37 14 30 35 26 48 13 70 13 87 26 105 28 113 34 112 41 8 41Z',
    hatch:'M12 38 17 19 30 15 57 15 73 27 99 30 105 36 105 42 12 42Z',
    gt:'M5 37 13 32 39 27 57 18 80 19 95 27 109 29 116 34 113 41 5 41Z',
    roadster:'M7 38 14 33 32 30 44 23 55 22 61 28 101 30 111 35 111 41 7 41Z',
    pickup:'M6 36 10 28 43 27 51 13 75 13 84 27 103 28 114 34 112 42 6 42Z',
    muscle:'M4 37 11 33 39 30 56 22 79 22 91 28 109 29 117 34 114 41 4 41Z',
    buggy:'M6 38 13 35 25 35 37 22 83 22 97 31 110 33 115 37 111 41 6 41Z'
  };
  const profile=profiles[id];
  const glass:Record<CarKind,string>={
    rally:'M43 26 50 16 68 16 79 26Z',hatch:'M26 19 H55 L65 26 H24Z',gt:'M47 26 59 21 77 22 84 26Z',
    roadster:'M48 25 51 20 60 20 65 25Z',pickup:'M47 25 51 16 70 16 75 25Z',
    muscle:'M48 26 58 22 78 22 87 27Z',buggy:'M37 25 43 18 59 18 64 25Z'
  };
  return `<svg viewBox="0 0 120 60" aria-hidden="true"><path d="${profile}" fill="var(--livery)" stroke="currentColor" stroke-width="2.5"/><path d="${glass[id]}" fill="currentColor"/><path d="M14 33 H98" stroke="#fff5d7" stroke-width="2.7"/>${[30,91].map(x=>`<circle cx="${x}" cy="40" r="8.5" fill="currentColor"/><circle cx="${x}" cy="40" r="4" fill="#dfd8c6"/>`).join('')}</svg>`
}
const settingsRows = [
  ['sound', 'Ses', 'Motor ve yarış sesleri'],
  ['ghost', 'Hayalet araç', 'En iyi turunun izini göster'],
  ['reducedMotion', 'Azaltılmış hareket', 'Sabit görüş açısı ve sakin geçişler'],
] as const

export function createUI(actions: Actions) {
  const root = document.querySelector<HTMLElement>('#ui')!
  const settings = loadSettings()
  const selection: Selection = { courseId: 'sahil', carKind: 'rally', mode: 'single' }
  root.innerHTML = `
    <div class="scene-shade" aria-hidden="true"></div>
    <header class="topbar"><div class="identity">${brand}</div><div class="utilities">
      <button type="button" class="square" data-action="controls" aria-label="Kontroller" title="Kontroller">${icon('gamepad')}</button>
      <button type="button" class="square" data-action="settings" aria-label="Ayarlar" title="Ayarlar">${icon('settings')}</button>
      <button type="button" class="square" data-action="sound"></button>
      <button type="button" class="square" data-action="fullscreen" aria-label="Tam ekran" title="Tam ekran">${icon('full')}</button>
    </div></header>
    <section class="home-view" aria-label="Ana menü">
      <div class="menu-copy">
        <div class="edition"><i class="checker"></i> KULÜP YARIŞLARI</div>
        <h1 aria-label="Neon Akıntı"><span>NEON</span><span>AKINTI</span></h1>
        <p class="format">8 sürücü <i></i> 3 tur</p>
        <div class="menu-actions">
          <div class="mode-switch" role="group" aria-label="Yarış biçimi"><button type="button" data-mode="single">Tek yarış</button><button type="button" data-mode="cup">${icon('trophy')} Sprint Kupası</button></div>
          <div class="picks"><button type="button" data-action="courses" class="choice" aria-label="Pist seç"><small>Pist seç</small><b data-chosen="course"></b></button>
            <button type="button" data-action="garage" class="choice" aria-label="Garaj"><small>Garaj</small><b data-chosen="car"></b></button></div>
          <button type="button" class="start-btn" data-action="start">${icon('play')}<span>Yarışa başla</span><kbd>ENTER</kbd></button>
        </div>
      </div>
      <aside class="route-slip"><div class="route-art"></div><div><span class="micro">PİST KARTI</span><strong data-sheet="name"></strong><small data-sheet="info"></small></div></aside>
      <div class="menu-record" hidden>${icon('clock')}<span>En iyi yarış</span> <strong></strong></div>
    </section>
    <section class="race-view" aria-label="Yarış göstergeleri">
      <div class="race-top"><div class="race-left"><div class="place-stamp" aria-label="Yarış sırası"><span>SIRA</span><b data-hud="position">8</b><small>/8</small></div><div class="timing"><div class="lap-label"><span>TUR</span> <b data-hud="lap">1</b><small>/ 3</small></div><time data-hud="time">00:00.000</time><div class="sector-name" data-hud="sector"></div><div class="round" data-hud="round"></div></div></div>
      <button class="square pause-btn" type="button" data-action="pause" aria-label="Duraklat" title="Duraklat (Esc)">${icon('pause')}</button></div>
      <div class="countdown" role="status"></div>
      <div class="race-bottom"><button class="item-slot" data-action="item" type="button" disabled><span class="slot-symbol">${icon('box')}</span><span data-hud="item">Eşya yok</span><kbd>E</kbd></button><div class="dash"><div class="speed-readout"><strong data-hud="speed">0</strong><span>KM/SA</span></div><div class="turbo-gauge"><div><span>${icon('bolt')} TURBO</span><b data-hud="energy">45%</b></div><div class="energy-track" role="meter" aria-label="Turbo enerjisi" aria-valuemin="0" aria-valuemax="100"><i></i></div></div></div></div>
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

  function openDialog(type: 'settings' | 'controls' | 'courses' | 'garage') {
    dialog.dataset.type = type
    $('#dialog-title').textContent = {settings:'Ayarlar', controls:'Kontroller', courses:'Pist seç', garage:'Garaj'}[type]
    if (type === 'settings') {
      body.innerHTML = settingsRows.map(([key, title, sub]) =>
        `<label class="pref"><span><b>${title}</b><small>${sub}</small></span><input type="checkbox" data-pref="${key}" ${settings[key] ? 'checked' : ''}/><i aria-hidden="true"></i></label>`).join('')
        + `<label class="pref"><span><b>Görüntü kalitesi</b></span><span class="select-wrap"><select data-pref="quality" aria-label="Görüntü kalitesi"><option value="high">Yüksek</option><option value="low">Düşük</option></select></span></label>`
      $<HTMLSelectElement>('[data-pref="quality"]').value = settings.quality
    } else if (type === 'courses') {
      body.innerHTML = '<div class="pick-grid">' + courses.map(course => {
        const selected = selection.courseId === course.id
        const preview = coursePreview(course.id)
        return `<button type="button" class="picker-card" style="--livery:${course.color}" data-course="${course.id}" aria-pressed="${selected}"><span class="preview">${routeOutline(course.id)}</span><span class="picker-details"><b>${course.name}</b><small>${km(preview.length)} · ${course.surface}</small><span>${course.description}</span></span>${selected ? icon('check') : ''}</button>`
      }).join('') + '</div>'
    } else if (type === 'garage') {
      body.innerHTML = '<div class="garage-list">' + cars.map(car => `<button type="button" class="picker-card" data-car="${car.id}" style="--livery:${car.color}" aria-pressed="${car.id === selection.carKind}"><span class="car-plate">${carSide(car.id)}</span><span class="picker-details"><b>${car.name}</b><small>${car.description}</small></span>${car.id === selection.carKind ? icon('check') : ''}</button>`).join('') + '</div>'
    } else {
      const keys = [['Yön ver', 'A / D', '← / →'], ['Hızlan', 'W', '↑'], ['Fren · yönle birlikte drift', 'S', '↓'], ['Turbo', 'SPACE'], ['Eşyayı kullan', 'E'], ['Piste dön', 'R'], ['Duraklat', 'ESC']]
      body.innerHTML = '<div class="controls-list">' + keys.map(([label, ...bindings]) => '<div><span>' + label + '</span><span>' + bindings.map(k => '<kbd>' + k + '</kbd>').join(' ') + '</span></div>').join('') + '</div><p class="touch-explain">' + icon('touch') + '<span>Dokunmatikte gaz otomatik. Sol düğmelerle dön, sağdaki düğmelerle fren veya turbo kullan. Eşya kutusundan aldığın gücü kullanmak için eşya simgesine dokun.</span></p>'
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
    const button = (event.target as Element).closest<HTMLButtonElement>('button')
    if (!button) return
    const picked = button.dataset
    if (mode === 'menu' && (picked.course || picked.car || picked.mode)) {
      if (picked.course) selection.courseId = picked.course as CourseId
      if (picked.car) selection.carKind = picked.car as CarKind
      if (picked.mode) selection.mode = picked.mode as RaceMode
      if (dialog.open) dialog.close()
      renderSelection()
      actions.choose(selection.courseId, selection.carKind, selection.mode)
      return
    }
    const name = picked.action
    switch (name) {
      case 'start': actions.start(); break
      case 'resume': actions.resume(); break
      case 'pause': actions.pause(); break
      case 'recover': actions.recover(); break
      case 'menu': actions.menu(); break
      case 'retry': actions.retry(); break
      case 'sound': settings.sound = !settings.sound; applySettings(); break
      case 'item': actions.useItem(); break
      case 'next': actions.nextRound(); break
      case 'garage': case 'courses': case 'controls': case 'settings': openDialog(name); break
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
  function renderSelection() {
    const course = getCourse(selection.courseId)
    const car = cars.find(entry => entry.id === selection.carKind)!
    $('[data-chosen=course]').textContent = course.name
    $('[data-chosen=car]').textContent = car.name
    $('[data-sheet=name]').textContent = course.name
    $('[data-sheet=info]').textContent = km(coursePreview(course.id).length) + ' · ' + course.surface
    $('.route-art').innerHTML = routeOutline(course.id)
    root.querySelectorAll<HTMLButtonElement>('button[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === selection.mode)))
    $('.format').innerHTML = selection.mode === 'cup' ? '3 etap <i></i> 8 sürücü <i></i> 3 tur' : '8 sürücü <i></i> 3 tur'
  }
  renderSelection()
  const itemButton = $<HTMLButtonElement>('.item-slot')
  let lastItem: string | null = null
  function menu(best?: number | null) {
    changeMode('menu')
    $('.menu-record').hidden = best == null
    $('.menu-record strong').textContent = formatTime(best)
    timer.textContent = ''
  }
  menu()
  return {
    settings, selection, menu,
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
      setHud('position', String(data.position ?? 8))
      setHud('round', data.round ? `Kupa · Etap ${data.round}/3` : '')
      setHud('lap', String(data.lap))
      const item = data.item || null
      if (lastItem !== item) {
        lastItem = item
        itemButton.disabled = !item
        itemButton.setAttribute('aria-label', item ? item + ' kullan' : 'Eşya yok')
        setHud('item', item || 'Eşya yok')
        $('.slot-symbol').innerHTML = icon(item === 'Kalkan' ? 'shield' : item === 'Dalga' ? 'wave' : item === 'Nitro' ? 'bolt' : 'box')
      }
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
      const cup = Boolean(data.cupStandings?.length)
      const rankings = (entries: Standing[], cupScore: boolean) => '<ol class="standings">' + entries.map(entry =>
        `<li class="${entry.player ? 'player' : ''}"><span>${escapeText(entry.name)}</span><strong>${cupScore ? (entry.points ?? 0) + ' puan' : formatTime(entry.time)}</strong></li>`).join('') + '</ol>'
      const courseName = data.courseName || getCourse(selection.courseId).name
      panel.innerHTML = `<div class="small-title">${icon('flag')} ${escapeText(courseName)}${data.round ? ' · Etap ' + data.round + '/3' : ''}</div><h2>${data.position ? data.position + '. sırada finiş' : 'Finiş'}</h2>
        <div class="finish-time">${formatTime(data.total)}</div><div class="result-tags"></div>
        <div class="panel-actions results-actions">${data.hasNextRound ? command('next','Sonraki etap',true) : command('start',cup ? 'Kupayı tekrar koş' : 'Tekrar yarış',true)}${command('menu','Ana menü')}</div>
        <div class="result-columns"><section><h3>Yarış sıralaması</h3>${rankings(data.standings ?? [],false)}</section>${cup ? '<section><h3>Kupa puanları</h3>'+rankings(data.cupStandings!,true)+'</section>' : ''}</div>
        <details class="lap-details"><summary>Tur süreleri</summary><div class="result-table">${table}<div><span>En hızlı geçerli tur</span><strong>${formatTime(data.bestLap)}</strong></div><div><span>En iyi yarış</span><strong>${formatTime(data.bestRace)}</strong></div></div></details>`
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
