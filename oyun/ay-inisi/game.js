window.makeGame = function makeLander(api) {
  const pad = { left: 422, right: 532, y: 342 };
  const terrain = [[0,306],[48,316],[79,298],[121,314],[163,321],[185,307],[214,316],[249,331],[280,324],[315,334],[359,314],[391,319],[422,342],[532,342],[566,320],[591,329],[623,304],[659,317],[697,297],[720,299]];
  let x = 220, y = 83, vx = 0, vy = 4, fuel = 100;
  let elapsed = 0, ended = false, landed = false, touch = '', lit = false, side = 0;
  const stars = Array.from({length: 83}, (_,i) => [((i+9)*173.17)%720, ((i*i+19)*7.49)%295, i%9 ? 1 : 2]);
  const clamp = (v,a,b) => Math.max(a, Math.min(b,v));
  function ground(at) {
    const edge = terrain.findIndex(p => p[0] >= at);
    if (edge < 1) return terrain[edge === 0 ? 0 : terrain.length-1][1];
    const [a,b] = terrain.slice(edge-1,edge+1);
    return a[1]+(b[1]-a[1])*(at-a[0])/(b[0]-a[0]);
  }
  function finish(ok,message) {
    ended = true; landed = ok; lit = false;
    if (ok) api.score(500 + Math.round(fuel*5) + Math.round((30-Math.abs(vy))*3));
    api.end(ok,message);
  }
  function update(dt) {
    if (ended) return;
    const keys=api.keys;
    const left=keys.has('arrowleft')||keys.has('a')||touch==='left';
    const right=keys.has('arrowright')||keys.has('d')||touch==='right';
    side=fuel>0 ? Number(right)-Number(left) : 0;
    lit=fuel>0 && (keys.has('arrowup')||keys.has('w')||keys.has(' ')||touch==='up');
    elapsed+=dt;
    fuel=clamp(fuel-dt*(Math.abs(side)*1.4+Number(lit)*5.6),0,100);
    vx=(vx+side*63*dt)*Math.exp(-.76*dt);
    vy=clamp(vy+(24-Number(lit)*58)*dt,-63,112);
    x+=vx*dt; y+=vy*dt;
    if (y<26) { y=26; vy=Math.max(0,vy); }
    if (x<9 || x>711) return finish(false,'Uçuş bölgesinden çıktın. Yan iticileri kısa aralıklarla kullan.');
    const floor=Math.min(ground(x-9),ground(x+9));
    if (y+13 < floor) return;
    y=floor-13;
    if (x-9<pad.left || x+9>pad.right) return finish(false,'Kayalık zemine indin. Işıklı platformu hedefle.');
    if (Math.abs(vx)>22 || vy>30) return finish(false,'İniş hızı yüksekti. Platforma yaklaşırken ana motorla frenle.');
    finish(true,'Ay üssüne yumuşak iniş yaptın!');
  }
  function draw(c) {
    c.save();
    const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
    function poly(points,color) {
      c.fillStyle=color;c.beginPath();points.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.closePath();c.fill();
    }
    function line(points,color,size=1) {
      c.strokeStyle=color;c.lineWidth=size;c.beginPath();points.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.stroke();
    }
    function disk(cx,cy,r,color) { c.fillStyle=color;c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.fill(); }
    function label(txt,px,py,color='#d0e6e8',sz=13) {c.fillStyle=color;c.font='bold '+sz+'px ui-monospace, monospace';c.fillText(txt,px,py);}
    const sky=c.createLinearGradient(0,0,0,350);sky.addColorStop(0,'#08142d');sky.addColorStop(.65,'#25304a');sky.addColorStop(1,'#734f59');rect(0,0,720,450,sky);
    for(const [sx,sy,r] of stars) rect(sx,sy,r,r,r===2?'#e9e0c9':'#9ba9bb');
    // The orbiting planet is lit from the same side as the landing craft.
    const planet=c.createLinearGradient(513,65,574,112);planet.addColorStop(0,'#fcc899');planet.addColorStop(.5,'#df8d81');planet.addColorStop(1,'#9c6283');
    c.save();c.translate(557,95);c.rotate(-.27);c.strokeStyle='#8b819d';c.lineWidth=3;c.beginPath();c.ellipse(0,0,56,11,0,Math.PI,2*Math.PI);c.stroke();disk(0,0,32,planet);
    c.save();c.beginPath();c.arc(0,0,32,0,Math.PI*2);c.clip();rect(-35,-9,70,3,'#f1a18d');rect(-35,13,70,5,'#bd7887');c.restore();
    c.strokeStyle='#eab5a0';c.lineWidth=3;c.beginPath();c.ellipse(0,0,56,11,0,0,Math.PI);c.stroke();c.restore();
    poly([[0,268],[74,237],[130,244],[184,216],[239,243],[298,234],[359,250],[417,220],[452,223],[528,194],[586,227],[645,219],[720,237],[720,380],[0,380]],'#554657');
    poly([[0,287],[61,267],[109,275],[163,251],[213,278],[269,255],[326,270],[390,257],[429,284],[481,258],[565,241],[621,262],[672,249],[720,257],[720,380],[0,380]],'#443b50');
    const dirt=c.createLinearGradient(0,292,0,402);dirt.addColorStop(0,'#a27674');dirt.addColorStop(.3,'#795965');dirt.addColorStop(1,'#42374d');
    poly([...terrain,[720,450],[0,450]],dirt);line(terrain,'#c69486',2);
    for(let i=0;i<69;i++){
      const px=(i*73.9)%720,py=ground(px)+5+(i*21)%61;
      const r=1+(i%5);
      poly([[px-r,py],[px,py-r*.48],[px+r,py],[px+r*.3,py+1]],i%3?'#604d60':'#a47a79');
    }
    rect(pad.left,pad.y-2,pad.right-pad.left,5,'#83d3c3');rect(pad.left+3,pad.y+3,pad.right-pad.left-6,5,'#414c57');
    for(let p=pad.left+3;p<pad.right;p+=11) rect(p,pad.y-2,3,2,'#def9c7');
    for(const px of [pad.left,pad.right]){rect(px-1,pad.y-14,2,12,'#a09b99');disk(px,pad.y-15,3,'#ffe1a0');}
    label('AY ÜSSÜ',pad.left+30,pad.y+19,'#e3c7aa',10);
    c.save();c.translate(x,y);c.rotate(landed?0:clamp(vx/200,-.28,.28));
    if(lit){poly([[-5,7],[-2,15],[0,19+3*Math.sin(elapsed*55)],[5,7]],'#ff9870');poly([[-2,7],[0,15],[2,7]],'#ffe599');}
    line([[-6,5],[-11,13],[-15,13]],'#d7b798',2.5);line([[6,5],[11,13],[15,13]],'#d7b798',2.5);
    poly([[-10,6],[-12,1],[-8,-4],[-6,-11],[3,-14],[8,-11],[11,-2],[12,5],[6,8],[-7,8]],'#f1d3aa');
    poly([[-8,-4],[-5,-10],[2,-12],[6,-9],[7,-3]],'#57a6af');rect(-6,-6,4,2,'#bce9de');rect(-9,1,19,4,'#c48d64');
    rect(-5,7,10,3,'#494d5b');rect(8,-1,3,3,'#e99377');c.restore();
    rect(14,13,194,43,'#132139');label('YAKIT',23,29,'#b4c8d2',11);label(Math.round(fuel)+'%',157,29,fuel<20?'#ffa190':'#f8d5a5',12);
    rect(23,37,175,7,'#314052');rect(23,37,175*fuel/100,7,fuel<20?'#f98d7a':'#edbb7f');
    rect(14,62,194,42,'#132139');label('DÜŞEY HIZ',23,78,'#b4c8d2',11);label((vy<0?'↑ ':'↓ ')+Math.round(Math.abs(vy)),143,78,vy>30?'#ffa190':'#a8eaca',12);
    label('İNİŞ SINIRI  30',23,95,'#a1b2be',10);
    rect(0,390,720,60,'#152138');
    for(const [left,width,text,t] of [[13,206,'◀  SOL','left'],[230,260,'▲  ANA MOTOR','up'],[501,206,'SAĞ  ▶','right']]){
      const active=t==='up'?lit:t==='left'?side<0:side>0;
      rect(left,400,width,39,active?'#537476':'#2c3d51');
      rect(left,400,width,2,active?'#b2eac7':'#526578');
      c.textAlign='center';label(text,left+width/2,425,active?'#f7ead3':'#c6d4db',14);c.textAlign='left';
    }
    c.restore();
  }
  function steer(px,py) {
    touch=py>=384?(px<224?'left':px>496?'right':'up'):(px<240?'left':px>480?'right':'up');
  }
  return {update,draw,press:steer,move(px,py,down){if(down)steer(px,py);},release(){touch='';},key(){}};
};
