window.makeGame=function(api){
  const courses=[
    {name:'Nane Bahçesi',start:[106,217],cup:[604,187],walls:[[308,64,26,77],[308,247,26,95]],grass:'#5da68a',edge:'#275f63'},
    {name:'Şeftali Avlusu',start:[108,257],cup:[591,242],walls:[[281,150,30,194],[469,64,30,64]],grass:'#78aa93',edge:'#ae7064'},
    {name:'Fener Geçidi',start:[106,279],cup:[595,123],walls:[[264,64,32,160],[451,184,32,160]],grass:'#4d988f',edge:'#81739c'}
  ];
  let stage=0, strokes=0,total=0,pos={},vx=0,vy=0,angle=0,power=250,rolling=false,transition=0,done=false;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function setup(){const map=courses[stage];pos={x:map.start[0],y:map.start[1]};strokes=0;angle=Math.atan2(map.cup[1]-pos.y,map.cup[0]-pos.x);power=250;rolling=false;vx=vy=0;}
  setup();
  function launch(){if(rolling||done||transition)return;strokes++;vx=Math.cos(angle)*power*2.65;vy=Math.sin(angle)*power*2.65;rolling=true;}
  function choose(x,y){if(rolling||transition||done||y<53||y>354)return;const dx=x-pos.x,dy=y-pos.y;const length=Math.hypot(dx,dy);if(length<10)return;angle=Math.atan2(dy,dx);power=clamp(length,15,610);launch();}
  function stop(){rolling=false;vx=vy=0;if(strokes>=5){done=true;api.end(false,'Beş vuruş bitti. '+(stage+1)+'. parkura kadar geldin.');}}
  function update(dt){
    if(done)return;
    if(transition){transition=Math.max(0,transition-dt);if(!transition){if(++stage===courses.length){done=true;api.end(true,'Üç parkuru da tamamladın.');}else setup();}return;}
    if(!rolling){
      angle+=(Number(api.keys.has('arrowright'))-Number(api.keys.has('arrowleft')))*1.55*dt;
      power=clamp(power+(Number(api.keys.has('arrowup'))-Number(api.keys.has('arrowdown')))*148*dt,15,610);return;
    }
    const map=courses[stage], steps=Math.max(1,Math.ceil(dt/.005)), h=dt/steps;
    for(let s=0;s<steps;s++){
      const ox=pos.x,oy=pos.y;
      const friction=Math.exp(-2.65*h),extent=(1-friction)/2.65;
      pos.x+=vx*extent;pos.y+=vy*extent;vx*=friction;vy*=friction;
      for(const [x,y,w,k] of map.walls){
        if(pos.x>x-7&&pos.x<x+w+7&&pos.y>y-7&&pos.y<y+k+7){
          if(ox<=x-7||ox>=x+w+7){pos.x=ox<=x-7?x-7:x+w+7;vx*=-.74;}
          else{pos.y=oy<=y-7?y-7:y+k+7;vy*=-.74;}
        }
      }
      if(pos.x<56||pos.x>662){pos.x=clamp(pos.x,56,662);vx*=-.83;}
      if(pos.y<70||pos.y>337){pos.y=clamp(pos.y,70,337);vy*=-.83;}
      if(Math.hypot(pos.x-map.cup[0],pos.y-map.cup[1])<12&&Math.hypot(vx,vy)<195){
        total+=100+(5-strokes)*25;api.score(total);transition=.75;rolling=false;return;
      }
      if(Math.hypot(vx,vy)<5){stop();return;}
    }
  }
  function draw(c){
    const map=courses[Math.min(stage,2)];
    const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
    const line=(x,y,X,Y,color,n=2)=>{c.strokeStyle=color;c.lineWidth=n;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();};
    const oval=(x,y,a,b,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill();};
    const text=(s,x,y,sz,color)=>{c.fillStyle=color;c.font='bold '+sz+'px system-ui';c.fillText(s,x,y);};
    rect(0,0,720,450,'#e6bd96');for(let i=0;i<110;i++){const x=i*103%721,y=i*29%374;rect(x,y,2,2,'#c58f76');}
    rect(39,50,644,311,map.edge);rect(48,60,622,284,map.grass);
    for(let i=0;i<10;i++){rect(50+i*62,61,29,282,'#ffffff0b');}
    for(let i=0;i<105;i++){const x=54+i*83%607,y=65+i*41%271;line(x,y,x+2,y-2,'#e7eab84a',1);}
    for(const [x,y,w,h] of map.walls){rect(x+3,y+3,w,h,'#214f574d');rect(x,y,w,h,'#8c696c');rect(x,y,w,h-4,'#f1b58e');rect(x+3,y+2,w-6,3,'#ffe0b0');for(let i=19;i<h;i+=23)line(x,y+i,x+w,y+i,'#bc8575',1);}
    const [cx,cy]=map.cup;oval(cx,cy,12,10,'#244b53');oval(cx,cy+1,8,6,'#143d42');line(cx+1,cy-3,cx+1,cy-37,'#f7efcb',2);
    c.fillStyle='#f17b70';c.beginPath();c.moveTo(cx+2,cy-37);c.lineTo(cx+25,cy-31);c.lineTo(cx+2,cy-25);c.fill();
    if(!rolling&&!transition&&!done){
      const length=Math.min(power,120);
      for(let i=14;i<length;i+=10)oval(pos.x+Math.cos(angle)*i,pos.y+Math.sin(angle)*i,2,2,'#fff2be');
    }
    if(!transition){oval(pos.x+2,pos.y+3,8,6,'#315d6180');oval(pos.x,pos.y,7,7,'#ebf5e9');oval(pos.x-2,pos.y-2,3.7,3.7,'#a7dade');}
    rect(0,0,720,40,'#374555');text((Math.min(stage,2)+1)+'/3   '+map.name,20,27,18,'#ffe6bd');text('VURUŞ   '+strokes+' / 5',565,27,16,'#ffe6bd');
    rect(0,368,720,82,'#344655');text(transition?'Top delikte!':'Çime dokun: yön ve mesafeyi seç',20,395,17,'#ffe6bd');text('← →  Açı      ↑ ↓  Güç      Boşluk  Vuruş',20,426,15,'#c6e5d8');
    rect(505,409,173,9,'#576a71');rect(505,409,173*power/610,9,'#f4b778');
  }
  return {update,draw,press:choose,key(k){if(k===' '||k==='enter')launch();}};
};
