(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const tables = NovaTables;
  const TOUR = 12, PAGE_SIZE = 12;
  const number = new Intl.NumberFormat('tr-TR');
  const fmt = value => number.format(value);
  const pad = (value, length = 2) => String(value).padStart(length,'0');
  const badges = ['Kızıl Yörünge','Buz Kuşağı','Altın Toz','Mor Bulutsu'];
  const paths = {
    orbit:'M7 13a6 6 0 1 1 10 3 M2 17c.5-3.4 9.8-10.2 16.9-11.4 5.3-.8 3.2 2.6-.9 5.8-4.6 3.6-12.7 8.1-15.7 7.1-1-.4-.5-1.2-.3-1.5Z M16.2 20l1.5.7m2.8-3.6 1.2.7',
    grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    guide:'M2.5 4.5c4.3-.8 6.2-.1 9.5 1.9 3.1-1.9 5.3-2.7 9.5-1.9v14.6c-3.9-.7-6.3.1-9.5 1.8-3-1.7-5.6-2.5-9.5-1.8z M12 6.4v14.1',
    sound:'M3 9h4.3L13 4.7v14.6L7.3 15H3z M16 8.4a5 5 0 0 1 0 7.2 M18.7 5.4a9.4 9.4 0 0 1 0 13.2',
    mute:'M3 9h4.3L13 4.7v14.6L7.3 15H3z M16.5 9.3l5 5.4m0-5.4-5 5.4',
    pause:'M7 4.5h3v15H7z M14 4.5h3v15h-3z',play:'M7 4l13 8-13 8z',
    target:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0z M12 11v2',
    flag:'M5 21V3c5.2-2.2 8.8 2.5 14 0v10c-5 2.9-9.6-2.4-14.1.5',
    left:'M4 14.5a2.6 2.6 0 1 0 2.1 4.8l14-7.4a1.6 1.6 0 0 0-1.3-2.8z M6 16.7h.1',
    right:'M20 14.5a2.6 2.6 0 1 1-2.1 4.8l-14-7.4a1.6 1.6 0 0 1 1.3-2.8z M18 16.7h-.1',
    score:'M3 4.5h18v15H3z M6 9h3v5H6z M12 9h2v5 M17 9h1v5',cup:'M7 3.7h10v6.7a5 5 0 1 1-10 0z M7 5H3v2.8a4 4 0 0 0 4.4 4 M17 5h4v2.8a4 4 0 0 1-4.4 4 M12 15.8v4.3 M7.8 21h8.4',
    spring:'M4.5 20l3.3-3.3M6.1 13l5.7 5.6 M8.7 10.5l5.7 5.7 M11.4 8l5.8 5.7 M14.1 5.2l5.7 5.8 M17.2 4l3.1-2.1m-2 4.2 3.1-2',
    launch:'M9 12c2.2-4.5 6.3-8 12-9-.9 5.8-4.7 10-9.1 12.5z M8.5 12.2l-4.8.4 3.1-4 4.7-.7 M12 15.6l-.3 4.8 4.5-3.9.5-4.3 M7.8 16.2l-3.4 3.4 M6.1 15.4l-2.6 1.8',
    close:'M5 5l14 14 M19 5 5 19',ball:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M7 10a5.2 5.2 0 0 1 5-4'
  };
  function icon(el, name) {
    if (el.dataset.drawn === name) return;
    el.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
    el.dataset.drawn=name;
  }
  document.querySelectorAll('[data-icon]').forEach(el=>icon(el,el.dataset.icon));
  const storagePrefix='starlit.nova-fliper.v1.';
  const cache=new Map();
  function read(key) {
    if (cache.has(key)) return cache.get(key);
    try {
      const data=JSON.parse(localStorage.getItem(storagePrefix+key));
      cache.set(key,data);return data;
    } catch {return null;}
  }
  function write(key,value) {
    cache.set(key,value);
    try {localStorage.setItem(storagePrefix+key,JSON.stringify(value));} catch {}
  }
  const canvas=$('field'), ctx=canvas.getContext('2d'), dialog=$('dialog');
  const sound=new NovaSound(), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const held={left:new Set(),right:new Set()};
  let tableIndex=0, game, paused=false, muted=read('mute')===true;
  let launchPointer=null, chargeStart=null, charge=0, lastTime=0, nowGame=0, frame=0, lastPaint=0;
  let lastUI='', oldPhase='', page=0, tab='tour', paintNeeded=true, shake=0;
  sound.setMuted(muted);
  const current=()=>tables[tableIndex];
  const playing=()=>game.phase==='playing';
  const ended=()=>game.phase==='lost'||game.phase==='won';
  const canControl=()=>!paused&&!dialog.open&&!ended()&&!document.hidden;
  const name=i=>tables[i].title||'Yörünge '+pad(i-TOUR+1,4);
  const best=i=>Math.max(0,Number(read('best.'+i))||0);
  const completed=i=>read('done.'+i)===true;
  function saveScore() {
    if(game && game.score>best(tableIndex))write('best.'+tableIndex,game.score);
    if(game?.phase==='won'&&!completed(tableIndex))write('done.'+tableIndex,true);
  }
  function audioSync(){sound.setVisible(!document.hidden&&!paused&&!dialog.open);}
  function setMute() {
    sound.setMuted(muted);
    const label=muted?'Sesi aç':'Sesi kapat';
    $('sound').title=label;$('sound').setAttribute('aria-label',label);
    $('sound').setAttribute('aria-pressed',String(!muted));
    icon($('sound').firstElementChild,muted?'mute':'sound');
  }
  function message(title,text) {
    $('status').textContent=title;
    if($('message').textContent!==text)$('message').textContent=text;
  }
  function primaryMessage(){
    if(game.phase==='ready')message('Top hazır',game.ballNo===1?'Fırlatma kanalında bekliyor.':game.ballNo+'. top fırlatıcıda.');
    if(playing())message('Top oyunda','Paletlerle topu masada tut.');
  }
  function flip(side, source, on) {
    if(on && !canControl())return;
    const keys=held[side], previous=keys.size>0;
    if(on)keys.add(source);else keys.delete(source);
    const active=keys.size>0;
    if(previous===active)return;
    game.flip(side,active);
    $(side).classList.toggle('on',active);$(side).setAttribute('aria-pressed',String(active));
    paintNeeded=true;
  }
  function releaseAll(){
    if(game)for(const side of ['left','right']){held[side].clear();game.flip(side,false);$(side).classList.remove('on');$(side).setAttribute('aria-pressed','false');}
    launchPointer=null;chargeStart=null;charge=0;$('power').firstElementChild.style.width='0%';
  }
  function beginCharge(){
    if(!canControl()||game.phase!=='ready'||chargeStart!==null)return false;
    sound.unlock();chargeStart=performance.now();charge=.32;
    message('Yay geriliyor','Fırlatmak için bırak.');return true;
  }
  function chargeLevel(ms){return Math.min(1,.32+Math.max(0,ms)/1100);}
  function launch(fallback=false){
    if(!canControl()||game.phase!=='ready')return;
    if(chargeStart===null&&!fallback)return;
    sound.unlock();
    const heldMs=chargeStart===null?0:performance.now()-chargeStart;
    const power=heldMs < 110 ? 0.72 : chargeLevel(heldMs);
    chargeStart=null;charge=0;$('power').firstElementChild.style.width='0%';
    if(game.launch(power)){primaryMessage();processEvents();update(true);paintNeeded=true;}
  }
  const digitSegments=['abcedf','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
  const segmentPaths={
    a:'3,1 14,1 16,3 14,5 4,5 2,3',b:'15,5 17,3 17,14 15,16 13,14 13,7',c:'15,17 17,19 17,29 15,31 13,29 13,19',d:'3,29 13,29 15,31 13,33 3,33 1,31',e:'1,19 3,17 5,19 5,28 3,30 1,28',f:'1,5 3,3 5,5 5,14 3,16 1,14',g:'4,15 13,15 15,17 13,19 4,19 2,17'
  };
  function makeDigits() {
    const groups=[];
    for(let i=0;i<6;i++){
      groups.push('<g transform="translate('+i*21+',0)">'+Object.keys(segmentPaths).map(k=>'<polygon data-seg="'+k+'" points="'+segmentPaths[k]+'"/>').join('')+'</g>');
    }
    $('score-digits').innerHTML='<svg viewBox="0 0 124 35" aria-hidden="true">'+groups.join('')+'</svg>';
  }
  function showScore(n){
    const digits=pad(n,6).slice(-6);
    $('score-digits').querySelectorAll('g').forEach((group,i)=>{
      if(group.dataset.value===digits[i])return;
      const active=digitSegments[Number(digits[i])];
      group.querySelectorAll('polygon').forEach(p=>p.setAttribute('fill',active.includes(p.dataset.seg)?'#ff8ba6':'#38242f'));
      group.dataset.value=digits[i];
    });
    $('display').setAttribute('aria-label','Skor '+fmt(n));
  }
  function overlay(){
    const display=paused||ended();
    $('veil').hidden=!display;
    if(!display)return;
    const won=game.phase==='won', final=tableIndex===TOUR-1;
    icon($('veil-icon'),paused?'pause':won?'cup':'ball');
    $('veil-title').textContent=paused?'Duraklatıldı':won?(final?'Turnuva finali!':'Hedef geçildi!'):'Toplar bitti';
    $('veil-copy').textContent=paused?'Top ve paletler bıraktığın yerde.':won?fmt(game.score)+' puanla '+name(tableIndex)+' masasını tamamladın.':fmt(game.score)+' puan topladın. Bu masada hedef '+fmt(current().goal)+'.';
    $('veil-action').textContent=paused?'Devam et':won?(final||tableIndex===tables.length-1?'Masa salonuna dön':'Sonraki masa'):'Tekrar oyna';
    $('veil-extra').hidden=!won||paused;
  }
  function update(force=false) {
    const key=[tableIndex,game.phase,game.score,game.combo,game.ballNo,paused].join('.');
    if(!force && key===lastUI)return;
    lastUI=key;
    showScore(game.score);
    $('best').textContent=fmt(Math.max(best(tableIndex),game.score));
    $('multiplier').textContent='×'+game.combo;
    $('balls').setAttribute('aria-label','Top '+game.ballNo+' / 3');
    Array.from($('balls').children).forEach((b,i)=>b.classList.toggle('spent',i<game.ballNo-1||game.phase==='lost'));
    const percentage=Math.min(100,Math.floor(100*game.score/current().goal));
    $('meter').setAttribute('aria-valuenow',String(percentage));$('meter').firstElementChild.style.width=percentage+'%';
    $('launch').disabled=paused||game.phase!=='ready';
    $('launch').querySelector('span').textContent=playing()?'Top oyunda':ended()?'Tur sona erdi':'Topu fırlat';
    $('pause').disabled=ended();
    const pauseLabel=paused?'Devam et':'Duraklat';
    $('pause').setAttribute('aria-label',pauseLabel);$('pause').title=pauseLabel+' (P)';
    icon($('pause').firstElementChild,paused?'play':'pause');
    for(const side of ['left','right'])$(side).disabled=ended()||paused;
    let done=0;for(let i=0;i<TOUR;i++)if(completed(i))done++;
    $('tour-score').textContent=done+' / '+TOUR;
    overlay();
  }
  function processEvents(){
    for(const e of game.takeEvents()){
      sound.play(e.type);
      if(e.type==='bumper'||e.type==='sling')shake=e.type==='bumper' ? 0.7 : 0.3;
      if(e.type==='bank')message('Işık dizisi tamam!','Bütün hedefler yandı. +'+fmt(e.points)+' puan.');
      else if(e.type==='save')message('Top kurtarıldı','Erken düşen top yeniden fırlatıldı.');
      else if(e.type==='light')message('Hedef yandı','Işık dizisi '+game.lights.filter(Boolean).length+' / '+game.lights.length+'.');
      else if(e.type==='drain')saveScore();
      else if(e.type==='won'||e.type==='lost'){
        releaseAll();saveScore();message(e.type==='won'?'Masa tamamlandı':'Tur sona erdi','Son skor '+fmt(game.score)+'.');
      }
    }
    if(oldPhase!==game.phase){
      if(game.phase==='ready')primaryMessage();
      oldPhase=game.phase;
    }
  }
  function start(i){
    if(!Number.isInteger(i)||i<0||i>=tables.length)return;
    saveScore();releaseAll();
    if(dialog.open)dialog.close();
    paused=false;tableIndex=i;game=new NovaPhysics.Game(tables[i]);oldPhase='ready';
    $('table-title').textContent=name(i);
    $('table-id').textContent=i<TOUR?'TURNUVA · MASA '+pad(i+1)+' / '+TOUR:'ARŞİV · MASA '+pad(i-TOUR+1,4);
    $('goal').textContent=fmt(current().goal);
    $('objective').textContent='Üç top bitmeden hedef puana ulaş. Bütün lambaları yak, dizi bonusunu kazan.';
    $('field').setAttribute('aria-label',name(i)+' pinball masası. A ve D paletleri, boşluk fırlatıcıyı kontrol eder.');
    write('last',i);
    primaryMessage();audioSync();update(true);paintNeeded=true;
  }
  function pause(value=!paused){
    if(ended()||dialog.open)return;
    paused=value;
    releaseAll();audioSync();lastTime=0;paintNeeded=true;
    if(paused)message('Oyun durdu','Devam ettiğinde top aynı yerden oynanır.');else primaryMessage();
    update(true);
  }
  function afterRound(){
    if(paused){pause(false);return;}
    if(game.phase==='lost'){start(tableIndex);return;}
    if(game.phase==='won'){
      if(tableIndex===TOUR-1||tableIndex===tables.length-1){tab='archive';page=0;showTables();}
      else start(tableIndex+1);
    }
  }
  $('veil-action').onclick=afterRound;
  $('veil-extra').onclick=()=>start(tableIndex);
  function openSheet(title) {
    releaseAll();
    const body=$('dialog-body');body.replaceChildren();
    const h=document.createElement('h2');h.id='dialog-title';h.textContent=title;body.append(h);
    if(!dialog.open)dialog.showModal();
    audioSync();lastTime=0;
    return body;
  }
  function closeSheet(){if(dialog.open)dialog.close();lastTime=0;audioSync();paintNeeded=true;primaryMessage();}
  dialog.addEventListener('close',()=>{lastTime=0;audioSync();paintNeeded=true;});
  $('close').onclick=closeSheet;
  dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeSheet();});
  function btn(parent,text,action,style='secondary'){
    const b=document.createElement('button');b.type='button';b.className=style;b.textContent=text;b.onclick=action;parent.append(b);return b;
  }
  function block(parent,tag,text,style=''){
    const e=document.createElement(tag);e.className=style;e.textContent=text;parent.append(e);return e;
  }
  function help(){
    const body=openSheet('Nasıl oynanır?');
    const ol=block(body,'ol','');
    for(const tip of [
      'Topu fırlat düğmesine veya boşluk tuşuna basıp bırak. Kısa dokunuş hızlı bir fırlatış yapar. Yayı daha uzun tutarak fırlatma gücünü seçebilirsin.',
      'Sol palet için A veya sol ok, sağ palet için D veya sağ ok kullan. Parmakla oynarken iki palet düğmesine veya masanın iki yarısına basabilirsin.',
      'Tamponlara vur, bütün lambaları yak ve peş peşe isabetlerle çarpan kazan. Üç topun bitmeden masa hedefine ulaşırsan sonraki masaya geçersin.',
      'P ile duraklat. İlk saniyelerde düşen her yeni top bir kez kurtarılır. En iyi skorların ve tamamladığın masalar bu tarayıcıda saklanır.'
    ])block(ol,'li',tip);
    btn(body,'Masaya dön',closeSheet,'primary');
  }
  function choose(i){
    if(i===tableIndex&&!ended()){closeSheet();return;}
    start(i);sound.unlock();sound.play('select');
  }
  function tableCard(grid,i){
    const b=btn(grid,'',()=>choose(i),'card'+(i===tableIndex?' current':''));
    block(b,'small',(i<TOUR?'TURNUVA '+pad(i+1):'ARŞİV '+pad(i-TOUR+1,4))+(completed(i)?' ✓':''));
    block(b,'strong',name(i));
    b.title=badges[tables[i].theme]+' · '+fmt(tables[i].goal)+' puan';return b;
  }
  function showTables(){
    const body=openSheet('Masa salonu');
    if(playing())block(body,'p','Diğer masaya geçince yeni tur başlar. Bu turdaki rekorun saklanır.');
    const tabs=block(body,'div','','tabs');
    for(const [key,title] of [['tour','Turnuva · '+TOUR],['archive','Arşiv · '+fmt(tables.length-TOUR)]]){
      const b=btn(tabs,title,()=>{tab=key;showTables();},tab===key?'active':'');b.setAttribute('aria-pressed',String(tab===key));
    }
    if(tab==='tour'){
      const grid=block(body,'div','','table-grid');for(let i=0;i<TOUR;i++)tableCard(grid,i);return;
    }
    const count=tables.length-TOUR,pages=Math.ceil(count/PAGE_SIZE);
    page=Math.max(0,Math.min(page,pages-1));
    const form=block(body,'form','','archive-form');
    const label=block(form,'label','Masa no.');label.htmlFor='archive-id';
    const input=document.createElement('input');input.id='archive-id';input.type='number';input.min='1';input.max=String(count);input.required=true;input.placeholder='1–'+count;form.append(input);
    const go=document.createElement('button');go.type='submit';go.textContent='Aç';form.append(go);
    btn(form,'Rastgele masa',()=>choose(TOUR+Math.floor(Math.random()*count)));
    form.onsubmit=e=>{e.preventDefault();const n=input.valueAsNumber;if(Number.isInteger(n)&&n>=1&&n<=count)choose(TOUR+n-1);else input.reportValidity();};
    const grid=block(body,'div','','table-grid');
    for(let n=page*PAGE_SIZE;n<Math.min(count,(page+1)*PAGE_SIZE);n++)tableCard(grid,TOUR+n);
    const pager=block(body,'div','','pager');
    btn(pager,'Önceki',()=>{page--;showTables();}).disabled=page===0;
    block(pager,'span',(page+1)+' / '+pages);
    btn(pager,'Sonraki',()=>{page++;showTables();}).disabled=page===pages-1;
  }
  $('table-list').onclick=()=>{tab=tableIndex<TOUR?'tour':'archive';page=Math.max(0,Math.floor((tableIndex-TOUR)/PAGE_SIZE));showTables();};
  $('guide').onclick=help;
  $('sound').onclick=()=>{muted=!muted;write('mute',muted);setMute();if(!muted){sound.unlock();sound.play('select');}};
  $('pause').onclick=()=>pause();
  function capture(el,id){try{el.setPointerCapture(id);}catch{}}
  function padControl(el,sideFromEvent){
    const touches=new Map();
    el.addEventListener('pointerdown',e=>{
      if(e.button!==0||!canControl())return;
      e.preventDefault();sound.unlock();const side=sideFromEvent(e);touches.set(e.pointerId,side);
      capture(el,e.pointerId);flip(side,'p'+e.pointerId,true);
    });
    const release=e=>{const side=touches.get(e.pointerId);if(side){flip(side,'p'+e.pointerId,false);touches.delete(e.pointerId);}};
    for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,release);
  }
  for(const side of ['left','right']){
    const el=$(side);
    padControl(el,()=>side);
    // Keyboard or assistive button activation produces a short stroke.
    el.addEventListener('click',e=>{if(e.detail===0&&canControl()){sound.unlock();const id=Symbol();flip(side,id,true);setTimeout(()=>flip(side,id,false),85);}});
  }
  padControl(canvas,e=>{const r=canvas.getBoundingClientRect();return e.clientX-r.left<r.width/2?'left':'right';});
  const launchButton=$('launch');
  launchButton.addEventListener('pointerdown',e=>{
    if(e.button!==0||launchPointer!==null||!beginCharge())return;
    e.preventDefault();launchPointer=e.pointerId;capture(launchButton,e.pointerId);
  });
  launchButton.addEventListener('pointerup',e=>{if(launchPointer===e.pointerId){launchPointer=null;launch();}});
  function cancelPointer(e){if(launchPointer===e.pointerId){launchPointer=null;chargeStart=null;charge=0;primaryMessage();}}
  launchButton.addEventListener('pointercancel',cancelPointer);
  launchButton.addEventListener('lostpointercapture',cancelPointer);
  launchButton.onclick=e=>{if(e.detail===0)launch(true);};
  const sides={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
  document.addEventListener('keydown',e=>{
    if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
    const code=e.code;
    if(!(sides[code]||code==='Space'||code==='KeyP'||code==='Escape'))return;
    if(code==='Space' && e.target?.closest?.('button') && e.target.closest('button')!==launchButton)return;
    e.preventDefault();if(e.repeat)return;
    if(code==='KeyP'||code==='Escape'){pause();return;}
    if(sides[code]){sound.unlock();flip(sides[code],code,true);}else beginCharge();
  });
  document.addEventListener('keyup',e=>{
    if(sides[e.code])flip(sides[e.code],e.code,false);
    if(e.code==='Space'&&chargeStart!==null){e.preventDefault();launch();}
  });
  function resize(){
    const r=canvas.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
    canvas.width=Math.max(1,Math.round(r.width*dpr));
    canvas.height=Math.max(1,Math.round(r.height*dpr));
    paintNeeded=true;
  }
  function draw(){
    ctx.setTransform(canvas.width/600,0,0,canvas.height/800,0,0);
    NovaBoard.draw(ctx,{game,table:current(),time:nowGame,reduced:reduced.matches,shake:reduced.matches?0:shake,charge});
    paintNeeded=false;
  }
  function animate(now){
    if(document.hidden)return;
    const dt=lastTime?Math.min(.1,(now-lastTime)/1000):0;lastTime=now;
    if(!paused&&!dialog.open){
      if(!ended()){
        nowGame+=dt;game.tick(dt);shake=Math.max(0,shake-dt*4);
        processEvents();update();
      }
      if(chargeStart!==null){charge=chargeLevel(performance.now()-chargeStart);$('power').firstElementChild.style.width=Math.round(charge*100)+'%';}
    }
    const active=canControl()&&(playing()||chargeStart!==null||held.left.size||held.right.size);
    const interval=active?16:reduced.matches?Infinity:95;
    if(paintNeeded||(!paused&&!dialog.open&&!ended()&&now-lastPaint>=interval)){draw();lastPaint=now;}
    frame=requestAnimationFrame(animate);
  }
  function leave(){
    saveScore();releaseAll();
    if(playing()&&!dialog.open&&!paused)pause(true);
  }
  document.addEventListener('visibilitychange',()=>{
    cancelAnimationFrame(frame);lastTime=0;
    if(document.hidden)leave();else frame=requestAnimationFrame(animate);
    audioSync();
  });
  window.addEventListener('blur',leave);
  window.addEventListener('pagehide',leave);
  makeDigits();setMute();
  const last=read('last');start(Number.isInteger(last)&&last>=0&&last<tables.length?last:0);
  new ResizeObserver(resize).observe(canvas);resize();draw();
  if(!document.hidden)frame=requestAnimationFrame(animate);
})();
