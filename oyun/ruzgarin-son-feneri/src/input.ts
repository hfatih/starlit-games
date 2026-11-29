export interface InputFrame {
  moveX: number;
  moveY: number;
  orbitX: number;
  orbitY: number;
  turn: number;
}

interface InputActions {
  interact: () => void;
  hint: () => void;
  pause: () => void;
}

const movementKeys = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'KeyQ', 'KeyR',
]);

const actionKeys = new Set(['KeyE', 'KeyH', 'Escape']);

function getKey(event: KeyboardEvent): string {
  // Physical codes keep the direction layout stable across keyboard layouts.
  if (event.code && event.code !== 'Unidentified') return event.code;
  const key = event.key.toUpperCase();
  return /^[A-Z]$/.test(key) ? `Key${key}` : event.key;
}

export class Input {
  private readonly surface: HTMLElement;
  private readonly joystick: HTMLElement;
  private readonly joystickThumb: HTMLElement;
  private readonly actions: InputActions;
  private readonly listeners = new AbortController();
  private readonly keys = new Set<string>();
  private readonly frame: InputFrame = { moveX: 0, moveY: 0, orbitX: 0, orbitY: 0, turn: 0 };
  private enabled = true;
  private stickPointer: number | null = null;
  private orbitPointer: number | null = null;
  private stickX = 0;
  private stickY = 0;
  private orbitX = 0;
  private orbitY = 0;
  private lastPointerX = 0;
  private lastPointerY = 0;

  constructor(
    surface: HTMLElement,
    joystick: HTMLElement,
    joystickThumb: HTMLElement,
    actions: InputActions,
  ) {
    this.surface = surface;
    this.joystick = joystick;
    this.joystickThumb = joystickThumb;
    this.actions = actions;
    const { signal } = this.listeners;
    window.addEventListener('keydown', this.onKeyDown, { signal });
    window.addEventListener('keyup', this.onKeyUp, { signal });
    window.addEventListener('blur', this.clear, { signal });
    document.addEventListener('visibilitychange', this.onVisibilityChange, { signal });
    surface.addEventListener('pointerdown', this.startOrbit, { signal });
    joystick.addEventListener('pointerdown', this.startStick, { signal });
    window.addEventListener('pointermove', this.onPointerMove, { signal });
    window.addEventListener('pointerup', this.onPointerUp, { signal });
    window.addEventListener('pointercancel', this.onPointerCancel, { signal });
    surface.addEventListener('lostpointercapture', this.onPointerUp, { signal });
    joystick.addEventListener('lostpointercapture', this.onPointerUp, { signal });
  }

  setEnabled(enabled: boolean): void {
    if (this.enabled === enabled) return;
    this.enabled = enabled;
    this.clear();
  }

  read(): InputFrame {
    const right = this.keys.has('KeyD') || this.keys.has('ArrowRight');
    const left = this.keys.has('KeyA') || this.keys.has('ArrowLeft');
    const forward = this.keys.has('KeyW') || this.keys.has('ArrowUp');
    const back = this.keys.has('KeyS') || this.keys.has('ArrowDown');
    const x = Number(right) - Number(left) + this.stickX;
    const y = Number(forward) - Number(back) + this.stickY;
    const scale = Math.max(1, Math.hypot(x, y));
    this.frame.moveX = x / scale;
    this.frame.moveY = y / scale;
    this.frame.turn = Number(this.keys.has('KeyR')) - Number(this.keys.has('KeyQ'));
    this.frame.orbitX = this.orbitX;
    this.frame.orbitY = this.orbitY;
    this.orbitX = 0;
    this.orbitY = 0;
    return this.frame;
  }

  clear = (): void => {
    this.keys.clear();
    const stickPointer = this.stickPointer;
    const orbitPointer = this.orbitPointer;
    this.resetStick();
    this.orbitPointer = null;
    this.orbitX = 0;
    this.orbitY = 0;
    if (stickPointer !== null && this.joystick.hasPointerCapture(stickPointer)) {
      this.joystick.releasePointerCapture(stickPointer);
    }
    if (orbitPointer !== null && this.surface.hasPointerCapture(orbitPointer)) {
      this.surface.releasePointerCapture(orbitPointer);
    }
  };

  dispose(): void {
    this.clear();
    this.listeners.abort();
  }

  private onVisibilityChange = (): void => {
    if (document.hidden) this.clear();
  };

  private onKeyDown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    const key = getKey(event);
    const target = event.target;
    const editable = target instanceof HTMLElement && (
      target.isContentEditable || target.matches('input, textarea, select')
    );
    if (editable && key !== 'Escape') return;

    if (movementKeys.has(key)) {
      if (!this.enabled) return;
      event.preventDefault();
      if (!event.repeat) this.keys.add(key);
      return;
    }

    if (!actionKeys.has(key) || (key === 'KeyH' && !this.enabled)) return;
    event.preventDefault();
    if (event.repeat || this.keys.has(key)) return;
    this.keys.add(key);
    if (key === 'KeyE') this.actions.interact();
    if (key === 'KeyH') this.actions.hint();
    if (key === 'Escape') this.actions.pause();
  };

  private onKeyUp = (event: KeyboardEvent): void => {
    this.keys.delete(getKey(event));
  };

  private startOrbit = (event: PointerEvent): void => {
    if (!this.enabled || this.orbitPointer !== null || event.button !== 0) return;
    if (event.pointerType === 'touch') {
      const bounds = this.surface.getBoundingClientRect();
      if (event.clientX < bounds.left + bounds.width / 2) return;
    }
    event.preventDefault();
    this.orbitPointer = event.pointerId;
    this.lastPointerX = event.clientX;
    this.lastPointerY = event.clientY;
    this.capturePointer(this.surface, event.pointerId);
  };

  private startStick = (event: PointerEvent): void => {
    if (!this.enabled || this.stickPointer !== null || event.button !== 0) return;
    event.preventDefault();
    this.stickPointer = event.pointerId;
    this.capturePointer(this.joystick, event.pointerId);
    this.updateStick(event.clientX, event.clientY);
  };

  private onPointerMove = (event: PointerEvent): void => {
    if (event.pointerId === this.orbitPointer) {
      this.orbitX += event.clientX - this.lastPointerX;
      this.orbitY += event.clientY - this.lastPointerY;
      this.lastPointerX = event.clientX;
      this.lastPointerY = event.clientY;
    }
    if (event.pointerId === this.stickPointer) this.updateStick(event.clientX, event.clientY);
  };

  private onPointerUp = (event: PointerEvent): void => {
    if (event.pointerId === this.orbitPointer) this.orbitPointer = null;
    if (event.pointerId === this.stickPointer) this.resetStick();
  };

  private onPointerCancel = (event: PointerEvent): void => {
    if (event.pointerId === this.orbitPointer || event.pointerId === this.stickPointer) this.clear();
  };

  private capturePointer(element: HTMLElement, pointerId: number): void {
    try {
      element.setPointerCapture(pointerId);
    } catch (error) {
      // The pointer may have already been cancelled. Window listeners also cover uncaptured drags.
      if (!(error instanceof DOMException) || error.name !== 'NotFoundError') throw error;
    }
  }

  private updateStick(clientX: number, clientY: number): void {
    const bounds = this.joystick.getBoundingClientRect();
    const radius = Math.max(1, Math.min(bounds.width, bounds.height) * 0.32);
    const dx = clientX - (bounds.left + bounds.width / 2);
    const dy = clientY - (bounds.top + bounds.height / 2);
    const scale = Math.max(radius, Math.hypot(dx, dy));
    const x = dx / scale;
    const y = dy / scale;
    const magnitude = Math.hypot(x, y);
    const deadZone = 0.12;
    const motion = magnitude > deadZone ? (magnitude - deadZone) / ((1 - deadZone) * magnitude) : 0;
    this.stickX = x * motion;
    this.stickY = -y * motion;
    this.joystickThumb.style.transform = `translate(${x * radius}px, ${y * radius}px)`;
  }

  private resetStick(): void {
    this.stickPointer = null;
    this.stickX = 0;
    this.stickY = 0;
    this.joystickThumb.style.transform = '';
  }
}
