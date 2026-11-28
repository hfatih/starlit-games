(() => {
  'use strict';

  const duration = 60;
  const impactDepth = 0.865;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const interpolate = (a, b, t) => a + (b - a) * t;

  function polygon(ctx, color, points) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.closePath();
    ctx.fill();
  }

  function line(ctx, color, width, x1, y1, x2, y2) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function lamp(ctx, x, y, radius, color, halo) {
    if (halo && radius > 1) {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 4);
      glow.addColorStop(0, halo);
      glow.addColorStop(1, 'rgba(255,150,110,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(x - radius * 4, y - radius * 4, radius * 8, radius * 8);
    }
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // The same projection drives the rails, objects and vehicle contact point.
  function project(scene, lane, depth) {
    const scale = 0.022 + 0.978 * Math.pow(Math.max(0, depth), 2.04);
    return {
      x: interpolate(scene.vx, scene.base, scale) + lane * scene.spacing * scale,
      y: scene.horizon + scene.runway * scale,
      scale
    };
  }

  function strip(ctx, scene, a, b, start, end, color) {
    const nearLeft = project(scene, a, end);
    const nearRight = project(scene, b, end);
    const farLeft = project(scene, a, start);
    const farRight = project(scene, b, start);
    polygon(ctx, color, [farLeft.x, farLeft.y, farRight.x, farRight.y, nearRight.x, nearRight.y, nearLeft.x, nearLeft.y]);
  }

  function drawRails(ctx, scene, phase) {
    strip(ctx, scene, -1.61, 1.61, 0, 1.13, '#242033');
    for (const sign of [-1, 1]) {
      strip(ctx, scene, sign * 1.64, sign * 1.7, 0, 1.13, '#40354b');
      strip(ctx, scene, sign * 1.62, sign * 1.64, 0, 1.13, '#f3ab76');
    }

    for (let i = 0; i < 39; i++) {
      const d = (i + phase) / 36;
      strip(ctx, scene, -1.57, 1.57, d, d + .007, i % 2 ? '#4a3948' : '#544051');
      if (i % 3 === 0) {
        for (const sign of [-1, 1]) strip(ctx, scene, sign * 1.625, sign * 1.69, d, d + .014, '#ffd291');
      }
    }
    for (let lane = -1; lane <= 1; lane++) {
      for (const side of [-1, 1]) {
        const x = lane + side * .27;
        strip(ctx, scene, x - .034, x + .034, 0, 1.13, '#171525');
        strip(ctx, scene, x - .014, x + .019, 0, 1.13, lane === 0 ? '#e6a181' : '#bf8394');
        strip(ctx, scene, x + .019, x + .035, 0, 1.13, '#704e68');
      }
    }
  }

  function drawSignal(ctx, scene, side, depth) {
    const p = project(scene, side * 1.72, depth);
    const scale = p.scale * Math.min(scene.spacing / 110, 1.5);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(scale * side, scale);
    polygon(ctx, '#292039', [-5,1,4,1,3,-95,-3,-95]);
    ctx.fillStyle = '#916482';
    ctx.fillRect(2, -95, 2, 94);
    line(ctx, '#30213e', 3, 0, -91, -14, -106);
    line(ctx, '#72516f', 3, -14, -106, -36, -106);
    polygon(ctx, '#3b2846', [-42,-107,-33,-110,-29,-106,-27,-101,-44,-101]);
    line(ctx, '#ffcf8e', 3, -43,-101,-28,-101);
    lamp(ctx, -35,-100,2.5,'#ffdfa0','rgba(255,176,84,.57)');
    ctx.restore();
  }

  function drawBarrier(ctx, x, y, unit) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(unit, unit);
    ctx.fillStyle = 'rgba(13,10,25,.55)';
    ctx.fillRect(-40, -1, 80, 4);
    for (const dx of [-28, 28]) {
      ctx.fillStyle = '#251c32';
      ctx.fillRect(dx - 3,-31,7,32);
      ctx.fillStyle = '#cf745e';
      ctx.fillRect(dx,-28,2,24);
      lamp(ctx,dx,-28,4.8,'#ff704d','rgba(255,81,45,.8)');
    }
    ctx.fillStyle = '#3a2135';
    ctx.fillRect(-37,-23,74,17);
    ctx.fillStyle = '#ff8a54';
    ctx.fillRect(-36,-22,72,12);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-36,-22,72,12);
    ctx.clip();
    for (let dx = -46; dx < 38; dx += 18) polygon(ctx,'#ffe0a9',[dx,-10,dx+9,-22,dx+16,-22,dx+7,-10]);
    ctx.restore();
    ctx.restore();
  }

  function drawCell(ctx, x, y, unit, time) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(unit, unit);
    ctx.fillStyle = 'rgba(22,19,38,.5)';
    ctx.beginPath();
    ctx.ellipse(0,0,14,3,0,0,Math.PI*2);
    ctx.fill();
    ctx.translate(0,-19 + 2 * Math.sin(time*3+x*.02));
    const glow = ctx.createRadialGradient(0,0,1,0,0,26);
    glow.addColorStop(0,'rgba(91,255,218,.8)');
    glow.addColorStop(1,'rgba(54,248,210,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-26,-26,52,52);
    polygon(ctx,'#9cffe2',[0,-16,12,-1,0,16,-12,-1]);
    polygon(ctx,'#2fa99e',[0,-12,8,-1,0,11,-8,-1]);
    polygon(ctx,'#f4ffe3',[3,-9,-5,2,0,2,-2,9,6,-3,1,-3]);
    ctx.restore();
  }

  function drawStation(ctx, scene, depth) {
    const a = project(scene,-1.56,depth);
    const b = project(scene,1.56,depth);
    const height = a.scale * Math.min(scene.spacing * .9, 180);
    const top = a.y - height;
    ctx.fillStyle = '#38263d';
    ctx.fillRect(a.x,top,Math.max(1,height*.04),height);
    ctx.fillRect(b.x-height*.04,top,Math.max(1,height*.04),height);
    ctx.fillRect(a.x,top,b.x-a.x,Math.max(1,height*.12));
    line(ctx,'#ffbd80',Math.max(.6,height*.016),a.x,top,b.x,top);
    if (height > 16) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffdaa0';
      ctx.font = 'bold '+Math.max(4,height*.095)+'px monospace';
      ctx.fillText('SON DURAK', (a.x+b.x)/2,top+height*.099);
      ctx.restore();
    }
  }

  // Rear view of an original enamel-bodied electric tram, drawn in local units.
  function drawTram(ctx, x, y, scale, lean, time, moving) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(12,9,23,.54)';
    ctx.beginPath();
    ctx.ellipse(0,1,54,8,0,0,Math.PI*2);
    ctx.fill();
    ctx.rotate(lean * -.035);
    ctx.translate(0, moving ? Math.sin(time * 22) * .5 : 0);
    // Running gear and metal underframe.
    for (const dx of [-33, 33]) {
      ctx.fillStyle = '#141321';
      ctx.fillRect(dx-5,-16,11,15);
      ctx.fillStyle = '#66556a';
      ctx.fillRect(dx-6,-4,13,3);
    }
    polygon(ctx,'#38263d',[-44,-28,44,-28,40,-9,32,-5,-32,-5,-40,-9]);
    line(ctx,'#ba8889',2,-36,-8,36,-8);
    polygon(ctx,'#582b46',[-44,-90,-37,-109,36,-109,45,-87,43,-19,-43,-19]);
    // Pantograph on a ribbed roof, with sunlight caught on its upper edge.
    polygon(ctx,'#5f3c47',[-44,-89,-35,-110,35,-110,43,-90,37,-85,-37,-85]);
    polygon(ctx,'#c49182',[-42,-92,-34,-110,34,-110,41,-92]);
    for (let i=-28;i<=28;i+=8) line(ctx,'#9b6f78',1.5,i,-108,i*1.17,-94);
    line(ctx,'#e9be98',2,-34,-110,34,-110);
    line(ctx,'#342237',3,-15,-108,12,-125);
    line(ctx,'#3d263e',3,12,-125,-10,-135);
    line(ctx,'#e7b18d',1.2,-14,-109,12,-125);
    line(ctx,'#211b30',3,-20,-135,1,-135);
    // Rear face rises above the copper-colored side panels.
    polygon(ctx,'#832f47',[-44,-91,-40,-96,39,-96,44,-91,42,-20,36,-14,-35,-14,-42,-21]);
    polygon(ctx,'#d95245',[-40,-89,-36,-93,35,-93,40,-89,38,-25,33,-20,-33,-20,-38,-25]);
    polygon(ctx,'#ff8258',[-40,-89,-36,-93,12,-93,5,-88,-37,-85,-37,-27,-40,-27]);
    polygon(ctx,'#ffe0a0',[-42,-87,-38,-92,38,-92,42,-87,41,-81,-41,-81]);
    ctx.fillStyle = '#73434b';
    ctx.fillRect(-17,-89,34,7);
    ctx.fillStyle = '#ffce83';
    ctx.fillRect(-14,-87,28,3);
    ctx.fillStyle = '#492a41';
    ctx.fillRect(-35,-78,70,38);
    const glass = ctx.createLinearGradient(0,-78,0,-39);
    glass.addColorStop(0,'#304252');
    glass.addColorStop(.58,'#527070');
    glass.addColorStop(1,'#e7ac7e');
    for (const dx of [-32,-9,14]) {
      ctx.fillStyle = glass;
      ctx.fillRect(dx,-75,18,30);
      polygon(ctx,'#87a7a0',[dx,-75,dx+6,-75,dx,-62]);
      ctx.fillStyle = '#314457';
      ctx.fillRect(dx,-55,18,1);
      ctx.fillStyle = '#ffd290';
      ctx.fillRect(dx,-76,18,2);
    }
    ctx.fillStyle = '#ffd4a1';
    ctx.fillRect(-39,-40,77,4);
    ctx.fillStyle = '#a83b43';
    ctx.fillRect(-38,-25,76,5);
    ctx.fillStyle = '#602c41';
    ctx.fillRect(-45,-19,90,5);
    line(ctx,'#e8a58d',1.5,-44,-19,44,-19);
    lamp(ctx,-29,-29,3.3,'#ffcf93','rgba(255,85,55,.75)');
    lamp(ctx,29,-29,3.3,'#ffcf93','rgba(255,85,55,.75)');
    polygon(ctx,'#ffcf88',[0,-35,5,-30,0,-25,-5,-30]);
    line(ctx,'#5d3446',1.8,-2,-30,2,-30);
    ctx.restore();
  }

  function drawScenery(g, w, h, horizon, home) {
    g.save();
    const unit = Math.min(h / 420, w / 380);
    const W = w / unit;
    const H = h / unit;
    const Y = horizon / unit;
    g.scale(unit, unit);
    let seed = 430611;
    const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    function rect(x, y, rw, rh, color) {
      g.fillStyle = color;
      g.fillRect(x, y, rw, rh);
    }
    function shape(points, color, fill = true, thickness = 1) {
      g.beginPath();
      for (let i = 0; i < points.length; i += 2) {
        if (i === 0) g.moveTo(points[i], points[i + 1]);
        else g.lineTo(points[i], points[i + 1]);
      }
      if (fill) {
        g.fillStyle = color;
        g.closePath();
        g.fill();
      } else {
        g.strokeStyle = color;
        g.lineWidth = thickness;
        g.stroke();
      }
    }
    function circle(x, y, radius, color) {
      g.fillStyle = color;
      g.beginPath();
      g.arc(x, y, radius, 0, Math.PI * 2);
      g.fill();
    }
    function haze(x, y, radius, color) {
      const glow = g.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, color);
      glow.addColorStop(1, 'rgba(150,90,160,0)');
      rect(x-radius,y-radius,radius*2,radius*2,glow);
    }
    const sky = g.createLinearGradient(0, 0, 0, Y + 3);
    sky.addColorStop(0, '#14142e');
    sky.addColorStop(.36, '#2e2653');
    sky.addColorStop(.68, '#5e3f73');
    sky.addColorStop(.88, '#aa627f');
    sky.addColorStop(1, '#f39486');
    rect(0, 0, W, Y + 1, sky);
    const moonX = W * (home ? .78 : .73);
    const moonY = Y * .45;
    const moonR = Math.min(42, Y * .205);
    haze(moonX, moonY, moonR * 2.9, 'rgba(255,167,119,.24)');
    for (let i = 0; i < W * Y / 750; i++) {
      const x = rand() * W;
      const y = 3 + rand() * Y * .81;
      const size = rand() > .91 ? 1.75 : .9;
      const shade = rand() > .68 ? '#ffddd0' : '#a7aacc';
      g.globalAlpha = (.2 + rand() * .65) * (1 - .6 * y / Y);
      rect(Math.round(x), Math.round(y), size, size, shade);
      if (i % 47 === 0) {
        rect(x - 2, y + .25, 5, .85, shade);
        rect(x + .25, y - 2, .85, 5, shade);
      }
    }
    g.globalAlpha = 1;
    const moon = g.createLinearGradient(0,moonY-moonR,0,moonY+moonR);
    moon.addColorStop(0, '#ffe8ad');
    moon.addColorStop(.52, '#ffc387');
    moon.addColorStop(1, '#f68b8e');
    // Each band follows the arc of the setting moon.
    for (let y = -moonR; y < moonR; y += .8) {
      const band = (y + moonR) / (2 * moonR);
      if (band > .53 && (y + moonR) % (4 + band * 2) < (band - .49) * 6.5) continue;
      const radiusAtY = Math.sqrt(Math.max(0, moonR * moonR - y * y));
      rect(moonX - radiusAtY, moonY + y, radiusAtY * 2, .98, moon);
    }
    // Distant horizontal clouds catch the last orange light.
    for (let i = 0; i < Math.max(9, W / 55); i++) {
      const x = rand() * W;
      const y = Y * (.51 + rand() * .36);
      const n = 10 + rand() * 50;
      g.globalAlpha = .2 + rand() * .18;
      shape([x,y,x+n*.28,y-1.3,x+n*.4,y-3,x+n*.68,y-2.5,x+n*.78,y-.7,x+n,y], '#ffc0a4');
      rect(x+n*.16,y+1.8,n*.6,.8,'#f9b69c');
    }
    g.globalAlpha = 1;
    function ridge(color, amplitude, offset, steps, phase) {
      const points = [-4,Y+2];
      for (let x = -4; x < W + steps; x += steps) {
        const wave = .5 + .22 * Math.sin(x*.014+phase) + .28*Math.sin(x*.007+phase*3);
        points.push(x,Y-offset-amplitude*wave-rand()*3);
      }
      points.push(W+steps,Y+2);
      shape(points,color);
    }
    ridge('#82567a', 21, 11, 11, 3);
    ridge('#5b456c', 17, 4, 7, 1);
    const palette = ['#483e60','#4b405d','#52435f','#443c58'];
    for (let x=-5; x<W; ) {
      const bw = 3 + rand()*8;
      const bh = 7 + rand()*15 + 7*Math.sin(x*.016+1);
      rect(x,Y-bh,bw,bh+2,palette[Math.floor(rand()*palette.length)]);
      if (bw>8) rect(x+2,Y-bh-2,bw-4,2,'#514360');
      x += bw + rand()*1.7;
    }
    const water = g.createLinearGradient(0,Y,0,H);
    water.addColorStop(0,'#665273');
    water.addColorStop(.14,'#443c61');
    water.addColorStop(.49,'#242743');
    water.addColorStop(1,'#10172d');
    rect(0,Y,W,H-Y,water);
    const reflections = ['#edad97','#eda787','#98bbbe','#c88d9d','#878ab0'];
    for (let i=0; i<Math.floor(W/5); i++) {
      const x = rand()*W;
      const color = reflections[Math.floor(rand()*reflections.length)];
      const count = 2+Math.floor(rand()*8);
      for (let j=0;j<count;j++) {
        const distance=j*j*.19 + j*1.1;
        const length=.5+rand()*(2+j*.65);
        g.globalAlpha = (.24+rand()*.34)*(1-j/(count+1));
        rect(x+(rand()-.5)*(j+2),Y+2+distance,length,1+j*.04,color);
      }
    }
    for (let i=0;i<W/2;i++) {
      const d=rand()**1.65;
      g.globalAlpha=.12+rand()*.2;
      rect(rand()*W,Y+d*(H-Y),2+d*19+rand()*8,.65+d*.55,'#9298bc');
    }
    g.globalAlpha=1;
    // Rooflines, chimneys, apartment windows and the waterfront promenade.
    for (let x=-7; x<W; ) {
      const bw = 7 + rand()*13;
      const bh = 4 + rand()*11;
      const top = Y-bh;
      const shade = ['#2e304b','#34334d','#39364f'][Math.floor(rand()*3)];
      rect(x,top,bw,bh,shade);
      if (rand()>.5) shape([x-1,top,x+bw*.48,top-3,x+bw+1,top],shade);
      if (bw>17) rect(x+2,top-4,2,4,shade);
      for(let wy=top+2;wy<Y-1;wy+=3.6)
        for(let wx=x+2;wx<x+bw-1;wx+=3.5)
          if(rand()>.48) rect(wx,wy,1.1,1.4,rand()>.23?'#d5a18d':'#83a9ad');
      x += bw+.75;
    }
    const mosqueX = W * (home ? .57 : .28);
    function mosque(cx, base, s) {
      g.save();
      g.translate(cx,base);
      g.scale(s,s);
      const dark='#32324c', rim='#ac7785';
      function dome(x,y,r) {
        g.fillStyle=dark;
        g.beginPath();g.arc(x,y,r,Math.PI,Math.PI*2);g.fill();
        rect(x-r,y,r*2,6,dark);
        rect(x-.65,y-r-3,1.2,3,rim);
      }
      rect(-25,-9,50,10,dark);
      dome(-13,-9,8);dome(13,-9,8);dome(0,-15,14);
      for(const tx of [-24,24]) {
        rect(tx-1.3,-34,2.6,36,dark);
        rect(tx-2.4,-25,4.8,1.8,rim);
        shape([tx-2,-34,tx,-44,tx+2,-34],dark);
      }
      for(let j=-9;j<=9;j+=4.5) rect(j,-9,1.3,3,'#d8aa88');
      g.restore();
    }
    mosque(mosqueX,Y-1,.87);
    const towerX=W*(home?.91:.09);
    rect(towerX-5,Y-27,10,28,'#30334d');
    rect(towerX-7,Y-30,14,3,'#44405a');
    rect(towerX-5,Y-35,10,5,'#30334d');
    shape([towerX-7,Y-35,towerX,Y-49,towerX+7,Y-35],'#30334d');
    rect(towerX-.45,Y-51,.9,3,'#d29b96');
    for(let i=-3;i<=3;i+=3) rect(towerX+i,Y-33,1.3,2.2,'#ffcc98');
    rect(0,Y-1,W,2,'#39364f');
    for(let x=1;x<W;x+=4+rand()*8) rect(x,Y-1,1+rand()*2.8,.9,'#ecc2a6');
    // Two illuminated pylons and suspended cables span the water.
    const span = Math.min(W * .37, 252);
    const a = W * (home ? .69 : .60);
    const b = a + span;
    const deck = Y - 6;
    const rise = Math.min(54, Y*.28);
    const farA = a - span*.64;
    const farB = b + span*.64;
    function cable(x1,x2,top1,top2,sag) {
      const line=[];
      for (let i=0; i<=64; i++) {
        const t=i/64, x=x1+(x2-x1)*t;
        const y=top1*(1-t)+top2*t+4*sag*t*(1-t);
        line.push(x,y);
        if(i%4===0) {
          rect(x,y,.63,Math.max(0,deck-y),'#a88298');
          rect(x-.5,y-1,1.45,1.25,'#ffcea5');
        }
      }
      shape(line,'#d09ca2',false,1.05);
    }
    cable(farA,a,deck-2,deck-rise,rise*.23);
    cable(a,b,deck-rise,deck-rise,rise*.77);
    cable(b,farB,deck-rise,deck-2,rise*.23);
    for(const px of [a,b]){
      shape([px-4,deck+6,px-2,deck-rise-3,px+2,deck-rise-3,px+4,deck+6], '#3b3857');
      rect(px-2,deck-rise,1, rise+1,'#c1a1a3');
      rect(px-2.5,deck-rise-3,5,2,'#eabcd0');
      circle(px,deck-rise-5,1.15,'#ffad81');
    }
    rect(farA,deck,farB-farA,2.8,'#3f3954');
    rect(farA,deck,farB-farA,.8,'#efb59e');
    for(let x=farA;x<farB;x+=9) rect(x,deck-.65,1.65,.9,'#ffd5a2');
    g.restore();
  }

  class RayGame {
    constructor(canvas, onState = () => {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.onState = onState;
      this.scenery = null;
      this.frame = this.frame.bind(this);
      this.motionReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      this.home();
      this.previousTime = null;
      requestAnimationFrame(this.frame);
    }

    reset(status) {
      this.status = status;
      this.elapsed = 0;
      this.cells = 0;
      this.lane = 0;
      this.visualLane = 0;
      this.rows = [];
      this.rowIndex = 0;
      this.spawnIn = .2;
      this.distance = 0;
      this.spark = 0;
      this.sceneryKey = '';
      this.lastEmission = '';
      this.emit();
    }

    home() { this.reset('home'); }
    start() { this.reset('playing'); }
    pause() {
      if (this.status !== 'playing') return;
      this.status = 'paused';
      this.emit();
    }
    resume() {
      if (this.status !== 'paused') return;
      this.status = 'playing';
      this.previousTime = null;
      this.emit();
    }
    move(dir) {
      if (this.status !== 'playing' || !Number.isFinite(dir)) return;
      this.lane = clamp(this.lane + Math.sign(dir), -1, 1);
      this.emit();
    }
    emit() {
      const score = Math.floor(this.elapsed * 10) + this.cells * 100;
      const seconds = Math.ceil(duration - this.elapsed);
      const stamp = [this.status, score, this.cells, this.lane, seconds].join('/');
      if (this.lastEmission === stamp) return;
      this.lastEmission = stamp;
      this.onState({status:this.status, score, cells:this.cells, progress:this.elapsed/duration, seconds, lane:this.lane});
    }
    spawn() {
      const index = this.rowIndex++;
      const safeSequence = [0,-1,0,1,1,0,-1,0,1,0,-1,-1,0,1,0];
      const safe = safeSequence[index % safeSequence.length];
      const others = [-1,0,1].filter(lane => lane !== safe);
      const blocked = this.elapsed > 19 && index % 3 !== 0 ? others : [others[index % 2]];
      this.rows.push({depth:0, safe, blocked, resolved:false, collected:false});
    }
    tick(dt) {
      this.elapsed = Math.min(duration, this.elapsed + dt);
      const speed = .32 + .13 * this.elapsed / duration;
      this.distance += speed * dt;
      this.spark = Math.max(0,this.spark-dt);
      this.visualLane += (this.lane - this.visualLane) * (1-Math.exp(-dt*16));
      this.spawnIn -= dt;
      if (this.spawnIn <= 0 && this.elapsed < duration-3.2) {
        this.spawn();
        this.spawnIn += 1.55 - this.elapsed / duration * .42;
      }
      for (const row of this.rows) {
        row.depth += speed * dt;
        if (row.resolved || row.depth < impactDepth) continue;
        row.resolved = true;
        if (row.blocked.includes(this.lane)) {
          this.status = 'lost';
          break;
        }
        if (this.lane === row.safe) {
          row.collected = true;
          this.cells++;
          this.spark = .32;
        }
      }
      this.rows = this.rows.filter(row => row.depth < 1.15);
      if (this.status === 'playing' && this.elapsed >= duration) this.status = 'won';
      this.emit();
    }
    frame(now) {
      const dt = this.previousTime === null ? 0 : Math.min(.08, (now - this.previousTime) / 1000);
      this.previousTime = now;
      if (this.status === 'playing') this.tick(dt);
      this.paint(now / 1000);
      requestAnimationFrame(this.frame);
    }
    paint(clock) {
      const canvas = this.canvas;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(2,window.devicePixelRatio || 1);
      const pixelW = Math.round(w * dpr);
      const pixelH = Math.round(h * dpr);
      if (canvas.width !== pixelW || canvas.height !== pixelH) {
        canvas.width = pixelW;
        canvas.height = pixelH;
      }
      const ctx = this.ctx;
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const home = this.status === 'home';
      const time = home ? (this.motionReduced ? 0 : clock * .48) : this.elapsed;
      const horizon = h * (home ? .49 : .43);
      const scene = {vx:w*(home ? .7 : .5), base:w*(home ? .72 : .5), horizon,
        runway:h*1.015-horizon, spacing:Math.min(w*.32,h*.65)};
      const key = [pixelW,pixelH,home,dpr].join('/');
      if (key !== this.sceneryKey) {
        this.sceneryKey = key;
        if (!this.scenery) this.scenery = canvas.ownerDocument.createElement('canvas');
        this.scenery.width = pixelW;
        this.scenery.height = pixelH;
        const background = this.scenery.getContext('2d');
        background.setTransform(dpr,0,0,dpr,0,0);
        drawScenery(background,w,h,horizon,home);
      }
      ctx.drawImage(this.scenery,0,0,w,h);
      const glide = home ? time * .075 : this.distance;
      drawRails(ctx, scene, (glide * 36) % 1);
      const playerDepth = home ? .96 : .94;
      const items = [];
      for (let i=0;i<5;i++) {
        const depth = ((i/5 + glide*.42) % 1) * 1.065;
        for (const side of [-1,1]) items.push({depth, draw:() => drawSignal(ctx,scene,side,depth)});
      }
      const rows = home ? [
        {safe:-1,blocked:[1],depth:.37}, {safe:1,blocked:[],depth:.61}
      ] : this.rows;
      for (const row of rows) {
        items.push({depth:row.depth, draw:() => {
          for (const lane of row.blocked) {
            const point = project(scene,lane,row.depth);
            drawBarrier(ctx,point.x,point.y,point.scale*scene.spacing*.0098);
          }
          if (!row.collected) {
            const point = project(scene,row.safe,row.depth);
            drawCell(ctx,point.x,point.y,point.scale*scene.spacing*.011,time);
          }
        }});
      }
      if (!home && this.elapsed > duration-4) {
        const depth = .12 + .86 * (this.elapsed-duration+4)/4;
        items.push({depth,draw:() => drawStation(ctx,scene,depth)});
      }
      items.push({depth:playerDepth, draw:() => {
        const p = project(scene,this.visualLane,playerDepth);
        const size = Math.min(scene.spacing*(home ? .0092 : .0078),h*(home ? .00365 : .00275));
        drawTram(ctx,p.x,p.y,size,this.lane-this.visualLane,time,this.status==='playing');
        if (this.spark > 0) {
          for (let i=0;i<8;i++) {
            const angle = i*Math.PI/4;
            const radius = (1-this.spark/.32)*38+36;
            lamp(ctx,p.x+Math.cos(angle)*radius*size,p.y+(-42+Math.sin(angle)*radius)*size,Math.max(.8,this.spark*10*size),'#a7ffe4');
          }
        }
      }});
      items.sort((a,b) => a.depth - b.depth).forEach(item => item.draw());
    }
  }

  window.RayGame = RayGame;
})();
