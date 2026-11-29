"use strict";
window.makeGame = function (api) {
  let g;
  function box(x,y,w,h,color,r=0) {
    g.fillStyle=color;
    if(!r) {g.fillRect(x,y,w,h);return;}
    g.beginPath();g.roundRect(x,y,w,h,r);g.fill();
  }
  function oval(x,y,rx,ry,color,rotation=0) {g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);g.fill();}
  function poly(points,color) {g.fillStyle=color;g.beginPath();g.moveTo(...points[0]);for(const p of points.slice(1))g.lineTo(...p);g.closePath();g.fill();}
  function stroke(points,color,width=2) {g.strokeStyle=color;g.lineWidth=width;g.lineCap="round";g.lineJoin="round";g.beginPath();g.moveTo(...points[0]);for(const p of points.slice(1))g.lineTo(...p);g.stroke();}
  function label(text,x,y,size,color,align="left",weight=700,font="system-ui") {g.fillStyle=color;g.font=weight+" "+size+"px "+font;g.textAlign=align;g.textBaseline="middle";g.fillText(text,x,y);}
  const crops=["Domates","Frenk turpu","Fesleğen"];
  const plants=[.70,.58,.49].map((water,i)=>({water,growth:.13+i*.07,splash:0}));
  let seconds=70,harvest=0,done=false,notice="Toprak kurudukça sula. Olgunlaşan ürünü topla.",time=0;
  function tend(i){
    if(done)return;
    const p=plants[i];
    if(p.growth>=1){
      harvest++;api.score(harvest*100);p.growth=.02;p.water=.56;notice=crops[i]+" hasat edildi!";
      if(harvest>=7){done=true;api.end(true,"Yedi ürünü hasat ettin. Sera kasası doldu!");}
    }else{
      p.water=Math.min(1,p.water+.36);p.splash=.8;notice=p.water>.85?"Toprak fazla ıslak. Biraz kurumasını bekle.":"Sulandı. Yeşil aralıkta hızlı büyür.";
    }
  }
  function plant(i,x,y,prog){
    const h=35+prog*85;
    stroke([[x,y],[x-4,y-h*.35],[x+4,y-h*.70],[x,y-h]],"#3f6748",3.5);
    const count=3+Math.floor(prog*6);
    for(let j=0;j<count;j++){
      const ratio=(j+1)/(count+1),side=j%2?-1:1;
      const px=x+side*12,py=y-ratio*h;
      stroke([[x,py+7],[px,py]],"#4b714e",1.8);
      oval(px+side*5,py-3,12,4.7,i===2?"#51875e":"#638953",-side*.52);
      if(i===0&&ratio>.3&&j%2&&prog>.42){
        oval(px,py+7,5+prog*4,6+prog*3,prog>.93?"#c6473f":"#b08c4a");
        stroke([[px-4,py+1],[px,py+3],[px+4,py]],"#617c4f",1.8);
      }
    }
    if(i===1&&prog>.45)for(let j=-1;j<=1;j++){oval(x+j*13,y-3,8*prog,11*prog,prog>.93?"#bb5770":"#a77280");stroke([[x+j*13,y-10],[x+j*13-4,y-19]],"#517949",2);}
    if(i===2&&prog>.75)for(let j=0;j<4;j++)oval(x+Math.sin(j*2)*5,y-h-j*2,3,3,"#d9b1ca");
  }
  function draw(context){
    g=context;box(0,0,720,450,"#c1d3b8");
    const phase=Math.floor(time/14)%2;
    const sky=g.createLinearGradient(0,0,0,270);sky.addColorStop(0,phase?"#b1bfc1":"#a9cfc5");sky.addColorStop(1,phase?"#e4bb92":"#e9e5ad");box(0,0,720,283,sky);
    oval(70+(time*5)%600,102,25,25,"#f4df9b");
    for(let i=0;i<12;i++){const x=i*73-50;oval(x,252,77,41+Math.sin(i)*20,"#a6bba3");oval(x+50,268,74,34,"#8fae94");}
    for(let i=-1;i<7;i++){const x=i*145;stroke([[x,250],[x,91],[x+72,42],[x+145,91]],"#768e7e",5);stroke([[x,94],[x+72,48]],"#dce5c8",2);stroke([[x+1,88],[x+141,245]],"#f0efd22f",6);}
    box(0,40,720,6,"#587564");box(0,0,720,40,"#294f42");label("MİNİK SERA",20,20,17,"#f3eed6");
    label("Gün "+Math.min(5,1+Math.floor(time/14))+"/5   ·   "+Math.ceil(seconds)+" sn   ·   Kasa "+harvest+"/7",699,20,15,"#f3eed6","right");
    box(0,270,720,77,"#896e55");box(0,272,720,10,"#ae916b");box(0,340,720,110,"#f4e9ce");
    for(let i=0;i<3;i++){
      const x=125+i*235,p=plants[i];plant(i,x,261,p.growth);
      poly([[x-49,254],[x+49,254],[x+38,306],[x-38,306]],"#ae6951");box(x-53,250,106,13,"#cb8461",3);box(x-30,271,60,22,"#edd4a4",4);label(crops[i],x,282,12,"#493f30","center");
      if(p.splash>0)for(let j=0;j<6;j++){const a=(.8-p.splash)*67;oval(x+Math.sin(j*13)*31,173+a+(j*13)%37,2,4,"#5596a5");}
      if(p.growth>=1){oval(x+39,175,14,14,"#f2d46d");label("✓",x+39,175,16,"#406446","center");}
      box(x-65,317,130,10,"#604b3d",4);box(x-65,317,Math.max(1,130*p.growth),10,p.growth>=1?"#ead568":"#aab779",4);
      const l=x-84;label("Nem",l,360,12,"#435b46");box(l+34,354,125,12,"#ddc19a",4);box(l+34+125*.22,354,125*.60,12,"#99bb8c");box(l+34+125*p.water-2,351,4,18,"#2a4b44",2);
      box(x-91,382,182,44,p.growth>=1?"#936020":"#3c6955",7);label((i+1)+"   "+(p.growth>=1?"Hasat et":"Sula"),x,404,17,"#fff4d3","center");
    }
    box(0,45,720,32,"#eef0d6e6");label(notice,360,61,15,"#405747","center"); 
  }
  return{draw,update(dt){
    if(done)return;time+=dt;seconds=Math.max(0,seconds-dt);
    for(const [i,p] of plants.entries()){
      p.water=Math.max(0,p.water-dt*(.024+i*.002));p.splash=Math.max(0,p.splash-dt);
      if(p.water>.22&&p.water<.82)p.growth=Math.min(1,p.growth+dt*(.061-i*.004));
      else if(p.water>.04)p.growth=Math.min(1,p.growth+dt*.018);
    }
    if(!seconds){done=true;api.end(false,harvest+" ürün topladın. Hedef yedi üründü.");}
  },press(x,y){if(y<145||y>432)return;const i=Math.round((x-125)/235);if(i>=0&&i<3&&Math.abs(x-125-i*235)<100)tend(i);},key(k){if(/^[1-3]$/.test(k))tend(Number(k)-1);}};
};
