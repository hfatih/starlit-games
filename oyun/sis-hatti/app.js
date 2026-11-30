(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const levels = SisAtlas;
  const campaignSize = 24;
  const chapters = ['Fener Burnu', 'Adalar Boğazı', 'Poyraz Koyu', 'Açık Deniz'];
  const missionNotes = [
    'Kılavuz teknesi burnun açığında bekliyor. Aynaları çevir, ışığı şamandıralardan geçirip güverteye ulaştır.',
    'Adaların arasındaki su yolu daralıyor. Sabit aynaları işaret al, şamandıraların hepsini aynı ışına bağla.',
    'Poyraz koyu sisle kapladı. İlk ayna ile son şamandıra arasındaki dönüşleri okuyarak gemiyi bul.',
    'Konvoy kıyının görüş alanından çıkıyor. Sabit yansıtıcıları ve hareketli aynaları tek bir hatta birleştir.'
  ];
  const album = 'arsiv';
  const pad = (n, width = 2) => String(n).padStart(width, '0');
  const locale = n => n.toLocaleString('tr-TR');
  const squareName = (x, y) => String.fromCharCode(65 + x) + (y + 1);
  const isMirror = t => t === '/' || t === '\\';
  const idFor = i => 'sh-' + (i + 1);
  const titleFor = i => levels[i].title || 'Deniz paftası ' + pad(i - campaignSize + 1, 4);
  const session = new SisOptics.Session();
  const audio = new SisSound();
  const sheet = $('sheet');
  const canvas = $('chart');
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const state = {
    index: 0, trace: null, mirrors: [], selected: null, hint: null,
    sending: null, elapsed: 0, lastFrame: 0, lastPaint: -Infinity,
    frame: null, width: 0, height: 0, dpr: 1, dirty: true,
    flashUntil: 0, page: 0, atlasMode:'sefer', dialog:''
  };
  function iconNodes(root) {
    root.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = SisIcon(el.dataset.icon); });
  }
  function sound(effect) {
    audio.unlock();
    audio.play(effect);
  }
  function cells(rows, predicate) {
    const result = [];
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        if (predicate(row[x])) result.push({x, y, tile: row[x]});
      }
    });
    return result;
  }
  function toast(message, duration = 3.2) {
    $('feedback').textContent = message;
    $('feedback').hidden = false;
    state.flashUntil = state.elapsed + duration;
  }
  function clearToast() {
    $('feedback').hidden = true;
    state.flashUntil = 0;
  }
  function setAudioButton() {
    const title = session.muted ? 'Sesi aç' : 'Sesi kapat';
    $('sound').setAttribute('aria-pressed', String(!session.muted));
    $('sound').setAttribute('aria-label', title);
    $('sound').title = title;
    $('sound').innerHTML = SisIcon(session.muted ? 'mute' : 'sound');
  }
  function renderProgress() {
    const meter = $('voyage-meter');
    meter.replaceChildren();
    let total = 0;
    for (let i = 0; i < campaignSize; i++) {
      const block = document.createElement('i');
      if (session.stars(idFor(i))) { block.className = 'done'; total++; }
      meter.append(block);
    }
    meter.setAttribute('aria-valuenow', String(total));
    $('progress-value').textContent = total + ' / ' + campaignSize;
  }
  function renderTextBoard() {
    const section = $('mirror-controls');
    section.replaceChildren();
    const rows = session.rows;
    const maps = cells(rows, tile => tile !== '.');
    const staticCells = maps.filter(c => !isMirror(c.tile));
    const terms = {N:'kuzeye bakan fener',E:'doğuya bakan fener',S:'güneye bakan fener',W:'batıya bakan fener',T:'gemi',o:'şamandıra','#':'kayalık',a:'sabit / aynası',b:'sabit ters eğik ayna'};
    $('map-description').textContent = 'Harita '+rows[0].length+' sütun, '+rows.length+' satır. '+staticCells.map(c=>squareName(c.x,c.y)+' '+terms[c.tile]).join(', ')+'.';
    state.mirrors.forEach(({x, y}) => {
      const name = squareName(x, y), slant = rows[y][x] === '/' ? 'sağa yatık' : 'sola yatık';
      const b = document.createElement('button');
      b.textContent = name + ' ' + rows[y][x];
      b.setAttribute('aria-label', name+' '+slant+' aynayı çevir');
      b.disabled = !!state.sending || session.won;
      b.onclick = () => {
        flip({x,y});
        const replacement = Array.from(section.children).find(el => el.textContent.startsWith(name+' '));
        replacement?.focus();
      };
      section.append(b);
    });
    const passage = state.trace.points.filter(c=>Number.isInteger(c.x)&&Number.isInteger(c.y));
    $('route-description').textContent = 'Işık yolu: '+ passage.map(c=>squareName(c.x,c.y)).join(' → ')+'. '+resultMessage(state.trace);
  }
  function resultMessage(trace) {
    const messages = {
      edge:'Işık haritanın dışına çıktı. Son ayna gemiye bakmalı.',
      rock:'Işın kayalığa çarptı. Kayalıktan önceki aynayı kontrol et.',
      buoys:'Işık gemiye değdi. Bu hat üzerinde eksik şamandıra var.',
      loop:'Işık iki kez aynı yöne döndü. Döngüyü bir aynayla aç.',
      ship:'Bütün şamandıralar yanıyor. Gemi ışık hattında.'
    };
    return messages[trace.reason];
  }
  function update() {
    const busy = !!state.sending;
    state.trace = session.getTrace();
    const t = state.trace;
    $('buoy-count').textContent = t.buoysHit+' / '+t.buoysTotal;
    $('buoy-count').classList.toggle('good', t.buoysHit === t.buoysTotal);
    $('ship-state').textContent = session.won ? 'Sinyal alındı' : t.hit ? 'Işık hattında' : 'Bekliyor';
    $('ship-state').classList.toggle('good', t.hit);
    $('moves').textContent = pad(session.moves);
    $('move-par').textContent = '/ '+pad(session.par);
    $('move-par').setAttribute('aria-label','Üç yıldız hedefi '+session.par+' hamle');
    $('undo').disabled = busy || !session.canUndo;
    $('reset').disabled = busy || (!session.moves && !session.won);
    $('hint').disabled = busy || session.won;
    $('send').disabled = busy;
    const actionLabel = session.won ? (state.index === campaignSize - 1 ? 'Seyir atlasını aç' : 'Sonraki harita') : 'Sinyali gönder';
    $('send').querySelector('span').textContent = busy ? 'Sinyal yolda…' : actionLabel;
    $('send').querySelector('i').innerHTML = SisIcon(session.won ? 'compass' : 'radio');
    $('send').querySelector('kbd').hidden = busy;
    renderTextBoard();
    state.dirty = true;
  }
  function openChart(i, announce = false) {
    if (!Number.isInteger(i) || i < 0 || i >= levels.length) return;
    closeDialog();
    const chart = levels[i];
    state.index = i;
    state.sending = state.selected = state.hint = null;
    const chapter = i < campaignSize ? Math.floor(i / 6) : -1;
    session.start(idFor(i), chart.rows, chart.par);
    state.mirrors = cells(chart.rows, isMirror);
    $('chart-title').textContent = titleFor(i);
    $('sector').textContent = (chapter < 0 ? 'Açık arşiv' : chapters[chapter]).toLocaleUpperCase('tr-TR');
    $('level-number').textContent = chapter < 0 ? 'PAFTA '+pad(i-campaignSize+1,4) : 'SEFER '+pad(i+1);
    $('plot-id').textContent = 'SH–'+pad(i+1,3);
    $('chapter-no').textContent = chapter < 0 ? 'SEYİR ATLASI' : 'BÖLGE '+['I','II','III','IV'][chapter];
    $('log-title').textContent = chapter < 0 ? 'Arşiv nöbeti' : chapters[chapter];
    $('mission').textContent = chapter < 0 ? 'Bu paftadaki bütün şamandıraları gemiye uzanan tek hatta bağla. Üç yıldızın hedefi '+chart.par+' hamle.' : missionNotes[chapter];
    $('chart').setAttribute('aria-label', titleFor(i)+'. Aynaları dokunarak veya ok tuşları ve boşlukla çevir.');
    clearToast();
    update();
    renderProgress();
    if (announce) sound('next');
  }
  function editAllowed() { return !session.won && !state.sending && !sheet.open; }
  function flip(cell) {
    if (!editAllowed() || !session.rotate(cell.x, cell.y)) return;
    state.selected = {x:cell.x,y:cell.y};
    state.hint = null;
    sound('rotate');
    clearToast();
    update();
  }
  function undo() {
    if (!editAllowed() || !session.undo()) return;
    state.hint = null;
    sound('undo');
    clearToast();
    update();
  }
  function reset() {
    if (state.sending || sheet.open || !session.reset()) return;
    state.selected = state.hint = null;
    sound('undo');
    update();
    toast('Aynalar başlangıç yönüne döndü.');
  }
  function hint() {
    if (!editAllowed()) return;
    if (state.trace.ok) { toast('Hat hazır. Sinyali gönderebilirsin.'); return; }
    const chart = levels[state.index], solution = new Set(chart.solution);
    const width = chart.rows[0].length;
    const cell = state.mirrors.find(c => {
      const flipped = chart.rows[c.y][c.x] !== session.rows[c.y][c.x];
      return flipped !== solution.has(c.y*width+c.x);
    });
    if (!cell) return;
    state.selected = state.hint = cell;
    state.dirty = true;
    sound('hint');
    toast(squareName(cell.x,cell.y)+' karesindeki aynayı çevir.', 5);
  }
  function send() {
    if (sheet.open || state.sending) return;
    if (session.won) { next(); return; }
    state.hint = null;
    clearToast();
    sound('send');
    state.sending = {elapsed:0,duration:reduced.matches ? 0.16 : Math.min(2.2,0.65+state.trace.points.length*0.045)};
    update();
  }
  function finishSignal() {
    state.sending = null;
    const result = session.launch();
    update();
    if (!result.ok) { sound('fail'); toast(resultMessage(result),4.8); return; }
    sound('win');
    renderProgress();
    const final = state.index === campaignSize - 1;
    const title = final ? 'Konvoy şafağa ulaştı' : 'Sinyal alındı';
    openDialog('result', title);
    const stars = document.createElement('div');
    stars.className = 'stars';
    stars.setAttribute('aria-label', result.stars+' yıldız');
    for (let i=0;i<3;i++) stars.insertAdjacentHTML('beforeend','<span class="'+(i<result.stars?'':'dim')+'">'+SisIcon('star',25)+'</span>');
    $('dialog-body').append(stars);
    paragraph(titleFor(state.index)+' tamamlandı. '+session.moves+' hamle yaptın. Bu haritanın üç yıldız hedefi '+session.par+' hamle.');
    if (final) paragraph('Dört bölgenin son seferi bitti. Seyir atlasından eksik yıldızlarına veya arşivdeki yeni paftalara dönebilirsin.');
    const actions = actionRow();
    addButton(actions,final?'Seyir atlasını aç':'Sonraki harita',next,'gold-button');
    addButton(actions,'Haritaya bak',closeDialog);
    focusFirst();
  }
  function next() {
    if (state.index === campaignSize - 1 || state.index === levels.length - 1) {
      state.atlasMode = album;
      state.page = 0;
      showAtlas();
      return;
    }
    openChart(state.index + 1,true);
  }
  function showSheet() {
    if (!sheet.open) sheet.showModal();
  }
  function closeDialog() {
    if (sheet.open) sheet.close();
    state.dialog = '';
    $('atlas-nav').classList.remove('current');
    $('watch-nav').classList.add('current');
    state.lastFrame = 0;
  }
  function openDialog(type, title) {
    state.dialog = type;
    $('atlas-nav').classList.toggle('current',type==='atlas');
    $('watch-nav').classList.toggle('current',type!=='atlas');
    $('dialog-body').replaceChildren();
    const h = document.createElement('h2');
    h.id = 'dialog-title'; h.textContent = title; $('dialog-body').append(h);
    showSheet();
  }
  function paragraph(text) {
    const p = document.createElement('p');
    p.textContent = text;
    $('dialog-body').append(p);
    return p;
  }
  function actionRow() {
    const d=document.createElement('div');d.className='dialog-actions';$('dialog-body').append(d);return d;
  }
  function addButton(parent,text,listener,style='secondary') {
    const b=document.createElement('button');
    b.className=style;b.textContent=text;b.onclick=listener;parent.append(b);return b;
  }
  function focusFirst() {
    const first = $('dialog-body').querySelector('.gold-button');
    if (first) first.focus();
  }
  function help() {
    openDialog('help','Fener nöbeti nasıl tutulur?');
    paragraph('Hedefin fenerden çıkan tek ışını bütün şamandıralardan geçirip gemiye ulaştırmak. Işık şamandıradan dümdüz geçer, ayna ise ışığı bir dik açıyla çevirir.');
    const ol=document.createElement('ol');
    for(const text of ['Pirinç çerçeveli yuvarlak aynaya dokunarak yönünü değiştir. Kare çerçeveli sabit aynalar çevrilmez.','Altın çizgiyi izle. Kayaya çarpan, denize taşan veya döngüye giren sinyal gemiye ulaşmaz.','Hat hazır olduğunda Sinyali gönder düğmesine bas. En az hamleyle bitirirsen üç yıldız kazanırsın.']){
      const li=document.createElement('li');li.textContent=text;ol.append(li);
    }
    $('dialog-body').append(ol);
    paragraph('Klavyede oklarla aynayı seç, boşlukla çevir, Enter ile gönder. Z geri alır, R sıfırlar, H ipucu verir. İlerlemen bu tarayıcıya kaydedilir.');
    addButton(actionRow(),'Nöbete dön',closeDialog,'gold-button');focusFirst();
  }
  function levelCard(i) {
    const b=document.createElement('button');b.className='route-card';
    const badge=document.createElement('small'), name=document.createElement('strong');
    const stars=session.stars(idFor(i));
    badge.textContent= (i < campaignSize ? 'SEFER '+pad(i+1) : 'PAFTA '+pad(i-campaignSize+1,4))+(stars?' · '+'★'.repeat(stars):'');
    name.textContent=i<campaignSize?titleFor(i):levels[i].rows[0].length+' × '+levels[i].rows.length+' · '+levels[i].par+' hamle';
    b.append(badge,name);b.classList.toggle('current',i===state.index);
    b.onclick=()=>openChart(i,true);
    return b;
  }
  function showAtlas() {
    openDialog('atlas','Seyir atlası');
    const container=$('dialog-body');
    const tabs=document.createElement('div');tabs.className='tabs';container.append(tabs);
    for(const [key,label] of [['sefer','Seferler · 24'],[album,'Arşiv · '+locale(levels.length-campaignSize)]]){
      const b=addButton(tabs,label,()=>{state.atlasMode=key;showAtlas();},state.atlasMode===key?'active':'');
      b.setAttribute('aria-pressed',String(state.atlasMode===key));
    }
    if(state.atlasMode!==album){
      for(let chapter=0;chapter<4;chapter++){
        const heading=document.createElement('h3');heading.textContent=chapters[chapter];container.append(heading);
        const grid=document.createElement('div');grid.className='route-list';container.append(grid);
        for(let n=0;n<6;n++)grid.append(levelCard(chapter*6+n));
      }
      return;
    }
    const count=levels.length-campaignSize, pageSize=12, pages=Math.ceil(count/pageSize);
    state.page=Math.max(0,Math.min(pages-1,state.page));
    const form=document.createElement('form');form.className='archive-tools';
    const label=document.createElement('label');label.htmlFor='chart-search';label.textContent='Pafta no.';
    const input=document.createElement('input');input.type='number';input.id='chart-search';input.min='1';input.max=String(count);input.required=true;input.placeholder='1–'+count;
    const search=document.createElement('button');search.type='submit';search.textContent='Aç';
    form.append(label,input,search);
    const random=addButton(form,'Rastgele pafta',()=>openChart(campaignSize+Math.floor(Math.random()*count),true));random.type='button';
    form.onsubmit=e=>{e.preventDefault();const n=input.valueAsNumber;if(Number.isInteger(n)&&n>=1&&n<=count)openChart(campaignSize+n-1,true);else input.reportValidity();};
    container.append(form);
    const grid=document.createElement('div');grid.className='route-list';container.append(grid);
    for(let i=state.page*pageSize;i<Math.min(count,(state.page+1)*pageSize);i++)grid.append(levelCard(campaignSize+i));
    const pager=document.createElement('div');pager.className='pager';container.append(pager);
    addButton(pager,'Önceki',()=>{state.page--;showAtlas();}).disabled=state.page===0;
    const pos=document.createElement('span');pos.textContent=(state.page+1)+' / '+pages;pager.append(pos);
    addButton(pager,'Sonraki',()=>{state.page++;showAtlas();}).disabled=state.page===pages-1;
  }
  function pointerCell(event) {
    const rect=canvas.getBoundingClientRect();
    const g=SisChart.layout(rect.width,rect.height,session.rows);
    return {x:Math.floor((event.clientX-rect.left-g.left)/g.cell),y:Math.floor((event.clientY-rect.top-g.top)/g.cell)};
  }
  canvas.addEventListener('pointermove',e=>{
    const cell=pointerCell(e);
    canvas.style.cursor=editAllowed()&&isMirror(session.rows[cell.y]?.[cell.x])?'pointer':'default';
  });
  canvas.addEventListener('click',e=>flip(pointerCell(e)));
  function selectDirection(key) {
    const options=state.mirrors;
    if(!options.length)return;
    const current=state.selected;
    if(!current){state.selected=options[0];state.dirty=true;return;}
    const vector={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[key];
    const possible=options.map(p=>{
      const dx=p.x-current.x,dy=p.y-current.y;
      const forward=dx*vector[0]+dy*vector[1], side=Math.abs(dx*vector[1]-dy*vector[0]);
      return {p,forward,score:forward+side*2.5};
    }).filter(o=>o.forward>0).sort((a,b)=>a.score-b.score);
    const index=options.findIndex(c=>c.x===current.x&&c.y===current.y);
    state.selected=possible[0]?.p||options[(index+(vector[0]+vector[1]>0?1:options.length-1))%options.length];
    state.dirty=true;
  }
  document.addEventListener('keydown',e=>{
    if(sheet.open||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
    const tag=e.target?.tagName;
    if(['INPUT','TEXTAREA','SELECT'].includes(tag))return;
    if((e.key===' '||e.key==='Enter')&&(tag==='BUTTON'||tag==='SUMMARY'))return;
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Enter','z','r','h'].includes(e.key.length===1?e.key.toLowerCase():e.key))return;
    e.preventDefault();if(e.repeat)return;
    if(e.key==='Enter'){send();return;}
    if(!editAllowed())return;
    if(e.key.startsWith('Arrow')){canvas.focus({preventScroll:true});selectDirection(e.key);return;}
    if(e.key===' '){flip(state.selected||state.mirrors[0]);return;}
    const actions={z:undo,r:reset,h:hint};actions[e.key.toLowerCase()]?.();
  });
  function resize() {
    const rect=canvas.getBoundingClientRect();
    state.width=Math.max(1,rect.width);state.height=Math.max(1,rect.height);
    state.dpr=Math.min(2,devicePixelRatio||1);
    canvas.width=Math.round(state.width*state.dpr);
    canvas.height=Math.round(state.height*state.dpr);
    state.dirty=true;
  }
  function draw() {
    ctx.setTransform(state.dpr,0,0,state.dpr,0,0);
    SisChart.draw(ctx,{width:state.width,height:state.height,rows:session.rows,trace:state.trace,selected:state.selected,hint:state.hint,time:state.elapsed,progress:state.sending?state.sending.elapsed/state.sending.duration:1,launching:!!state.sending,reduced:reduced.matches,seed:45+state.index*41});
    state.dirty=false;
  }
  function animate(now) {
    if(document.hidden)return;
    const dt=state.lastFrame?Math.min(.15,(now-state.lastFrame)/1000):0;
    state.lastFrame=now;
    if(!sheet.open){
      state.elapsed+=dt;
      if(state.sending){state.sending.elapsed+=dt;if(state.sending.elapsed>=state.sending.duration)finishSignal();}
      if(state.flashUntil&&state.elapsed>=state.flashUntil)clearToast();
      if(state.dirty||(!reduced.matches&&now-state.lastPaint>=62)||state.sending){draw();state.lastPaint=now;}
    }
    state.frame=requestAnimationFrame(animate);
  }
  $('close-sheet').onclick=closeDialog;
  sheet.addEventListener('close',()=>{if(!sheet.open)closeDialog();});
  sheet.addEventListener('click',e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();}});
  $('send').onclick=send;
  $('undo').onclick=undo;
  $('reset').onclick=reset;
  $('hint').onclick=hint;
  $('help').onclick=help;
  $('atlas-nav').onclick=()=>{state.atlasMode=state.index<campaignSize?'sefer':album;if(state.index>=campaignSize)state.page=Math.floor((state.index-campaignSize)/12);showAtlas();};
  $('watch-nav').onclick=()=>{closeDialog();canvas.focus();};
  $('sound').onclick=()=>{session.setMuted(!session.muted);audio.setMuted(session.muted);sound('rotate');setAudioButton();};
  document.addEventListener('visibilitychange',()=>{
    cancelAnimationFrame(state.frame);state.lastFrame=0;audio.setVisible(!document.hidden);
    if(!document.hidden)state.frame=requestAnimationFrame(animate);
  });
  iconNodes(document);
  audio.setMuted(session.muted);setAudioButton();
  const last=Number((session.lastId||'').replace(/^sh-/,''));
  openChart(Number.isInteger(last)&&last>0&&last<=levels.length?last-1:0);
  new ResizeObserver(resize).observe(canvas);
  resize();draw();
  if(!document.hidden)state.frame=requestAnimationFrame(animate);
})();
