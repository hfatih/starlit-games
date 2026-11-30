/* Denizdeki çizimler hücre merkezlerine oturur; arka plan optik hamleler arasında korunur. */
(() => {
  'use strict';

  const TAU = Math.PI * 2;
  const ink = '#0a2330';
  let background = null;

  function layout(width, height, rows) {
    const cols = rows[0].length;
    const rowCount = rows.length;
    const marginX = Math.max(14, Math.min(34, width * .048));
    const marginY = Math.max(17, Math.min(34, height * .055));
    const cell = Math.min((width - marginX * 2) / cols, (height - marginY * 2) / rowCount);
    return {left:(width - cell * cols) / 2, top:(height - cell * rowCount) / 2, cell, cols, rows:rowCount};
  }

  function hash(value) {
    const str = String(value);
    let v = 2166136261;
    for (let i = 0; i < str.length; i++) v = Math.imul(v ^ str.charCodeAt(i), 16777619);
    return v >>> 0;
  }

  function random(seed) {
    let v = seed >>> 0;
    return () => {
      v = (Math.imul(1664525, v) + 1013904223) >>> 0;
      return v / 4294967296;
    };
  }

  function line(c, x, y, xx, yy, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(xx, yy);
    c.stroke();
  }

  function curve(c, x, y, a, b, d, e, xx, yy, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x, y);
    c.bezierCurveTo(a, b, d, e, xx, yy);
    c.stroke();
  }

  function poly(c, points, fill, stroke, weight = 1) {
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let j = 1; j < points.length; j++) c.lineTo(points[j][0], points[j][1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = weight; c.stroke(); }
  }

  function oval(c, x, y, rx, ry, fill, stroke, weight = 1) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = weight; c.stroke(); }
  }

  function arc(c, x, y, rx, ry, a, b, stroke, weight) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, a, b);
    c.strokeStyle = stroke;
    c.lineWidth = weight;
    c.stroke();
  }

  function halo(c,x,y,r,inner,outer) {
    const gradient = c.createRadialGradient(x,y,0,x,y,r);
    gradient.addColorStop(0,inner);
    gradient.addColorStop(1,outer);
    c.fillStyle = gradient;
    c.fillRect(x-r,y-r,r*2,r*2);
  }

  function surface(w,h) {
    if(typeof OffscreenCanvas === 'function') return new OffscreenCanvas(w,h);
    if(typeof document !== 'undefined') {
      const canvas = document.createElement('canvas');
      canvas.width=w; canvas.height=h;
      return canvas;
    }
    return null;
  }

  // Bilinear interpolated contour crossings, with the saddle split determined by the centre.
  function contour(c, grid, nx, ny, gap, threshold) {
    const edgePairs = [[],[[0,3]],[[1,0]],[[1,3]],[[2,1]],null,[[2,0]],[[2,3]],
      [[3,2]],[[0,2]],null,[[1,2]],[[3,1]],[[0,1]],[[3,0]],[]];
    c.beginPath();
    for(let y=0; y<ny-1; y++) {
      for(let x=0; x<nx-1; x++) {
        const a = grid[y*nx+x], b = grid[y*nx+x+1];
        const d = grid[(y+1)*nx+x], e = grid[(y+1)*nx+x+1];
        const kind = (a>threshold?1:0)|(b>threshold?2:0)|(e>threshold?4:0)|(d>threshold?8:0);
        if(kind===0 || kind===15) continue;
        const centerAbove=(a+b+d+e)*.25>threshold;
        const pairs=edgePairs[kind] || ((kind===5)===centerAbove ? [[0,1],[2,3]] : [[0,3],[1,2]]);
        const vx=x*gap, vy=y*gap;
        const point=edge=>{
          if(edge===0) return [vx+gap*(threshold-a)/(b-a),vy];
          if(edge===1) return [vx+gap,vy+gap*(threshold-b)/(e-b)];
          if(edge===2) return [vx+gap*(threshold-d)/(e-d),vy+gap];
          return [vx,vy+gap*(threshold-a)/(d-a)];
        };
        for(const pair of pairs) {
          const p=point(pair[0]), q=point(pair[1]);
          c.moveTo(p[0],p[1]); c.lineTo(q[0],q[1]);
        }
      }
    }
    c.stroke();
  }

  function water(c,w,h,geo,rows,seed) {
    const rng=random(seed);
    const g=c.createLinearGradient(0,0,w*.6,h);
    g.addColorStop(0,'#173c49'); g.addColorStop(.5,'#164653'); g.addColorStop(1,'#0e313f');
    c.fillStyle=g; c.fillRect(0,0,w,h);
    const m=Math.min(w,h);
    const wells=[];
    for(let y=0;y<rows.length;y++) {
      for(let x=0;x<rows[y].length;x++) {
        if(rows[y][x]==='#'||'NESW'.includes(rows[y][x])) {
          wells.push({x:geo.left+(x+.5)*geo.cell,y:geo.top+(y+.5)*geo.cell,r:geo.cell*(.78+rng()*.4),value:.34});
        }
      }
    }
    for(let i=0;i<5;i++) wells.push({x:rng()*w,y:rng()*h,r:(.11+rng()*.2)*m,value:.35});
    const offset=rng()*TAU;
    const gap=Math.max(5,m/72);
    const nx=Math.ceil(w/gap)+1, ny=Math.ceil(h/gap)+1;
    const grid=new Float32Array(nx*ny);
    for(let j=0;j<ny;j++) {
      for(let i=0;i<nx;i++) {
        const x=i*gap, y=j*gap;
        const xx=x/m, yy=y/m;
        let depth=.12*Math.sin(xx*6.7+yy*2+offset)+.09*Math.cos(yy*8.1-xx*2.4+offset);
        depth+=.038*Math.sin(xx*17+yy*8)+.025*Math.cos(yy*24-xx*5)+.012*Math.sin(yy*41+xx*22);
        for(const well of wells) {
          const dx=(x-well.x)/well.r, dy=(y-well.y)/(well.r*.82);
          depth+=well.value*Math.exp(-(dx*dx+dy*dy));
        }
        grid[j*nx+i]=depth;
      }
    }
    for(const well of wells) halo(c,well.x,well.y,well.r*1.4,'rgba(49,142,137,.20)','rgba(49,142,137,0)');
    for(let level=-4;level<=17;level++) {
      const strong=level%4===0;
      c.lineWidth=strong?1.12:.66;
      c.strokeStyle=strong?'rgba(102,170,158,.31)':'rgba(103,167,158,.21)';
      contour(c,grid,nx,ny,gap,level*.042);
    }
    const shoreLight=c.createLinearGradient(0,0,w,h);
    shoreLight.addColorStop(0,'rgba(111,185,163,.08)');
    shoreLight.addColorStop(.6,'rgba(22,68,75,0)');
    shoreLight.addColorStop(1,'rgba(6,26,40,.13)');
    c.fillStyle=shoreLight;c.fillRect(0,0,w,h);
    for(let i=0;i<Math.round(w*h/125);i++) {
      const x=rng()*w,y=rng()*h;
      line(c,x,y,x+rng()*1.7+.35,y-.15,rng()>.47?'rgba(169,213,192,.14)':'rgba(4,26,37,.23)',.7);
    }
    for(let i=0;i<w*h/4700;i++){
      const x=rng()*w,y=rng()*h, span=2+rng()*4;
      curve(c,x,y,x+span*.3,y+.35,x+span*.55,y-.8,x+span,y-.9,'rgba(162,208,187,.25)',.65);
      if(i%4===0) line(c,x+2,y+1.6,x+span+3,y+1.5,'rgba(170,209,189,.19)',.5);
    }
  }

  function stone(c, x, y, size, facing) {
    c.save();c.translate(x,y);c.scale(size*facing,size);
    poly(c,[[-1,.3],[-.65,-.48],[.1,-.76],[.66,-.39],[1,.21],[.46,.53],[-.35,.57]],'#637d72','#2c5053',.09);
    poly(c,[[-1,.3],[-.65,-.48],[.1,-.76],[.22,-.21],[-.31,.09]],'#c4c19c');
    poly(c,[[.22,-.21],[.1,-.76],[.66,-.39],[1,.21],[.46,.53]],'#83998a');
    line(c,-.84,.38,-.35,.56,'#b8c8b3',.07);
    c.restore();
  }

  function spruce(c,x,y,height,pale) {
    const fill=pale?'#698969':'#486d61';
    line(c,x,y,x,y-height*.92,'#465d4c',height*.065);
    for(let i=0;i<3;i++) {
      const base=y-height*(.14+i*.2), wide=height*(.26-i*.048);
      poly(c,[[x,base-height*.45],[x+wide,base],[x+wide*.18,base-height*.045],[x,base+height*.025],[x-wide,base-height*.012]],fill);
      poly(c,[[x,base-height*.45],[x-wide,base-height*.012],[x-wide*.12,base-height*.065]],pale?'#a3ac80':'#7e9a76');
    }
  }

  function island(c,x,y,scale,seed,vegetation=true) {
    const rng=random(seed);
    c.save();c.translate(x,y);c.scale(scale,scale);
    const n=12+Math.floor(rng()*4), rim=[], rockFace=[];
    const r=29+rng()*3, flat=.56+rng()*.12;
    for(let i=0;i<n;i++) {
      const a=TAU*i/n, outline=.77+rng()*.30;
      rim.push([Math.cos(a)*r*outline,Math.sin(a)*r*flat*outline]);
    }
    for(const pt of rim)rockFace.push([pt[0]+1,pt[1]+4+rng()*3]);
    const surf=rim.map(p=>[p[0]*1.36,p[1]*1.5+6]);
    poly(c,surf,'rgba(73,151,143,.44)');
    poly(c,rim.map(p=>[p[0]*1.19,p[1]*1.26+5]),'#6ca79a');
    poly(c,rockFace,'#53756c','#264d51',.8);
    for(let i=0;i<n/2;i++) {
      const j=(i+1)%n,p=rim[i],q=rim[j];
      poly(c,[p,q,rockFace[j],rockFace[i]],i%3===0?'#768d78':'#526f65');
      if(i%2===0)line(c,p[0]+1,p[1]+2,rockFace[i][0],rockFace[i][1],'#9aa58b',.65);
    }
    poly(c,rim,'#adb290','#8da18b',1);
    const top=rim.map(p=>[p[0]*.82-2,p[1]*.83-1]);
    poly(c,top,vegetation?'#829b77':'#a6ae94');
    for(let i=0;i<8;i++) {
      const px=(rng()-.5)*r, py=(rng()-.5)*r*.55;
      if(i%3===0)stone(c,px,py,2.8+rng()*3,rng()>.5?1:-1);
      else line(c,px,py,px+2+rng()*3,py-.4,'rgba(67,93,76,.60)',.8);
    }
    if(vegetation) {
      const trees=[];
      for(let i=0,n=4+Math.floor(rng()*4);i<n;i++)
        trees.push({x:(rng()-.5)*r*1.3,y:(rng()-.55)*r*.56,h:7+rng()*11});
      trees.sort((a,b)=>a.y-b.y);
      for(const t of trees)spruce(c,t.x,t.y,t.h,t.y>0);
    }
    arc(c,1,5,r*1.16,r*flat*1.25,.15,1.48,'rgba(192,210,179,.85)',.83);
    arc(c,-3,6,r*1.32,r*flat*1.38,2.05,2.83,'rgba(170,201,175,.68)',.7);
    for(let i=0;i<3;i++) {
      const sx=(rng()>.5?1:-1)*(r*.76+rng()*r*.43),sy=(rng()-.25)*r*.65;
      oval(c,sx+.7,sy+1.5,3.7,1.55,'#78a89a');
      stone(c,sx,sy,1.7+rng()*1.8,rng()>.5?1:-1);
    }
    c.restore();
  }

  function compass(c,x,y,r) {
    c.save();c.translate(x,y);
    oval(c,0,0,r*.72,r*.72,null,'rgba(162,195,177,.36)',.72);
    for(let i=0;i<32;i++) {
      const a=i*TAU/32,d=i%4===0?.69:.78;
      line(c,Math.sin(a)*r*d,Math.cos(a)*r*d,Math.sin(a)*r*.83,Math.cos(a)*r*.83,'rgba(158,190,173,.43)',.6);
    }
    for(let i=0;i<4;i++) {
      c.save();c.rotate(i*Math.PI*.5);
      const len=i%2? .74:1;
      poly(c,[[0,-r*len],[r*.14,-r*.1],[0,0]],'#94ac9a');
      poly(c,[[0,-r*len],[0,0],[-r*.13,-r*.1]],'#375c63','#89a599',.5);
      c.restore();
    }
    oval(c,0,0,r*.075,r*.075,'#bec7a3');
    c.font='600 '+Math.max(8,r*.39)+'px monospace';c.textAlign='center';c.fillStyle='rgba(186,203,180,.8)';
    c.fillText('N',0,-r*1.18);
    c.restore();
  }

  function mapFurniture(c,w,h,geo,rows,seed) {
    const {left,top,cell,cols}=geo, gw=cols*cell,gh=geo.rows*cell;
    const margin=left;
    if(margin>cell*.72) {
      const r=Math.min(37,margin*.29);
      compass(c,w-margin*.48,h-r*1.72,r);
      // Small shoals beyond the playable survey grid frame the chart.
      island(c,-5,h*.24,Math.min(margin*.018,1.7),seed+109,true);
      island(c,w+13,h*.22,Math.min(margin*.012,1.4),seed+33,true);
      island(c,-10,h*.72,Math.min(margin*.012,1.1),seed+138,false);
    }
    const gx=left,gy=top;
    c.strokeStyle='rgba(162,202,190,.19)';c.lineWidth=.8;c.setLineDash([2,3]);
    c.beginPath();
    for(let x=1;x<cols;x++){c.moveTo(gx+cell*x,gy);c.lineTo(gx+cell*x,gy+gh);}
    for(let y=1;y<geo.rows;y++){c.moveTo(gx,gy+cell*y);c.lineTo(gx+gw,gy+cell*y);}
    c.stroke();c.setLineDash([]);
    c.strokeStyle='rgba(161,199,183,.44)'; c.lineWidth=.85;c.strokeRect(gx,gy,gw,gh);
    c.strokeStyle='rgba(161,199,183,.09)';c.strokeRect(gx-3,gy-3,gw+6,gh+6);
    const serif=Math.min(10,Math.max(8,cell*.17));
    c.font='500 '+serif+'px monospace';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#a1bab1';
    for(let x=0;x<cols;x++){
      c.fillText(String.fromCharCode(65+x),gx+(x+.5)*cell,gy-Math.min(12,top*.52));
      line(c,gx+x*cell,gy-2,gx+x*cell,gy+3,'#799d94',.82);
    }
    for(let y=0;y<geo.rows;y++){
      c.fillText(String(y+1),gx-Math.min(13,left*.52),gy+(y+.5)*cell);
      line(c,gx-2,gy+y*cell,gx+3,gy+y*cell,'#799d94',.82);
    }
    c.lineWidth=1.5;c.strokeStyle='#a8b79b';
    const arm=Math.max(5,cell*.13);
    for(const [px,py,dx,dy] of [[gx,gy,1,1],[gx+gw,gy,-1,1],[gx,gy+gh,1,-1],[gx+gw,gy+gh,-1,-1]]) {
      c.beginPath();c.moveTo(px+dx*arm,py);c.lineTo(px,py);c.lineTo(px,py+dy*arm);c.stroke();
    }
    rows.forEach((row,y)=>{
      for(let x=0;x<row.length;x++) {
        if(row[x]==='#') island(c,left+(x+.5)*cell,top+(y+.53)*cell,cell*.0102,seed+131*x+769*y,(x+y+seed)%4!==0);
      }
    });
  }

  function paintMap(c,w,h,geo,rows,seed) {
    c.save();water(c,w,h,geo,rows,seed); mapFurniture(c,w,h,geo,rows,seed);c.restore();
  }

  function getMap(c,w,h,geo,rows,seed) {
    const d=c.getTransform ? c.getTransform() : {a:1,b:0};
    const pixelRatio=Math.min(2,Math.max(1,Math.hypot(d.a,d.b)));
    const key=[w,h,pixelRatio,seed,rows.map(row=>row.replace(/[\/\\]/g,'m')).join('|')].join(':');
    if(background && key===background.key)return background.canvas;
    const canvas=surface(Math.max(1,Math.round(w*pixelRatio)),Math.max(1,Math.round(h*pixelRatio)));
    if(!canvas)return null;
    const context=canvas.getContext('2d');
    context.scale(pixelRatio,pixelRatio);
    paintMap(context,w,h,geo,rows,seed);
    background={key,canvas};
    return canvas;
  }

  function lighthouse(c,seed) {
    island(c,0,29,.85,seed+77,false);
    // Low keeper's house, lean-to, landing steps and the top deck of the tower.
    poly(c,[[2,22],[10,15],[25,19],[26,29],[16,33],[3,29]],'#d9bf91',ink,1.15);
    poly(c,[[16,23],[25,19],[26,29],[16,33]],'#93a69b',ink,.65);
    poly(c,[[0,22],[7,12],[20,14],[27,19],[16,24]],'#b45f4d',ink,1.05);
    line(c,7,12,16,23,'#eb9c75',.9);
    c.fillStyle='#425b5a';c.fillRect(7,24,3,4.7);
    c.fillStyle='#eee0b6';c.fillRect(7.4,24.3,2,1.6);
    const left=-7;
    poly(c,[[left,-2],[4,-2],[7.5,28],[5.3,30],[-7.8,30],[-10.8,27]],'#e4dec3',ink,1.45);
    poly(c,[[-8.7,11.3],[5.3,11],[6.2,18.5],[-9.6,19.1]],'#c5654e',ink,.55);
    poly(c,[[1.7,-2],[4,-2],[7.5,28],[4.2,30],[2.9,28]],'rgba(52,81,81,.31)');
    poly(c,[[-11.5,28],[-9,26],[6,26.5],[9,28.6],[8.3,31.1],[-8.9,31.8],[-11.8,30]],'#cab48c',ink,1);
    c.fillStyle='#426465';c.fillRect(-4,20.4,3.3,6);
    c.fillStyle='#fff0b4';c.fillRect(-3.5,21,1.1,2);
    poly(c,[[-10,-3.2],[-7,-5.2],[5,-5],[8,-3.2],[6.7,-1.2],[-9,-.7]],'#8b9e90',ink,1);
    c.fillStyle='#e9c66d';c.fillRect(-7.1,-13.4,11.5,8.1);
    c.fillStyle='#fff3b8';c.fillRect(-5.7,-12.2,3.5,6.3);
    for(const xx of [-7.2,-1.8,4.4])line(c,xx,-13.9,xx,-4.7,'#506467',1);
    poly(c,[[-10.4,-13.4],[-7,-16.3],[-2,-20.3],[2.4,-18.5],[7.6,-14],[6.4,-12.7],[-9.4,-12.2]],'#bd6954',ink,1.1);
    poly(c,[[-9.7,-13.4],[-2,-20.3],[-1.1,-16.6],[-2.1,-13.3]],'#eb9a72');
    line(c,-2,-20.3,-2,-25.4,ink,.95);
    poly(c,[[-1.8,-25], [4.6,-24], [1.4,-22.3],[-1.8,-22.8]],'#e8b269');
    for(let j=0;j<4;j++)line(c,-11+j*6.1,-4.7,-11+j*6.1,-.4,'#354f50',.65);
    line(c,-11.6,-4.8,7.7,-4.9,'#657e72',.9);
    arc(c,0,31,15,2.8,.2,2.8,'#acb08e',.7);
  }

  function mirror(c,face,fixed,lit) {
    oval(c,2.2,6.1,27,20.2,'rgba(5,28,39,.38)');
    arc(c,-.7,6.5,30.4,22.3,.42,2.78,'rgba(148,190,176,.48)',.75);
    const surround=fixed?'#657c78':'#ba9b68';
    const rim=fixed?'#80948b':'#e2c08b';
    oval(c,0,2.8,25,22.5,'#273e41','#19353c',1.35);
    oval(c,0,.2,24.5,21.8,surround,'#29464a',1.1);
    oval(c,0,-.5,20.6,18.3,fixed?'#425b5d':'#42666a','#1c414b',1.05);
    arc(c,0,-.5,23,20.5,3.43,5.14,rim,1.25);
    arc(c,0,-.5,20.1,17.7,.3,2.43,'#65817a',.75);
    for(let j=0;j<8;j++){
      const a=j*Math.PI*.25, rx=Math.cos(a), ry=Math.sin(a);
      if(j%2===0) {
        oval(c,rx*22.3,ry*19.5,1.35,1.2,ink);
        line(c,rx*22.3-.55,ry*19.5-.35,rx*22.3+.5,ry*19.5+.3,rim,.52);
      }else line(c,rx*20.9,ry*18.2,rx*23.4,ry*20.5,rim,.8);
    }
    c.save();
    c.rotate(face==='/'?-Math.PI/4:Math.PI/4);
    poly(c,[[-21,-3.3],[18,-3.3],[21,0],[20,4.5],[-19.4,4.6],[-22.1,1.7]],'#70918e',ink,1.4);
    const gl=c.createLinearGradient(-20,0,18,2);
    gl.addColorStop(0,fixed?'#aab8ae':'#c6d0b6');
    gl.addColorStop(.27,'#d7e6d3');gl.addColorStop(.48,fixed?'#9aaba7':'#8bbabe');gl.addColorStop(.72,'#e5eedc');gl.addColorStop(1,fixed?'#aab9ad':'#b1cebf');
    poly(c,[[-20.4,-4.2],[18.8,-4.3],[20.4,-2.4],[19.7,1.2],[-20.6,1.2]],gl,'#48666a',.8);
    line(c,-17,-3.65,16.4,-3.65,lit?'#fff4af':'#eaf5df',1.25);
    for(const xx of [-20.8,18.8]){
      poly(c,[[xx-1.3,-5.2],[xx+1.1,-5.2],[xx+1.8,2.4],[xx-1.4,2.8]],fixed?'#6f7c71':'#b49660','#3c514e',.65);
    }
    if(fixed){
      line(c,-2,-1.2,2,-1.2,'#6f817c',1);
      line(c,0,-2.7,0,.4,'#6f817c',.8);
    }
    c.restore();
  }

  function ship(c,lit,time) {
    c.save();c.rotate(-.21);
    const k='#203b43', cream='#d7d7ba';
    curve(c,-17,8,-27,12,-33,9,-40,12,'rgba(179,209,188,.63)',1.3);
    curve(c,-19,-5,-29,-8,-36,-6,-42,-9,'rgba(168,202,185,.43)',1);
    oval(c,1,4.6,28.5,12.4,'rgba(6,27,36,.42)');
    poly(c,[[-27,-9],[-15,-12],[9,-11],[20,-7],[31,-1],[24,6],[15,10],[-17,12],[-28,7]],'#b46250',k,1.5);
    poly(c,[[-28,-9],[-15,-13],[9,-12.8],[19.5,-9.4],[31,-2.1],[21,4.9],[13,7.4],[-18,8.4],[-28.8,4.4]],cream,k,1.05);
    poly(c,[[-25,-7.2],[-15,-10.2],[8,-10.5],[19,-6.9],[26.8,-2.1],[18.2,2.7],[10.1,4.4],[-17,5.5],[-25.5,2.5]],'#9caa95','#49656a',.72);
    poly(c,[[-23,-5.9],[-12.9,-7.5],[-12.3,3.9],[-22.8,2.8]],'#617f79',k,.75);
    for(let j=0;j<3;j++)line(c,-21+j*3.1,-4.4,-20.6+j*3.1,1.8,'#92a692',.65);
    poly(c,[[-10,-9],[3,-9.1],[8.9,-5.2],[8.9,3.2],[-10,4.8]],'#d8be99',k,.9);
    poly(c,[[-11,-10.2],[3.1,-10.8],[9.3,-7],[8.1,-1.6],[-11,-.3]],'#ce7759',k,.9);
    line(c,-9.6,-9.1,1.3,-9.6,'#efaa7c',.95);
    for(let xx=-7.8;xx<4;xx+=3.8){line(c,xx,1,xx+2.2,.9,'#304f57',1.65);}
    poly(c,[[-6.6,-10.1],[-3.8,-10.5],[-3,-14.4],[-6.4,-14.2]],'#73827b',k,.6);
    line(c,12,-4.4,11,-19,'#314a4e',1.2);
    line(c,6.4,-15,15.2,-15.4,'#6a8279',.8);
    line(c,11.2,-16.8,21.7,-3.4,'#778f82',.65);
    c.fillStyle=lit?'#ffe7a0':'#b8865e';c.fillRect(10.3,-19.6,1.8,1.7);
    for(const xx of [-20,-12,-4,5,11])oval(c,xx,8.3,.95,.7,'#38555a');
    line(c,-24.8,7.2,-17,8.7,'#eff0ce',.76);
    if(lit) halo(c,11,-18,9,'rgba(255,216,122,.45)','rgba(255,216,122,0)');
    c.restore();
  }

  function buoy(c,lit,phase) {
    arc(c,0,6,13,4.8,.3,2.85,'rgba(161,203,177,.55)',.85);
    oval(c,0,5,9.1,2.9,'#345c60',ink,.8);
    poly(c,[[-7,2],[-3.7,-2.8],[4.2,-2.8],[7.6,1.7],[6,4.5],[-5.9,5]],lit?'#deae5c':'#bf795c',ink,1);
    poly(c,[[-4.4,-2.1],[-2.6,-12.5],[2,-12.6],[4.4,-2.1]],'#d0c5a0',ink,.92);
    line(c,-3.5,-6.7,3.4,-6.7,'#a96651',1.7);
    poly(c,[[-3.4,-12.5],[-2.9,-16.1],[2,-16.1],[2.7,-12.5]],lit?'#ffe4a0':'#9caea3',ink,.75);
    poly(c,[[-4.2,-16],[0,-19.1],[3.6,-16]],lit?'#e8bd70':'#bd7e64',ink,.7);
    if(lit)halo(c,-.2,-14.1,10.5+phase*2,'rgba(255,209,106,.39)','rgba(255,209,106,0)');
  }

  function ray(c,points,g,extent,time,active) {
    if(!points || points.length<2)return;
    const mapped=points.map(p=>({x:g.left+(p.x+.5)*g.cell,y:g.top+(p.y+.5)*g.cell}));
    const lengths=[];
    let total=0;
    for(let i=1;i<mapped.length;i++) {
      const d=Math.hypot(mapped[i].x-mapped[i-1].x,mapped[i].y-mapped[i-1].y);
      lengths.push(d);total+=d;
    }
    const limit=Math.max(0,Math.min(1,extent))*total;
    function stroke(distance,width,color,dash) {
      c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';
      if(dash)c.setLineDash(dash);
      c.beginPath();
      let remain=distance;
      c.moveTo(mapped[0].x,mapped[0].y);
      for(let i=1;i<mapped.length && remain>0;i++) {
        const a=mapped[i-1],b=mapped[i],ratio=lengths[i-1]?Math.min(1,remain/lengths[i-1]):1;
        c.lineTo(a.x+(b.x-a.x)*ratio,a.y+(b.y-a.y)*ratio);
        remain-=lengths[i-1];
      }
      c.stroke();if(dash)c.setLineDash([]);
    }
    c.save();
    c.beginPath();c.rect(g.left-1,g.top-1,g.cell*g.cols+2,g.cell*g.rows+2);c.clip();
    const thick=Math.max(1,Math.min(1.5,g.cell/64));
    stroke(total,8.3*thick,'rgba(232,185,88,.07)');
    stroke(total,3.2*thick,'rgba(244,198,98,.30)');
    stroke(total,1.25*thick,'rgba(255,220,136,.89)');
    if(active) {
      stroke(limit,13*thick,'rgba(255,205,92,.16)');
      stroke(limit,5*thick,'rgba(255,214,108,.52)');
      stroke(limit,2.1*thick,'#ffedaf');
    } else {
      c.lineDashOffset=-time*11;
      stroke(total,1.75*thick,'rgba(255,239,177,.87)',[3,16]);
    }
    c.restore();
  }

  function marker(c,x,y,cell,hint,time) {
    const r=cell*.409;
    c.save();c.translate(x,y);
    const col=hint?'#ffe6a4':'#b1dbcb';
    c.strokeStyle=col;c.lineWidth=1.5;
    for(let i=0;i<4;i++){
      c.save();c.rotate(i*Math.PI*.5);
      c.beginPath();c.moveTo(-r,-r+cell*.1);c.lineTo(-r,-r);c.lineTo(-r+cell*.1,-r);c.stroke();
      c.restore();
    }
    if(hint) {
      const glow=.44+.18*Math.sin(time*3);
      arc(c,0,0,r*.91,r*.91,.02,TAU-.02,'rgba(255,221,133,'+glow+')',1.2);
    }
    c.restore();
  }

  function draw(c,s) {
    const {width:w,height:h,rows}=s;
    const g=layout(w,h,rows);
    const seed=hash(s.seed===undefined?rows.map(row=>row.replace(/[\/\\]/g,'m')).join('|'):s.seed);
    const t=s.reduced?0:(Number(s.time)||0), trace=s.trace||{};
    const lit=new Set((trace.litBuoys||[]).map(p=>p.x+','+p.y));
    const visited=new Set((trace.points||[]).map(p=>p.x+','+p.y));
    c.save();c.lineJoin='round';c.lineCap='round';
    const base=getMap(c,w,h,g,rows,seed);
    if(base)c.drawImage(base,0,0,w,h);
    else paintMap(c,w,h,g,rows,seed);
    ray(c,trace.points,g,s.launching?s.progress:1,t,!!s.launching);
    for(let y=0;y<rows.length;y++){
      for(let x=0;x<rows[y].length;x++){
        const v=rows[y][x];
        if(v==='.'||v==='#')continue;
        const px=g.left+(x+.5)*g.cell,py=g.top+(y+.5)*g.cell;
        const hot=visited.has(x+','+y);
        c.save();c.translate(px,py);c.scale(g.cell/77,g.cell/77);
        if(v==='/'||v==='\\'||v==='a'||v==='b')mirror(c,v==='a'?'/':v==='b'?'\\':v,v==='a'||v==='b',hot);
        else if(v==='o')buoy(c,lit.has(x+','+y),(1+Math.sin(t*2.3))*.5);
        else if(v==='T')ship(c,!!trace.hit,t);
        else if('NESW'.includes(v)){
          lighthouse(c,seed+23*x+313*y);
          halo(c,-1.3,-8.8,18,'rgba(255,210,110,.43)','rgba(255,210,110,0)');
          oval(c,-1.3,-9.1,1.9,2.15,'#fff3b2');
          const dir={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]}[v];
          // A tapered fan links the lantern glass to the surveyed centreline.
          const dx=dir[0],dy=dir[1];
          const beam=c.createLinearGradient(-1,-8,dx*35,dy*35);
          beam.addColorStop(0,'rgba(255,224,142,.61)');
          beam.addColorStop(1,'rgba(251,217,127,.03)');
          poly(c,[[-1-dy,-9+dx],[-1+dy,-9-dx],[dx*37+dy*3,dy*37-dx*3],[dx*37-dy*3,dy*37+dx*3]],beam);
        }
        c.restore();
        if(s.selected?.x===x&&s.selected?.y===y)marker(c,px,py,g.cell,false,t);
        if(s.hint?.x===x&&s.hint?.y===y)marker(c,px,py,g.cell,true,t);
      }
    }
    c.restore();
    return g;
  }

  globalThis.SisChart=Object.freeze({layout,draw});
})();
