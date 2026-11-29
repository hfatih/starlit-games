window.makeGame = function makeSkater(api) {
  const gates=[-.32,.17,.56,.05,-.61,-.2,.53,.18,-.54,.07,.64,.22,-.38,.27].map((center,i)=>({
    center, width:.37-i*.006, at:2.45+i*1.64, result:null
  }));
  let x=0, speed=0, target=null, time=0, next=0, misses=0, points=0, combo=0;
  let done=false, flash=0, note='';
  const limit=(v,a,b)=>Math.min(b,Math.max(a,v));
  function update(dt) {
    if(done) return;
    time+=dt; flash=Math.max(0,flash-dt);
    const dir=Number(api.keys.has('arrowright')||api.keys.has('d'))-Number(api.keys.has('arrowleft')||api.keys.has('a'));
    if(dir) target=null;
    const desired=target===null ? dir*1.55 : limit((target-x)*8,-1.65,1.65);
    speed+=(desired-speed)*(1-Math.exp(-12*dt));
    x=limit(x+speed*dt,-.98,.98);
    while(next<gates.length && time>=gates[next].at) {
      const gate=gates[next++];
      gate.result=Math.abs(x-gate.center)<=gate.width;
      flash=.87;
      if(gate.result){
        combo++; points+=90+combo*10; api.score(points);
        note=combo>1?combo+' KAPILIK SERİ':'TEMİZ GEÇİŞ';
      }else{
        misses++;combo=0;note='KAPI KAÇTI';
        if(misses===3){ done=true;api.end(false,'Üç kapıyı kaçırdın. Bayrak çiftinin arasını hedefle.');return; }
      }
    }
    if(next===gates.length && time>=gates[gates.length-1].at+.43){
      done=true;api.end(true,(gates.length-misses)+' kapıdan geçerek göl parkurunu bitirdin!');
    }
  }
  function draw(c){
    c.save();
    const rect=(xx,yy,w,h,col)=>{c.fillStyle=col;c.fillRect(xx,yy,w,h);};
    function poly(p,col){c.fillStyle=col;c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.fill();}
    function line(p,col,width=1){c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.strokeStyle=col;c.lineWidth=width;c.stroke();}
    function disk(a,b,r,col){c.beginPath();c.arc(a,b,r,0,Math.PI*2);c.fillStyle=col;c.fill();}
    function text(str,a,b,col,fs=13){c.font='bold '+fs+'px ui-monospace, monospace';c.fillStyle=col;c.fillText(str,a,b);}
    const sky=c.createLinearGradient(0,0,0,148);sky.addColorStop(0,'#658cb3');sky.addColorStop(.72,'#bad8de');sky.addColorStop(1,'#ffe8c7');rect(0,0,720,450,sky);disk(525,64,27,'#ffdfa9');
    // Layered snow peaks shelter a frozen lake.
    for(const [cx,peak,span] of [[35,62,141],[132,39,149],[232,76,129],[340,48,169],[463,83,124],[599,42,175],[726,60,125]]){
      const base=157;
      poly([[cx-span,base],[cx-span*.43,peak+41],[cx-span*.29,peak+33],[cx,peak],[cx+span*.2,peak+28],[cx+span*.34,peak+31],[cx+span,base]],'#7193a8');
      poly([[cx,peak],[cx+span*.2,peak+28],[cx+span*.34,peak+31],[cx+span,base],[cx+span*.05,base],[cx+span*.1,peak+51]],'#587a93');
      poly([[cx-span*.42,peak+40],[cx-span*.29,peak+33],[cx,peak],[cx+span*.2,peak+28],[cx+span*.34,peak+31],[cx+span*.42,peak+43],[cx+span*.24,peak+37],[cx+span*.15,peak+44],[cx+span*.06,peak+27],[cx-.8,peak+35],[cx-span*.09,peak+25],[cx-span*.24,peak+42],[cx-span*.29,peak+37]],'#e6efe8');
    }
    function pine(cx,cy,sz,far){
      const tone=far?'#567e86':'#254f5b',sun=far?'#719199':'#37727a';
      rect(cx-sz*.035,cy-sz*.32,sz*.07,sz*.32,far?'#526e77':'#4a6769');
      for(let j=0;j<3;j++){
        const top=cy-sz*(1-j*.23),width=sz*(.14+j*.055),base=top+sz*.43;
        poly([[cx,top],[cx+width,base],[cx-width,base]],tone);
        poly([[cx,top],[cx,base],[cx-width,base]],sun);
        poly([[cx,top],[cx+width*.31,top+sz*.15],[cx-width*.18,top+sz*.12],[cx-width*.55,top+sz*.25]],far?'#bbd4d0':'#c6e4db');
      }
    }
    for(let i=0;i<67;i++){const xx=i*11.4,hh=7+15*(.5+.5*Math.sin(i*84.56));pine(xx,144+4*Math.sin(i*.27),hh,true);}
    const ice=c.createLinearGradient(0,136,0,450);ice.addColorStop(0,'#b1d9d4');ice.addColorStop(.5,'#8cbfc4');ice.addColorStop(1,'#7baab9');rect(0,145,720,305,ice);
    const horizon=145, playY=352;
    const project=z=>Math.pow(Math.max(0,z),1.6);
    const rowY=z=>horizon+(playY-horizon)*project(z);
    const half=z=>12+228*project(z);
    for(let j=0;j<23;j++){
      const z=((j/23+time*.078)%1)*1.32;
      const center=360+.43*Math.sin(j*51+.34)*half(z);
      const ls=4+project(z)*50, y0=rowY(z);
      line([[center-ls,y0],[center-ls*.17,y0+2*z],[center+ls*.23,y0+z],[center+ls*.71,y0+3*z]],'#b9d9d5',.45+z*.7);
    }
    for(const d of [-1,1]){
      const edge=360+d*12;
      const near=360+d*364;
      poly([[edge,145],[near,450],[d<0?0:720,450],[d<0?0:720,145]],'#bed8ce');
      line([[edge,145],[near,450]],'#e3efe0',2.6);
    }
    // Trackside firs advance with the gates and disappear behind the camera.
    const trees=[];
    for(let j=0;j<21;j++){
      const z=(j/21+time*.066)%1.29;
      trees.push({z,idx:j});
    }
    trees.sort((a,b)=>a.z-b.z);
    for(const {z,idx} of trees){
      const d=idx%2?1:-1,stagger=.1+.35*(.5+.5*Math.sin(idx*37.27));
      const px=360+d*(half(z)*(1.38+stagger)+9),py=rowY(z),size=7+z*z*(29+9*Math.sin(idx*75));
      pine(px,py,size,false);
    }
    // Curved blade scratches in the ice, visibly offset when the skater leans.
    const skaterX=360+x*240;
    for(const s of [-1,1]) {
      const track=[];
      for(let j=0;j<9;j++) track.push([skaterX+s*7-speed*j*2+Math.sin(time*4-j*.4)*j*.47,playY+7+j*j*1.8]);
      line(track,'rgba(221,245,236,.65)',1.4);
    }
    function drawGate(g,z) {
      const y0=rowY(z),scale=.07+.93*project(z);
      const cx=360+g.center*half(z),gap=g.width*half(z);
      const tint=g.result===false?'#ba616c':g.result===true?'#397d72':'#e46656';
      line([[cx-gap,y0],[cx+gap,y0]],'rgba(243,249,221,.65)',1+scale);
      for(const s of [-1,1]){
        const px=cx+s*gap,top=y0-39*scale;
        line([[px,y0],[px+s*4*scale,top]],'#304f60',Math.max(.9,2.5*scale));
        poly([[px+s*4*scale,top],[px+s*4*scale+s*20*scale,top+4*scale],[px+s*3*scale,top+12*scale]],tint);
        line([[px+s*6*scale,top+2*scale],[px+s*13*scale,top+4*scale]],'#ffdeb3',Math.max(.6,1.6*scale));
      }
    }
    function skater(){
      const lean=speed*5,phase=Math.sin(time*6.4),stride=phase*3.3;
      c.save();c.translate(skaterX,playY);
      c.fillStyle='rgba(42,82,100,.3)';c.beginPath();c.ellipse(1,3,17,4,0,0,Math.PI*2);c.fill();
      for(const s of [-1,1]){
        line([[lean*.4+s*4,-16],[s*(7+stride),-7],[s*(7-stride),-1]],'#2b4256',5);
        line([[s*(7-stride)-3,1],[s*(7-stride)+4,1]],'#f5f0db',2.3);
        line([[s*(7-stride)-4,3],[s*(7-stride)+5,3]],'#475e6e',1.3);
      }
      line([[lean+4,-25],[lean+13+phase*2,-20],[lean+18,-23]],'#d77458',4);
      line([[lean-4,-25],[lean-13-phase*2,-18],[lean-17,-20]],'#f3a06c',4);
      poly([[lean-5,-29],[lean+4,-30],[lean+8,-19],[lean*.5+6,-14],[lean*.5-6,-15],[lean-8,-23]],'#f39364');
      line([[lean-6,-22],[lean+6,-22]],'#ffd297',2);
      disk(lean,-33,5,'#d89b7c');disk(lean,-35,5.3,'#24485a');rect(lean-6,-35,12,2.5,'#8ccccc');disk(lean-1,-41,2.4,'#e8ba8d');
      poly([[lean-3,-29],[lean-8,-30],[lean-15,-27+phase],[lean-10,-25],[lean-4,-27]],'#c65c54');c.restore();
    }
    const visible=gates.map(g=>({g,z:1-(g.at-time)/4.5})).filter(r=>r.z>0&&r.z<1.29).sort((a,b)=>a.z-b.z);
    for(const r of visible) if(r.z<=1) drawGate(r.g,r.z);
    skater();
    for(const r of visible) if(r.z>1) drawGate(r.g,r.z);
    rect(14,13,187,48,'#233f52');text('GÖL SLALOMU',24,31,'#a8d5d4',10);text('KAPI  '+next+' / '+gates.length,24,51,'#fff0d0',15);
    rect(551,13,155,48,'#233f52');text('HATA PAYI',562,31,'#a8d5d4',10);
    for(let i=0;i<3;i++) rect(562+i*46,39,38,9,i<3-misses?'#edba83':'#526678');
    if(flash>0) {c.save();c.textAlign='center';c.globalAlpha=Math.min(1,flash*3);rect(276,17,168,28,'#304c58');text(note,360,35,combo?'#e1f2d2':'#ffbf9c',12);c.restore();}
    c.restore();
  }
  function setTarget(px){target=limit((px-360)/240,-.98,.98);}
  return {update,draw,press:setTarget,move(px,py,down){if(down)setTarget(px);},release(){},key(){}};
};
