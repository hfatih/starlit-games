(function (root) {
  "use strict";
  class Liman {
    constructor(random = Math.random) {
      this.random = random;
      this.status = "idle";
      this.score = this.combo = this.sailings = 0;
      this.time = 45;
      this.route = [];
      this.stop = 0;
    }
    start() {
      this.score = this.combo = this.sailings = 0;
      this.time = 45;
      this.status = "playing";
      this.next();
    }
    next() {
      const length = this.sailings >= 12 ? 3 : this.sailings >= 5 ? 2 : 1;
      const route = [];
      for (let i = 0; i < length; i++) {
        const choices = [0, 1, 2].filter(dock => dock !== route[i - 1]);
        route.push(choices[Math.floor(this.random() * choices.length)]);
      }
      this.route = route;
      this.stop = 0;
    }
    tick(elapsed) {
      if (this.status !== "playing") return;
      this.time = Math.max(0, this.time - elapsed);
      if (this.time === 0) this.status = "finished";
    }
    pick(dock) {
      if (this.status !== "playing") return;
      if (dock !== this.route[this.stop]) {
        this.combo = 0;
        this.tick(2);
        return { correct: false };
      }
      this.combo++;
      const points = 10 + Math.min(this.combo - 1, 9) * 2;
      this.score += points;
      this.stop++;
      const complete = this.stop === this.route.length;
      if (complete) {
        this.sailings++;
        this.next();
      }
      return { correct: true, complete, points };
    }
    pause() { if (this.status === "playing") this.status = "paused"; }
    resume() { if (this.status === "paused") this.status = "playing"; }
  }
  if (typeof module === "object" && module.exports) module.exports = Liman;
  else root.Liman = Liman;
})(globalThis);
