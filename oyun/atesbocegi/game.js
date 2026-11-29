window.makeGame=function(api){
  const bulbs=[{x:135,y:204,color:'#ff9979',name:'GELİNCİK',petals:5},{x:278,y:255,color:'#ffc954',name:'PAPATYA',petals:9},{x:442,y:202,color:'#b6a3ff',name:'ÇAN ÇİÇEĞİ',petals:6},{x:584,y:244,color:'#78dac8',name:'YONCA',petals:4}];
  const seq=[];
  let mistakes=0, elapsed=0,phase='show', clock=0,index=0,flash=-1,flashTime=0,notice='',finished=false;
  function append(){let n=Math.floor(Math.random()*4);if(seq.length&&n===seq.at(-1))n=(n+1+Math.floor(Math.random()*3))%4;seq.push(n);}
  for(let i=0;i<3;i++)append();
  function enterShow(){phase='show';index=0;clock=-.45;flash=-1;}
  enterShow();
  function choose(n){
    if(phase!=='input'||finished||n<0||n>3)return;
    flash=n;flashTime=.22;
    if(n!==seq[index]){
      mistakes++;if(mistakes===3){finished=true;api.end(false,'Üç parıltı söndü. Yeni bir ışık dizisiyle tekrar dene.');return;}
      phase='retry';notice='Diziye yeniden bak';clock=0;return;
    }
    index++;
    if(index===seq.length){api.score((seq.length-2)*150);if(seq.length===7){finished=true;api.end(true,'Beş ışık dizisini de bahçeye geri getirdin!');}else{phase='next';notice='Çiçekler uyandı!';clock=0;}}
  }
  function update(dt){if(finished)return;elapsed+=dt;flashTime=Math.max(0,flashTime-dt);clock+=dt;
    if(phase==='show'&&clock>=seq.length*.86+.15){phase='input';index=0;clock=0;}
    if((phase==='retry'||phase==='next')&&clock>=1){if(phase==='next')append();enterShow();}
  }
  function draw(c){
    function el(x,y,rx,ry,col,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,Math.PI*2);c.fillStyle=col;c.fill();}
    function txt(str,x,y,size,col,align='left'){c.textAlign=align;c.fillStyle=col;c.font='bold '+size+'px system-ui';c.fillText(str,x,y);}
    function pathFlower(b,i,active){
      const sway=Math.sin(elapsed*1.3+i)*2;c.save();c.translate(b.x+sway,b.y);c.lineCap='round';
      c.strokeStyle='#53866c';c.lineWidth=6;c.beginPath();c.moveTo(0,2);c.bezierCurveTo(-9,62,16,102,8,170);c.stroke();el(20,73,19,7,'#72a279',-.65);el(-12,104,22,7,'#467b70',.42);
      if(active){const h=c.createRadialGradient(0,0,4,0,0,78);h.addColorStop(0,b.color+'ee');h.addColorStop(.5,b.color+'77');h.addColorStop(1,b.color+'00');c.fillStyle=h;c.fillRect(-78,-78,156,156);}
      for(let f=0;f<b.petals;f++){const a=f*Math.PI*2/b.petals-.6;c.save();c.rotate(a);el(0,-19,13,23,active?b.color:b.color+'c9');el(-3,-24,4,12,active?'#fff8d5':'#faf3d24d');c.restore();}
      el(0,0,13,13,active?'#fffaaf':'#b98a4c');el(3,-4,4,3,'#f8d8a6');c.restore();
    }
    const bg=c.createLinearGradient(0,0,0,450);bg.addColorStop(0,'#161a39');bg.addColorStop(.55,'#1f4557');bg.addColorStop(1,'#284634');c.fillStyle=bg;c.fillRect(0,0,720,450);
    for(let i=0;i<65;i++)el((i*167+18)%720,(i*61)%210,1+(i%4===0),1,'#c3dacf89');
    el(606,74,30,30,'#ffe8af');el(620,62,29,29,'#202d46');
    for(let n=0;n<2;n++){c.beginPath();c.moveTo(0,450);for(let i=0;i<=720;i+=4)c.lineTo(i,230+n*42+Math.sin(i/52+n*5)*18+Math.cos(i/93)*12);c.lineTo(720,450);c.fillStyle=n?'#1b423f':'#25424b';c.fill();}
    for(let i=0;i<34;i++)el((i*139+17)%720,325+i*11%52,3,17+i%9,'#315548',i%2?.35:-.35);
    const step=Math.floor(clock/.86);const lit=phase==='show'&&clock>=0&&(clock% .86)<.58&&step<seq.length?seq[step]:flashTime>0?flash:-1;
    bulbs.forEach((b,i)=>pathFlower(b,i,lit===i));
    const fly=lit>=0?bulbs[lit]:{x:350+15*Math.sin(elapsed*1.6),y:166};
    const fx=fly.x+25,fy=fly.y-45+4*Math.sin(elapsed*5);const glow=c.createRadialGradient(fx,fy,1,fx,fy,22);glow.addColorStop(0,'#f6ef80');glow.addColorStop(1,'#e5f96b00');c.fillStyle=glow;c.fillRect(fx-22,fy-22,44,44);el(fx,fy,5,4,'#ffee77');el(fx-5,fy-4,5,2.5,'#b5e2dc',.5);el(fx+3,fy-5,4,2.5,'#d5eadb',-.5);
    c.fillStyle='#131d32e8';c.fillRect(0,0,720,43);txt('BAHÇE  '+(seq.length-2)+' / 5',18,27,16,'#fff2d9');txt('HAK  '+(3-mistakes),702,27,16,'#ffe298','right');
    const hint=phase==='show'?'Ateşböceğinin izini izle':phase==='input'?'Sıra sende · '+index+' / '+seq.length:notice;txt(hint,360,96,22,'#fff0cb','center');
    bulbs.forEach((b,i)=>{const a=lit===i;c.fillStyle=a?b.color:'#182f36';c.beginPath();c.roundRect(b.x-65,377,130,40,9);c.fill();txt((i+1)+'  '+b.name,b.x,402,13,a?'#172d30':b.color,'center');});
    c.textAlign='left';
  }
  return {draw,update,key(k){if(/^[1-4]$/.test(k))choose(Number(k)-1);},press(x,y){const i=bulbs.findIndex(b=>Math.hypot(x-b.x,y-b.y)<61||(Math.abs(x-b.x)<66&&y>=373&&y<=425));if(i>=0)choose(i);}};
};
