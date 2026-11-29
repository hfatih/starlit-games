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
  const food=["Nar","Nane","Peynir","Ceviz"];
  const menu=[
    ["Nar salatası",[0,1,2]],["Çoban tabağı",[2,3,1]],["Narlı meze",[1,0,3]],
    ["Cevizli peynir",[3,2,0,1]],["Yeşil bahçe",[1,2,1,0]],["Şefin tabağı",[2,0,3,1]]
  ];
  let order=0, plated=[], seconds=65, done=false, clock=0, tip="Malzemeleri fişteki sırayla ekle.", flash=0;
  function add(i) {
    if(done)return;
    const ingredient=menu[order][1][plated.length];
    if(ingredient!==i){plated=[];seconds=Math.max(0,seconds-3);tip="Sıra karıştı! Tabak yenilendi. −3 sn";flash=.7;return;}
    plated.push(i);tip=food[i]+" tabağa eklendi.";flash=.22;
    if(plated.length===menu[order][1].length){
      order++;api.score(order*100);plated=[];tip="Servis tamam. Yeni fiş geldi!";
      if(order===menu.length){done=true;api.end(true,"Altı siparişi servis ettin!");}
    }
  }
  function ingredient(i,x,y,s){
    g.save();g.translate(x,y);g.scale(s,s);
    if(i===0){
      oval(0,1,17,16,"#bc3c4c");poly([[-7,-12],[-8,-20],[-2,-16],[2,-21],[4,-15],[9,-18],[6,-10]],"#893c43");
      oval(3,3,13,11,"#f5c9aa",-.3);
      for(const [a,b] of [[-4,-2],[2,-3],[7,-1],[-5,5],[1,4],[7,6],[0,9]])oval(a,b,2.7,3.3,"#b52444");
    }else if(i===1){
      stroke([[-12,13],[11,-13]],"#476641",2);
      for(const [a,b,r] of [[-6,3,-.7],[3,-2,.6],[5,-12,-.6],[-11,9,-.6]]) {
        oval(a,b,5,9,"#608853",r);stroke([[a-2,b+3],[a+2,b-4]],"#bcbe6d",1);
      }
    }else if(i===2){
      poly([[-18,6],[-5,-13],[16,-9],[7,11]],"#ffe9ac");
      poly([[7,11],[16,-9],[17,1],[7,18],[-18,12],[-18,6]],"#dfb876");
      for(const [a,b] of [[-7,1],[3,-6],[5,5]])oval(a,b,2.3,1.5,"#d3b474");
    }else{
      oval(-5,0,10,14,"#aa6c43",-.5);oval(6,-2,10,14,"#c18a54",.45);
      for(let k=0;k<3;k++)stroke([[-12+k*6,1],[-11+k*6,-5],[-8+k*6,-8]],"#855335",1.6);
      stroke([[-4,9],[0,2],[2,-4],[6,-10]],"#88573a",2);
    }g.restore();
  }
  function draw(context) {
    g=context;box(0,0,720,450,"#eadcc1");
    for(let y=0;y<260;y+=36){for(let x=-40+(y%72?20:0);x<720;x+=54){box(x+1,y+1,52,34,((x+y)%3?"#eadfc7":"#f3e8d3"));}}
    box(0,0,720,39,"#633735");label("NAR LOKANTASI",22,20,17,"#fff2d0");label("Servis "+Math.min(order+1,6)+"/6   ·   "+Math.ceil(seconds)+" sn",699,20,16,"#fff2d0","right");
    box(0,250,720,200,"#c27d5d");for(let y=275;y<450;y+=30)stroke([[0,y],[720,y]],"#ac6a50");
    for(let j=0;j<9;j++)box(20+j*16,242,8,68,"#f5d9b7");
    oval(454,261,182,35,"#965b4a");oval(453,239,181,64,"#647c70");oval(453,234,180,61,"#f8edcf");oval(453,234,151,47,"#8fa89a");oval(453,234,145,43,"#f3e3b9");
    if(!plated.length){label("Hazırlık tabağı",453,236,16,"#928263","center",500,"Georgia");}
    plated.forEach((id,n)=>ingredient(id,407+36*(n%3),229+17*Math.floor(n/3),1.05));
    const dish=menu[Math.min(order,5)];
    box(22,63,222,177,"#a88a72",4);box(18,58,222,177,"#fff5de",4);
    box(95,52,70,14,"#697567",4);label("MUTFAK FİŞİ",34,86,11,"#876656");label(dish[0],34,111,21,"#503d36", "left",700,"Georgia");
    dish[1].forEach((item,n)=>{const y=139+n*21;label(plated.length>n?"✓":String(n+1)+".",34,y,13,plated.length>n?"#558063":"#967a66");label(food[item],57,y,15,plated.length>n?"#72886b":"#533c33");});
    g.save();g.globalAlpha=.8;stroke([[650,150],[625,230]],"#7b7c6b",5);oval(654,139,12,21,"#95998b",.27);g.restore();
    label(tip,359,319,16,flash>.3?"#542825":"#382c28","center"); 
    for(let i=0;i<4;i++){const x=17+i*174;box(x+2,347,161,86,"#824d42",8);box(x,342,161,86,"#fff0cd",8);ingredient(i,x+44,379,1.23);label(food[i],x+78,379,17,"#453a32");label(String(i+1),x+143,410,12,"#72594b","right");}
  }
  return {draw,update(dt){if(done)return;clock+=dt;seconds=Math.max(0,seconds-dt);flash=Math.max(0,flash-dt);if(!seconds){done=true;api.end(false,order+" siparişi yetiştirdin. Bir vardiya daha deneyebilirsin.");}},
    press(x,y){if(y>=342&&y<=428){const i=Math.floor((x-17)/174);if(i>=0&&i<4&&x<=17+i*174+161)add(i);}},
    key(k){if(/^[1-4]$/.test(k))add(Number(k)-1);}};
};
