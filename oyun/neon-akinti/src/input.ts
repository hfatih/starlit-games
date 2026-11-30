export interface InputActions {
  isDriving(): boolean
  pause(): void
  recover(): void
  useItem?(): void
  escape?(): boolean
  blur(): void
}

const driveKeys = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'])

export function createInput(actions: InputActions) {
  const keys = new Set<string>()
  const fingers = new Map<number, HTMLButtonElement>()
  const held = new Set<string>()
  const touch = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0
  let touchDriving = window.matchMedia('(pointer: coarse)').matches
  document.documentElement.classList.toggle('touch', touch)

  function refreshHeld() {
    held.clear()
    fingers.forEach(button => { if (button.dataset.drive) held.add(button.dataset.drive) })
    document.querySelectorAll<HTMLElement>('[data-drive]').forEach(button => {
      button.classList.toggle('held', held.has(button.dataset.drive!))
    })
  }
  function clear() {
    keys.clear()
    fingers.clear()
    refreshHeld()
  }
  function release(event: PointerEvent) {
    if (fingers.delete(event.pointerId)) refreshHeld()
  }

  window.addEventListener('keydown', event => {
    if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.code === 'Escape' && !event.repeat) {
      if (actions.escape?.()) {
        event.preventDefault()
        return
      }
      actions.pause()
      return
    }
    if (!actions.isDriving()) return
    if (event.code === 'KeyE' && !event.repeat) {
      event.preventDefault()
      actions.useItem?.()
      return
    }
    if (event.code === 'KeyR' && !event.repeat) {
      event.preventDefault()
      clear()
      actions.recover()
    }
    if (!driveKeys.has(event.code)) return
    if (event.code === 'Space' && event.target instanceof HTMLButtonElement) return
    event.preventDefault()
    // A held key may auto-repeat after a blur or pause cleared the input.
    if (event.repeat) return
    touchDriving = false
    keys.add(event.code)
  })
  window.addEventListener('keyup', event => keys.delete(event.code))
  document.addEventListener('pointerdown', event => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button[data-drive]')
    if (!button || !actions.isDriving()) return
    event.preventDefault()
    // Window-level release still works if capture is unavailable for this pointer.
    if (button.hasPointerCapture && !button.hasPointerCapture(event.pointerId)) {
      try { button.setPointerCapture(event.pointerId) } catch { /* inactive pointer */ }
    }
    fingers.set(event.pointerId, button)
    touchDriving = true
    refreshHeld()
  })
  window.addEventListener('pointerup', release)
  window.addEventListener('pointercancel', clear)
  document.addEventListener('lostpointercapture', release)
  const leave = () => { clear(); actions.blur() }
  window.addEventListener('blur', leave)
  document.addEventListener('visibilitychange', () => { if (document.hidden) leave() })

  const values = { gas: false, brake: false, steer: 0, turbo: false }
  return {
    get touch() { return touchDriving }, clear,
    read() {
      const right = keys.has('KeyD') || keys.has('ArrowRight') || held.has('right')
      const left = keys.has('KeyA') || keys.has('ArrowLeft') || held.has('left')
      values.steer = Number(right) - Number(left)
      values.brake = keys.has('KeyS') || keys.has('ArrowDown') || held.has('brake')
      values.gas = !values.brake && (touchDriving || keys.has('KeyW') || keys.has('ArrowUp'))
      values.turbo = keys.has('Space') || held.has('turbo')
      return values
    }
  }
}
