window.makeGame = function(api) {
  let t=0, delivered=0, lives=3,points=0,drop=null,wait=0,last='',done=false,notice=0;
  const cargoColors=['#e6674f','#f1a941','#68afa9','#8d81bb','#c95d75','#93b66d'];
  const craneX=()=>358+249*Math.sin(t*(.92+delivered*.035));
  const deckX=()=>361+150*Math.sin(t*.53+.9)+44*Math.sin(t*.83);
  function release(){
    if(done||drop||wait)return;
    drop={x:craneX(),y:123,v:32};
  }
  function label(c,t,x,y,size,color,align='left'){c.fillStyle=color;c.textAlign=align;c.font='bold '+size+'px sans-serif';c.fillText(t,x,y);}
  function box(c,x,y,w,h,color){c.fillStyle='#233643';c.fillRect(x-2,y-2,w+4,h+4);c.fillStyle=color;c.fillRect(x,y,w,h);c.strokeStyle='#2e344d70';c.lineWidth=2;for(let dx=5;dx<w;dx+=8){c.beginPath();c.moveTo(x+dx,y+3);c.lineTo(x+dx,y+h-3);c.stroke();}c.fillStyle='#f2deb2';c.fillRect(x+3,y+2,8,4);}
  return {
    update(dt){if(done)return;t+=dt;notice=Math.max(0,notice-dt);
      if(wait){wait=Math.max(0,wait-dt);if(!wait&&(delivered>=6||lives<=0)){done=true;api.end(delivered>=6,delivered+' / 6 konteyner güverteye indi.');}return;}
      if(drop){drop.v+=350*dt;drop.y+=drop.v*dt;
        if(drop.y>=283){
          const error=Math.abs(drop.x-deckX()),allowance=52-delivered*3;
          if(error<=allowance){delivered++;points+=100+Math.round(80*(1-error/allowance));api.score(points);last=error<13?'Tam merkeze!':'Yük teslim edildi';}
          else {lives--;last='Güverte kaçtı';}
          wait=.7;notice=1.1;drop=null;
        }}
    },
    draw(c){
      const sky=c.createLinearGradient(0,0,0,450);sky.addColorStop(0,'#ecc393');sky.addColorStop(.64,'#ffdcb2');sky.addColorStop(.65,'#5595a0');sky.addColorStop(1,'#285c71');c.fillStyle=sky;c.fillRect(0,0,720,450);
      c.fillStyle='#f9eecc';c.beginPath();c.arc(581,120,41,0,Math.PI*2);c.fill();
      for(let j=0;j<12;j++){
        const bx=j*66-10,h=17+(j*17)%48;c.fillStyle='#ac9b8d';c.fillRect(bx,280-h,57,h);
        c.beginPath();c.moveTo(bx-2,280-h);c.lineTo(bx+18,269-h);c.lineTo(bx+60,280-h);c.fill();
        for(let a=5;a<48;a+=12){c.fillStyle='#c0b09a';c.fillRect(bx+a,284-h,6,7);}
      }
      c.strokeStyle='#f4d6b077';c.lineWidth=2;
      for(let n=0;n<28;n++){let xx=(n*113+t*(5+n%5))%800-50,yy=300+(n*11)%113;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+10+n%19,yy);c.stroke();}
      c.fillStyle='#435462';c.fillRect(51,57,12,281);c.fillRect(676,57,12,281);
      c.fillStyle='#dab03c';c.fillRect(45,57,650,19);c.strokeStyle='#855e35';c.lineWidth=2;
      for(let i=51;i<670;i+=21){c.beginPath();c.moveTo(i,74);c.lineTo(i+10,58);c.lineTo(i+21,74);c.stroke();}
      const dx=deckX();c.fillStyle='#285063';c.beginPath();c.moveTo(dx-99,305);c.lineTo(dx+113,305);c.lineTo(dx+89,332);c.lineTo(dx-77,332);c.closePath();c.fill();
      c.fillStyle='#ef9b62';c.fillRect(dx-99,301,207,7);c.fillStyle='#f4ddd0';c.fillRect(dx-101,270,32,33);c.fillStyle='#35596a';c.fillRect(dx-97,275,21,8);
      c.fillStyle='#785445';c.fillRect(dx-56,299,112,5);c.fillStyle='#fff3a2';c.fillRect(dx-50,296,100,3);
      for(let a=0;a<3;a++){c.fillStyle='#fff4ad';c.fillRect(dx-42+a*38,292,9,3);}
      const cx=craneX();c.fillStyle='#2d4047';c.fillRect(cx-17,66,34,14);c.strokeStyle='#31474f';c.lineWidth=3;
      const cableEnd=drop||wait?94:122;c.beginPath();c.moveTo(cx,79);c.lineTo(cx,cableEnd);c.stroke();
      if(drop)box(c,drop.x-33,drop.y,66,18,cargoColors[delivered%6]);else if(!wait)box(c,cx-33,122,66,18,cargoColors[delivered%6]);
      c.fillStyle='#1e3f50';c.fillRect(0,0,720,44);label(c,'YÜK LİMANI',23,30,21,'#ffdb86');label(c,'Teslim '+delivered+'/6    Hak '+lives,697,29,17,'#f9e7c1','right');
      if(notice>0)label(c,last,360,182,23,'#293d4d','center');
      c.fillStyle='#183544';c.fillRect(0,394,720,56);label(c,'Konteyneri bırak   ·   Dokun / Boşluk',360,429,18,'#ffe5a3','center');
    },
    press(){release();},key(k){if(k===' '||k==='enter')release();}
  };
};
