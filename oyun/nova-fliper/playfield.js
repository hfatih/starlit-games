/* Painted plastics, light inserts and nickel rails, in the same 600×800 space as the ball. */
(() => {
  'use strict';

  const W = 600;
  const H = 800;
  const TAU = Math.PI * 2;
  const carbon = '#111121';
  const ivory = '#fff0c7';
  const themes = [
    {ink:'#191831',deep:'#22203f',dust:'#52416c',hot:'#ff5979',shadow:'#ae355c',gold:'#ffbd67',cool:'#6be5d4',cold:'#347c9c',planet:'#ffad6f',planetDark:'#a74a64'},
    {ink:'#132633',deep:'#14353e',dust:'#2e6b70',hot:'#ff9471',shadow:'#bb5268',gold:'#ffd77e',cool:'#90f6d2',cold:'#438f9d',planet:'#bce9c0',planetDark:'#42817e'},
    {ink:'#21162e',deep:'#372444',dust:'#754466',hot:'#ff739c',shadow:'#96406c',gold:'#ffd791',cool:'#a9baff',cold:'#6e70b2',planet:'#f7a4c5',planetDark:'#a05692'},
    {ink:'#161f34',deep:'#222e49',dust:'#39567d',hot:'#b996ff',shadow:'#8057ac',gold:'#ffd38c',cool:'#7bdff5',cold:'#4779b0',planet:'#86dfe3',planetDark:'#4576b0'}
  ];
  let cached = null;

  function random(seed) {
    let state = seed >>> 0;
    return () => {
      state = (Math.imul(1664525,state) + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function linear(c,x,y,x2,y2,stops) {
    const g = c.createLinearGradient(x,y,x2,y2);
    for (const [at,color] of stops) g.addColorStop(at,color);
    return g;
  }

  function disc(c,x,y,r,stops) {
    const g = c.createRadialGradient(x,y,0,x,y,r);
    for (const [at,color] of stops) g.addColorStop(at,color);
    c.fillStyle = g;
    c.fillRect(x-r,y-r,r*2,r*2);
  }

  function path(c,d,fill,stroke,width=1) {
    const p = new Path2D(d);
    if (fill) {c.fillStyle=fill;c.fill(p,'evenodd');}
    if (stroke) {c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p);}
    return p;
  }

  function line(c,x,y,xx,yy,color,width=1) {
    c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }

  function oval(c,x,y,rx,ry,fill,stroke,width=1) {
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);
    if(fill){c.fillStyle=fill;c.fill();}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
  }

  function arc(c,x,y,rx,ry,start,end,stroke,width=1,angle=0) {
    c.beginPath();c.ellipse(x,y,rx,ry,angle,start,end);
    c.strokeStyle=stroke;c.lineWidth=width;c.stroke();
  }

  function box(c,x,y,w,h,r,fill,stroke,width=1) {
    c.beginPath();c.roundRect(x,y,w,h,r);
    if(fill){c.fillStyle=fill;c.fill();}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
  }

  function print(c,text,x,y,size,color,weight=700,align='center') {
    c.font=weight+' '+size+'px "Trebuchet MS",Arial,sans-serif';
    c.fillStyle=color;c.textBaseline='middle';c.textAlign=align;c.fillText(text,x,y);
  }

  function star(c,x,y,r,color,elongation=1) {
    c.beginPath();c.moveTo(x,y-r*elongation);c.lineTo(x+r*.16,y-r*.19);
    c.lineTo(x+r,y);c.lineTo(x+r*.17,y+r*.17);
    c.lineTo(x,y+r*elongation);c.lineTo(x-r*.17,y+r*.17);
    c.lineTo(x-r,y);c.lineTo(x-r*.16,y-r*.19);c.closePath();
    c.fillStyle=color;c.fill();
  }

  function screw(c,x,y,r=3) {
    oval(c,x+.5,y+1,r+.45,r+.5,'#191a2a');
    const metal=linear(c,x-r,y-r,x+r,y+r,[[0,'#cbd7db'],[.34,'#8fa5a6'],[.56,'#515466'],[1,'#262638']]);
    oval(c,x,y,r,r,metal,'#32323f',.6);
    line(c,x-r*.48,y+r*.35,x+r*.46,y-r*.36,'#313341',r*.39);
    line(c,x-r*.3,y+r*.27+.5,x+r*.43,y-r*.27+.5,'#c7c7b6',.47);
  }

  function dotScreen(c,x,y,w,h,color,pitch,rad) {
    c.fillStyle=color;
    for(let j=0;j<h/pitch;j++){
      for(let i=0;i<w/pitch;i++){
        const xx=x+(i+(j%2)*.5)*pitch, yy=y+j*pitch;
        c.beginPath();c.arc(xx,yy,rad*(.85+.15*Math.cos(i*.24+j*.14)),0,TAU);c.fill();
      }
    }
  }

  function sky(c,p,theme) {
    const rng=random(1276491+theme*913);
    c.fillStyle=linear(c,0,0,460,H,[[0,p.deep],[.47,p.ink],[1,'#171827']]);
    c.fillRect(0,0,W,H);
    c.save();c.globalAlpha=.65;
    disc(c,230,306,340,[[0,p.dust],[.54,p.deep],[1,'rgba(28,28,48,0)']]);
    c.restore();
    c.save();c.globalAlpha=.19;
    disc(c,461,132,208,[[0,p.cold],[1,'rgba(25,34,57,0)']]);
    c.restore();
    // Etched circles and an old photographic star screen on the lacquer.
    for(const [x,y,rx,ry,a,start,end] of [[255,289,238,128,-.49,.1,5.1],[243,417,221,87,-.49,2.9,5.9],[245,415,215,82,-.49,3.08,5.89],[408,245,166,100,-.47,.65,4.9],[117,104,173,95,-.18,.24,4.4],[271,556,154,66,-.50,.22,5.54]]) {
      arc(c,x,y,rx,ry,start,end,'rgba(174,145,193,.23)',.77,a);
    }
    for(let i=0;i<360;i++){
      const x=25+rng()*542,y=22+rng()*692,rad=.24+rng()*.95;
      const tone=[ivory,'#cfb6c8','#9fbbbb',p.cool,p.gold][i%5];
      c.globalAlpha=.31+rng()*.49;
      oval(c,x,y,rad,rad,tone);
      if(i%26===0)star(c,x,y,2.5+rng()*3.5,tone,1.22);
    }
    c.globalAlpha=1;
    // Far-off sunrays, copied through thin stencils in two inks.
    const rayX=319,rayY=379;
    c.save();c.globalAlpha=.15;
    for(let i=0;i<31;i++) {
      const a=3.94+i*.048, len=124+rng()*184;
      line(c,rayX+Math.cos(a)*104,rayY+Math.sin(a)*104,rayX+Math.cos(a)*len,rayY+Math.sin(a)*len,i%3?p.hot:p.gold,i%5===0?1.8:.7);
    }
    c.restore();
  }

  function planet(c,x,y,r,p,theme) {
    c.save();c.translate(x,y);
    c.save();c.rotate(-.32);
    oval(c,0,0,r*1.81,r*.42,null,p.planetDark,r*.11);
    arc(c,0,0,r*1.76,r*.39,Math.PI,TAU,p.gold,r*.074);
    arc(c,0,0,r*1.60,r*.32,Math.PI,TAU,p.cool,r*.045);
    c.restore();
    const skin=linear(c,-r,-r,r,r,[[0,'#fff0be'],[.24,p.planet],[.66,p.planet],[.9,p.planetDark],[1,p.dust]]);
    oval(c,0,0,r,r,skin,carbon,2.1);
    c.save();c.beginPath();c.arc(0,0,r-1,0,TAU);c.clip();c.rotate(-.19);
    const bands=[[-.82,.035,'#ffe8ab'],[-.68,.10,p.planetDark],[-.52,.045,'#ffdfae'],[-.36,.1,p.planetDark],[-.25,.03,'#ffe6b1'],[.02,.14,p.planetDark],[.26,.10,p.dust],[.46,.055,'#ffd092'],[.62,.16,p.planetDark],[.83,.19,p.dust]];
    for(const [yy,th,col] of bands) {
      c.globalAlpha=yy===.62?.8:.62;
      c.beginPath();c.moveTo(-r*1.14,r*(yy-.06));
      c.bezierCurveTo(-r*.55,r*(yy+.24),r*.33,r*(yy-.13),r*1.13,r*(yy+.04));
      c.strokeStyle=col;c.lineWidth=Math.max(1,r*th);c.stroke();
    }
    c.globalAlpha=.27;dotScreen(c,-r*.05,-r,r*1.18,2.1*r,'#221d40',4.2,1.03);
    if(theme===2){
      for(const [xx,yy,rr] of [[.28,-.35,.14],[-.28,.06,.10],[.14,.46,.12],[-.42,-.41,.08]]){
        oval(c,xx*r,yy*r,rr*r,rr*r*.65,p.dust,'#efd2d6',1);
      }
    }
    c.restore();
    arc(c,0,0,r-1.6,r-1.6,3.64,5.24,'#fce4b9',1.55);
    c.save();c.rotate(-.32);
    arc(c,0,0,r*1.82,r*.42,.008,Math.PI+.05,carbon,r*.20);
    arc(c,0,0,r*1.83,r*.42,.008,Math.PI+.05,p.planetDark,r*.15);
    arc(c,0,0,r*1.82,r*.436,0,Math.PI,p.gold,r*.084);
    arc(c,0,0,r*1.66,r*.357,0,Math.PI,p.cool,r*.032);
    arc(c,0,0,r*1.95,r*.50,.29,2.77,p.planet,r*.021);
    c.restore();c.restore();
  }

  function rocket(c,x,y,size,angle,p,theme) {
    c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);
    const metal=linear(c,-19,0,20,6,[[0,'#7caab0'],[.14,p.cool],[.31,'#dce6cf'],[.45,'#fff3c8'],[.69,'#d2c5ad'],[1,'#7c7493']]);
    path(c,'M-10 30 C-17 55 -10 72 -20 104 C-4 93 1 81 5 67 C2 84 1 93 5 108 C11 84 22 72 15 43 L10 29 Z',p.hot,carbon,2.1);
    path(c,'M-6 34 C-11 48 -8 56 -12 72 Q-6 67 -3 59 Q0 74 -2 86 Q14 61 9 36 Z',p.gold);
    path(c,'M0 32 Q-4 48 0 57 Q5 52 6 37 Z','#ffefb0');
    path(c,'M-11 -15 Q-27 1 -31 29 L-28 46 L-15 26 L-4 14 Z',p.shadow,carbon,2.2);
    path(c,'M-15 -8 Q-24 8 -26 31 L-17 20 Z',p.hot);
    path(c,'M-14 25 Q-23 -15 -13 -44 Q-7 -69 0 -81 Q10 -68 16 -42 Q24 -10 14 26 L6 36 L-7 34 Z',metal,carbon,2.25);
    path(c,'M0 -80 Q-8 -62 -11 -48 Q1 -42 13 -48 Q8 -67 0 -80 Z',p.hot,carbon,1.2);
    path(c,'M0 -77 L3 -54 L7 -47.4 L12 -48 Q7 -69 0 -77 Z',p.shadow);
    path(c,'M-13 -41 Q0 -34 15 -41',null,'#6a7586',1.4);
    path(c,'M-11 -37 Q-18 -6 -12 13',null,'#fff4c9',2);
    path(c,'M12 -30 Q18 -5 11 19 Q14 -8 9 -23 Z','#9b9aa5');
    oval(c,-.7,-23,9.6,10,carbon,'#d9c6a7',1.3);
    oval(c,-.8,-23.3,7.5,8.1,p.cold,'#59566c',.9);
    path(c,'M-6 -26 Q-3 -31 2 -29 L-3 -20 Z',p.cool);
    oval(c,-2.8,-26.6,1.65,1.1,'#f1f4de');
    for(let i=0;i<4;i++)oval(c,10.7,1+i*4.4,1.18,.68,'#6e7180');
    path(c,'M4 -5 Q18 1 22 27 L23 44 L13 34 L3 15 Z',p.hot,carbon,1.8);
    path(c,'M7 -.1 Q17 11 18 29 L13 26 Z',p.shadow);
    path(c,'M-12 23 Q-1 29 14 23 L11 33 Q1 38 -9 32 Z','#626d80',carbon,1.4);
    for(const xx of [-6,-2,2,6])line(c,xx,29,xx-.8,33,'#c9bca1',1.1);
    path(c,'M-1 2 L3 30 L1 41 L-3 39 L-5 15 Z','#e6c48e',carbon,1.2);
    if(theme===3)path(c,'M-10 -.5 L-3 -8 L1 -6 L-8 3 Z',p.hot);
    c.restore();
  }

  const novaLetters = [
    'M0 48 L0 0 H14 L35 26 V0 H49 V48 H35 L14 23 V48 Z',
    'M56 10 L67 0 H94 L104 10 V37 L93 48 H66 L56 38 Z M71 15 L75 11 H86 L90 15 V33 L86 37 H75 L71 33 Z',
    'M110 0 H126 L136 32 L150 0 H166 L143 48 H126 Z',
    'M174 0 H194 L211 48 H194 L191 38 H171 L165 48 H149 Z M177 27 H188 L184 12 Z'
  ];

  function novaLogo(c,x,y,scale,p) {
    c.save();c.translate(x,y);c.scale(scale,scale);c.transform(1,0,-.22,1,0,0);
    const inkLayers=linear(c,0,0,0,48,[[0,'#fff4c6'],[.35,'#ffdfad'],[.48,p.gold],[.54,p.planet],[1,p.hot]]);
    for(const d of novaLetters){
      c.save();c.translate(2,5.5);path(c,d,p.shadow,carbon,5);c.restore();
      path(c,d,inkLayers,carbon,3.8);
      path(c,d,null,'#f8d698',.65);
    }
    for(const yy of [9,17,24]){
      line(c,-26+(yy-9)*.8,yy,-3,yy,p.gold,1.6);
      line(c,211,yy,235-(yy-9)*.83,yy,p.hot,1.55);
    }
    c.restore();
  }

  function printedSpace(c,p,theme) {
    c.save();
    // An offset lithograph makes the universe visible under the mechanics.
    c.save();c.globalAlpha=.54;
    for(const [x,y,r] of [[451,393,20],[102,234,13],[443,562,11],[142,76,9],[97,420,7]]) {
      oval(c,x,y,r,r,p.dust);
      arc(c,x,y,r,r,2.8,5.42,p.cool,1.4);
      arc(c,x,y,r+3,r+3,3.4,4.45,p.shadow,.7);
    }
    c.restore();
    const sceneShift=[0,-5,5,2][theme];
    planet(c,210+sceneShift,407,53,p,theme);
    rocket(c,335,402,1.02,.63,p,theme);
    path(c,'M67 512 C118 509 138 499 174 482 C214 461 222 458 244 445',null,p.planetDark,1.5);
    path(c,'M84 514 Q149 506 218 466',null,p.gold,.7);
    for(const [xx,yy,r] of [[123,392,8.5],[284,346,7],[395,409,7.5],[275,473,6],[408,504,5],[163,455,4.4],[282,385,4]])star(c,xx,yy,r,ivory,1.15);
    novaLogo(c,160,489,1.02,p);
    for(const offset of [-1,1]){
      c.save();c.translate(270+offset*111,548);c.scale(offset,1);
      path(c,'M0 0 H35 L54 -13 H67',null,p.hot,1);
      path(c,'M0 4 H37 L57 -9 H68',null,p.gold,.75);c.restore();
    }
    const haloInk=linear(c,96,62,456,62,[[0,'rgba(249,164,125,0)'],[.2,p.hot],[.48,p.gold],[.75,p.hot],[1,'rgba(249,164,125,0)']]);
    path(c,'M89 117 Q136 50 237 43 Q343 31 433 70 L470 91',null,haloInk,2);
    path(c,'M94 121 Q141 57 239 50 Q344 38 431 77',null,p.cold,1.1);
    star(c,273,52,7.1,p.gold,1.25);
    c.restore();
  }

  function outerFrame(c,p) {
    const bevel=linear(c,0,0,0,H,[[0,'#a79da6'],[.04,'#353348'],[.23,'#5e5264'],[.55,'#333044'],[.9,'#5a5362'],[1,'#191925']]);
    const side=linear(c,0,0,16,0,[[0,'#131324'],[.2,'#595563'],[.4,'#8c7e79'],[.58,'#413a4b'],[.83,'#272637'],[1,'#121522']]);
    c.fillStyle=side;c.fillRect(0,0,15,800);
    c.save();c.translate(W,0);c.scale(-1,1);c.fillStyle=side;c.fillRect(0,0,15,800);c.restore();
    box(c,3,3,594,794,17,null,bevel,6);
    box(c,8,8,584,784,11,null,'#10121f',2);
    for(const x of [15,583]){
      line(c,x,176,x,703,'#25243b',2);
      line(c,x,205,x,452,p.cold,1.1);
      for(let i=0;i<10;i++)line(c,x-2,467+i*12,x+2,463+i*12,'#656073',.7);
    }
    for(const x of [12,588])for(const y of [19,240,546,780])screw(c,x,y,2.4);
  }

  function paintDeck(c,p) {
    // Silkscreen circuits flow with the actual outer orbit into the flippers.
    c.save();
    for(const mirror of [false,true]) {
      c.save();if(mirror){c.translate(544,0);c.scale(-1,1);}
      const edge='M39 560 V180 Q38 119 81 80 L112 57';
      path(c,edge,null,p.dust,8);
      path(c,edge,null,p.cold,2.2);
      path(c,'M45 550 V187 Q45 130 76 99 L107 68',null,p.hot,1.3);
      path(c,'M51 507 V351 L61 333 V242',null,p.cold,1.05);
      for(let i=0;i<10;i++){
        path(c,'M53 '+(201+i*13)+' l8 -7',null,i%3?p.dust:p.hot,1.35);
      }
      path(c,'M46 543 L57 559 L57 579 L81 601 L72 578 L72 561 Z',p.dust);
      for(let j=0;j<4;j++)path(c,'M '+(57+4*j)+' '+(555+j*7)+' l5 5 v6 l-5 -6 z',j%2?p.hot:p.cold);
      path(c,'M68 621 Q83 638 145 673 L165 679',null,p.gold,1.25);
      c.restore();
    }
    // Lower player apron and printed return-to-orbit arrows.
    const apron='M18 625 L43 649 L125 698 L193 746 L213 764 L330 764 L348 745 L422 700 L506 646 L519 626 V789 H17 Z';
    path(c,apron,linear(c,0,627,0,797,[[0,'#42405a'],[.34,'#232237'],[.72,'#302c40'],[1,'#1a1a2a']]),'#171726',2);
    path(c,'M24 650 L117 705 L182 749 L205 772 H337 L359 749 L503 661',null,'#7c6f7b',1.3);
    path(c,'M27 659 L117 714 L177 755 L197 776 H343 L365 753 L499 674',null,p.shadow,2);
    for(const side of [-1,1]) {
      c.save();c.translate(side<0?94:450,747);c.scale(side<0?1:-1,1);
      path(c,'M-44 -14 H-18 L5 0 L-18 14 H-45 L-23 0 Z',null,p.cold,1.4);
      path(c,'M-29 -8 H-20 L-7 0 L-20 8 H-29 L-16 0 Z',p.cold);
      c.restore();
    }
    for(let i=0;i<3;i++)star(c,257+i*15,782,i===1?4.7:2.8,p.gold,1.05);
    c.restore();
  }

  function drawLane(c,p) {
    const bed=linear(c,518,0,577,0,[[0,'#191a2b'],[.16,'#37324a'],[.4,'#2a2840'],[.72,'#1b1b2f'],[1,'#39334b']]);
    path(c,'M519 170 Q547 146 573 131 L575 744 H520 Z',bed);
    line(c,530,192,530,742,'#4f455b',.9);
    line(c,567,173,567,742,'#54475b',.9);
    for(let i=0;i<5;i++){
      const y=259+i*69;
      path(c,'M541 '+(y+8)+' l12 -14 l12 14 l-12 -7 z',i%2?p.cold:p.dust);
    }
    for(let i=0;i<30;i++){
      const yy=219+i*16;
      line(c,524,yy,528+(i%5===0?3.5:0),yy,i%5===0?p.gold:'#696174',.65);
    }
    box(c,531,743,40,37,5,'#232231','#776b75',1.3);
    for(let i=0;i<4;i++)line(c,536,749+i*7,565,749+i*7,'#5d5563',1);
  }

  function railStroke(c,segments,color,width,ox=0,oy=0) {
    c.beginPath();
    let px=NaN,py=NaN;
    for(const {x1,y1,x2,y2} of segments) {
      if(Math.abs(x1-px)>.1 || Math.abs(y1-py)>.1 || !Number.isFinite(px))c.moveTo(x1+ox,y1+oy);
      c.lineTo(x2+ox,y2+oy);px=x2;py=y2;
    }
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }

  function metalRail(c,segments,p,guide) {
    if(!segments.length)return;
    const scale=guide?.83:1;
    railStroke(c,segments,'rgba(8,8,23,.76)',11*scale,2,4);
    railStroke(c,segments,'#171625',9.7*scale);
    railStroke(c,segments,'#7a7380',7.8*scale);
    railStroke(c,segments,'#c1b8b5',4.5*scale,-.5,-.7);
    railStroke(c,segments,guide?p.cool:'#eee3c5',1.6*scale,-1,-1.5);
    railStroke(c,segments,'#4c475d',1.15*scale,1.5,1.6);
  }

  function fixedHardware(c,p,table,geo) {
    metalRail(c,geo.walls.filter(seg=>seg.type==='rail'),p,false);
    metalRail(c,geo.walls.filter(seg=>seg.type==='return'),p,false);
    metalRail(c,geo.walls.filter(seg=>seg.type==='lane'),p,false);
    for(const [x1,y1,x2,y2] of table.guides){
      const seg=[{x1,y1,x2,y2}];
      metalRail(c,seg,p,true);
      for(const [x,y] of [[x1,y1],[x2,y2]]){
        oval(c,x+1,y+2,4.5,4.4,'#201e30');
        oval(c,x,y,4,3.7,p.cold,'#65777f',.8);screw(c,x,y,1.9);
      }
    }
    if(geo.gate){
      const b=geo.gate;
      railStroke(c,[b],'#403b51',3);
      railStroke(c,[b],'#b4b4ac',1,-.3,-.6);
      screw(c,b.x1,b.y1,3.6);
    }
  }

  function surface(w,h) {
    if(typeof OffscreenCanvas==='function')return new OffscreenCanvas(w,h);
    if(typeof document!=='undefined'){
      const a=document.createElement('canvas');a.width=w;a.height=h;return a;
    }
    return null;
  }

  function base(c,p,theme,table,geo) {
    sky(c,p,theme);
    printedSpace(c,p,theme);
    paintDeck(c,p);
    drawLane(c,p);
    fixedHardware(c,p,table,geo);
    outerFrame(c,p);
  }

  function staticArt(c,p,theme,table,geo) {
    const m=c.getTransform?c.getTransform():{a:1,b:0};
    const resolution=Math.max(1,Math.min(1.75,Math.hypot(m.a,m.b)));
    if(!cached||cached.table!==table||cached.resolution!==resolution){
      const a=surface(Math.ceil(W*resolution),Math.ceil(H*resolution));
      if(!a) {base(c,p,theme,table,geo);return;}
      const cc=a.getContext('2d');cc.scale(resolution,resolution);
      cc.lineJoin='round';cc.lineCap='round';base(cc,p,theme,table,geo);
      cached={table,resolution,canvas:a};
    }
    c.drawImage(cached.canvas,0,0,W,H);
  }

  function bumper(c,v,i,flash,p) {
    const [x,y,r,points]=v;
    const outer=[p.hot,p.cool,p.gold][i%3];
    const dark=[p.shadow,p.cold,p.planetDark][i%3];
    const f=Math.min(1,Math.max(0,flash));
    c.save();c.translate(x,y);c.scale(r/34,r/34);
    if(f>0.02) {
      c.save();c.globalAlpha=f*.56;disc(c,0,0,50,[[0,outer],[1,'rgba(255,208,144,0)']]);c.restore();
    }
    oval(c,2,5.3,35.3,34.4,'rgba(9,9,20,.73)');
    oval(c,0,0,34,34,'#817989','#171624',2);
    oval(c,0,-.8,31.7,31.7,'#333244','#c0b9ab',1.2);
    oval(c,0,-1.4,29.1,29.1,dark,'#151829',1.3);
    arc(c,0,-1.4,27.5,27.5,2.58,5.30,'#f3d6b4',1.25);
    oval(c,0,-2.2,24.6,24.6,outer,'#1d2333',1.5);
    for(let j=0;j<12;j++){
      const a=j*TAU/12+.12;
      arc(c,0,-2.2,27.9,27.9,a,a+.22,j%3===0?ivory:outer,j%3===0?2.7:1.55);
    }
    const top=linear(c,-16,-23,15,17,[[0,ivory],[.22,outer],[.63,dark],[1,'#51445e']]);
    oval(c,-.4,-3.1,20.7,20.7,top,'#3f3a52',1.25);
    arc(c,-.4,-3.1,18.8,18.8,3.34,5.16,'#fff1cd',1.7);
    const disk=linear(c,0,-16,0,12,[[0,'#4f4057'],[.52,'#322d43'],[1,'#29263d']]);
    oval(c,-.3,-3.1,14.6,14.6,disk,outer,1.05);
    star(c,-.3,-6.4,5.7,outer,1.13);
    print(c,String(points),-.3,3.2,7.6,'#f9e3b9',800);
    for(const a of [.26,2.37,4.46]){
      const xx=Math.cos(a)*31,yy=Math.sin(a)*31-1;
      oval(c,xx,yy,1.4,1.35,'#bcb9b2','#52485a',.7);
    }
    if(f>.02){c.globalAlpha=f*.78;oval(c,-.6,-3,17,17,'#fff3c3');}
    c.restore();
  }

  function insert(c,l,i,on,flash,p) {
    const [x,y]=l,col=[p.cool,p.gold,p.hot][i%3];
    c.save();c.translate(x,y);
    const d='M0 -15 Q2 -15 4 -12 L12 0 L11 4 L2 14 Q0 16 -2 14 L-11 4 L-12 0 L-4 -12 Q-2 -15 0 -15 Z';
    if(on||flash>.05){c.save();c.globalAlpha=.39+flash*.3;disc(c,0,0,26,[[0,col],[1,'rgba(250,213,164,0)']]);c.restore();}
    path(c,d,'#211e32','#958294',1.15);
    c.scale(.77,.77);
    path(c,d,on?col:linear(c,0,-13,0,13,[[0,p.dust],[1,p.deep]]),on?ivory:col,1.8);
    if(on)star(c,0,-1,5.1,'#fff3c7',1.35);
    else{
      path(c,'M-4 2 L0 -4 L4 2 M-3 6 L0 2 L3 6',null,col,1.45);
    }
    c.restore();
  }

  function sling(c,s,i,flash,p) {
    const pts=s.points;
    const body='M'+pts.map(a=>a.join(' ')).join(' L')+' Z';
    c.save();c.translate(2,5);path(c,body,'rgba(9,8,22,.65)','rgba(9,8,22,.65)',8);c.restore();
    path(c,body,'#573b58','#171525',8);
    path(c,body,linear(c,pts[0][0],pts[0][1],pts[2][0],pts[2][1],[[0,p.hot],[.16,p.shadow],[.72,p.dust],[1,'#403353']]),'#d3a397',3.35);
    c.save();if(i===1){c.translate(544,0);c.scale(-1,1);}
    path(c,'M96 563 L96 595 L148 629 Z','#2c2a44',p.gold,1.05);
    path(c,'M99 575 V587 L127 607 Z',p.cold);
    path(c,'M100 583 L117 599 L130 612 L104 596 Z',p.cool);
    path(c,'M106 594 L130 615 M116 604 L140 624',null,p.hot,1);
    c.restore();
    if(flash>.025){
      c.save();c.globalAlpha=flash*.72;path(c,body,'#ffdf9b',p.hot,3);c.restore();
    }
    for(const [x,y] of pts)screw(c,x,y,3.05);
  }

  function flipper(c,b,p) {
    const reach=Math.hypot(b.x2-b.x1,b.y2-b.y1);
    c.save();c.translate(b.x1,b.y1);c.rotate(b.angle);
    const rs=b.r,rt=b.tipRadius;
    const body='M0 '+(-rs)+' L'+reach+' '+(-rt)+' A'+rt+' '+rt+' 0 0 1 '+reach+' '+rt+' L0 '+rs+' A'+rs+' '+rs+' 0 0 1 0 '+(-rs)+' Z';
    c.save();c.translate(2,4);path(c,body,'#0f1424','#0f1424',2.2);c.restore();
    path(c,body,linear(c,0,-rs,0,rs,[[0,'#edb3a1'],[.13,p.hot],[.53,p.shadow],[.85,p.shadow],[1,'#733953']]),'#1c1c2c',1.75);
    const cap='M0 '+(-rs+3.6)+' L'+reach+' '+(-rt+3.7)+' Q'+(reach+rt-2)+' 0 '+reach+' '+(rt-3.5)+' L0 '+(rs-3.9)+' A'+(rs-4)+' '+(rs-4)+' 0 0 1 0 '+(-rs+3.6)+' Z';
    path(c,cap,linear(c,0,-8,0,8,[[0,'#fff2c3'],[.25,'#f8ddb0'],[.6,'#d8b9a3'],[1,'#aa9a99']]),'#785562',.9);
    line(c,13,-2.4,reach-3,-1.8,'#fff3d1',1.4);
    line(c,17,2,reach-9,2.1,p.shadow,.85);
    screw(c,0,0,3.6);
    c.restore();
  }

  function plunger(c,charge,p) {
    const compression=Math.max(0,Math.min(1,charge||0));
    const top=719+compression*24;
    c.fillStyle=linear(c,549,0,561,0,[[0,'#3b3c50'],[.27,'#c4c6bd'],[.46,'#e7dccb'],[1,'#4a4c5d']]);
    c.fillRect(550,top,10,778-top);
    for(let j=0;j<7;j++) {
      const yy=top+10+(764-top-8)*j/7;
      line(c,546.5,yy+2.5,562.3,yy-1.7,'#232335',4.2);
      line(c,546.5,yy+1.3,562.3,yy-2.4,'#9eabb0',1.5);
    }
    box(c,542,top-1,26,8,3.2,p.shadow,'#222334',1.25);
    line(c,546,top+.4,564,top+.4,p.hot,1.5);
  }

  function steelBall(c,b,r) {
    oval(c,b.x+3,b.y+4,r*1.03,r*.91,'rgba(5,8,18,.70)');
    const pearl=c.createRadialGradient(b.x-r*.4,b.y-r*.48,r*.04,b.x,b.y,r);
    for(const [a,t] of [[0,'#ffffff'],[.17,'#f7f7e6'],[.38,'#cdded9'],[.53,'#9ba9b4'],[.62,'#454c63'],[.77,'#2b3048'],[.85,'#6a7690'],[1,'#b0c4c9']])pearl.addColorStop(a,t);
    oval(c,b.x,b.y,r,r,pearl,'#172139',1.1);
    arc(c,b.x,b.y,r*.82,r*.8,.60,1.8,'#e0b59f',1.05);
    oval(c,b.x-r*.34,b.y-r*.47,r*.22,r*.12,'#fffef1');
  }

  function draw(c,state) {
    const game=state.game,table=state.table||game.table,geo=game.geometry||globalThis.NovaPhysics.geometry;
    const n=((Number(table.theme)||0)%4+4)%4,p=themes[n];
    c.save();c.lineJoin='round';c.lineCap='round';
    staticArt(c,p,n,table,geo);
    table.lights.forEach((v,i)=>insert(c,v,i,!!game.lights[i],game.lightFlash[i]||0,p));
    table.bumpers.forEach((v,i)=>bumper(c,v,i,game.bumperFlash[i]||0,p));
    geo.slings.forEach((s,i)=>sling(c,s,i,game.slingFlash[i]||0,p));
    game.flippers.forEach(b=>flipper(c,b,p));
    plunger(c,state.charge,p);
    if(game.phase!=='lost')steelBall(c,game.ball,geo.ballRadius);
    c.restore();
  }
  globalThis.NovaBoard=Object.freeze({draw});
})();
