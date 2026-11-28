(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const stage = byId("stage");
  const canvas = byId("rail-world");
  const guide = byId("guide");
  const midpoint = document.querySelector(".midway");
  const terminus = document.querySelector(".terminus");
  let game;
  let state = { status: "home", score: 0, cells: 0 };
  let resumeAfterHelp = false;
  let audio;

  function readPreference(key) {
    try { return localStorage.getItem("kivilcim-v1-" + key); }
    catch { return null; }
  }

  function storePreference(key, value) {
    try { localStorage.setItem("kivilcim-v1-" + key, String(value)); }
    catch { /* Storage may be unavailable in a private or offline tab. */ }
  }

  let soundOn = readPreference("sound") !== "off";
  let best = Math.max(0, Math.floor(Number(readPreference("best")) || 0));
  const formatScore = (score) => String(Math.floor(score)).padStart(5, "0");

  function updateText(id, value) {
    const el = byId(id);
    if (el.textContent !== value) el.textContent = value;
  }

  function refreshSound() {
    byId("sound").setAttribute("aria-pressed", String(soundOn));
    updateText("sound-label", soundOn ? "Ses açık" : "Ses kapalı");
  }

  function unlockSound() {
    if (!soundOn) return;
    try {
      const Synth = window.AudioContext || window.webkitAudioContext;
      if (Synth && !audio) audio = new Synth();
      if (audio?.state === "suspended") audio.resume().catch(() => {});
    } catch { /* Gameplay also works when the browser blocks audio. */ }
  }

  function tone(frequency, duration, delay = 0, wave = "sine", finish = frequency) {
    if (!soundOn || !audio || audio.state === "closed") return;
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    const start = audio.currentTime + delay;
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(finish, start + duration);
    volume.gain.setValueAtTime(0.0001, start);
    volume.gain.exponentialRampToValueAtTime(0.07, start + 0.009);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(volume);
    volume.connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
    oscillator.onended = () => { oscillator.disconnect(); volume.disconnect(); };
  }

  function showState(next) {
    const previous = state;
    state = { ...next };
    const playing = next.status === "playing";
    const home = next.status === "home";
    const ended = next.status === "won" || next.status === "lost";
    const changed = next.status !== previous.status;
    stage.dataset.status = next.status;

    byId("home-overlay").hidden = !home;
    byId("hud").hidden = !playing;
    byId("touch-pad").hidden = !playing;
    byId("outcome").hidden = home || playing;
    updateText("score", formatScore(next.score));
    updateText("cells", String(next.cells));
    updateText("seconds", Math.ceil(next.seconds) + " sn");
    byId("route-fill").style.width = (next.progress * 100).toFixed(2) + "%";
    midpoint.classList.toggle("reached", next.progress >= 0.5);
    terminus.classList.toggle("reached", next.progress >= 1);
    if (next.cells > previous.cells && playing) {
      tone(740, 0.1);
      tone(1110, 0.13, 0.055);
    }
    if (!changed) return;
    if (playing) {
      stage.focus({ preventScroll: true });
      if (previous.status !== "paused") {
        tone(370, 0.12);
        tone(554, 0.19, 0.12);
      }
      updateText("announce", previous.status === "paused" ? "Sefer devam ediyor." : "Sefer başladı.");
      return;
    }
    if (home) {
      byId("start").focus({ preventScroll: true });
      return;
    }
    const paused = next.status === "paused";
    const won = next.status === "won";
    const title = paused ? "Sefer duraklatıldı" : won ? "Son durağa vardın!" : "Bariyere çarptın";
    const copy = paused ? "Hazır olduğunda kaldığın yerden devam et." : next.score + " puan · " + next.cells + " enerji kristali";
    updateText("result-title", title);
    updateText("result-copy", copy);
    updateText("continue-label", paused ? "Devam et" : "Yeniden oyna");
    byId("continue").focus({ preventScroll: true });
    updateText("announce", title + ". " + copy);
    if (ended) {
      if (next.score > best) {
        best = next.score;
        storePreference("best", best);
        updateText("best", formatScore(best));
      }
      if (won) [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.2, i * 0.11));
      else tone(170, 0.36, 0, "triangle", 55);
    }
  }

  function start() {
    unlockSound();
    game.start();
  }

  function move(direction) {
    if (state.status !== "playing") return;
    unlockSound();
    const lane = state.lane;
    game.move(direction);
    if (lane !== state.lane) tone(190, 0.045, 0, "sine", 145);
  }

  function openHelp() {
    resumeAfterHelp = state.status === "playing";
    if (resumeAfterHelp) game.pause();
    guide.showModal();
  }

  refreshSound();
  updateText("best", formatScore(best));
  game = new window.RayGame(canvas, showState);
  byId("start").addEventListener("click", start);
  byId("pause").addEventListener("click", () => game.pause());
  byId("continue").addEventListener("click", () => {
    if (state.status === "paused") game.resume();
    else start();
  });
  byId("back-home").addEventListener("click", () => game.home());
  byId("left").addEventListener("click", () => move(-1));
  byId("right").addEventListener("click", () => move(1));
  byId("sound").addEventListener("click", () => {
    soundOn = !soundOn;
    storePreference("sound", soundOn ? "on" : "off");
    refreshSound();
    if (soundOn) { unlockSound(); tone(520, 0.1); }
  });
  byId("help").addEventListener("click", openHelp);
  for (const id of ["okay", "close-help"]) byId(id).addEventListener("click", () => guide.close());
  guide.addEventListener("close", () => {
    if (resumeAfterHelp && !document.hidden && state.status === "paused") game.resume();
    resumeAfterHelp = false;
  });

  document.addEventListener("keydown", (event) => {
    if (guide.open || event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key.toLowerCase();
    const playing = state.status === "playing";
    if ((key === "p" || key === "escape") && (playing || state.status === "paused")) {
      event.preventDefault();
      if (!event.repeat) {
        if (playing) game.pause();
        else game.resume();
      }
    } else if (playing && ["arrowleft", "arrowright", "a", "d"].includes(key)) {
      event.preventDefault();
      if (!event.repeat) move(key === "arrowleft" || key === "a" ? -1 : 1);
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      resumeAfterHelp = false;
      if (state.status === "playing") game.pause();
    }
  });
})();
