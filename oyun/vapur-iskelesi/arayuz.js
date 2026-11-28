"use strict";
(function () {
  const game = new window.Liman();
  const byId = id => document.getElementById(id);
  const docks = ["● Beşiktaş", "◆ Üsküdar", "▲ Kadıköy"];
  const canvas = byId("harbor");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const bestKey = "vapur-iskelesi-best-v1";
  let best = 0;
  try { best = Number(localStorage.getItem(bestKey)) || 0; } catch {}
  let lastFrame = performance.now(), sceneTime = 0, arrival = 0;
  let lastPicture = -100, lastTime = 45;
  const initialInstructions = byId("explanation").textContent;
  byId("best").textContent = String(best);

  function render() {
    const playing = game.status === "playing";
    const paused = game.status === "paused";
    const finished = game.status === "finished";
    byId("intro").hidden = playing;
    byId("dispatch").hidden = !playing;
    byId("score").textContent = game.score;
    byId("combo").textContent = game.combo;
    byId("time").textContent = Math.ceil(game.time) + " sn";
    if (playing) {
      byId("label").textContent = "Sefer " + (game.sailings + 1) + " · Durak " + (game.stop + 1) + "/" + game.route.length;
      const ticket = byId("route");
      ticket.replaceChildren();
      game.route.forEach((dock, index) => {
        if (index) ticket.append(" → ");
        const span = document.createElement("span");
        span.className = index === game.stop ? "now" : index < game.stop ? "past" : "future";
        span.textContent = docks[dock];
        ticket.append(span);
      });
      return;
    }
    byId("label").textContent = paused ? "Vardiya duraklatıldı" : finished ? "Vardiya sonu" : "Kalkış kartı";
    byId("route").textContent = paused ? "Vapur iskelede" : finished ? game.sailings + " sefer tamamlandı" : "İlk vapur hazır";
    byId("panel-title").textContent = paused ? "Mola zamanı" : finished ? "Paydos!" : "İskele senin!";
    byId("explanation").textContent = paused ? "Kaldığın duraktan sürdürebilirsin." : finished ?
      game.sailings + " seferi tamamladın, " + game.score + " puan topladın." : initialInstructions;
    byId("start").textContent = paused ? "Devam et →" : finished ? "Yeniden oyna →" : "Vardiyayı başlat →";
    if (finished && game.score > best) {
      best = game.score;
      byId("best").textContent = best;
      try { localStorage.setItem(bestKey, String(best)); } catch {}
    }
  }
  function advance(now) {
    const prior = game.status;
    game.tick(Math.max(0, now - lastFrame) / 1000);
    lastFrame = now;
    if (prior !== game.status) {
      render();
      if (game.status === "finished") byId("start").focus({preventScroll:true});
    } else if (Math.ceil(game.time) !== lastTime) {
      byId("time").textContent = Math.ceil(game.time) + " sn";
    }
    lastTime = Math.ceil(game.time);
  }
  function select(dock) {
    advance(performance.now());
    const outcome = game.pick(dock);
    if (!outcome) return;
    if (!outcome.correct) {
      byId("message").textContent = "Yanlış iskele. −2 sn · " + docks[game.route[game.stop]] + " yönüne gönder.";
    } else if (outcome.complete) {
      arrival = 1;
      byId("message").textContent = "Sefer tamam! +" + outcome.points + " puan";
    } else {
      byId("message").textContent = "+" + outcome.points + " puan · Sıradaki durağı seç.";
    }
    render();
    if (game.status === "finished") byId("start").focus({preventScroll:true});
  }
  function startOrResume() {
    if (game.status === "paused") game.resume();
    else {
      game.start();
      byId("message").textContent = "Biletteki ilk iskeleyi seç.";
    }
    lastFrame = performance.now();
    arrival = 1;
    render();
    document.querySelector(".dock").focus({preventScroll:true});
  }
  function pause() {
    if (game.status !== "playing") return;
    advance(performance.now());
    if (game.status !== "playing") return;
    game.pause();
    render();
    byId("start").focus({preventScroll:true});
  }
  byId("start").addEventListener("click", startOrResume);
  byId("pause").addEventListener("click", pause);
  for (const button of document.querySelectorAll(".dock")) {
    button.addEventListener("click", () => select(Number(button.dataset.dock)));
  }
  document.addEventListener("keydown", event => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (/^[123]$/.test(event.key) && game.status === "playing") {
      event.preventDefault();
      select(Number(event.key) - 1);
    } else if (event.key === "Escape") {
      if (game.status === "paused") startOrResume(); else pause();
    }
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
  function frame(now) {
    const dt = Math.min(.1, Math.max(0, (now - lastFrame) / 1000));
    advance(now);
    if (!reducedMotion.matches && game.status !== "paused") sceneTime += dt;
    arrival = Math.max(0, arrival - dt * 2);
    const interval = reducedMotion.matches || game.status === "paused" ? 150 : 33;
    if (now - lastPicture >= interval) {
      window.CizSahil(canvas, sceneTime, game.route[game.stop] ?? 0, reducedMotion.matches ? 0 : arrival);
      lastPicture = now;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
