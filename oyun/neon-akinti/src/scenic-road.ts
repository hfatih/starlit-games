import * as T from 'three';
import { track, type CourseId, type TrackFrame } from './track';
import { makeRibbon, point, Scenery, seeded, texture, v } from './scenic-kit';

type DayCourseId = Exclude<CourseId, 'liman'>;
const colors: Record<DayCourseId, { pavement: string; stripe: string; curb: string; base:string; rail: string }> = {
  sahil: {pavement:'#576368',stripe:'#f3ecce',curb:'#ce5440',base:'#d0b799',rail:'#e7ddc5'},
  orman: {pavement:'#987149',stripe:'#f1dc9f',curb:'#4f7055',base:'#74533b',rail:'#9c7048'},
  kanyon: {pavement:'#b47c51',stripe:'#ffedc9',curb:'#aa4833',base:'#9f6045',rail:'#aa8162'},
  kar: {pavement:'#6f7980',stripe:'#f3d574',curb:'#537caa',base:'#939b9c',rail:'#899ba4'},
  bag: {pavement:'#74736b',stripe:'#eee4bd',curb:'#925666',base:'#b19c7b',rail:'#aa9577'},
};
function wrapped(w:number,h:number,draw:(ctx:CanvasRenderingContext2D)=>void) {
  const t=texture(w,h,draw);t.wrapT=T.RepeatWrapping;return t;
}
function asphalt(id:DayCourseId) {
  const p=colors[id], rand=seeded(5391);
  const tex=wrapped(512,256,c=>{
    c.fillStyle=p.pavement;c.fillRect(0,0,512,256);
    if(id==='orman'){
      for(let y=0;y<256;y+=16){
        const cut = 75+rand()*355;
        c.fillStyle='rgba(39,23,10,'+(.05+.10*rand())+')';c.fillRect(0,y,512,16);
        c.fillStyle='#67513a';c.fillRect(0,y,512,1.3);c.fillRect(cut,y,1.6,16);
        c.fillStyle='#c09b70';c.fillRect(0,y+1.3,512,.8);
        for(let n=0;n<15;n++){
          const x=rand()*512, cy=y+3+rand()*11, len=8+rand()*77;
          c.strokeStyle=rand()<.55?'rgba(64,40,22,.24)':'rgba(244,221,172,.32)';c.lineWidth=.5+rand()*.6;
          c.beginPath();c.moveTo(x,cy);c.bezierCurveTo(x+len*.29,cy-1.7,x+len*.6,cy+1.8,x+len,cy);c.stroke();
        }
        for (const x of [13,cut-5,cut+7,497]){c.fillStyle='#55493d';c.fillRect(x,y+6,2.1,2.2);}
      }
    }else{
      for(let i=0;i<12000;i++){
        const light=rand()<.52;
        c.fillStyle=light?'rgba(255,254,226,.088)':'rgba(21,24,22,.105)';
        c.fillRect(rand()*512,rand()*256,1+rand()*1.6,1+rand()*1.5);
      }
      for(const x of [42,126,213,296,383,465]){
        const tint=c.createLinearGradient(x-12,0,x+12,0);
        tint.addColorStop(0,'rgba(30,25,27,0)');tint.addColorStop(.5,'rgba(30,25,27,.102)');tint.addColorStop(1,'rgba(30,25,27,0)');
        c.fillStyle=tint;c.fillRect(x-12,0,24,256);
      }
      if(id==='kar')for(let j=0;j<1150;j++){
        const x=Math.pow(rand(),2.0)*22;
        c.fillStyle='rgba(219,227,225,.33)';c.fillRect(rand()<.5?x:510-x,rand()*256,1+rand()*4,1+rand()*7);
      }
    }
    // Exactly two separators; each turn keeps its full three usable lanes.
    c.fillStyle=p.stripe;
    for(const x of [512/3,1024/3]){
      c.fillRect(x-2,0,4,116);
      for(let i=0;i<75;i++){c.fillStyle='rgba(81,75,64,.15)';c.fillRect(x-2+rand()*4,rand()*116,.8,1.8);}
      c.fillStyle=p.stripe;
    }
    c.fillStyle='#f4ebdc';c.fillRect(4,0,3,256);c.fillRect(505,0,3,256);
  });
  return new T.MeshLambertMaterial({map:tex,side:T.DoubleSide});
}
function sign(scene:T.Scene,f:TrackFrame,offset:number,y:number,w:number,h:number,map:T.Texture) {
  const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,side:T.DoubleSide}));
  panel.rotation.y=f.heading+Math.PI;panel.position.copy(point(f,offset,y));scene.add(panel);
}
function chevron(direction:number){
  return texture(192,64,c=>{
    c.fillStyle='#292e2d';c.fillRect(0,0,192,64);
    c.fillStyle='#f5c95d';c.fillRect(2,2,188,3);c.fillRect(2,59,188,3);
    if(direction<0){c.translate(192,0);c.scale(-1,1);}
    for(const x of [8,70,132]){
      c.beginPath();c.moveTo(x,10);c.lineTo(x+21,10);c.lineTo(x+43,32);c.lineTo(x+21,54);c.lineTo(x,54);c.lineTo(x+22,32);c.closePath();c.fill();
    }
  });
}
function kerbMat(id:DayCourseId){
  const p=colors[id];return new T.MeshLambertMaterial({side:T.DoubleSide,map:wrapped(16,64,c=>{
    c.fillStyle='#e8dec8';c.fillRect(0,0,16,64);c.fillStyle=p.curb;c.fillRect(0,0,16,32);
    c.fillStyle='rgba(60,55,44,.19)';c.fillRect(0,0,16,1);c.fillRect(0,32,16,1);
  })});
}

export function buildRoad(scene:T.Scene,b:Scenery,id:DayCourseId){
  const p=colors[id], span=(f:TrackFrame):[number,number]=>[-f.width*.5,f.width*.5];
  makeRibbon(scene,span,[0,0],asphalt(id),0,track.length,track.length/Math.round(track.length/8));
  const curb=kerbMat(id), wall=new T.MeshLambertMaterial({color:p.base,side:T.DoubleSide});
  for(const side of [-1,1]){
    makeRibbon(scene,f=>[side*(f.width*.5-.40),side*f.width*.5],[.028,.065],curb,0,track.length,track.length/Math.round(track.length/5.2));
    makeRibbon(scene,f=>[side*f.width*.5,side*(f.width*.5+.24)],[.068,-.59],wall);
    // The wall's inside face is the physics edge. It also follows the seam.
    makeRibbon(scene,f=>[side*f.width*.5,side*f.width*.5],[.067,.50],wall);
    makeRibbon(scene,f=>[side*f.width*.5,side*(f.width*.5+.35)],[.50,.50],wall);
    const pillars=Math.ceil(track.length/(id==='orman'?5.2:8.7));
    for(let j=0;j<pillars;j++){
      const f=track.at(j/pillars*track.length),g=track.at((j+1)/pillars*track.length);
      const edge=side*(f.width*.5+.20), end=side*(g.width*.5+.20);
      const bridge=id==='orman'||id==='kar'||(id==='sahil'&&f.sector===0);
      if(bridge){
        const height=id==='orman'?1.08:.86;
        b.box.add(point(f,edge,height*.5),v(.22,height,.25),p.rail,f.heading);
        b.beam(point(f,edge,height),point(g,end,height),id==='orman'?.21:.12,id==='orman'?.19:.11,p.rail);
        if(id==='orman') b.beam(point(f,edge,.48),point(g,end,.48),.13,.15,'#71513a');
      }else{
        b.box.add(point(f,edge,.56),v(.32,.38,.31),p.rail,f.heading);
        b.box.add(point(f,edge,.75),v(.36,.065,.35),j%2?'#eee4d1':p.curb,f.heading);
      }
    }
  }
  const finish=new T.MeshLambertMaterial({side:T.DoubleSide,map:texture(256,32,c=>{
    for(let row=0;row<2;row++)for(let col=0;col<16;col++){
      c.fillStyle=(row+col)%2?'#292d31':'#f6efe0';c.fillRect(col*16,row*16,16,16);
    }
  })});
  makeRibbon(scene,span,[.035,.035],finish,-.60,.60,1.2);
  const banner=texture(768,96,c=>{
    c.fillStyle=p.curb;c.fillRect(0,0,768,96);
    c.fillStyle='#f5ead6';c.fillRect(0,7,768,2);c.fillRect(0,86,768,2);
    c.textBaseline='middle';c.textAlign='center';c.font='bold 49px sans-serif';c.fillText(track.course.name.toLocaleUpperCase('tr-TR'),384,49);
    for(const x of [18,708])for(let j=0;j<4;j++){c.fillStyle=j%2?'#fff1d6':'#2c3a37';c.fillRect(x+j*9,31,9,17);c.fillStyle=j%2?'#2c3a37':'#fff1d6';c.fillRect(x+j*9,48,9,17);}
  });
  // Put the arch beyond the start positions while keeping the menu car in the foreground.
  const start=track.at(14), width=start.width+2.9;
  for(const side of [-1,1]){
    const offset=side*(width/2);
    b.box.add(point(start,offset,3.03),v(.38,6.1,.47),id==='orman'?'#69503b':'#52625e',start.heading);
    b.box.add(point(start,offset,.58),v(.82,1.16,.94),p.base,start.heading);
    b.beam(point(start,offset,4.7),point(start,offset-side*1.3,5.98),.19,.19,p.rail);
  }
  b.box.add(point(start,0,6.2),v(width+.48,.29,.46),p.rail,start.heading);
  sign(scene,start,0,5.91,width*.68,1.46,banner);
  const arrows=[chevron(-1),chevron(1)];
  // One board per strong, isolated bend. Sample the upcoming heading so the board faces the entry.
  let previous=-100;
  for(let s=38;s<track.length-24;s+=4){
    const turn=track.at(s),delta=track.at(s+10).heading-track.at(s-10).heading;
    const angle=Math.atan2(Math.sin(delta),Math.cos(delta));
    if(Math.abs(angle)<.35||s-previous<68||Math.abs(turn.curvature)<.015)continue;
    const f=track.at(s-23), dir=angle<0?1:-1,side=-dir*(f.width/2+1.80);
    b.box.add(point(f,side,1.40),v(.16,2.8,.18),'#525b53',f.heading);
    sign(scene,f,side,2.4,3.55,1.18,arrows[dir>0?1:0]);previous=s;
  }
  const chargeTex=texture(128,256,c=>{
    c.fillStyle='#488b79';c.fillRect(0,0,128,256);
    c.strokeStyle='#eff4bb';c.lineWidth=3;c.strokeRect(3,3,122,250);
    c.fillStyle='#ccefbc';
    for(const y of [34,108,182])for(const x of [31,91]){
      c.beginPath();c.moveTo(x-20,y+30);c.lineTo(x,y);c.lineTo(x+20,y+30);c.lineTo(x,y+18);c.closePath();c.fill();
    }
  });
  const strips=track.strips.map(strip=>{
    const mat=new T.MeshBasicMaterial({map:chargeTex,side:T.DoubleSide});
    makeRibbon(scene,()=>[strip.offset-strip.width/2,strip.offset+strip.width/2],[.044,.044],mat,strip.s,strip.s+strip.length,strip.length);
    return mat;
  });
  return {update(used?:readonly boolean[]){
    strips.forEach((mat,i)=>mat.color.setHex(used?.[i]?0x69796e:0xffffff));
  }};
}
