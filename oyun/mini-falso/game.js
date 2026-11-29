window.makeGame=function(api){
  const targets=[[215,119],[495,109],[353,147],[180,154],[536,142]];
  const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
  let goals=0,miss=0,aim={x:341,y:130},t=0,shot=null,delay=0,note='Hedef halkasına nişan al',ended=false;
  const wallX=()=>360+(targets[Math.min(goals,4)][0]-360)*.5;
  function kick(bend){
    if(shot||delay>0||ended)return;
    shot={x:aim.x,y:aim.y,bend,p:0,blocked:false};note='Top havada';
  }
  function pos(s,p){return {x:360+(s.x-360)*p+s.bend*Math.sin(Math.PI*p),y:342+(s.y-342)*p-37*Math.sin(Math.PI*p)};}
  function update(dt){
    if(ended)return;
    t+=dt;
    if(delay>0){delay=Math.max(0,delay-dt);if(!delay&&(goals===5||miss===4)){ended=true;api.end(goals===5,goals+' hedefi buldun.');}return;}
    if(!shot) {
      const k=api.keys;aim.x=clamp(aim.x+(Number(k.has('arrowright'))-Number(k.has('arrowleft')))*190*dt,122,600);aim.y=clamp(aim.y+(Number(k.has('arrowdown'))-Number(k.has('arrowup')))*105*dt,83,174);
      return;
    }
    const s=shot,prior=s.p;s.p+=dt*1.08;
    if(prior<.5&&s.p>=.5)s.blocked=Math.abs(pos(s,.5).x-wallX())<42;
    if(s.blocked||s.p>=1){
      const [tx,ty]=targets[goals];
      const hit=!s.blocked&&Math.hypot(s.x-tx,s.y-ty)<24;
      if(hit){goals++;api.score(goals*120);note='Hedef tam isabet!';}
      else{miss++;note=s.blocked?'Baraj kesti. Bir yandan falso ver.':'Halkayı daha yakından hedefle.';}
      shot=null;delay=.8;
    }
  }
  function draw(c){
    const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
    const ball=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();};
    const line=(x,y,X,Y,col,n=2)=>{c.strokeStyle=col;c.lineWidth=n;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();};
    const label=(s,x,y,size,col)=>{c.fillStyle=col;c.font='bold '+size+'px system-ui';c.fillText(s,x,y);};
    const bg=c.createLinearGradient(0,0,0,270);bg.addColorStop(0,'#122947');bg.addColorStop(1,'#357272');c.fillStyle=bg;c.fillRect(0,0,720,450);
    for(let r=0;r<3;r++){rect(0,49+r*18,720,12,'#293d5a');for(let i=0;i<43;i++)ball((i*17+r*9)%720,54+r*18,2.4,['#dc8275','#77b9bb','#f0c878'][(i+r)%3]);}
    rect(0,126,720,240,'#2c916a');
    for(let i=0;i<6;i++)rect(0,130+i*i*5,720,7+i*2,i%2?'#319b70':'#328b67');
    line(0,318,720,318,'#c9e2b7',2);line(150,319,204,228,'#c9e2b7');line(204,228,525,228,'#c9e2b7');line(525,228,579,319,'#c9e2b7');
    rect(109,73,503,116,'#214d5f');
    for(let x=112;x<=612;x+=20)line(x,75,x,190,'#719697',1);
    for(let y=75;y<=190;y+=15)line(110,y,612,y,'#719697',1);
    line(110,192,110,72,'#eff6e3',6);line(110,72,612,72,'#eff6e3',6);line(612,72,612,192,'#eff6e3',6);
    const [tx,ty]=targets[Math.min(goals,4)];ball(tx,ty,22,'#fcb84c');ball(tx,ty,14,'#ed7359');ball(tx,ty,7,'#ffd671');
    const wx=wallX(),wy=226;for(let i=-1;i<=1;i++){const x=wx+i*21;rect(x-5,wy-13,4,18,'#43405c');rect(x+2,wy-13,4,18,'#43405c');rect(x-8,wy-32,16,21,'#c87098');ball(x,wy-37,6,'#d49d80');}
    if(!shot){
      c.strokeStyle='#fff7bb';c.lineWidth=2;c.beginPath();c.arc(aim.x,aim.y,11,0,2*Math.PI);c.stroke();line(aim.x-16,aim.y,aim.x-7,aim.y,'#fff7bb');line(aim.x+7,aim.y,aim.x+16,aim.y,'#fff7bb');
    }
    const p=shot?pos(shot,Math.min(1,shot.p)):{x:360,y:342};const rad=shot?13-shot.p*5:13;
    ball(p.x,p.y,rad,'#fff1cf');ball(p.x+1,p.y-1,rad*.38,'#213f52');ball(p.x-rad*.6,p.y+rad*.45,rad*.19,'#213f52');
    rect(0,360,720,90,'#153b4f');label(note,17,386,17,'#f3e4b5');
    const labels=['↶   Sol falso','↑   Düz vuruş','↷   Sağ falso'];labels.forEach((s,i)=>{rect(9+i*237,396,228,43,['#375d6d','#38665c','#645878'][i]);label(s,38+i*237,424,17,'#fff4d5');});
    rect(15,12,257,34,'#152b45');label('HEDEF  '+goals+'/5    ·    HATA  '+miss+'/4',27,35,16,'#f6d275');
  }
  return {update,draw,press(x,y){if(y>=394){kick([-86,0,86][clamp(Math.floor(x/240),0,2)]);}else if(!shot&&!delay&&y<=200){aim={x:clamp(x,122,600),y:clamp(y,83,174)};}},key(k){if(k==='1')kick(-86);if(k==='2'||k===' ')kick(0);if(k==='3')kick(86);}};
};
