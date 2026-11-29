// A street-court shooting challenge. The spot changes after every basket.
window.makeGame = function(api) {
  const spots = [[550,176],[462,151],[598,190],[497,182],[568,144]];
  const sky = ['#33294f','#f39272','#ffc98c'];
  let made=0, missed=0, aim={x:479,y:179}, ball=null, feedback='', linger=0, clock=0, done=false;
  const pad = (v,a,b)=>Math.max(a,Math.min(b,v));
  function shoot(x,y) {
    if (ball || linger || done) return;
    aim={x:pad(x,245,650),y:pad(y,115,248)};
    ball={t:0, x:132, y:323, fromX:132, fromY:323, tx:aim.x, ty:aim.y, caught:false, checked:false};
  }
  function step(dt) {
    clock+=dt;
    if(done) return;
    if(linger>0) {
      linger=Math.max(0,linger-dt);
      if(!linger && (made===5 || missed>=4)) {
        done=true; api.end(made===5,made===5?'Beş ayrı noktadan potayı buldun.':made+' basketle sokak turunu tamamladın.');
      }
      return;
    }
    if(!ball) {
      const keys=api.keys;
      aim.x=pad(aim.x+((keys.has('arrowright')?1:0)-(keys.has('arrowleft')?1:0))*150*dt,245,650);
      aim.y=pad(aim.y+((keys.has('arrowdown')?1:0)-(keys.has('arrowup')?1:0))*125*dt,115,248);
      return;
    }
    const b=ball, [hx,hy]=spots[made], lastY=b.y, lastX=b.x;
    b.t+=dt;const f=b.t/1.28;
    b.x=b.fromX+(b.tx-b.fromX)*f; b.y=b.fromY+(b.ty-b.fromY)*f-385*f*(1-f);
    if(!b.checked && lastY<=hy && b.y>=hy && f>.55) {
      const at=lastX+(b.x-lastX)*(hy-lastY)/(b.y-lastY || 1);
      b.checked=true; b.caught=Math.abs(at-hx)<25;
    }
    if((b.caught && b.y>hy+33)||b.y>385||b.x>750) {
      if(b.caught){made++; feedback='Temiz atış!';api.score(made*150+Math.max(0,3-missed)*10);}
      else{missed++;feedback='Çemberi ortala';}
      ball=null;linger=.75;
    }
  }
  function render(c) {
    const [hx,hy]=spots[Math.min(made,4)];
    const bg=c.createLinearGradient(0,0,0,320); sky.forEach((s,i)=>bg.addColorStop(i/2,s)); c.fillStyle=bg;c.fillRect(0,0,720,450);
    const fill=(x,y,w,h,s)=>{c.fillStyle=s;c.fillRect(x,y,w,h);};
    const line=(x,y,X,Y,s,width)=>{c.strokeStyle=s;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();};
    const ellipse=(x,y,rx,ry,s)=>{c.fillStyle=s;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();};
    const txt=(str,x,y,sz,color)=>{c.fillStyle=color;c.font='bold '+sz+'px system-ui';c.fillText(str,x,y);};
    ellipse(246,166,53,53,'#ffce8e');
    for(let i=0;i<22;i++){const x=i*38-12,h=28+(i*47%90);fill(x,272-h,30,h,'#655168');for(let k=0;k<3;k++){fill(x+5+k*8,274-h+9,3,4,'#e3a281');fill(x+5+k*8,274-h+21,3,4,'#dc9b86');}}
    fill(0,270,720,125,'#345c63'); fill(0,312,720,95,'#507876');
    for(let x=-70;x<720;x+=26){line(x,249,x+60,305,'#d5bf9e55',1);line(x+60,249,x,305,'#d5bf9e55',1);}
    line(0,249,720,249,'#524356',4);line(0,304,720,304,'#6a585b',4);
    line(0,372,720,372,'#cfd5b8',3);line(434,314,530,371,'#cfd5b8',3);line(530,371,720,371,'#cfd5b8',3);
    ellipse(133,349,24,5,'#263e4977');ellipse(122,302,12,12,'#283348');
    line(124,315,116,335,'#f9bc70',13);line(118,332,105,350,'#283348',7);line(119,332,135,349,'#283348',7);
    line(126,316,146,305,'#283348',5);
    fill(hx+30,hy-55,6,168,'#3f4654');fill(hx+24,hy-53,10,68,'#e8d2b3');
    for(let i=0;i<6;i++){line(hx-24+i*9,hy,hx-12+i*4,hy+28,'#f5e5d0',2);if(i<5)line(hx-22+i*9,hy+2,hx-7+i*4,hy+28,'#f5e5d0',1);}
    line(hx-27,hy,hx+25,hy,'#ed6337',6);
    if(!ball&&!linger){
      for(let i=1;i<=14;i++){const f=i/14;ellipse(132+(aim.x-132)*f,323+(aim.y-323)*f-385*f*(1-f),2.2,2.2,'#ffefbecc');}
      c.strokeStyle='#fff1b2';c.lineWidth=2;c.beginPath();c.arc(aim.x,aim.y,12,0,Math.PI*2);c.stroke();
    }
    const b=ball||{x:142,y:304,t:0};c.save();c.translate(b.x,b.y);c.rotate(b.t*5);ellipse(0,0,11,11,'#ff8d42');
    line(-10,0,10,0,'#7a4938',1.5);line(0,-10,0,10,'#7a4938',1.5);c.restore();
    fill(0,405,720,45,'#273348');txt(linger?feedback:'Potaya dokun  ·  Oklarla nişan al, boşlukla at',18,435,18,'#ffdeb0');
    fill(16,15,227,38,'#282a40');txt('BASKET  '+made+'/5  ·  HATA  '+missed+'/4',28,41,17,'#ffde9c');
  }
  return {update:step,draw:render,press:shoot,key(k){if(k===' '||k==='enter')shoot(aim.x,aim.y);}};
};
