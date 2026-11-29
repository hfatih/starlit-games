window.makeGame=function(api){
  const map=[
    '#############',
    '#S..#.....G.#',
    '#.#.#.###.#.#',
    '#.#...#...#.#',
    '#.#####.#.#.#',
    '#G....#.#...#',
    '###.#.#.###.#',
    '#...#...G..E#',
    '#############'
  ];
  const size=41,ox=15,oy=58, dirs={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]};
  const controls=[{x:634,y:294,dx:0,dy:-1,s:'↑'},{x:584,y:343,dx:-1,dy:0,s:'←'},{x:685,y:343,dx:1,dy:0,s:'→'},{x:634,y:391,dx:0,dy:1,s:'↓'}];
  const seen=new Set(),collected=new Set(), gems=map.join('').split('G').length-1;
  let x=1,y=1,clock=0,limit=95,pulse=0,cooldown=0,movement=0,lastDirection='',finished=false,steps=0;
  const tile=(gx,gy)=>map[gy]?.[gx]||'#';
  const keyOf=(gx,gy)=>gx+','+gy;
  function remember(){for(let yy=y-1;yy<=y+1;yy++)for(let xx=x-1;xx<=x+1;xx++)if(Math.hypot(xx-x,yy-y)<=1.5)seen.add(keyOf(xx,yy));}
  remember();
  function activeStep(dx,dy){if(finished||movement>.001)return;movement=.12;const xx=x+dx,yy=y+dy;if(tile(xx,yy)==='#')return;x=xx;y=yy;steps++;remember();
    if(tile(x,y)==='G'){collected.add(keyOf(x,y));api.score(collected.size*120);}
    if(tile(x,y)==='E'&&collected.size===gems){finished=true;api.score(gems*120+Math.round(limit));api.end(true,'Üç kristali bulup '+steps+' kanat vuruşunda çıkışa ulaştın!');}
  }
  function ping(){if(!finished&&cooldown<=0){pulse=2.9;cooldown=5;}}
  function update(dt){if(finished)return;clock+=dt;limit=Math.max(0,limit-dt);movement=Math.max(0,movement-dt);pulse=Math.max(0,pulse-dt);cooldown=Math.max(0,cooldown-dt);
    if(limit===0){finished=true;api.end(false,'Fener söndü. Yankıyı kullanarak kristallerin yerini keşfet.');return;}
    if(api.keys.has(lastDirection)&&dirs[lastDirection])activeStep(...dirs[lastDirection]);
  }
  function draw(c){
    function txt(s,px,py,col,font,align='left'){c.textAlign=align;c.fillStyle=col;c.font='bold '+font+'px system-ui';c.fillText(s,px,py);}
    function shape(pts,col){c.fillStyle=col;c.beginPath();pts.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.closePath();c.fill();}
    function oval(px,py,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(px,py,rx,ry,0,0,6.29);c.fill();}
    const bg=c.createLinearGradient(0,0,720,450);bg.addColorStop(0,'#131b34');bg.addColorStop(.6,'#211d3a');bg.addColorStop(1,'#342946');c.fillStyle=bg;c.fillRect(0,0,720,450);
    txt('KARST GALERİSİ',18,32,'#e7dbf4',19);txt('SÜRE   '+Math.ceil(limit)+' sn',699,32,limit<15?'#ffa392':'#d9cbeb',16,'right');
    const radial=2.9-pulse,wave=Math.min(18,radial*17);
    for(let gy=0;gy<map.length;gy++)for(let gx=0;gx<map[gy].length;gx++){
      const id=keyOf(gx,gy),px=ox+gx*size,py=oy+gy*size,dist=Math.hypot(x-gx,y-gy);
      const close=dist<2.25,lit=pulse>0&&dist<=wave,known=seen.has(id),wall=tile(gx,gy)==='#';
      if(!(lit||close||known)){c.fillStyle='#201e35';c.fillRect(px+1,py+1,size-2,size-2);if((gx*3+gy*5)%4===1)oval(px+13,py+20,1,1,'#53405e');continue;}
      if(wall){c.fillStyle=lit?'#65477c':close?'#523d69':'#352d46';c.fillRect(px+1,py+1,size-2,size-2);shape([[px+2,py+4],[px+size-2,py+1],[px+size-9,py+14],[px+8,py+19]],lit?'#856195':close?'#6a507c':'#49374e');shape([[px+10,py+24],[px+27,py+13],[px+size-2,py+size-2],[px+18,py+size-2]],lit?'#51395f':'#3e304f');}
      else {c.fillStyle=lit?'#2e304b':close?'#32344e':'#25243a';c.fillRect(px+1,py+1,size-2,size-2);if((gx+gy)%2===0)oval(px+14,py+14,2,1,'#6a5976');}
      if(tile(gx,gy)==='G'&&!collected.has(id)){const qx=px+size/2,qy=py+size/2+2*Math.sin(clock*3+gx);shape([[qx,qy-13],[qx+9,qy-2],[qx+4,qy+10],[qx-6,qy+8],[qx-9,qy-2]],'#e694e1');shape([[qx,qy-13],[qx+2,qy+6],[qx-9,qy-2]],'#fff1ef');}
      if(tile(gx,gy)==='E'){const qx=px+20,qy=py+20;c.strokeStyle=collected.size===gems?'#8bf2cf':'#af8d9e';c.lineWidth=2;c.strokeRect(qx-11,qy-12,22,24);txt('↑',qx,qy+7,c.strokeStyle,19,'center');}
    }
    const cx=ox+(x+.5)*size,cy=oy+(y+.5)*size;
    if(pulse>0){c.save();c.beginPath();c.rect(ox,oy,13*size,9*size);c.clip();c.beginPath();c.arc(cx,cy,wave*size,0,6.29);c.strokeStyle='#a4e9d88a';c.lineWidth=2;c.stroke();c.restore();}
    const flap=4*Math.sin(clock*9);shape([[cx-1,cy-1],[cx-17,cy-11+flap],[cx-13,cy+2],[cx-8,cy+1],[cx-5,cy+7]],'#65cecb');shape([[cx+1,cy-1],[cx+17,cy-11+flap],[cx+13,cy+2],[cx+8,cy+1],[cx+5,cy+7]],'#65cecb');oval(cx,cy,6,8,'#92e7dd');shape([[cx-5,cy-4],[cx-6,cy-13],[cx-1,cy-6]],'#a9f8df');shape([[cx+5,cy-4],[cx+6,cy-13],[cx+1,cy-6]],'#a9f8df');oval(cx-2,cy-2,1.5,1.5,'#233944');oval(cx+2,cy-2,1.5,1.5,'#233944');
    txt('KRİSTALLER',635,104,'#bba8d2',14,'center');txt(collected.size+' / '+gems,635,141,'#f2c0ef',29,'center');
    c.fillStyle=cooldown?'#343145':'#366468';c.beginPath();c.roundRect(565,180,139,65,10);c.fill();txt('YANKI',635,207,'#d2f8ed',16,'center');txt(cooldown?Math.ceil(cooldown)+' sn':'Boşluk',635,230,'#b7d3cf',13,'center');
    for(const b of controls){c.fillStyle='#49405b';c.beginPath();c.roundRect(b.x-20,b.y-20,40,40,7);c.fill();txt(b.s,b.x,b.y+7,'#e8e0ed',22,'center');}c.textAlign='left';
  }
  return {update,draw,key(k){if(k===' ')ping();else if(dirs[k]){lastDirection=k;activeStep(...dirs[k]);}},press(px,py){
    if(px>=560&&py>=175&&py<=248){ping();return;}
    for(const b of controls)if(Math.abs(px-b.x)<24&&Math.abs(py-b.y)<24){activeStep(b.dx,b.dy);return;}
    if(px<ox||px>=ox+13*size||py<oy||py>=oy+9*size)return;
    const dx=Math.floor((px-ox)/size)-x,dy=Math.floor((py-oy)/size)-y;
    if(dx||dy)activeStep(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):0,Math.abs(dx)>Math.abs(dy)?0:Math.sign(dy));
  }};
};
