(() => {
  'use strict';
  const gates=[{s:360,x:0},{s:790,x:-.45},{s:1190,x:.42},{s:1630,x:-.31},{s:2070,x:.5},{s:2520,x:-.44}];
  const hazards=[
    [225,.42],[490,-.3],[625,.56],[890,.05],[1010,-.51],[1340,.47],[1490,-.44],
    [1760,.24],[1870,-.1],[2220,.52],[2350,-.48],[2660,.28],[2790,-.46]
  ];
  const finish=2900, lookAhead=720, carY=374;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const bend=s=>Math.sin(s*.00295)*104+Math.sin(s*.0081)*31;
  function poly(c,color,p){c.fillStyle=color;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill();}
  function line(c,color,width,p){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke();}
  function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
  function oval(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();}
  function words(c,text,x,y,size,col){c.font='700 '+size+'px system-ui,sans-serif';c.fillStyle=col;c.fillText(text,x,y);}
  function point(distance,s,lane) {
    const fraction=clamp(1-(s-distance)/lookAhead,0,1.25);
    const z=Math.pow(fraction,1.85), width=13+z*254;
    const cx=360+bend(s)*(.25+.75*(1-fraction));
    return {x:cx+lane*width,y:116+z*(carY-116),z: .04+z*.96, width};
  }
  function landscape(c,t,s){
    const sky=c.createLinearGradient(0,0,0,165);
    sky.addColorStop(0,'#829eb4');sky.addColorStop(.68,'#edc69e');sky.addColorStop(1,'#f7d69b');
    rect(c,0,0,720,450,'#e2a568');rect(c,0,0,720,140,sky);
    oval(c,560,67,29,29,'#ffe7ae');
    const palette=['#cf9e88','#c38d79','#b37f6d'];
    for(let layer=0;layer<3;layer++){
      const pts=[-10,158];
      for(let x=-10;x<742;x+=16){
        const sx=x+s*(layer+1)*.016;
        pts.push(x,101+layer*12-10*Math.sin(sx*.012+layer)-8*Math.cos(sx*.026-layer)-Math.max(0,8*Math.sin(sx*.042)));
      }
      pts.push(744,158);poly(c,palette[layer],pts);
    }
    const sand=c.createLinearGradient(0,119,0,450);
    sand.addColorStop(0,'#ebbb85');sand.addColorStop(.5,'#e9b175');sand.addColorStop(1,'#d39960');
    rect(c,0,122,720,328,sand);
    for(let i=0;i<18;i++){
      const n=20+i*36, y=129+((i*83)%291), start=(n*7+s*.012)%200-75,wide=75+(i*37)%163;
      const x=i%2?720-start-wide:start;
      poly(c,i%3?'#eabb80':'#d59e6d',[x,y,x+wide*.45,y-3-i%9,x+wide*.65,y-3,x+wide,y,x+wide*.4,y+1]);
    }
    for(let i=0;i<6;i++){
      const x=40+i*133+Math.sin(t*.12+i)*4,y=47+(i*17)%41;
      line(c,'#f1d4af',1,[x,y,x+14+i*2,y]);
    }
  }
  function road(c,s){
    for(let j=0;j<40;j++){
      const far=s+lookAhead-(j/40)*(lookAhead+132),near=s+lookAhead-(j+1)/40*(lookAhead+132);
      const l=point(s,far,-1),r=point(s,far,1),L=point(s,near,-1),R=point(s,near,1);
      poly(c,Math.floor(far/39)%2?'#c99568':'#cb976a',[l.x,l.y,r.x,r.y,R.x,R.y+.8,L.x,L.y+.8]);
      for(const sign of [-1,1]){
        let e1=point(s,far,sign*.98),e2=point(s,near,sign*.98);
        let f1=point(s,far,sign*1.04),f2=point(s,near,sign*1.04);
        poly(c,'#edc087',[e1.x,e1.y,f1.x,f1.y,f2.x,f2.y+1,e2.x,e2.y+1]);
        for(const lane of [.42,.53]){
          e1=point(s,far,sign*lane);e2=point(s,near,sign*lane);
          line(c,'#ae815d',Math.max(.6,e2.z*2),[e1.x,e1.y,e2.x,e2.y+.5]);
        }
      }
    }
    const start=Math.floor(s/72)-1;
    for(let n=start;n<start+13;n++) {
      const dist=n*72;
      if(dist<s-62||dist>s+lookAhead)continue;
      for(const side of [-1,1]){
        const p=point(s,dist,side*1.055);
        rect(c,p.x-1.5*p.z,p.y-7*p.z,3*p.z,7*p.z,'#875a44');
        rect(c,p.x-1.5*p.z,p.y-9*p.z,3*p.z,3*p.z,'#f2d7a6');
      }
    }
  }
  function cactus(c,x,y,z){
    c.save();c.translate(x,y);c.scale(z,z);
    oval(c,1,0,15,3,'#986e4d66');rect(c,-3,-28,6,28,'#596a58');oval(c,0,-28,3,4,'#62755c');
    line(c,'#69785a',4,[-3,-14,-10,-17,-10,-22]);line(c,'#5b6e55',4,[3,-9,9,-11,9,-18]);c.restore();
  }
  function rock(c,p) {
    c.save();c.translate(p.x,p.y);c.scale(p.z,p.z);
    oval(c,2,0,27,6,'#87644670');
    poly(c,'#85695a',[-22,0,-18,-15,-5,-28,12,-25,24,-8,22,0]);
    poly(c,'#ba9074',[-18,-15,-6,-27,12,-25,3,-13,-12,-9]);
    poly(c,'#9c7a63',[3,-13,12,-25,23,-8,14,-1,1,-2]);
    poly(c,'#bd957b',[-25,1,-30,-4,-26,-10,-17,-8,-14,0]);c.restore();
  }
  function gate(c,s,event,isFinish){
    const half=isFinish?1.01:.38;
    const L=point(s,event.s,event.x-half),R=point(s,event.s,event.x+half);
    const y=L.y,z=L.z,h=(isFinish?75:61)*z;
    for(const [p,sign] of [[L,1],[R,-1]]){
      line(c,'#725844',Math.max(1,z*3),[p.x,y,p.x,y-h]);
      if(!isFinish){
        poly(c,'#217f73',[p.x,y-h,p.x+sign*20*z,y-h+2*z,p.x+sign*16*z,y-h+15*z,p.x,y-h+12*z]);
        line(c,'#dbf0c8',Math.max(.7,z*2),[p.x+sign*4*z,y-h+5*z,p.x+sign*10*z,y-h+7*z,p.x+sign*4*z,y-h+10*z]);
      }
    }
    if(isFinish){
      for(let row=0;row<2;row++)for(let k=0;k<12;k++){
        rect(c,L.x+k*(R.x-L.x)/12,y-h+row*4*z,(R.x-L.x)/12+.3,4*z+.3,(row+k)%2?'#795947':'#efe3c2');
      }
    }else{
      c.save();c.setLineDash([4*z,4*z]);line(c,'#f5e9b97d',Math.max(1,1.4*z),[L.x,y,R.x,y]);c.restore();
    }
  }
  function buggy(c,p,t,turn,flash){
    c.save();c.translate(p.x,p.y);c.rotate(turn*.065);
    oval(c,0,6,40,12,'#88684988');
    for(let i=0;i<6;i++){
      const age=(t*2.5+i/6)%1;
      for(const side of [-1,1])oval(c,side*(24+age*7),8+age*42,4+age*10,3+age*6,'rgba(238,198,140,'+(.36*(1-age))+')');
    }
    for(const sign of [-1,1]){
      rect(c,sign*26-5,-41,11,16,'#483f3a');rect(c,sign*29-5,-12,12,20,'#393939');
      for(let k=0;k<4;k++)line(c,'#65584d',1.4,[sign*29-4,-10+k*4,sign*29+5,-12+k*4]);
    }
    poly(c,'#b64d3a',[-26,4,-29,-12,-21,-45,-13,-53,13,-53,21,-45,29,-12,26,4]);
    poly(c,flash?'#f5ca8b':'#db7151',[-24,-8,-19,-44,-10,-51,10,-51,19,-44,24,-8]);
    poly(c,'#f3cca0',[-6,-51,4,-51,6,-13,-5,-13]);
    poly(c,'#3c5c61',[-18,-34,-12,-42,13,-42,18,-34,20,-24,-19,-24]);
    poly(c,'#83acaa',[-15,-33,-11,-39,-1,-39,-5,-32]);
    line(c,'#deb997',2.5,[-21,-12,-16,-34,16,-34,21,-12]);
    rect(c,-25,-10,50,9,'#9d4837');rect(c,-21,-6,8,3,'#f5cf99');rect(c,13,-6,8,3,'#f5cf99');
    oval(c,0,-12,11,10,'#4a4840');oval(c,0,-12,5,4,'#8b8770');
    rect(c,-23,1,46,4,'#474e46');line(c,'#555747',1.7,[17,-44,23,-63]);c.restore();
  }
  window.makeGame=api=>{
    let distance=0,lane=0,t=0,health=3,passed=0,gateIndex=0,hazardIndex=0,done=false,damage=0;
    let target=null,steering=0,lastScore=-1,notice='',noticeTime=0,keyboardNudge=0;
    function aim(x){
      const mid=point(distance,distance,0);
      target=clamp((x-mid.x)/mid.width,-.97,.97);
    }
    function end(won,reason){done=true;api.end(won,reason);}
    return{
      key(k){
        if(k==='arrowleft'||k==='a'){keyboardNudge=-.11;target=null;}
        if(k==='arrowright'||k==='d'){keyboardNudge=.11;target=null;}
      },
      press(x){aim(x);},move(x,y,down){if(down)aim(x);},
      update(dt){
        if(done)return;
        t+=dt;damage=Math.max(0,damage-dt);noticeTime=Math.max(0,noticeTime-dt);
        const left=api.keys.has('arrowleft')||api.keys.has('a'),right=api.keys.has('arrowright')||api.keys.has('d');
        const input=Number(right)-Number(left);
        if(input)target=null;
        const oldLane=lane;
        if(input){lane+=input*dt*1.55;keyboardNudge=0;}
        else if(keyboardNudge!==0){lane+=keyboardNudge;keyboardNudge=0;}
        else if(target!==null)lane+=clamp(target-lane,-dt*1.75,dt*1.75);
        lane=clamp(lane,-.97,.97);steering+=(clamp((lane-oldLane)*40,-1,1)-steering)*Math.min(1,dt*10);
        distance+=dt*(119+distance/finish*27);
        while(hazardIndex<hazards.length && hazards[hazardIndex][0]<=distance){
          const h=hazards[hazardIndex++];
          if(Math.abs(lane-h[1])<.164){
            damage=.73;health--;notice='Kayaya çarptın!';noticeTime=1.3;
          }
        }
        while(gateIndex<gates.length && gates[gateIndex].s<=distance){
          const hit=Math.abs(lane-gates[gateIndex++].x)<=.38;
          if(hit)passed++;
          notice=hit?'Kapı geçildi!':'Kapı kaçtı';noticeTime=1.2;
        }
        const score=Math.floor(distance/8)+passed*120;
        if(lastScore!==score){api.score(score);lastScore=score;}
        if(health<=0)end(false,'Üç kaya teması aracı durdurdu.');
        else if(distance>=finish)end(passed>=4,passed>=4?passed+' kapıyı geçerek finişe ulaştın.':'Finişe vardın. Tur için altı kapının en az dördünü geçmelisin.');
      },
      draw(c){
        landscape(c,t,distance);road(c,distance);
        const items=[];
        for(let n=Math.floor((distance-50)/92);n<(distance+lookAhead)/92;n++){
          const s=n*92;
          if(s>=distance-30)items.push({s,draw:()=>{const p=point(distance,s,(n%2?1:-1)*(1.20+.48*Math.abs(Math.sin(n*2))));cactus(c,p.x,p.y,p.z*(.72+.38*Math.abs(Math.cos(n))));}});
        }
        for(const [s,x] of hazards)if(s>distance-54&&s<distance+lookAhead)items.push({s,draw:()=>rock(c,point(distance,s,x))});
        for(const event of gates)if(event.s>distance-65&&event.s<distance+lookAhead)items.push({s:event.s,draw:()=>gate(c,distance,event,false)});
        if(distance+lookAhead>finish)items.push({s:finish,draw:()=>gate(c,distance,{s:finish,x:0},true)});
        items.push({s:distance,draw:()=>buggy(c,point(distance,distance,lane),t,steering,damage>0 && Math.floor(t*12)%2)});
        items.sort((a,b)=>b.s-a.s).forEach(item=>item.draw());
        rect(c,16,15,169,51,'#453d37ed');words(c,'ÇÖL ETABI',27,32,10,'#ebc79b');words(c,'Kapı '+passed+' / 6',27,54,17,'#fff1d0');
        for(let i=0;i<3;i++)rect(c,134+i*12,43,8,12,i<health?'#f0ae73':'#76614e');
        rect(c,16,64,169,3,'#8a725f');rect(c,16,64,169*Math.min(1,distance/finish),3,'#76b9a4');
        c.textAlign='right';words(c,noticeTime>0?notice:'Hedef: 4 kapı',700,35,15,'#513f37');c.textAlign='left';
      }
    };
  };
})();
