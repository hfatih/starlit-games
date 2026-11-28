(() => {
  'use strict';
  const levels = [
    {name:'Kiremit Çıkmazı', budget:8, map:['So..o','.oLoE','oo.oo','o...o']},
    {name:'Fener Yokuşu', budget:15, map:['.ooLo','So.oo','.o.oo','.LooE']},
    {name:'Çınaraltı', budget:18, map:['SooooL','o..o.o','oLoo.o','..o..E','..Looo']},
    {name:'Baca Sokağı', budget:25, map:['Soo.oL','o.o.oo','oLoooo','..oo.o','ELo.oL']},
    {name:'Son Vapur', budget:30, map:['Lo.oL.','oSoo.o','oo.ooo','.Loo.L','o.o.oo','LooooE']}
  ];
  const dirs = {up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
  const keys = {ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',a:'left',s:'down',d:'right'};
  const $ = id => document.getElementById(id);
  const canvas = document.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const choice = $('level');
  let active, map, bird, hops, letters, initialLetters, status, face, flight, frame, projection;
  let completed;
  try { completed = new Set(JSON.parse(localStorage.getItem('cati-postasi.completed.v1') || '[]')); }
  catch { completed = new Set(); }
  const id = (x,y) => x+','+y;
  const tile = (x,y) => map[y]?.[x];
  const inBounds = (x,y) => Boolean(tile(x,y) && tile(x,y) !== '.');

  function updateOptions() {
    levels.forEach((level,i) => {
      let option = choice.options[i];
      if (!option) { option = new Option(); choice.add(option); }
      option.value = i;
      option.textContent = (completed.has(i) ? '✓ ' : '') + (i+1) + '. ' + level.name;
    });
  }
  function load(index) {
    active = index;
    const level = levels[index];
    map = level.map;
    hops = level.budget;
    letters = new Set();
    map.forEach((row,y) => [...row].forEach((cell,x) => {
      if (cell==='S') bird = {x,y};
      if (cell==='L') letters.add(id(x,y));
    }));
    initialLetters = letters.size;
    status = 'playing';
    face = 1;
    flight = null;
    choice.value = index;
    $('street').textContent = level.name;
    $('page').textContent = 'Mahalle '+(index+1)+' / '+levels.length;
    $('outcome').hidden = true;
    $('hint').textContent = initialLetters+' zarf seni bekliyor. Her uçuş bir hamle.';
    refresh();
    requestDraw();
  }
  function refresh() {
    $('moves').textContent = hops;
    $('letters').textContent = (initialLetters-letters.size)+' / '+initialLetters;
    const exits = Object.entries(dirs).filter(([,d]) => inBounds(bird.x+d[0],bird.y+d[1])).map(([d])=>({up:'yukarı',down:'aşağı',left:'sola',right:'sağa'})[d]);
    canvas.setAttribute('aria-label', 'Karga '+(bird.y+1)+'. satır ve '+(bird.x+1)+'. sütunda. Açık yönler '+exits.join(', ')+'.');
  }
  function finish(won) {
    status = won ? 'won' : 'lost';
    if (won) {
      completed.add(active);
      try { localStorage.setItem('cati-postasi.completed.v1', JSON.stringify([...completed])); } catch {}
      updateOptions();
    }
    $('result').textContent = won ? 'Posta ulaştı!' : 'Hamleler bitti';
    $('summary').textContent = won ? (initialLetters+' zarfı '+(levels[active].budget-hops)+' hamlede teslim ettin.') :
      'Bu kez dönüş yolunu da hesaba kat. Aynı mahallede yeniden deneyebilirsin.';
    $('continue').textContent = won ? (active===levels.length-1 ? 'İlk mahalleye dön' : 'Sıradaki mahalle →') : 'Tekrar dene';
    $('outcome').hidden = false;
    $('continue').focus({preventScroll:true});
  }
  function move(dx,dy) {
    if (status!=='playing') return;
    const x=bird.x+dx, y=bird.y+dy;
    if (!inBounds(x,y)) { $('hint').textContent = 'Bu yönde bitişik çatı yok. İşaretli komşu çatılardan birine uç.'; return; }
    flight = {x:bird.x,y:bird.y,start:performance.now()};
    bird={x,y};
    if (dx) face=dx;
    hops--;
    const found=letters.delete(id(x,y));
    if (!letters.size && tile(x,y)==='E') finish(true);
    else if (hops===0) finish(false);
    else if (!letters.size) $('hint').textContent='Bütün zarflar sende. Kırmızı posta kutusuna uç!';
    else if (tile(x,y)==='E') $('hint').textContent='Kutuyu buldun. Teslimat için önce kalan '+letters.size+' zarfı al.';
    else $('hint').textContent=(found?'Pekâlâ, bir zarf daha sende! ':'')+'Alınacak '+letters.size+' zarf kaldı.';
    refresh();
    requestDraw();
  }

  function polygon(color,pts) {
    ctx.fillStyle=color; ctx.beginPath(); ctx.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2) ctx.lineTo(pts[i],pts[i+1]);
    ctx.closePath();ctx.fill();
  }
  function stroke(color,width,pts) {
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2) ctx.lineTo(pts[i],pts[i+1]);
    ctx.stroke();
  }
  function rect(x,y,w,h,color) {ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
  function oval(x,y,rx,ry,color,angle=0) {
    ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2);ctx.fill();
  }
  function tree(x,y,s) {
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    oval(4,5,13,7,'#647a6c');
    oval(-4,0,9,7,'#4c7160');oval(3,-4,9,10,'#547b60');
    oval(5,-1,9,7,'#638964');oval(-4,-5,6,5,'#71926b');
    stroke('#8d9d76',.8,[-6,-6,-2,-8,0,-7]);ctx.restore();
  }
  function roof(x,y,marked) {
    const style=(x*3+y*7+active)%5;
    const palettes=[
      ['#b76f55','#c78362','#91573f','#efd7ad'],
      ['#bd775b','#df9a74','#ae674e','#f0d3a4'],
      ['#8e9b8c','#a6b4a0','#758577','#ded9b5'],
      ['#d1b68a','#e4c79a','#a9926f','#f1dfb1'],
      ['#bb7657','#d6916b','#985d45','#e1bd94']
    ];
    const [roofA,roofB,rib,trim]=palettes[style];
    polygon('#637b6e',[-23,21,19,21,29,27,-16,27]);
    rect(-22,-16,44,38,'#a28868');rect(-22,14,44,7,'#e3c9a2');rect(15,14,7,7,'#c4a98b');
    for(let i=-15;i<16;i+=11) {rect(i,15.3,4,3,'#5c6d66');rect(i,15.3,1.4,3,'#819084');}
    rect(-23,-20,46,36,roofA);
    polygon(roofB,[-23,-20,23,-20,13,-12,-13,-12]);
    polygon(roofB,[-23,16,-13,7,13,7,23,16]);
    polygon(roofA,[-13,-12,13,-12,13,7,-13,7]);
    stroke(rib,1,[-23,-20,-13,-12,-13,7,-23,16]);
    stroke(rib,1,[23,-20,13,-12,13,7,23,16]);
    for(let i=-18;i<=18;i+=4) {
      stroke(rib,.6,[i,-19,i*.61,-12]);
      stroke(rib,.7,[i*.61,7,i,15]);
    }
    for(let i=-10;i<6;i+=3.3) stroke(rib,.52,[-12,i,12,i]);
    stroke(trim,1.2,[-23,-20,23,-20]);stroke(rib,1,[-23,15,23,15]);
    if ((x+2*y)%3===1) {
      rect(10,-18,4.8,6.5,'#91624a');rect(9,-19,6.5,2,'#694d40');rect(10,-19,4.5,.8,'#e2ba88');
    }
    if (marked) {
      ctx.strokeStyle='#225b4d';ctx.lineWidth=1.6;ctx.setLineDash([3,2]);
      ctx.strokeRect(-21,-18,42,31.5);ctx.setLineDash([]);
      for(const [px,py] of [[-21,-18],[18,-18],[-21,11],[18,11]]) rect(px,py,3.3,3.3,'#ecf6cc');
    }
  }
  function envelope() {
    ctx.save();ctx.rotate(-.12);
    oval(1,1.6,11,3,'#806b51');rect(-9,-10,18,12,'#845739');rect(-8.4,-9.5,16.8,10.8,'#ffdf9c');
    stroke('#ad6d46',.8,[-8,1,-2,-5]);stroke('#ad6d46',.8,[8,1,2,-5]);
    polygon('#ffecc2',[-8,-9,8,-9,0,-3]);stroke('#a65b39',1,[-8,-9,0,-3,8,-9]);oval(0,-3,1.6,1.2,'#ba563d');ctx.restore();
  }
  function mailbox() {
    oval(2,5,9,2.7,'#806b53');rect(-2.6,-7,5,12,'#4f5d50');rect(-5,3.4,10,2,'#53685a');
    rect(-7,-16,14,12,'#ae3e2c');oval(0,-16,7,4.3,'#c35336');rect(-7,-16,14,2,'#c35336');
    rect(-5,-13,10,2,'#683b30');rect(-4,-13.4,8,.7,'#efbc84');rect(-3,-9,6,2.4,'#edc595');
  }
  function crow(scale) {
    ctx.scale(scale*face,scale);
    stroke('#473e2c',1.5,[-2,-1,-3,3,-6,3]);stroke('#473e2c',1.5,[2,-1,3,3,6,3]);
    polygon('#253d44',[-3,-9,-17,-10,-13,-5,-5,-4]);
    oval(-1,-7,9,6,'#253941',-.12);oval(-2,-7,6.5,3.2,'#405361',-.23);
    stroke('#667781',.65,[-8,-6,-4,-5,-1,-6]);
    oval(5,-12,5.8,5.3,'#273943',-.14);oval(6.7,-13.3,1.3,1.45,'#f5d3a2');oval(7,-13.3,.63,.8,'#252f36');
    polygon('#ba8b58',[10,-13.4,16,-11.5,9.2,-10.5]);
    polygon('#ce5c3b',[1,-11.5,6,-8.5,3,-7.3,-1,-9.2]);polygon('#cd543e',[1,-9,-3,-4,-2,-9]);
    stroke('#d8a36e',1.1,[-4,-12,-.6,-3]);rect(-3,-5,5.8,3.8,'#b88752');
  }
  function requestDraw() {
    if (!frame) frame=requestAnimationFrame(draw);
  }
  function draw(now) {
    frame=0;
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
    const ratio=Math.min(2,devicePixelRatio||1);
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    const cols=map[0].length, rows=map.length;
    const cell=Math.min(w/(cols+.75),h/(rows+.57));
    const left=(w-cols*cell)/2,top=(h-rows*cell)/2;
    projection={cell,left,top};
    const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#b5bda4');bg.addColorStop(1,'#8da69a');rect(0,0,w,h,bg);
    ctx.save();ctx.translate(left,top);ctx.scale(cell/50,cell/50);
    // Narrow streets, old paving and quiet little courtyards between the roofs.
    for(let y=-1;y<=rows;y++)for(let x=-1;x<=cols;x++){
      const ox=x*50,oy=y*50;
      rect(ox+1.5,oy+2,47,46,((x+y+8)%3?'#a8b49b':'#a1af99'));
      stroke('#d4d0b0',.85,[ox,oy+1,ox+49,oy+1]);stroke('#c4c8ac',.55,[ox+1,oy,ox+1,oy+49]);
      if(!inBounds(x,y)){
        const n=Math.abs(x*17+y*13+active*5);
        tree(ox+15+n%8,oy+20+n%4,.9);
        if(n%3!==0)tree(ox+34,oy+31,.7);
        for(let i=0;i<5;i++)rect(ox+4+(n+i*11)%41,oy+36+(n+i*3)%9,.8,1.4,'#81917e');
      }
    }
    map.forEach((line,y)=>[...line].forEach((cell,x)=>{
      if(cell==='.')return;
      ctx.save();ctx.translate(x*50+25,y*50+24);
      const near=status==='playing'&&Math.abs(x-bird.x)+Math.abs(y-bird.y)===1;
      roof(x,y,near);
      if(letters.has(id(x,y))) envelope();
      if(cell==='E') mailbox();
      ctx.restore();
    }));
    let bx=bird.x,by=bird.y,jump=0;
    if(flight){
      const t=Math.min(1,(now-flight.start)/170);
      bx=flight.x+(bird.x-flight.x)*t;by=flight.y+(bird.y-flight.y)*t;
      jump=Math.sin(t*Math.PI)*10;
      if(t<1)requestDraw();else flight=null;
    }
    ctx.translate(bx*50+25,by*50+24);
    oval(0,4,8.4-jump*.15,2.8,'#82694e');
    ctx.translate(0,-jump);crow(1.12);
    ctx.restore();
  }
  window.addEventListener('keydown',e=>{
    if (e.altKey||e.ctrlKey||e.metaKey||e.target===choice || !keys[e.key] || status!=='playing') return;
    e.preventDefault();
    if (!e.repeat) move(...dirs[keys[e.key]]);
  });
  canvas.addEventListener('click',e=>{
    if(!projection||status!=='playing')return;
    const rect=canvas.getBoundingClientRect(),p=projection;
    const x=Math.floor((e.clientX-rect.left-p.left)/p.cell),y=Math.floor((e.clientY-rect.top-p.top)/p.cell);
    if(Math.abs(x-bird.x)+Math.abs(y-bird.y)===1) move(x-bird.x,y-bird.y);
    else $('hint').textContent='Bir uçuşta yalnızca bir çatı ilerleyebilirsin. Kesik çizgili bir komşu seç.';
  });
  document.querySelectorAll('[data-dir]').forEach(button=>button.addEventListener('click',()=>move(...dirs[button.dataset.dir])));
  choice.addEventListener('change',()=>load(Number(choice.value)));
  $('retry').addEventListener('click',()=>load(active));
  $('continue').addEventListener('click',()=>{load(status==='won'?(active+1)%levels.length:active);canvas.focus({preventScroll:true});});
  if(typeof ResizeObserver==='function')new ResizeObserver(requestDraw).observe(canvas);
  else window.addEventListener('resize',requestDraw);
  updateOptions();load(0);
})();
