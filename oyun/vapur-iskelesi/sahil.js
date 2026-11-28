"use strict";
window.CizSahil = function (canvas, elapsed, dock, arrival) {
  const context = canvas.getContext("2d");
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const scale = height / 350;
  if (canvas.width !== Math.round(width * pixelRatio) || canvas.height !== Math.round(height * pixelRatio)) {
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
  }
  const g = context;
  const w = width / scale;
  g.setTransform(pixelRatio * scale, 0, 0, pixelRatio * scale, 0, 0);
  function rect(x,y,a,b,color) { g.fillStyle=color; g.fillRect(x,y,a,b); }
  function shape(color,points,outline) {
    g.fillStyle=color; g.beginPath(); g.moveTo(...points[0]);
    for (const p of points.slice(1)) g.lineTo(...p);
    g.closePath();g.fill();
    if (outline) {g.strokeStyle=outline;g.lineWidth=1.6;g.stroke();}
  }
  function line(color,points,thickness) {
    g.strokeStyle=color;g.lineWidth=thickness;g.beginPath();g.moveTo(...points[0]);
    for(const p of points.slice(1))g.lineTo(...p);
    g.stroke();
  }
  function circle(x,y,r,color) {g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();}
  const ink="#28454b", red="#b84230", cream="#fff0ce", t=elapsed;
  const sky=g.createLinearGradient(0,0,0,200);
  sky.addColorStop(0,"#8fbdbd");sky.addColorStop(.64,"#e4d8ae");sky.addColorStop(1,"#f5c995");
  rect(0,0,w,205,sky);
  circle(w*.76,78,36,"#fff0bf");
  for(let i=0;i<5;i++) {
    const x=((i*189+t*1.5)%(w+90))-45, y=38+(i*27)%74;
    line("#f7eacc",[[x,y],[x+16,y],[x+22,y-3],[x+39,y-3]],2.2);
  }
  const hills=[[0,190]];
  for(let i=0;i<=w+10;i+=8) hills.push([i,145+Math.sin(i*.012)*12+Math.sin(i*.032+.5)*7]);
  hills.push([w+10,196]);shape("#8fa5a0",hills);
  for(let i=0;i<w+35;i+=16){
    const y=168-((i*13+11)%20);
    rect(i,y,14,190-y,"#778e87");shape("#778e87",[[i-1,y],[i+7,y-5],[i+15,y]]);
  }
  function mosque(x,y,s){
    g.save();g.translate(x,y);g.scale(s,s);
    circle(0,-18,16,"#617e79");rect(-20,-18,40,21,"#617e79");
    line("#617e79",[[0,-34],[0,-40]],1.5);
    for(const v of [-28,28]){
      rect(v-2,-35,4,38,"#617e79");rect(v-3,-31,6,2,"#617e79");
      shape("#617e79",[[v-2,-35],[v,-48],[v+2,-35]]);
    }
    g.restore();
  }
  mosque(w*.29,174,.8);
  const tower1=w*.64,tower2=w*.90,deck=175;
  line("#778881",[[tower1-65,deck],[tower2+70,deck]],4);
  for (const x of [tower1,tower2]) {
    rect(x-2.4,122,4.8,59,"#738780");
  }
  const cable=[];
  for(let i=0;i<=18;i++){
    const p=i/18,x=tower1+(tower2-tower1)*p,y=125+27*4*p*(1-p);
    cable.push([x,y]);if(i%2===0)line("#7e9187",[[x,y],[x,deck]],1);
  }
  line("#71867e",cable,1.8);
  line("#71867e",[[tower1-70,deck],[tower1-17,144],[tower1,125]],1.8);
  line("#71867e",[[tower2,125],[tower2+20,145],[tower2+70,deck]],1.8);
  for(let i=0;i<w+20;i+=24){
    const y=171+Math.abs(Math.sin(i*.14))*5;
    rect(i,y,21,15,i%48?"#b98c70":"#d1ad83");
    shape("#996f59",[[i-1,y],[i+5,y-5],[i+17,y-5],[i+22,y]]);
    for(let j=3;j<19;j+=6)rect(i+j,y+3,2,5,"#657878");
  }
  const water=g.createLinearGradient(0,183,0,350);
  water.addColorStop(0,"#91b9ad");water.addColorStop(.25,"#579d99");water.addColorStop(1,"#276c73");
  rect(0,184,w,166,water);
  for(let i=0;i<115;i++) {
    const y=187+((i*37)%159);
    const x=((i*149+t*(y-170)*.10)%(w+55))-30;
    rect(x,y,3+(i*11)%24,y<215?1:1.7,i%3?"#b1ceba88":"#f3dab199");
  }
  for(let i=0;i<5;i++){
    const x=w*.55+Math.sin(t*.14+i*1.6)*30+i*12, y=64+i*6+Math.sin(t*.9+i)*2;
    line("#4b6667",[[x-5,y-2],[x-2,y-1],[x,y+1],[x+3,y-2],[x+6,y-3]],1.4);
  }
  const factor=Math.min(1.17,(w-35)/305);
  const x=w*.52+(arrival>0?Math.sin((1-arrival)*Math.PI)*10:0);
  g.save();g.translate(x,257+Math.sin(t*1.4)*1.2);g.scale(factor,factor);
  for(let i=0;i<4;i++) line("#c5d5b7",[[-107-i*7,4+i*3],[-135-i*6,6+i*3],[-157-i*2,5+i*3]],1.4);
  shape(ink,[[-133,-16],[134,-22],[119,3],[96,10],[-105,10],[-122,4]]);
  shape("#cf6347",[[-128,-11],[128,-17],[125,-12],[-123,-5]]);
  shape(cream,[[-122,-23],[-102,-32],[102,-35],[132,-24],[133,-20],[-131,-14]],ink);
  rect(-99,-42,196,14,cream);rect(-99,-44,198,4,red);
  rect(-73,-58,133,14,cream);rect(-78,-61,143,4,"#384f51");
  rect(28,-71,36,11,cream);rect(24,-73,43,3,"#344f52");
  for(let i=0;i<12;i++)rect(-93+i*16,-40,9,7,"#416875");
  for(let i=0;i<9;i++)rect(-68+i*14,-55,8,7,"#496c71");
  for(let i=0;i<3;i++)rect(32+i*10,-69,6,6,"#406972");
  shape("#c18b48",[[-44,-61],[-45,-85],[-32,-85],[-29,-61]],ink);
  shape(red,[[-45,-82],[-32,-82],[-31,-77],[-45,-77]]);
  shape(ink,[[-46,-87],[-32,-87],[-32,-83],[-46,-83]]);
  for(let i=0;i<3;i++) circle(-44-i*8,-94-i*3+Math.sin(t*1.5+i),4+i,"#d3ccb166");
  line(ink,[[65,-61],[65,-91]],1.8);
  shape(red,[[65,-91],[81,-88],[65,-84]]);
  line(ink,[[-105,-32],[-105,-48],[-103,-48]],1.5);
  const palette=["#b74632","#256e71","#765887"];
  circle(-3,-71,10,cream);circle(-3,-71,8,palette[dock] || red);
  g.font="bold 10px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillStyle=cream;g.fillText(["●","◆","▲"][dock] || "●",-3,-70);
  for (const bx of [-76,74]){circle(bx,-26,5,red);circle(bx,-26,2.5,cream);}
  g.restore();
  const pierY=308;
  for(let p=0;p<3;p++){
    const center=w*(.17+p*.33),bw=Math.min(w*.22,112);
    rect(center-bw*.37,pierY+10,6,36,"#464f46");rect(center+bw*.32,pierY+10,6,34,"#464f46");
    shape("#c6a176",[[center-bw*.39,pierY],[center+bw*.38,pierY],[center+bw*.55,pierY+12],[center-bw*.55,pierY+12]],ink);
    rect(center-bw*.55,pierY+12,bw*1.1,5,"#7c624c");
    rect(center-2,pierY-27,4,28,ink);circle(center,pierY-31,10,ink);circle(center,pierY-31,8,palette[p]);
    g.font="bold 10px sans-serif";g.fillStyle=cream;g.textAlign="center";g.textBaseline="middle";g.fillText(["●","◆","▲"][p],center,pierY-30);
  }
};
