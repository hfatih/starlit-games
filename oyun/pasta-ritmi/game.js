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
  const shades=[["#cda36e","#fff1c7"],["#bb7888","#f7c9cc"],["#93a28c","#dce6b5"],["#aa7c8e","#ead0df"],["#bc825f","#f3c5a0"],["#838eb2","#d2d9ed"],["#ad8a6e","#fae1b3"]];
  const layers=[{x:254,w:212}];
  let center=112,width=212,speed=164,direction=1,miss=0,done=false,score=0,t=0,feedback="Hareketli katı alttaki katla hizala.",burst=0;
  function drop(){
    if(done)return;
    const base=layers[layers.length-1],left=center-width/2,right=center+width/2;
    const overlapLeft=Math.max(left,base.x), overlapRight=Math.min(right,base.x+base.w);
    const overlap=overlapRight-overlapLeft;
    if(overlap<Math.min(20,base.w*.36)){
      miss++;feedback="Kat kaydı! "+(3-miss)+" deneme kaldı.";
      if(miss>=3){done=true;api.end(false,(layers.length-1)+" kat tamamladın. Pastayı yeniden dizebilirsin.");}
      else{direction*=-1;center=direction===1?width/2+10:710-width/2;}
      return;
    }
    const precise=Math.abs((base.x+base.w/2)-center)<=9;
    const next=precise?{x:base.x,w:base.w}:{x:overlapLeft,w:overlap};
    layers.push(next);score+=precise?160:100;api.score(score);burst=.5;
    feedback=precise?"Tam ortada! +160":"Kat yerleşti. +100";
    if(layers.length===8){done=true;api.end(true,"Yedi katlı pastayı tamamladın!");return;}
    width=next.w;speed=154+layers.length*18;direction=layers.length%2?1:-1;center=direction>0?width/2+6:714-width/2;
  }
  function cake(x,y,w,idx,ghost=false){
    const [crumb,frost]=shades[idx%shades.length];
    box(x,y+3,w,20,crumb,4);box(x+1,y+13,w-2,4,"#fff0cfb0",1);box(x,y,w,8,frost,4);
    for(let j=9;j<w-4;j+=17)box(x+j,y+4,6,5+(j%4),frost,3);
    for(let a=7;a<w-5;a+=13)oval(x+a,y+18,1.3,.8,"#816347");
    if(ghost){for(let a=11;a<w-5;a+=19)stroke([[x+a,y+2],[x+a+4,y+1]],a%2?"#bf716a":"#788b70",1.4);}
  }
  function draw(context){
    g=context;box(0,0,720,450,"#efcebb");
    for(let i=0;i<16;i++)box(i*48,42,24,290,"#f8dfca");
    box(0,0,720,42,"#563f4c");label("PASTA RİTMİ",21,21,17,"#fff0d6");
    label("Kat "+(layers.length-1)+"/7   ·   Hak "+Math.max(0,3-miss)+"   ·   "+score+" puan",698,21,15,"#fff0d6","right");
    for(let i=0;i<13;i++){poly([[i*60-11,44],[i*60+11,44],[i*60,66]],i%2?"#a95f75":"#78968d");}
    const b=layers[layers.length-1],y=316-24*layers.length;
    g.save();g.setLineDash([5,6]);stroke([[b.x,y-32],[b.x,318]],"#8b7584",1.5);stroke([[b.x+b.w,y-32],[b.x+b.w,318]],"#8b7584",1.5);g.restore();
    box(0,345,720,105,"#a8b9a8");for(let i=-100;i<800;i+=36)stroke([[i,345],[i+70,450]],"#dee2c2",8);
    oval(360,352,143,12,"#748e83");box(346,325,28,24,"#a2bab4",5);oval(360,346,62,7,"#c3d8c9");oval(360,332,144,11,"#8ca8a5");oval(360,327,144,11,"#e5edd6");
    layers.forEach((layer,i)=>cake(layer.x,307-i*24,layer.w,i));
    if(!done){
      cake(center-width/2,307-layers.length*24-13,width,layers.length,true);
      const xx=center-width/2;stroke([[xx+2,307-layers.length*24-16],[xx+width-2,307-layers.length*24-16]],"#ffffff88",2);
    }
    if(burst>0){
      for(let j=0;j<9;j++){const a=j*.7,r=(.5-burst)*60+25;oval(b.x+b.w/2+Math.cos(a)*r,307-(layers.length-1)*24+Math.sin(a)*r*.45,2.3,2.3,"#ffe5a7");}
    }
    box(20,367,680,62,"#fff1df",12);label(feedback,39,397,16,"#593d49");
    box(535,377,147,42,"#a2506b",8);label("Katı bırak  ↓",609,398,16,"#fff4e1","center");
    label("Boşluk / dokun",684,445,11,"#3f574d","right",600);
  }
  return{draw,update(dt){if(done)return;t+=dt;burst=Math.max(0,burst-dt);const low=width/2+5,high=715-width/2,span=high-low;
    const position=direction>0?center-low:2*span-(center-low);
    const phase=(position+dt*speed)%(2*span);
    center=low+(phase<=span?phase:2*span-phase);direction=phase<span?1:-1;
  },press(){drop();},key(k){if(k===" "||k==="space"||k==="enter"||k==="arrowdown")drop();}};
};
