(() => {
  const byId = id => document.getElementById(id);

  function readRecord(key) {
    try {
      const raw = localStorage.getItem('starlit:' + key);
      const value = Number(raw);
      return raw !== null && Number.isFinite(value) ? value : null;
    } catch {
      return null;
    }
  }

  function saveRecord(key, value) {
    try {
      localStorage.setItem('starlit:' + key, String(value));
    } catch {
      // The game remains playable when the browser blocks storage.
    }
  }

  function createArcade({ keys, reset, step, draw, introduction }) {
    const canvas = byId('game');
    const context = canvas.getContext('2d');
    const overlay = byId('overlay');
    const overlayTitle = byId('overlay-title');
    const overlayCopy = byId('overlay-copy');
    const overlayAction = byId('overlay-action');
    const pauseButton = byId('pause');
    const resetButton = byId('reset');
    const pressed = new Set();
    const pointers = new Map();
    const pad = [...document.querySelectorAll('[data-control]')];
    let mode = 'ready';
    let lastFrame = null;

    function has(action) {
      return [...pressed].some(key => keys[key] === action) || [...pointers.values()].includes(action);
    }

    function clearInput() {
      pressed.clear();
      pointers.clear();
      updatePad();
    }

    function updatePad() {
      for (const button of pad) button.dataset.held = String(has(button.dataset.control));
    }

    function show(title, copy, action, giveFocus) {
      clearInput();
      overlayTitle.textContent = title;
      overlayCopy.textContent = copy;
      overlayAction.textContent = action;
      overlay.hidden = false;
      pauseButton.disabled = mode !== 'paused';
      pauseButton.textContent = mode === 'paused' ? 'Devam et' : 'Duraklat';
      if (giveFocus) overlayAction.focus({ preventScroll: true });
    }

    function prepare() {
      mode = 'ready';
      reset();
      show(introduction.title, introduction.copy, 'Başla', false);
      draw(context);
    }

    function begin() {
      if (mode === 'finished') reset();
      mode = 'playing';
      overlay.hidden = true;
      pauseButton.disabled = false;
      pauseButton.textContent = 'Duraklat';
      canvas.focus({ preventScroll: true });
    }

    function pause(giveFocus = true) {
      if (mode !== 'playing') return;
      mode = 'paused';
      show('Duraklatıldı', 'Hazır olduğunda kaldığın yerden devam et.', 'Devam et', giveFocus);
    }

    function finish(title, copy) {
      mode = 'finished';
      show(title, copy, 'Tekrar oyna', true);
    }

    function frame(now) {
      const dt = lastFrame === null ? 0 : Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      if (mode === 'playing') {
        step(dt, has, finish);
        draw(context);
      }
      requestAnimationFrame(frame);
    }

    overlayAction.addEventListener('click', begin);
    pauseButton.addEventListener('click', () => mode === 'paused' ? begin() : pause());
    resetButton.addEventListener('click', () => {
      prepare();
      overlayAction.focus({ preventScroll: true });
    });
    window.addEventListener('keydown', event => {
      if (event.code === 'Escape' && mode === 'playing') {
        event.preventDefault();
        pause();
        return;
      }
      if (mode !== 'playing' || !Object.hasOwn(keys, event.code) || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target.matches?.('select, input, textarea') || (event.target.matches?.('button, a') && event.code === 'Space')) return;
      event.preventDefault();
      pressed.add(event.code);
      updatePad();
    });
    window.addEventListener('keyup', event => {
      if (pressed.delete(event.code)) updatePad();
    });
    for (const button of pad) {
      button.addEventListener('pointerdown', event => {
        if (mode !== 'playing') return;
        event.preventDefault();
        pointers.set(event.pointerId, button.dataset.control);
        button.setPointerCapture(event.pointerId);
        updatePad();
      });
      for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        button.addEventListener(eventName, event => {
          if (pointers.delete(event.pointerId)) updatePad();
        });
      }
    }
    window.addEventListener('blur', () => pause(false));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pause(false);
    });

    prepare();
    requestAnimationFrame(frame);
    return { prepare };
  }

  window.Starlit = { byId, createArcade, readRecord, saveRecord };
})();
