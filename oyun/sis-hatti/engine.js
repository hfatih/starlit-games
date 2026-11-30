/* SİS HATTI • beam geometry and local watch log */
(() => {
  'use strict';

  const headings = 'NESW';
  const stepX = [0, 1, 0, -1];
  const stepY = [-1, 0, 1, 0];
  const alphabet = '.#NESW/\\aboT';
  const savePrefix = 'starlit.sis-hatti.v1.';

  function inspect(rows) {
    if (!Array.isArray(rows) || rows.length === 0 || typeof rows[0] !== 'string' || !rows[0].length) {
      throw new TypeError('Harita boş.');
    }
    const width = rows[0].length;
    let source = null;
    let targets = 0;
    let buoys = 0;
    for (let y = 0; y < rows.length; y++) {
      const row = rows[y];
      if (typeof row !== 'string' || row.length !== width) throw new TypeError('Harita dikdörtgen olmalı.');
      for (let x = 0; x < width; x++) {
        const tile = row[x];
        if (!alphabet.includes(tile)) throw new TypeError('Bilinmeyen harita işareti.');
        const direction = headings.indexOf(tile);
        if (direction >= 0) {
          if (source) throw new TypeError('Bir haritada tek deniz feneri olmalı.');
          source = {x, y, direction};
        }
        if (tile === 'T') targets++;
        if (tile === 'o') buoys++;
      }
    }
    if (!source || targets !== 1) throw new TypeError('Haritada bir fener ve bir gemi olmalı.');
    return {source, width, height: rows.length, buoys};
  }

  function trace(rows) {
    const {source, width, height, buoys} = inspect(rows);
    let {x, y, direction} = source;
    const points = [{x, y}];
    const visited = new Uint8Array(width * height * 4);
    const buoyCells = new Set();
    const litBuoys = [];
    let reason;
    // Remember the outgoing heading as well as the square. Two beams can cross
    // one square at right angles without being in a loop.
    while (true) {
      const state = (y * width + x) * 4 + direction;
      if (visited[state]) {
        reason = 'loop';
        break;
      }
      visited[state] = 1;
      x += stepX[direction];
      y += stepY[direction];
      if (x < 0 || y < 0 || x >= width || y >= height) {
        points.push({x: x - stepX[direction] / 2, y: y - stepY[direction] / 2});
        reason = 'edge';
        break;
      }
      points.push({x, y});
      const tile = rows[y][x];
      if (tile === '#') {
        reason = 'rock';
        break;
      }
      if (tile === 'T') {
        reason = litBuoys.length === buoys ? 'ship' : 'buoys';
        break;
      }
      if (tile === 'o') {
        const index = y * width + x;
        if (!buoyCells.has(index)) {
          buoyCells.add(index);
          litBuoys.push({x, y});
        }
      }
      // With clockwise headings N,E,S,W, slash swaps N/E and S/W.
      // Backslash swaps N/W and E/S.
      if (tile === '/' || tile === 'a') direction ^= 1;
      if (tile === '\\' || tile === 'b') direction ^= 3;
    }
    return {
      points,
      litBuoys,
      buoysHit: litBuoys.length,
      buoysTotal: buoys,
      hit: reason === 'ship' || reason === 'buoys',
      ok: reason === 'ship',
      reason
    };
  }

  function switchMirror(rows, x, y) {
    if (!Number.isInteger(x) || !Number.isInteger(y)) return null;
    const row = rows[y];
    const tile = row?.[x];
    if (tile !== '/' && tile !== '\\') return null;
    const next = rows.slice();
    next[y] = row.slice(0, x) + (tile === '/' ? '\\' : '/') + row.slice(x + 1);
    return Object.freeze(next);
  }

  function rating(moves, par) {
    if (moves <= par) return 3;
    return moves <= par + 2 ? 2 : 1;
  }

  function browserStorage() {
    try { return globalThis.localStorage; } catch { return null; }
  }

  function validMoves(value) {
    return Number.isSafeInteger(value) && value >= 0;
  }

  class Session {
    constructor(storage = browserStorage()) {
      this.storage = storage;
      this.memory = new Map();
      this.unsaved = new Set();
      this.id = null;
      this.rows = Object.freeze([]);
      this.startRows = this.rows;
      this.par = 0;
      this.won = false;
      this.history = [];
      this.muted = this._read('muted') === true;
      const lastId = this._read('last');
      this.lastId = typeof lastId === 'string' ? lastId : null;
    }

    _read(key) {
      // Each chart has its own log, so saving the atlas never rewrites the campaign.
      if (this.unsaved.has(key)) return this.memory.get(key);
      try {
        const raw = this.storage?.getItem(savePrefix + key);
        if (raw != null) {
          const value = JSON.parse(raw);
          this.memory.set(key, value);
          return value;
        }
      } catch { /* Storage can be disabled even after a successful earlier write. */ }
      return this.memory.get(key) ?? null;
    }

    _write(key, value) {
      this.memory.set(key, value);
      try {
        this.storage?.setItem(savePrefix + key, JSON.stringify(value));
        this.unsaved.delete(key);
      } catch { this.unsaved.add(key); }
    }

    get moves() { return this.history.length; }
    get canUndo() { return !this.won && this.history.length > 0; }

    _persist() {
      this._write('chart.' + this.id, {
        board: this.startRows.join('|'),
        history: this.history.slice(),
        won: this.won
      });
    }

    start(id, rows, par) {
      if ((typeof id !== 'string' && typeof id !== 'number') || String(id).length === 0) {
        throw new TypeError('Harita kimliği eksik.');
      }
      if (!validMoves(par)) throw new TypeError('Hedef hamle sayısı geçersiz.');
      inspect(rows);
      this.id = String(id);
      this.startRows = Object.freeze(rows.slice());
      this.rows = this.startRows;
      this.par = par;
      this.history = [];
      this.won = false;
      const saved = this._read('chart.' + this.id);
      if (saved?.board === this.startRows.join('|') && Array.isArray(saved.history)) {
        const width = rows[0].length;
        let restored = this.startRows;
        for (const index of saved.history) {
          if (!validMoves(index) || index >= width * rows.length) {
            restored = null;
            break;
          }
          restored = switchMirror(restored, index % width, Math.floor(index / width));
          if (!restored) break;
        }
        if (restored) {
          this.rows = restored;
          this.history = saved.history.slice();
          this.won = saved.won === true && trace(restored).ok;
          if (this.won) this._recordBest();
        }
      }
      this.lastId = this.id;
      this._write('last', this.id);
      return this;
    }

    rotate(x, y) {
      if (this.id === null || this.won) return false;
      const next = switchMirror(this.rows, x, y);
      if (!next) return false;
      this.rows = next;
      this.history.push(y * this.rows[0].length + x);
      this._persist();
      return true;
    }

    undo() {
      if (!this.canUndo) return false;
      const index = this.history.pop();
      const width = this.rows[0].length;
      this.rows = switchMirror(this.rows, index % width, Math.floor(index / width));
      this._persist();
      return true;
    }

    reset() {
      if (this.id === null) return false;
      this.rows = this.startRows;
      this.history = [];
      this.won = false;
      this._persist();
      return true;
    }

    getTrace() { return trace(this.rows); }

    best(id = this.id) {
      const score = this._read('best.' + id);
      return validMoves(score?.moves) ? score.moves : null;
    }

    stars(id = this.id) {
      const score = this._read('best.' + id);
      return validMoves(score?.moves) && [1, 2, 3].includes(score.stars) ? score.stars : 0;
    }

    _recordBest() {
      const best = this.best();
      if (best === null || this.moves < best || this.stars() === 0) {
        this._write('best.' + this.id, {moves: this.moves, stars: rating(this.moves, this.par)});
      }
    }

    launch() {
      const result = this.getTrace();
      const stars = result.ok ? rating(this.moves, this.par) : 0;
      if (result.ok && !this.won) {
        this.won = true;
        this._persist();
        this._recordBest();
      }
      return {...result, stars};
    }

    setMuted(value) {
      this.muted = Boolean(value);
      this._write('muted', this.muted);
      return this.muted;
    }
  }

  globalThis.SisOptics = Object.freeze({trace, Session});
})();
