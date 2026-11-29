window.makeGame = function(api) {
  const gates=[{x:242,r:76},{x:476,r:68},{x:198,r:61},{x:466,r:56}];
  let index=0,x=360,y=97,vx=0,polarity=0,time=0,lives=3,score=0,pause=0,message='',won=false,done=false;
  const choice=(xx)=>xx<280?-1:xx>440?1:0;
  function reset(){x=360;y=97;vx=0;polarity=0;pause=0;}
  function label(c,t,x,y,size,color,align='left'){c.fillStyle=color;c.textAlign=align;c.font='bold '+size+'px sans-serif';c.fillText(t,x,y);}
  function circle(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
  function button(c,x,w,t,n){
    c.fillStyle=polarity===n?'#d8f6cb':'#183e50';c.beginPath();c.roundRect(x,382,w,47,9);c.fill();
    label(c,t,x+w/2,412,17,polarity===n?'#173846':'#e3f3ee','center');
  }
  function coil(c,xx,color,side) {
    c.save();c.translate(xx,201);c.scale(side,1);
    c.fillStyle='#354857';c.fillRect(-21,-42,40,84);c.fillStyle=color;c.fillRect(5,-45,14,90);
    for(let i=-32;i<=32;i+=9){c.strokeStyle='#9db3ad';c.lineWidth=3;c.beginPath();c.moveTo(-22,i+6);c.lineTo(4,i-3);c.stroke();}
    c.restore();
  }
  return {
    update(dt){if(done)return;time+=dt;
      if(pause>0){pause=Math.max(0,pause-dt);if(!pause){if(won)index++;if(index>=4||lives===0){done=true;api.end(index>=4,index>=4?'Dört kutup kapsülü de istasyona ulaştı.':'Üç kapsül buz kütlelerine takıldı.');return;}reset();}return;}
      vx=(vx+polarity*(210+index*9)*dt)*Math.exp(-1.65*dt);x+=vx*dt;
      if(x<110||x>610){x=Math.min(610,Math.max(110,x));vx*=-.32;}
      y+=(50+index*3)*dt;
      if(y>=317){const g=gates[index];won=Math.abs(x-g.x)<g.r-8;
        if(won){score+=100+Math.round(60*(1-Math.abs(x-g.x)/g.r));api.score(score);message='Kapsül alındı';}
        else{lives--;message='Buz hattına çarptın';}
        pause=.9;}
    },
    draw(c){
      const sky=c.createLinearGradient(0,0,0,450);sky.addColorStop(0,'#0c2339');sky.addColorStop(.5,'#175665');sky.addColorStop(1,'#b4dce0');c.fillStyle=sky;c.fillRect(0,0,720,450);
      for(let i=0;i<6;i++){c.strokeStyle='rgba(102,242,179,'+(.04+i*.012)+')';c.lineWidth=15;c.beginPath();for(let a=0;a<=720;a+=10){const v=75+22*Math.sin(a*.014+time*.15+i*.35)+i*6;if(a)c.lineTo(a,v);else c.moveTo(a,v);}c.stroke();}
      for(let i=0;i<60;i++)circle(c,(i*89)%719,51+(i*31)%156,i%4===0?1.4:.6,'#d6ede0');
      for(let i=0;i<9;i++){let px=i*100-30,peak=205+(i*37)%65;c.fillStyle='#477f8a';c.beginPath();c.moveTo(px-80,344);c.lineTo(px,peak);c.lineTo(px+90,344);c.fill();c.fillStyle='#b9dedf';c.beginPath();c.moveTo(px-20,peak+30);c.lineTo(px,peak);c.lineTo(px+21,peak+29);c.lineTo(px+4,peak+20);c.fill();}
      coil(c,76,'#fd8c73',1);coil(c,644,'#6fe3e4',-1);
      c.save();c.globalAlpha=.32;c.strokeStyle='#c8f8ee';c.lineWidth=1;c.setLineDash([3,8]);for(let j=1;j<5;j++){c.beginPath();c.ellipse(360,205,80+j*52,34+j*19,0,0,Math.PI*2);c.stroke();}c.restore();
      const g=gates[index]||gates[3];c.fillStyle='#315467';c.fillRect(0,320,g.x-g.r,19);c.fillRect(g.x+g.r,320,720-g.x-g.r,19);
      c.fillStyle='#d4eeee';c.fillRect(0,320,g.x-g.r,5);c.fillRect(g.x+g.r,320,720-g.x-g.r,5);
      for(const edge of [g.x-g.r,g.x+g.r]){c.fillStyle='#233f49';c.fillRect(edge-3,298,6,29);circle(c,edge,296,6,'#fff1a1');}
      label(c,'ALICI',g.x,348,15,'#112f3d','center');
      circle(c,x,y,17,'#16384a');circle(c,x,y-2,13,'#d9eddb');circle(c,x-4,y-6,5,'#fffce6');
      c.fillStyle='#1a3240';c.fillRect(0,365,720,85);button(c,82,180,'←  Sol bobin',-1);button(c,270,180,'Fren  ·  ↓',0);button(c,458,180,'Sağ bobin  →',1);
      c.fillStyle='#122a38';c.fillRect(0,0,720,48);label(c,'KUTUP İSTASYONU',22,31,22,'#caf2d1');label(c,'Kapı '+Math.min(index+1,4)+'/4    Hak '+lives,695,31,18,'#d9e9df','right');
      if(pause)label(c,message,360,108,26,'#fff2bd','center');
    },
    press(xx,yy){if(!pause&&yy>=55)polarity=choice(xx);},
    key(k){if(pause)return;if(k==='arrowleft'||k==='a')polarity=-1;if(k==='arrowright'||k==='d')polarity=1;if(k==='arrowdown'||k==='s'||k===' ')polarity=0;}
  };
};
