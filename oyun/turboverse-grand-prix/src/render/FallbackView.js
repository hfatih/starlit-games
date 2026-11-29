// A depth-sorted Canvas road renderer for machines without WebGL2. It consumes
// the same race poses, collision objects and road frames as the WebGL view.
import { DRIVERS, KARTS, PARTS } from '../data/index.js';

const TAU = Math.PI * 2;
const INK = '#202539';
const CREAM = '#ffe5b6';
const between = (x, lo, hi) => Math.max(lo,Math.min(hi,x));
const find = (list, entry) => list.find(v=>v.id===(entry?.id ?? entry)) || list[0];
function face(c,fill,points) {
  c.beginPath();c.moveTo(points[0][0],points[0][1]);
  for(let i=1;i<points.length;i++) c.lineTo(points[i][0],points[i][1]);
  c.closePath();c.fillStyle=fill;c.fill();
}
function oval(c,x,y,rx,ry,color) {
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,TAU);c.fill();
}
function line(c,points,stroke,width) {
  c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++) c.lineTo(...points[i]);
  c.strokeStyle=stroke;c.lineWidth=width;c.stroke();
}
function drawKart(c,racer,build,front,side,time) {
  const k=racer.kart||KARTS[0],d=racer.character||DRIVERS[0];
  const body=PARTS.paint.find(p=>p.id===build?.paint)?.color||k.color;
  const accent=k.accent,helmet=d.color;
  const width=k.width/1.86, long=k.length/3.05;
  const hover=k.wheelStyle==='hover';
  const s=between(side,-1,1),dx=s*0.35;
  const hasPart=key=>Boolean(build?.[key]&&build[key]!=='stock');
  c.save(); c.scale(width,1);
  oval(c,0,.01,1.15,.23,'#1e253868');
  if(hasPart('neon')) oval(c,0,-.06,1.06,.18,find(PARTS.neon,build.neon).color||'#71f7cd');
  if(racer.boost>0 && !front) for(const dir of [-1,1]){
    const flick=.06*Math.sin(time*48+dir);
    face(c,PARTS.trail.find(p=>p.id===build?.trail)?.color||'#ff9768',[[dir*.52-.13,-.28],[dir*.52+.13,-.28],[dir*.54,.22+flick]]);
    face(c,'#ffdf91',[[dir*.52-.07,-.27],[dir*.52+.07,-.27],[dir*.54,.14+flick]]);
  }
  const tire=hover?.20:(k.wheelStyle==='monster'||build?.wheels==='chunky'?.40:.30);
  for(const dir of [-1,1]){
    oval(c,dir*.61+dx,-.53,tire*.68,tire*.90,'#323443');
    oval(c,dir*.84,-.27,tire,tire*.90,INK);
    oval(c,dir*.88,-.28,tire*.8,tire*.74,hover?'#82f9e3':'#3f4052');
    oval(c,dir*.90,-.26,tire*.62,tire*.47,build?.wheels==='ring'?accent:'#252c39');
    for(let j=0;j<3;j++){
      const y=-.38+j*.092;
      line(c,[[dir*.84-tire*.48,y],[dir*.84-.035,y+.025],[dir*.84+tire*.51,y-.001]],'#535666',.024);
    }
  }
  // The chassis silhouette and paint remain visible in the chase view.
  face(c,'#263a46',[[-.80,-.26],[-.64+dx,-.75],[.56+dx,-.79],[.84,-.29],[.63,-.09],[-.59,-.09]]);
  face(c,body,[[-.83,-.32],[-.62+dx,-.69*long],[.56+dx,-.73*long],[.83,-.34],[.62,-.19],[-.60,-.17]]);
  face(c,accent,[[-.81,-.31],[-.64,-.39],[-.33,-.34],[-.38,-.26]]);
  face(c,accent,[[.34,-.33],[.67,-.42],[.82,-.34],[.44,-.26]]);
  if(hasPart('decal')) for(const dir of [-1,1]) face(c,CREAM,[[dir*.36,-.4],[dir*.4,-.67],[dir*.48,-.69],[dir*.44,-.39]]);
  const hx=dx*.8,hy=-1.14;
  oval(c,hx,hy+.40,.38,.30,helmet);
  if(['pointed','horns','long','spikes','crest'].includes(d.ears)){
    for(const dir of [-1,1]){
      const height=d.ears==='long'?.75:.55;
      face(c,d.fur||helmet,[[hx+dir*.17,hy-.11],[hx+dir*.40,hy-height],[hx+dir*.43,hy-.03]]);
      face(c,'#f2bb8c',[[hx+dir*.25,hy-.12],[hx+dir*.38,hy-height+.12],[hx+dir*.38,hy-.07]]);
    }
  } else if(d.ears==='antenna') {
    line(c,[[hx,hy-.19],[hx+.11,hy-.51]],INK,.06);
    oval(c,hx+.12,hy-.53,.07,.07,accent);
  }
  oval(c,hx,hy,.43,.36,helmet);
  face(c,d.accent,[[hx-.09,hy-.34],[hx+.06,hy-.35],[hx+.12,hy+.25],[hx-.05,hy+.24]]);
  for(const dir of [-1,1]) {
    oval(c,hx+dir*.374,hy+.025,.075,.095,'#304750');
    oval(c,hx+dir*.386,hy+.025,.043,.055,d.accent);
  }
  if(front){
    oval(c,hx,hy+.10,.39,.23,d.fur||'#bd885e');
    oval(c,hx,hy+.20,.23,.12,CREAM);
    oval(c,hx,hy+.13,.09,.052,INK);
    oval(c,hx,hy-.02,.41,.138,INK);
    for(const dir of [-1,1]) oval(c,hx+dir*.18,hy-.018,.145,.093,d.visor==='amber'?'#e7a759':'#84c9c6');
  } else {
    line(c,[[hx-.4,hy+.075],[hx,hy+.15],[hx+.41,hy+.07]],'#214652',.07);
    oval(c,hx-.15,hy-.2,.13,.055,'#e2efcd');
    if(d.shape==='fox'||d.shape==='hare') oval(c,hx,hy+.35,.13,.10,d.fur);
  }
  const wing=hasPart('spoiler')?.18:0;
  if(!front){
    for(const dir of [-1,1]) line(c,[[dir*.46,-.28],[dir*.53,-.53-wing]],INK,.085);
    face(c,body,[[-.84,-.55-wing],[-.74,-.63-wing],[.76,-.63-wing],[.86,-.55-wing],[.7,-.49-wing],[-.73,-.49-wing]]);
    line(c,[[-.76,-.50-wing],[.72,-.49-wing]],'#eff8d8',.035);
    c.fillStyle='#233541';c.fillRect(-.38,-.31,.76,.17);
    for(let i=0;i<6;i++){c.fillStyle=i%2?'#76918b':'#465867';c.fillRect(-.29+i*.105,-.29,.048,.105);}
    for(const dir of [-1,1]) {
      oval(c,dir*.47,-.15,.082,.051,'#647583');
      oval(c,dir*.47,-.15,.059,.032,INK);
    }
    for(const dir of [-1,1]) oval(c,dir*.50,-.23,.087,.052,racer.braking?'#ff686d':'#d86e70');
    if(hasPart('engine')) oval(c,.02,-.41,.22,.09,build.engine==='ion'?'#9dd2df':'#72828e');
    if(hasPart('exhaust')) for(const dir of [-1,1]) oval(c,dir*.39,-.18,.065,.04,INK);
  } else {
    face(c,accent,[[-.19,-.43],[.08,-.45],[.18,-.21],[-.13,-.20]]);
    for(const dir of [-1,1]) oval(c,dir*.48,-.35,.13,.045,CREAM);
  }
  if(racer.shield>0){
    c.strokeStyle='#a7f1ff';c.lineWidth=.045;c.beginPath();c.ellipse(0,-.67,1.18,1.06,0,0,TAU);c.stroke();
  }
  c.restore();
}

function sprite(c,kind,color,clock) {
  if(kind==='palm'){
    face(c,'#8c6766',[[-.1,0],[.24,0],[.42,-2.8],[.18,-2.86]]);
    for(let n=0;n<6;n++){
      const side=n<3?-1:1,j=n%3;
      face(c,['#448c82','#3c7477','#31716e'][j],[[.3,-2.74],[.3+side*(.75+j*.22),-3.6+j*.28],[.3+side*(1.38+j*.18),-3.05+j*.31],[.3+side*.63,-3.01+j*.15]]);
    }
  } else if(kind==='fir'||kind==='tree'){
    c.fillStyle='#655b55';c.fillRect(-.12,-1.5,.24,1.5);
    if(kind==='fir') for(let j=0;j<3;j++)face(c,j%2?'#648e86':'#517e77',[[-1.05+j*.16,-.65-j*.65],[0,-2.7-j*.47],[1.05-j*.16,-.65-j*.65]]);
    else for(let i=0;i<4;i++)oval(c,Math.cos(i*2)*.5,-2-i*.17,.86,1,i%2?'#6ea486':'#558a78');
  } else if(kind==='tower'||kind==='pillar'){
    face(c,'#393d51',[[-.7,0],[-.7,-3.8],[.55,-3.8],[.72,-3.55],[.72,0]]);
    face(c,color,[[-.7,-3.75],[-.63,-3.9],[.55,-3.9],[.65,-3.75]]);
    for(let i=0;i<4;i++){c.fillStyle=color;c.fillRect(-.5,-3.35+i*.73,.24,.11);c.fillRect(.04,-3.35+i*.73,.30,.11);}
  } else if(kind==='crystal'||kind==='rock'){
    face(c,kind==='rock'?'#765b63':color,[[-.8,0],[-.61,-1.3],[.12,-2.6],[.7,-1],[.6,0]]);
    face(c,kind==='rock'?'#514859':'#7292b1',[[.12,-2.6],[.7,-1],[.6,0],[.21,-.12]]);
  } else if(kind==='flag'){
    c.fillStyle='#3f4f5b';c.fillRect(-.07,-2.75,.14,2.75);
    face(c,color,[[0,-2.75],[1.2,-2.52],[.87,-2.13],[0,-2.29]]);
  } else if(kind==='cactus'){
    line(c,[[0,0],[0,-2.8]],'#659278',.48);
    line(c,[[.1,-1.1],[.63,-1.35],[.63,-1.91]],'#659278',.30);
    line(c,[[-.07,-1.6],[-.48,-1.74],[-.48,-2.2]],'#508672',.28);
  } else if(kind==='box'||kind==='decoy'){
    const bob=Math.sin(clock*3)*.09;
    c.translate(0,bob-.92);const turn=.16*Math.sin(clock*2);
    face(c,'#3f8daa',[[0,-.85],[-.62,-.48],[-.64,.27],[-.02,.66],[.65,.28],[.65,-.49]]);
    face(c,kind==='decoy'?'#de92b5':'#8df5d4',[[0,-.85],[-.62,-.48],[turn,-.07],[.65,-.49]]);
    face(c,'#6192c8',[[turn,-.07],[.65,-.49],[.65,.28],[-.02,.66]]);
    c.fillStyle=CREAM;c.font='bold .78px sans-serif';c.textAlign='center';c.fillText('?',-.26,.24);
  } else if(kind==='coin'||kind==='token'){
    c.translate(0,-.85+Math.sin(clock*3)*.08);
    const w=.28+.14*Math.abs(Math.cos(clock*2));
    oval(c,.06,0,w,.48,'#b87548');oval(c,0,-.03,w,.47,kind==='coin'?'#ffd87e':'#b4f4df');
    line(c,[[-w*.3,.15],[w*.1,-.19],[w*.39,-.04]],'#ad7950',.07);
  } else if(kind==='ramp'||kind==='pad'){
    face(c,kind==='pad'?'#5bd4bd':'#cda078',[[-1,0],[-.65,-.35],[.66,-.35],[1,0]]);
    face(c,CREAM,[[-.48,-.08],[0,-.31],[.47,-.08],[0,-.19]]);
  } else if(kind==='water'||kind==='ice'){
    oval(c,0,-.05,1.05,.2,'#94d7e0');oval(c,-.16,-.08,.61,.08,'#d5f2e4');
  } else if(['lava','rocket','disc','mine','trail','bubble'].includes(kind)){
    oval(c,0,-.6,.48,.50,color);oval(c,-.12,-.77,.17,.19,CREAM);
  } else {
    face(c,'#374653',[[-.8,0],[-.57,-.91],[.59,-.91],[.83,0]]);
    face(c,'#efa46e',[[-.7,-.2],[-.54,-.49],[.64,-.49],[.73,-.2]]);
  }
}

const flora={coast:'palm',city:'tower',volcano:'rock',crystal:'crystal',garden:'tree',desert:'cactus',ice:'fir',cyber:'tower',carnival:'flag',forest:'tree',space:'pillar',stadium:'flag'};

export class FallbackView {
  constructor(canvas,settings={}) {
    this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false});
    if(!this.ctx) throw new Error('2B çizim yüzeyi açılamadı.');
    this.settings=settings;this.clock=0;this.lastRace=null;this.geometry=null;
  }
  setSettings(settings){this.settings={...this.settings,...settings};}
  resize(){
    const box=this.canvas.getBoundingClientRect();
    this.w=Math.max(2,Math.round(box.width));this.h=Math.max(2,Math.round(box.height));
    const dpr=between((globalThis.devicePixelRatio||1)*(Number(this.settings.resolution)||1),.5,1.6);
    const w=Math.round(this.w*dpr),h=Math.round(this.h*dpr);
    if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h;}
    this.ctx.setTransform(w/this.w,0,0,h/this.h,0,0);
  }
  setRace(race){this.lastRace=race;this.geometry=null;this.cam=null;}
  cache(layout){
    if(this.geometry?.layout===layout) return this.geometry;
    const track=layout.track, segments=[],props=[],half=layout.width;
    const steps=Math.ceil(layout.length/4);
    const edge=(i,lane)=>layout.sample((i%steps)/steps,lane);
    for(let i=0;i<steps;i++){
      const lo=edge(i,-half),hi=edge(i,half),lo2=edge(i+1,-half),hi2=edge(i+1,half);
      segments.push({i,lo,hi,lo2,hi2,left:[edge(i,-half-.68),lo,lo2,edge(i+1,-half-.68)],
        right:[hi,edge(i,half+.68),edge(i+1,half+.68),hi2],
        stripe:i%5===0?[edge(i,-.085),edge(i,.085),edge(i+1,.085),edge(i+1,-.085)]:null});
      if(i%4===0 || i%7===0){
        const side=i%2===0?1:-1,seed=((i*93)%71)/71;
        const p=edge(i,side*(half+3.2+seed*12));
        props.push({...p,kind:i%9===0?'flag':flora[track.theme],size:2.2+seed*1.7});
      }
    }
    this.geometry={layout,segments,props};return this.geometry;
  }
  dispose(){this.lastRace=null;this.geometry=null;this.cam=null;}
  backdrop(palette,theme,heading) {
    const c=this.ctx,w=this.w,h=this.h,horizon=this.horizon;
    const sky=c.createLinearGradient(0,0,0,horizon);
    sky.addColorStop(0,palette.sky);sky.addColorStop(1,palette.horizon);
    c.fillStyle=sky;c.fillRect(0,0,w,horizon+1);
    const night=['space','city','cyber','crystal','carnival'].includes(theme);
    if(night){
      c.fillStyle='#f7e5c8';
      for(let i=0;i<45;i++){
        const x=((i*191.23-heading*31)%(w+10)+w+10)%(w+10),y=(i*97.31)%(horizon*.78);
        c.fillRect(x,y,i%4===0?2:1,i%4===0?2:1);
      }
    }
    const sunX=w*(.52+.34*Math.sin(.87-heading)),sunY=horizon*(night?.51:.74),sunRadius=Math.min(h*.09,w*.075);
    oval(c,sunX,sunY,sunRadius,sunRadius,night?'#dfc6ee':'#ffe1a3');
    const mountains=[];
    for(let x=-20;x<w+24;x+=15){
      const a=x/Math.max(180,w*.33)+heading*.72;
      const ridge=Math.abs(Math.sin(a*3.4)+.25*Math.sin(a*9)+.17*Math.cos(a*13));
      mountains.push([x,horizon-h*.085*ridge]);
    }
    face(c,night?'#474765':'#9f8e9b',[[0,horizon+1],...mountains,[w,horizon+1]]);
    const ground=c.createLinearGradient(0,horizon,0,h);
    ground.addColorStop(0,theme==='coast'?palette.water:palette.fog);
    ground.addColorStop(theme==='coast'?.23:.42,palette.ground);ground.addColorStop(1,palette.ground);
    c.fillStyle=ground;c.fillRect(0,horizon,w,h-horizon);
  }
  coords(p){
    const cam=this.cam,dx=p.x-cam.x,dz=p.z-cam.z;
    return {x:dx*cam.cos-dz*cam.sin,y:p.y-cam.y,z:dx*cam.sin+dz*cam.cos};
  }
  px(p){return [this.w*.5+this.f*p.x/p.z,this.horizon-this.f*p.y/p.z];}
  polygon(world,fill,seal=false) {
    const points=world.map(p=>this.coords(p)),clipped=[];
    for(let i=0;i<points.length;i++){
      const a=points[i],b=points[(i+1)%points.length],near=.7;
      if(a.z>=near)clipped.push(a);
      if((a.z>=near)!==(b.z>=near)){
        const t=(near-a.z)/(b.z-a.z);
        clipped.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:near});
      }
    }
    if(clipped.length>=3) {
      face(this.ctx,fill,clipped.map(p=>this.px(p)));
      if(seal){this.ctx.strokeStyle=fill;this.ctx.lineWidth=.65;this.ctx.stroke();}
    }
  }
  camera(race,dt,options){
    const p=race.player,arena=race.layout.kind==='arena';
    let dir=p.heading,dist=this.settings.camera==='close'?5.2:this.settings.camera==='wide'?8.6:6.7;
    if(!arena && !options.lookBack) dir=race.layout.sample(p.progress).heading+(p.yaw||0)*.24;
    if(options.lookBack) dir+=Math.PI;
    if(options.attract){dist=10;dir+=.5;}
    const lift=options.attract?4.7:dist*.5;
    const desired={x:p.x-Math.sin(dir)*dist,y:p.y+lift,z:p.z-Math.cos(dir)*dist,heading:dir};
    const snap=!this.cam||Boolean(options.lookBack)!==this.wasBack||Math.hypot(desired.x-this.cam.x,desired.z-this.cam.z)>18;
    if(snap)this.cam=desired;
    else{
      const t=1-Math.exp(-Math.min(dt,.12)*18);
      for(const k of ['x','y','z'])this.cam[k]+=(desired[k]-this.cam[k])*t;
      const delta=dir-this.cam.heading;
      this.cam.heading+=Math.atan2(Math.sin(delta),Math.cos(delta))*t;
    }
    this.wasBack=Boolean(options.lookBack);
    this.cam.cos=Math.cos(this.cam.heading);this.cam.sin=Math.sin(this.cam.heading);
    this.f=this.h*(this.settings.camera==='wide'?.82:.92);
    this.horizon=this.h*(options.attract?.43:.37);
  }
  render(race,dt=1/60,options={}) {
    if(!race?.player) return;
    if(this.lastRace!==race)this.setRace(race);
    this.resize();this.clock+=Math.min(.12,Math.max(0,dt));
    this.camera(race,dt,options||{});
    const layout=race.layout,arena=layout.kind==='arena',track=arena?layout.arena:layout.track;
    const palette=track.palette, c=this.ctx,far=220,entries=[];
    this.backdrop(palette,track.theme,this.cam.heading);
    const add=(obj,type,size=1)=>{
      const v=this.coords(obj);
      if(v.z<.66||v.z>far||Math.abs(v.x)>v.z*this.w/this.f*.55+size*3) return;
      entries.push({depth:v.z,type,obj,v,size});
    };
    if(arena){
      // The tessellated floor, boundary walls and props share the scene depth list.
      const map=layout.arena,count=56;
      const origin={x:0,y:0,z:0};
      const point=(r,a,y=0)=>({x:r*Math.cos(a),z:r*Math.sin(a),y});
      this.polygon(Array.from({length:count},(_,i)=>point(map.radius,i*TAU/count)),palette.road);
      for(let i=0;i<count;i++){
        const a=i*TAU/count,b=(i+1)*TAU/count,rad=map.radius;
        const outer=point(rad,a),next=point(rad,b);
        if(i%7===0) this.polygon([origin,outer,next],'#536071');
        const middle=point(rad,(a+b)/2);
        const v=this.coords(middle);
        if(v.z>-.5)entries.push({depth:v.z,type:'wall',world:[outer,next,point(rad,b,1.7),point(rad,a,1.7)],fill:i%2?palette.curb:CREAM});
      }
    } else {
      const geometry=this.cache(layout);
      for(const seg of geometry.segments){
        const a=this.coords(seg.lo),b=this.coords(seg.hi2);
        if(Math.max(a.z,b.z)<.5||Math.min(a.z,b.z)>far)continue;
        if(Math.min(Math.abs(a.x),Math.abs(b.x))>Math.max(a.z,b.z)*this.w/this.f*.56+layout.width*1.8)continue;
        entries.push({depth:(a.z+b.z)/2,type:'road',obj:seg});
      }
      for(const prop of geometry.props)add(prop,'prop',prop.size);
      // Finish gantry remains visible when driving in reverse or looking back.
      const start=layout.sample(0),v=this.coords(start);
      if(v.z>1&&v.z<far) entries.push({depth:v.z,type:'finish'});
    }
    for(const p of race.pickups||[]) if(p.active!==false)add(p,'item',p.kind==='ramp'||p.kind==='pad'?Math.max(1.2,(p.width||4)*.5):1);
    for(const h of race.hazards||[]) if(h.active!==false)add(h,'item',arena?(h.radius||2):Math.max(1,(h.width||3)*.45));
    for(const e of race.deployables||[])add(e,'item');
    for(const r of race.racers)if(!r.eliminated)add(r,'racer');
    if(race.ghostPose) add({...race.ghostPose,character:race.player.character,kart:race.player.kart},'ghost');
    for(const e of race.effects||[])add(e,'effect',e.radius||1);
    entries.sort((a,b)=>b.depth-a.depth);
    for(const e of entries) {
      if(e.type==='road'){
        const s=e.obj;
        this.polygon([s.lo,s.hi,s.hi2,s.lo2],palette.road,true);
        this.polygon(s.left,s.i%2?palette.curb:CREAM);this.polygon(s.right,s.i%2?palette.curb:CREAM);
        if(s.stripe)this.polygon(s.stripe,'#d9d5bf');
      } else if(e.type==='wall')this.polygon(e.world,e.fill);
      else if(e.type==='finish'){
        const edges=[-1,1].map(k=>layout.sample(0,k*(layout.width+.5)));
        const [lo,hi]=edges;
        for(const p of edges){
          const s=this.coords(p),t=this.coords({...p,y:p.y+4.7});
          if(s.z>.7)line(c,[this.px(s),this.px(t)],INK,Math.max(1,this.f*.23/s.z));
        }
        for(let j=0;j<14;j++)for(let row=0;row<2;row++){
          const q=(i,k)=>({x:lo.x+(hi.x-lo.x)*i/14,y:lo.y+4.3+k*.38,z:lo.z+(hi.z-lo.z)*i/14});
          this.polygon([q(j,row),q(j+1,row),q(j+1,row+1),q(j,row+1)],(j+row)%2?INK:CREAM);
        }
      } else{
        const [x,y]=this.px(e.v),scale=this.f/e.v.z*e.size;
        if(x<-scale*3||x>this.w+scale*3||y<-30||y>this.h+scale*4)continue;
        c.save();c.translate(x,y);c.scale(scale,scale);
        if(e.type==='racer'||e.type==='ghost'){
          const pose=e.obj,angle=pose.heading-this.cam.heading;
          if(e.type==='ghost')c.globalAlpha=.38;
          if(pose.veil>0)c.globalAlpha=.4;
          drawKart(c,pose,pose===race.player?race.config.build:null,Math.cos(angle)<-.08,Math.sin(angle),this.clock);
        } else if(e.type==='effect'){
          c.globalAlpha=between(e.obj.life/e.obj.duration,0,1);
          c.strokeStyle=palette.accent;c.lineWidth=.08;c.beginPath();c.arc(0,0,1.2-c.globalAlpha*.8,0,TAU);c.stroke();
        } else sprite(c,e.obj.kind,palette.accent,this.clock);
        c.restore();
      }
    }
  }
}

// The fallback garage preserves selection/drag feedback without creating a WebGL context.
export function fallbackGarage(canvas,build) {
  const c=canvas.getContext('2d');
  if(!c) throw new Error('Garaj için 2B çizim yüzeyi açılamadı.');
  let angle=2.68,prev=null,frame=0;
  const paint=()=>{
    frame=0;
    const rect=canvas.getBoundingClientRect();
    const w=Math.max(2,Math.round(rect.width)),h=Math.max(2,Math.round(rect.height));
    const ratio=Math.min(globalThis.devicePixelRatio||1,1.6);
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    c.setTransform(ratio,0,0,ratio,0,0);
    const g=c.createRadialGradient(w*.5,h*.52,8,w*.5,h*.52,w*.68);
    g.addColorStop(0,'#374754');g.addColorStop(1,'#171c2b');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.save();c.translate(w*.5,h*.80);const size=Math.min(w*.35,h*.40);
    c.scale(size,size);
    oval(c,0,0,1.48,.22,'#3c4d59');
    drawKart(c,{kart:find(KARTS,build?.kart),character:find(DRIVERS,build?.character)},build,Math.cos(angle)<0,Math.sin(angle),0);
    c.restore();
  };
  const queue=()=>{if(!frame)frame=requestAnimationFrame(paint);};
  const down=e=>{prev=e.clientX;canvas.setPointerCapture?.(e.pointerId);};
  const move=e=>{if(prev===null)return;angle+=(e.clientX-prev)*.019;prev=e.clientX;queue();};
  const end=()=>{prev=null;};
  for(const [name,fn] of [['pointerdown',down],['pointermove',move],['pointerup',end],['pointercancel',end]])canvas.addEventListener(name,fn);
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(queue):null;
  observer?.observe(canvas);paint();
  return {
    setBuild(next){build=next;queue();},
    dispose(){
      cancelAnimationFrame(frame);observer?.disconnect();
      for(const [name,fn] of [['pointerdown',down],['pointermove',move],['pointerup',end],['pointercancel',end]])canvas.removeEventListener(name,fn);
    }
  };
}
