window.makeGame=function(api){
  const thermals=[242,589,950,1295,1615],distance=1900;
  const grains=[{x:255,y:175},{x:589,y:200},{x:958,y:140},{x:1286,y:206},{x:1624,y:159}];
  let world=0,y=168,vertical=12,elapsed=0,touch=false,done=false,bounty=0,open=false;
  const ground=x=>354+13*Math.sin(x/124)+9*Math.cos(x/66);
  const gust=()=>thermals.some(v=>Math.abs(world-v)<76);
  function update(dt){
    if(done)return;
    elapsed+=dt;open=touch||api.keys.has(' ')||api.keys.has('arrowup')||api.keys.has('w');
    const rising=gust()&&open;
    const landing=world>=distance;
    const dest=landing?(open?28:55):rising?-71:open?21:59;
    vertical+=(dest-vertical)*(1-Math.exp(-3*dt));
    if(!landing)world=Math.min(distance,world+(open?108:141)*dt);
    y+=vertical*dt;
    if(y<73){y=73;vertical=Math.max(0,vertical);}
    grains.forEach(g=>{if(!g.collected&&Math.hypot(world-g.x,y-g.y)<35){g.collected=true;bounty+=75;}});
    api.score(Math.floor(world/10)+bounty);
    if(y>ground(world)-9){
      done=true;
      api.end(landing,landing?'Tohum vadiyi aştı ve filizlenmek için toprağa kondu!':'Yolun ortasında yere indin. Yükselen akıma girince süzülmeyi basılı tut.');
    }
  }
  function draw(c){
    function el(x,py,rx,ry,col,a=0){c.fillStyle=col;c.beginPath();c.ellipse(x,py,rx,ry,a,0,6.284);c.fill();}
    function ln(x1,y1,x2,y2,col,w){c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
    function label(t,x,py,col,size=14){c.font='bold '+size+'px system-ui';c.fillStyle=col;c.fillText(t,x,py);}
    const bg=c.createLinearGradient(0,0,0,450);bg.addColorStop(0,'#78c3ca');bg.addColorStop(.58,'#ffccb8');bg.addColorStop(1,'#edb48c');c.fillStyle=bg;c.fillRect(0,0,720,450);el(578-world*.05,97,33,33,'#ffdeac');
    for(let i=-1;i<12;i++){let x=i*152-world*.12;const py=97+(i*23+184)%68;el(x,py,36,6,'#ffebd186');el(x-11,py-5,17,9,'#ffe9d78f');}
    for(let n=0;n<3;n++){c.beginPath();c.moveTo(0,450);for(let i=0;i<=720;i+=8){const t=i+world*(.16+.15*n);c.lineTo(i,208+39*n+19*Math.sin(t/(78-n*10))+17*Math.cos(t/91+n));}c.lineTo(720,450);c.fillStyle=['#b694a0','#be8492','#966b83'][n];c.fill();}
    const anchor=161, scroll=world-anchor;
    c.beginPath();c.moveTo(0,450);for(let i=0;i<=720;i+=5)c.lineTo(i,ground(i+scroll));c.lineTo(720,450);c.fillStyle='#764d62';c.fill();
    for(let i=0;i<25;i++){
      const gx=Math.floor(scroll/37)*37+i*37,px=gx-scroll,py=ground(gx);
      el(px,py+3,27,5.5,'#a87b7d');
      const h=6+(Math.sin(gx)*.5+.5)*12;
      ln(px,py,px+5,py-h,'#547c68',2);ln(px+2,py-3,px-3,py-9,'#87a576',2);if(i%3===0)el(px+5,py-h,3.5,2.8,'#ffdb8a');
    }
    for(const center of thermals){const px=center-scroll;if(px < -82||px>802)continue;
      const a=c.createLinearGradient(0,75,0,363);a.addColorStop(0,'#fcffe327');a.addColorStop(.78,'#dcffd66e');a.addColorStop(1,'#eaffd60c');c.fillStyle=a;c.fillRect(px-72,75,144,275);
      for(let j=0;j<11;j++){const q=(elapsed*43+j*29)%278;const ex=px+49*Math.sin(j*2.4+q*.037),ey=352-q;ln(ex-4,ey+3,ex,ey-3,'#effde4c9',2);ln(ex,ey-3,ex+4,ey+3,'#effde4c9',2);}
      label('↑',px-9,110,'#447b77',22);
    }
    for(const g of grains){const px=g.x-scroll;if(!g.collected&&px>-20&&px<740){c.save();c.translate(px,g.y);c.rotate(.4);el(0,0,5,9,'#ffdd76');ln(0,-7,0,6,'#b78752',1.3);c.restore();}}
    const endX=distance-scroll,endY=ground(distance);if(endX<830){el(endX,endY+1,54,10,'#574c42');for(let i=-2;i<=2;i++)el(endX+i*12,endY-4,10,4,'#80aa64');ln(endX+35,endY-4,endX+35,endY-52,'#d4b897',3);c.fillStyle='#e69a66';c.beginPath();c.moveTo(endX+35,endY-53);c.lineTo(endX+63,endY-44);c.lineTo(endX+35,endY-35);c.fill();}
    c.save();c.translate(anchor,y);c.rotate(.22+Math.sin(elapsed*3)*.12);
    el(0,2,5,9,'#804d45',.1);el(-1,0,2.1,7,'#cf9155');ln(1,-4,8,-26,'#ede4c7',1.7);
    for(let i=-6;i<=6;i++){const ang=-Math.PI/2+i*(open?.17:.073);const len=18+3*Math.cos(i*.88);const lx=8+Math.cos(ang)*len,ly=-25+Math.sin(ang)*len;ln(8,-25,lx,ly,'#fff2d8',1.3);el(lx,ly,1.8,1.8,'#fff4df');}c.restore();
    c.fillStyle='#263c49e8';c.fillRect(0,0,720,43);label('VADİ   '+Math.floor(world)+' / 1900 m',15,27,'#fff4dd',16);
    label(open?(gust()?'↑ Yükseliyorsun':'Paraşüt açık'):'Hızlı süzülüş',487,27,open?'#a9eed2':'#ffd58d',15);
  }
  return {update,draw,press(){touch=true;},release(){touch=false;},key(){}};
};
