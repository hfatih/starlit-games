(() => {
  "use strict";
  const flowers = ["Lale","Papatya","Menekşe","Gelincik"];
  const beds = [
    { solution:[0,2,1,3], clues:["Lale en solda.","Menekşe, papatyanın hemen solunda.","Gelincik en sağda."] },
    { solution:[3,0,2,1], clues:["Papatya en sağda.","Lale, gelinciğin hemen sağında.","Menekşe iki uçta da değil."] },
    { solution:[0,3,2,1], clues:["Lale ile menekşe arasında bir saksı var.","Gelincik, menekşenin hemen solunda.","Papatya, lalenin sağında."] },
    { solution:[2,3,0,1], clues:["Gelincik iki uçta da değil.","Papatya, lalenin hemen sağında.","Menekşe ile lale arasında bir saksı var."] }
  ];
  const ink="#243e33";
  function text(c,s,x,y,n,color=ink,bold=false,align="left"){
    c.fillStyle=color;c.textAlign=align;c.textBaseline="middle";c.font=(bold?"700 ":"500 ")+n+"px system-ui,sans-serif";c.fillText(s,x,y);
  }
  function box(c,x,y,w,h,r,fill,edge){
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(edge){c.lineWidth=2;c.strokeStyle=edge;c.stroke()}
  }
  function oval(c,x,y,rx,ry,angle,fill){
    c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);c.fill();
  }
  function shape(c,points,fill){
    c.fillStyle=fill;c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.closePath();c.fill();
  }
  function drawFlower(c,kind,x,selected,focused){
    const y=133;
    oval(c,x,223,46,6,0,"#846f5138");
    c.strokeStyle="#386b50";c.lineWidth=5;c.beginPath();c.moveTo(x,191);c.quadraticCurveTo(x+3,166,x,y);c.stroke();
    oval(c,x-9,163,13,5,.52,"#508459");oval(c,x+9,155,13,5,-.56,"#355f4b");
    if(kind===0){
      c.fillStyle="#c84d75";c.beginPath();c.moveTo(x-17,y-15);c.lineTo(x-5,y-7);c.lineTo(x,y-22);c.lineTo(x+6,y-8);c.lineTo(x+17,y-15);c.bezierCurveTo(x+17,y+13,x-14,y+18,x-17,y-15);c.fill();
    }else if(kind===1){
      for(let j=0;j<10;j++){const a=j*Math.PI/5;oval(c,x+Math.cos(a)*13,y+Math.sin(a)*13,11,5,a,"#fffdeb")}
      oval(c,x,y,8,8,0,"#db9d30");
    }else if(kind===2){
      for(let j=0;j<5;j++){const a=j*Math.PI*2/5-.3;oval(c,x+Math.cos(a)*10,y+Math.sin(a)*10,11,9,a,"#8053a1")}
      oval(c,x,y,4,4,0,"#fff0aa");
    }else{
      for(let j=0;j<4;j++){const a=j*Math.PI/2+.6;oval(c,x+Math.cos(a)*10,y+Math.sin(a)*10,13,10,a,"#e25c3e")}
      oval(c,x,y,7,6,0,"#433c33");
    }
    shape(c,[[x-26,185],[x+26,185],[x+20,219],[x-19,219]],selected?"#ab6348":"#c97a56");
    box(c,x-30,178,60,11,3,"#c57552");box(c,x-21,193,42,12,2,"#e7ae7a");
    box(c,x-65,229,130,31,14,selected?"#305844":focused?"#ecf7d9":"#faf0d9",focused?"#456c58":"#bcb39a");
    text(c,flowers[kind],x,244,17,selected?"#f7f2d8":ink,true,"center");
    if(selected)text(c,"✓",x+49,244,15,"#fcf2ce",true,"center");
  }
  window.makeGame=api=>{
    let bed=0, order, cursor=0, selected=-1, message="", finished=false;
    function reset(){const goal=beds[bed].solution;order=[goal[2],goal[0],goal[3],goal[1]];selected=-1;cursor=0}
    reset();
    function choose(i){
      if(finished)return;cursor=i;
      if(selected<0){selected=i;message="Yer değiştirecek ikinci saksıyı seç.";return}
      [order[selected],order[i]]=[order[i],order[selected]];selected=-1;message="";
    }
    function check(){
      if(finished)return;
      if(!order.every((val,i)=>val===beds[bed].solution[i])){message="Sıra tutmadı. Üç ipucunu birlikte kontrol et.";return}
      api.score((bed+1)*100);
      bed++;
      if(bed===beds.length){finished=true;api.end(true,"Dört tezgâhın çiçekleri de doğru sırada.");return}
      reset();message="Doğru! Sıradaki tezgâhı düzenle.";
    }
    return {update(){},draw(c){
      const active=beds[Math.min(bed,beds.length-1)];
      c.fillStyle="#ecead3";c.fillRect(0,0,720,450);
      const wash=c.createLinearGradient(0,60,0,218);wash.addColorStop(0,"#92bba5");wash.addColorStop(1,"#dae8c1");
      c.fillStyle=wash;c.fillRect(0,55,720,165);
      oval(c,607,95,31,31,0,"#ebd994");for(let i=0;i<5;i++){c.fillStyle="#668c7568";c.fillRect(i*171-5,55,6,165)}
      c.fillStyle="#6f977263";c.fillRect(0,105,720,4);
      c.fillStyle="#dec19b";c.fillRect(0,213,720,54);c.fillStyle="#b49169";c.fillRect(0,216,720,4);
      text(c,"SAKSI SIRRI",23,29,21,ink,true);text(c,"TEZGÂH  "+Math.min(bed+1,4)+" / 4",697,29,16,ink,true,"right");
      for(let i=0;i<4;i++)drawFlower(c,order[i],99+174*i,i===selected,i===cursor);
      box(c,13,278,694,157,12,"#fffae9","#b7ab8e");
      text(c,"Bahçıvanın notu",28,300,21,ink,true);
      active.clues.forEach((s,i)=>text(c,"• "+s,28,328+i*23,16,ink));
      box(c,504,307,183,46,9,"#345c47");text(c,"Sırayı kontrol et",596,330,17,"#fff7e3",true,"center");
      text(c,"Klavye: ← → · Enter · K",595,371,13,"#4e6257",false,"center");
      text(c,message||"Yer değiştirmek için iki saksı seç.",28,413,15,"#685139",true);
    },press(x,y){if(y>=81&&y<263){const i=Math.round((x-99)/174);if(i>=0&&i<4)choose(i)}else if(x>=501&&x<=691&&y>=304&&y<=357)check()},
    key(k){if(finished)return;if(k==="arrowleft")cursor=(cursor+3)%4;else if(k==="arrowright")cursor=(cursor+1)%4;else if(k==="enter"||k===" ")choose(cursor);else if(k==="k")check();else if(k==="escape"){selected=-1;message=""}}};
  };
})();
