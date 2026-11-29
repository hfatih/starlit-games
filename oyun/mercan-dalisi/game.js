window.makeGame = function (api) {
  const pearls = [[83,320],[211,250],[335,352],[486,282],[622,344],[126,173]].map(([x,y])=>({x,y,found:false}));
  let x=350, y=78, target=null, air=100, time=0, count=0, invincible=0, facing=1, done=false;
  const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
  const vents=[[206,411],[553,418]];
  function finish(won,message) {if(!done){done=true;api.end(won,message);}}
  function jelly(i) {return {x:360+230*Math.sin(time*.32+i*2.6),y:193+i*66+16*Math.sin(time*.9+i)};}
  function update(dt) {
    if(done)return;
    time+=dt; invincible=Math.max(0,invincible-dt);
    const k=api.keys;
    let dx=(k.has('d')||k.has('arrowright')?1:0)-(k.has('a')||k.has('arrowleft')?1:0);
    let dy=(k.has('s')||k.has('arrowdown')?1:0)-(k.has('w')||k.has('arrowup')?1:0);
    if(dx||dy)target=null;
    else if(target) {dx=target.x-x;dy=target.y-y;if(Math.hypot(dx,dy)<3){target=null;dx=dy=0;}}
    const dist=Math.hypot(dx,dy);
    if(dist){const speed=Math.min(149*dt,target?dist:Infinity);x=clamp(x+dx/dist*speed,17,703);y=clamp(y+dy/dist*speed,73,400);if(Math.abs(dx)>.12)facing=dx>0?1:-1;}
    air=clamp(air+(y<103?37:-6.2)*dt,0,100);
    if(air===0){finish(false,'Oksijen tükendi. Mavi yüzey çizgisine çıkarak tüpü doldurabilirsin.');return;}
    for(const p of pearls)if(!p.found && Math.hypot(x-p.x,y-p.y)<22){p.found=true;count++;api.score(count*100);}
    for(let i=0;i<2;i++){const j=jelly(i);if(invincible===0&&Math.hypot(x-j.x,y-j.y)<21){air=Math.max(0,air-13);invincible=1.7;}}
    if(count===pearls.length&&y<103)finish(true,'Altı inciyi yüzeye çıkardın!');
  }
  function draw(c) {
    const bg=c.createLinearGradient(0,0,0,450);bg.addColorStop(0,'#8cebd7');bg.addColorStop(.25,'#219faf');bg.addColorStop(.66,'#166079');bg.addColorStop(1,'#103d56');c.fillStyle=bg;c.fillRect(0,0,720,450);
    function line(x1,y1,x2,y2,color,w){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineWidth=w;c.strokeStyle=color;c.stroke();}
    function ellipse(px,py,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(px,py,rx,ry,0,0,Math.PI*2);c.fill();}
    function poly(pts,color){c.beginPath();pts.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.fillStyle=color;c.fill();}
    for(let i=0;i<8;i++){const px=i*114+Math.sin(time*.18+i)*14;poly([[px,0],[px+47,0],[px-85,400],[px-96,400]],'rgba(200,255,218,.055)');}
    for(let i=0;i<24;i++){const px=(i*113+time*(4+i%4))%750-15,py=117+(i*57)%237;ellipse(px,py,5,2,'#b1e9d375');poly([[px-4,py],[px-10,py-3],[px-10,py+3]],'#a5dfd36b');}
    c.beginPath();c.moveTo(0,425);for(let i=0;i<=720;i+=8)c.lineTo(i,391+13*Math.sin(i/68)+5*Math.cos(i/22));c.lineTo(720,450);c.lineTo(0,450);c.fillStyle='#234456';c.fill();
    function branch(px,py,angle,len,depth,col){const nx=px+Math.cos(angle)*len,ny=py+Math.sin(angle)*len;line(px,py,nx,ny,col,depth*1.35+1.2);if(depth>0){branch(nx,ny,angle-.44,len*.69,depth-1,col);branch(nx,ny,angle+.47,len*.70,depth-1,col);}}
    c.lineCap='round';for(let i=0;i<14;i++)branch(i*57-12,427+(i%3)*4,-1.59+.16*Math.sin(i),15+i%4*3,3,['#f77868','#fcab7e','#40aa9b'][i%3]);
    for(const [vx,vy] of vents)for(let i=0;i<7;i++){const z=(time*28+i*31)%177;const px=vx+Math.sin(z/14)*4; c.beginPath();c.arc(px,vy-z,1.7+i%3,0,6.29);c.strokeStyle='#c4fff67d';c.lineWidth=1;c.stroke();}
    for(const p of pearls){ellipse(p.x,p.y+11,19,7,'#163d55');ellipse(p.x,p.y+7,16,6,'#d68c8a');for(let j=-2;j<=2;j++)line(p.x+j*2,p.y+11,p.x+j*6,p.y+5,'#91596b',1);if(!p.found){c.shadowColor='#fff1ad';c.shadowBlur=12;ellipse(p.x,p.y,6.5,6.5,'#fff4c4');c.shadowBlur=0;ellipse(p.x-1.5,p.y-2,2.2,1.5,'white');}}
    for(let i=0;i<2;i++){const j=jelly(i);for(let s=-2;s<=2;s++){c.beginPath();c.moveTo(j.x+s*5,j.y);c.quadraticCurveTo(j.x+s*5+8*Math.sin(time*3+s),j.y+10,j.x+s*5,j.y+16+2*s);c.strokeStyle='#f8a3d0';c.lineWidth=2;c.stroke();}c.fillStyle='#f7b3cc';c.beginPath();c.ellipse(j.x,j.y,15,12,0,Math.PI,2*Math.PI);c.fill();ellipse(j.x-4,j.y-7,3,2,'#ffe0db');}
    if(target){c.strokeStyle='#c8fff78a';c.lineWidth=1;c.beginPath();c.arc(target.x,target.y,7,0,6.29);c.stroke();}
    c.save();c.translate(x,y);c.scale(facing,1);if(invincible>0)c.globalAlpha=.65+.35*Math.cos(time*16);
    line(-7,3,-17,0,'#29364b',6);line(-17,0,-24,-6,'#ffbf63',4);line(-6,4,-16,8,'#27344a',6);line(-16,8,-25,8,'#ffbf63',4);ellipse(-2,1,11,6,'#ef8754');ellipse(-5,-5,9,4,'#46677c');ellipse(8,-3,9,9,'#ffb968');ellipse(11,-4,6,5,'#204b67');ellipse(12,-6,2.3,1.4,'#a7eced');c.restore();
    c.setLineDash([8,7]);line(0,103,720,103,'#c5fff09c',1.2);c.setLineDash([]);c.fillStyle='#174f61';c.font='bold 12px system-ui';c.fillText('YÜZEY · OKSİJEN',14,93);
    c.fillStyle='#103e50e8';c.fillRect(0,0,720,44);c.font='bold 16px system-ui';c.fillStyle='#ecf8ed';c.fillText('İNCİ   '+count+' / 6',17,28);c.fillText('OKSİJEN',479,28);c.fillStyle='#315e67';c.fillRect(562,16,140,12);c.fillStyle=air<28?'#ff8e83':'#7be6c1';c.fillRect(562,16,140*air/100,12);
    if(count===6){c.textAlign='center';c.fillStyle='#fff2a2';c.fillText('YÜZEYE DÖN ↑',350,28);c.textAlign='left';}
  }
  const travel=(px,py)=>{target={x:clamp(px,17,703),y:clamp(py,73,400)};};
  return {update,draw,press:travel,move(px,py,down){if(down)travel(px,py);},key(){}};
};
