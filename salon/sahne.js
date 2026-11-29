(() => {
  'use strict';
  const id = name => document.getElementById(name);
  const stage = id('sahne');
  const canvas = id('alan');
  const ctx = canvas.getContext('2d');
  const keys = new Set();
  const modes = {ready:'Hazır', playing:'Oynanıyor', paused:'Duraklatıldı', ended:'Tamamlandı'};
  const scoreKey = 'starlit-rekor-' + stage.dataset.slug;
  const originalTitle = id('baslik').textContent;
  const goal = id('aciklama').textContent;
  let run, mode = 'ready', total = 0, best = 0, lastTime, pointer = null, frame = 0;
  try { best = Number(localStorage.getItem(scoreKey)) || 0; } catch {}
  function paintScore() {
    id('puan').textContent = String(total);
    id('rekor').textContent = String(best);
  }
  function point(e) {
    const box = canvas.getBoundingClientRect();
    return [(e.clientX - box.left) * 720 / box.width, (e.clientY - box.top) * 450 / box.height];
  }
  function resetPointer() {
    keys.clear();
    if (pointer) run?.release?.(...pointer.xy);
    pointer = null;
  }
  function setMode(next, title, description, action) {
    mode = next;
    stage.dataset.mode = next;
    id('duraklat').disabled = next !== 'playing';
    id('perde').hidden = next === 'playing';
    id('durum').textContent = modes[next];
    id('yenile').hidden = next !== 'paused';
    if (next === 'playing') {
      lastTime = undefined;
      canvas.focus({preventScroll:true});
      if (!frame) frame = requestAnimationFrame(loop);
    } else {
      resetPointer();
      cancelAnimationFrame(frame);
      frame = 0;
      id('baslik').textContent = title;
      id('aciklama').textContent = description;
      id('baslat').textContent = action;
      if (next !== 'ready') id('baslat').focus({preventScroll:true});
    }
  }
  function finish(won, message) {
    if (mode !== 'playing') return;
    if (total > best) {
      best = total;
      try { localStorage.setItem(scoreKey, String(best)); } catch {}
    }
    paintScore();
    setMode('ended', won ? 'Başardın!' : 'Tur sona erdi', message || ('Skorun ' + total), 'Yeniden oyna');
  }
  function render() {
    ctx.save();
    ctx.setTransform(canvas.width / 720, 0, 0, canvas.height / 450, 0, 0);
    ctx.clearRect(0, 0, 720, 450);
    run.draw(ctx);
    ctx.restore();
  }
  function loop(now) {
    frame = 0;
    if (mode !== 'playing') return;
    const dt = Math.min(Math.max(0,(now - (lastTime ?? now)) / 1000), .05);
    lastTime = now;
    run.update(dt);
    render();
    if (mode === 'playing') frame = requestAnimationFrame(loop);
  }
  function start() {
    if (mode === 'paused') { setMode('playing'); return; }
    total = 0;
    paintScore();
    run = window.makeGame({keys, score(n) {if (Number.isFinite(n)) {total = Math.round(n); id('puan').textContent=String(total);}}, end:finish});
    setMode('playing');
    render();
  }
  function pause() {
    if (mode === 'playing') setMode('paused','Oyun duraklatıldı',goal,'Devam et');
  }
  id('baslat').addEventListener('click',start);
  id('yenile').addEventListener('click',() => {mode = 'ready'; start();});
  id('duraklat').addEventListener('click',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  window.addEventListener('blur',pause);
  const keyboard = e => e.key.toLocaleLowerCase('en-US');
  window.addEventListener('keydown',e=>{
    if (e.ctrlKey||e.altKey||e.metaKey) return;
    const k = keyboard(e);
    if (k === 'escape') {
      if (mode === 'playing') pause(); else if (mode === 'paused') start();
      return;
    }
    if (mode !== 'playing' || document.activeElement !== canvas || k === 'tab') return;
    e.preventDefault();
    keys.add(k);
    if(!e.repeat) run.key?.(k);
  });
  window.addEventListener('keyup',e=>keys.delete(keyboard(e)));
  canvas.addEventListener('pointerdown',e=>{
    if(mode !== 'playing' || pointer || e.button !== 0) return;
    const xy = point(e);
    pointer = {id:e.pointerId,xy};
    canvas.focus({preventScroll:true});
    canvas.setPointerCapture(e.pointerId);
    run.press?.(...xy);
  });
  canvas.addEventListener('pointermove',e=>{
    if(mode !== 'playing' || (pointer && pointer.id !== e.pointerId))return;
    const xy = point(e);
    if(pointer) pointer.xy=xy;
    run.move?.(...xy,!!pointer);
  });
  function endPointer(e) {
    if(!pointer || pointer.id !== e.pointerId) return;
    const xy = point(e);
    pointer = null;
    if(mode === 'playing') run.release?.(...xy);
  }
  canvas.addEventListener('pointerup',endPointer);
  canvas.addEventListener('pointercancel',endPointer);
  const sizeCanvas = () => {
    const ratio = Math.min(window.devicePixelRatio||1,2);
    const width = Math.max(1,Math.round(canvas.clientWidth * ratio));
    if(width !== canvas.width) {
      canvas.width=width; canvas.height=Math.round(width*450/720);
      if(run)render();
    }
  };
  new ResizeObserver(sizeCanvas).observe(canvas);
  paintScore();
  setMode('ready',originalTitle,goal,'Oyuna başla');
})();
