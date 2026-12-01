import * as T from 'three';
import { track, type CourseId } from './track';
import { Scenery, makeSky, point, ridge, seeded, texture, TAU, up, v, type Vec } from './scenic-kit';
import { boat, broadleaf, cactus, cottage, cypress, lighthouse, logStack, mesa, mill, palm, pine, windmill } from './scenic-props';
import { buildRoad } from './scenic-road';

export type DayCourseId = Exclude<CourseId, 'liman'>;
const palettes = {
  sahil: {sky:'#478dbb',haze:'#c3e8df',land:'#bdc487',ridge:'#6a9da1',seed:14},
  orman: {sky:'#79a6ad',haze:'#d4ddba',land:'#87965c',ridge:'#597b66',seed:72},
  kanyon: {sky:'#66a5b9',haze:'#f5d5a1',land:'#d4a278',ridge:'#bb8064',seed:39},
  kar: {sky:'#5795bb',haze:'#d8e9ed',land:'#d4e6e9',ridge:'#7599ad',seed:68},
  bag: {sky:'#7faebf',haze:'#f3dfaf',land:'#c2b370',ridge:'#99a37a',seed:22},
};
const smooth = T.MathUtils.smoothstep;

function landscape(scene:T.Scene, id:DayCourseId) {
  const fcount=Math.ceil(track.length/5);
  const frames=Array.from({length:fcount},(_,i)=>track.at(i/fcount*track.length));
  const xs=frames.map(f=>f.center.x), zs=frames.map(f=>f.center.z);
  const x0=Math.min(...xs)-107,x1=Math.max(...xs)+107,z0=Math.min(...zs)-107,z1=Math.max(...zs)+107;
  const center=v((x0+x1)/2,0,(z0+z1)/2);
  function nearest(x:number,z:number) {
    let i=0,min=Infinity;
    for(let j=0;j<frames.length;j++){const p=frames[j].center,dx=p.x-x,dz=p.z-z,d=dx*dx+dz*dz;if(d<min){i=j;min=d;}}
    return frames[i];
  }
  function height(x:number,z:number) {
    const f=nearest(x,z),dx=x-f.center.x,dz=z-f.center.z;
    const dist=Math.hypot(dx,dz);
    const bank=dx*f.right.x+dz*f.right.z;
    const breadth=smooth(dist,10,68);
    const undulation=1.8*Math.sin(x*.07+z*.037)+4*Math.cos(z*.034-x*.016)+2.7*Math.sin(x*.025+z*.021);
    // Extrapolate the road grade within the crown of the roadway to keep climbing straights embedded.
    const grade=(dx*f.tangent.x+dz*f.tangent.z)*f.tangent.y;
    if(id==='sahil') {
      const cliff=f.center.y-.85+grade+breadth*(undulation+4);
      return T.MathUtils.lerp(cliff,-4.1+.35*Math.sin(z*.16),smooth(bank,9,24+3*Math.sin(f.u*60)));
    }
    if(id==='orman') return f.center.y-4.1+grade+breadth*undulation-4*smooth(f.u,.32,.42)*(1-smooth(f.u,.49,.63));
    return f.center.y-1.25+grade+breadth*(undulation+(id==='kar'?5:2));
  }
  function clear(p:Vec,extra:number) {
    const f=nearest(p.x,p.z);
    return Math.hypot(f.center.x-p.x,f.center.z-p.z)>f.width*.5+extra;
  }
  const positions:number[]=[],colors:number[]=[],idx:number[]=[];
  const nx=Math.ceil((x1-x0)/5),nz=Math.ceil((z1-z0)/5),shade=new T.Color(), base=new T.Color(palettes[id].land);
  const beach=new T.Color('#dfc596'),waterbed=new T.Color('#77a99d');
  for(let j=0;j<=nz;j++) for(let i=0;i<=nx;i++){
    const x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz,y=height(x,z);
    positions.push(x,y,z);
    shade.copy(base);
    if(id==='sahil') {shade.lerp(beach,1-smooth(y,1.0,4.1));shade.lerp(waterbed,1-smooth(y,-2,0));}
    shade.multiplyScalar(1+.036*Math.sin(x*.13+z*.08)+.035*Math.cos(x*.022-z*.05));
    colors.push(shade.r,shade.g,shade.b);
    if(i<nx&&j<nz){const k=j*(nx+1)+i;idx.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2);}
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(idx);geo.computeVertexNormals();
  const ground=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true}));ground.receiveShadow=true;scene.add(ground);
  if(id!=='sahil') {
    const distant=new T.Mesh(new T.PlaneGeometry(2200,2200),new T.MeshLambertMaterial({color:base}));
    distant.rotation.x=-Math.PI/2;distant.position.set(center.x,-7,center.z);scene.add(distant);
  }
  function beside(u:number,side:number,away:number) {
    const f=track.at(u*track.length),p=point(f,side*(f.width*.5+away));
    p.y=height(p.x,p.z)-.15; return p;
  }
  return {center,height,clear,beside};
}
type Land=ReturnType<typeof landscape>;
function rockyIslet(b:Scenery,x:number,z:number,size:number,h:number) {
  b.rock.add(v(x,.4,z),v(size*1.42,h*2.3,size*1.15),'#a89170',.31);
  b.pole.add(v(x,h*.65,z),v(size*.79,h*.65,size*.68),'#d3b690',.3);
  b.pole.add(v(x,h*.96,z),v(size*.8,.5,size*.69),'#98975b',.30);
}
function coast(scene:T.Scene,b:Scenery,land:Land) {
  const r=seeded(552);
  const ripples=texture(384,256,c=>{
    c.fillStyle='#4aa7aa';c.fillRect(0,0,384,256);
    for(let i=0;i<440;i++){
      const x=r()*384,z=r()*256,w=2+r()**3*52;
      c.fillStyle=r()>.4?'rgba(204,240,215,.30)':'rgba(26,121,139,.21)';
      for(const q of [x,x-384]){c.beginPath();c.ellipse(q,z,w,.35+r()*.82,-.08,0,TAU);c.fill();}
    }
  });
  ripples.wrapS=ripples.wrapT=T.RepeatWrapping;ripples.repeat.set(75,75);
  const sea=new T.Mesh(new T.PlaneGeometry(2150,2150),new T.MeshLambertMaterial({map:ripples,color:'#f0ffff'}));
  sea.rotation.x=-Math.PI/2;sea.position.set(land.center.x,.18,land.center.z);scene.add(sea);
  rockyIslet(b,-31,55,24,3.0);lighthouse(b,v(-31,3,55),22.5);
  // A second beacon marks the far end of the new coastal loop above Ayışığı Koyu.
  const farBeacon=land.beside(.64,-1,27);
  if(land.clear(farBeacon,5))lighthouse(b,farBeacon,17.5);
  boat(b,v(-24,.20,31),5.7,1.85,'#bc593c');boat(b,v(-47,.20,47),8.2,.35,'#487b86');
  for(let i=0;i<34;i++){
    const side=i%4? -1:1, u=(i*.14857+.015)%1;
    const p=land.beside(u,side,5+r()*6);
    if(p.y>1&&land.clear(p,2.2))palm(b,p,6.1+r()*3.7,r()*TAU);
  }
  for(let cluster=0;cluster<5;cluster++)for(let j=0;j<7;j++){
    const u=(.04+cluster*.187+j*.011)%1,p=land.beside(u,-1,17+(j%3)*9);
    if(!land.clear(p,6))continue;
    const a=track.at(u*track.length).heading+Math.PI/2;
    cottage(b,p,a+(r()-.5)*.3,5+r()*2.4,3.7+r()*3.8,5+r()*3.3,
      ['#f5e9c9','#e5d0a6','#eac9a8','#f3e4ce'][j%4],['#b96742','#a55437','#c4784b'][j%3],j%3?'#387878':'#59708a');
  }
  for(let i=0;i<27;i++){
    const p=land.beside((i+.81)/27,1,18+r()*31);
    if(p.y>0||!land.clear(p,4))continue;
    if(i%5===1)boat(b,v(p.x,.16,p.z),5+r()*3,r()*TAU,'#367a8e');
    else b.rock.add(v(p.x,-.32,p.z),v(2+r()*5,1+r()*2,2+r()*5),'#a79883',r()*TAU);
  }
  for(const u of [.09,.68,.78]) {
    const f=track.at(u*track.length),a=point(f,f.width/2+1.5,-1.15),end=point(f,f.width/2+17,-1.15);
    b.beam(a,end,.28,2.6,'#ac8258'); // Quay jutting out below the promenade.
    for(let j=0;j<=4;j++)for(const side of [-1,1]){
      const p=point(f,f.width/2+2+j*3.55,-1.15,side*1.1);
      b.pole.add(v(p.x,(p.y+.04)*.5,p.z),v(.25,p.y+.9,.25),'#705b46');
    }
  }
  return (time:number)=>{ripples.offset.set(time*.0016,time*.0008);};
}
function forest(b:Scenery,land:Land) {
  const r=seeded(155), nearMill=land.beside(.048,1,11);
  mill(b,nearMill,-.48);
  for(let i=0;i<155;i++){
    const u=r(), side=r()<.5?-1:1,p=land.beside(u,side,4.5+Math.pow(r(),.68)*63);
    if(!land.clear(p,2.6)||p.distanceTo(nearMill)<12)continue;
    pine(b,p,7+r()*9,r()*TAU);
    if(i%6===0)b.rock.add(p.clone().add(v(2,.5,2)),v(2.2,1.2,2.8),'#899080',r()*TAU);
  }
  for(let s=2;s<track.length;s+=14){
    const f=track.at(s),left=point(f,-f.width*.41,-.65),right=point(f,f.width*.41,-.65);
    const leftFoot=v(left.x,land.height(left.x,left.z)-.45,left.z),rightFoot=v(right.x,land.height(right.x,right.z)-.45,right.z);
    b.beam(leftFoot,left,.54,.54,'#816347');b.beam(rightFoot,right,.54,.54,'#816347');
    b.beam(left,right,.82,.55,'#79553c');
    b.beam(leftFoot,right,.26,.26,'#a07d57');b.beam(rightFoot,left,.26,.26,'#a07d57');
  }
  for(const u of [.08,.18,.70,.74,.83,.88]){
    const p=land.beside(u,-1,5);if(land.clear(p,4))logStack(b,p,track.at(u*track.length).heading+.4,1.25);
  }
}
function canyon(b:Scenery,land:Land) {
  const r=seeded(844);
  for(let i=0;i<64;i++){
    const u=(i+.38)/64,p=land.beside(u,i%2?1:-1,13+r()*49),w=10+r()*17,h=9+r()*18;
    if(land.clear(p,w*.75))mesa(b,p,w,h,w*(.65+r()*.4),r()*TAU);
  }
  // Banded twin buttresses support a rock span beside the dry riverbed.
  const foot=land.beside(.065,1,11),other=foot.clone().add(v(-17,0,6));
  other.y=land.height(other.x,other.z);
  mesa(b,foot,9,16,9,.1);mesa(b,other,11,17,10,.8);
  b.beam(foot.clone().add(v(0,13.7,0)),other.clone().add(v(0,14.5,0)),3.4,3.5,'#c5835c');
  for(let i=0;i<93;i++){
    const u=r(),p=land.beside(u,i%2?1:-1,3+r()*23);
    if(!land.clear(p,1.8))continue;
    if(i%3)cactus(b,p,1.4+r()*2.6,r()*TAU);
    else b.rock.add(p.clone().add(v(0,.45,0)),v(2+r()*3,1.5+r(),2+r()*2),'#b97854',r()*TAU);
  }
}
function alpine(b:Scenery,land:Land) {
  const r=seeded(439);
  for(let i=0;i<138;i++){
    const p=land.beside(r(),i%2?1:-1,5+r()*47);
    if(land.clear(p,2.5))pine(b,p,6+r()*8,r()*TAU,true);
  }
  for(let i=0;i<11;i++){
    const u=(.064+i*.117)%1,p=land.beside(u,i%3?-1:1,12+(i%3)*5);
    if(land.clear(p,5.8))cottage(b,p,.27+i*.48,7.5,4.4,9,'#956f52','#e3eff2','#805449');
  }
  // Alpine chairlift crosses the departure straight, from a boundary pylon to the next ski slope.
  const f=track.at(track.length*.074);
  const peaks:Vec[]=[];
  for(const side of [-1,1]){
    const p=point(f,side*(f.width/2+12),0,side*6);p.y=land.height(p.x,p.z);
    const h=side===1?14:11;
    b.pole.add(p.clone().add(v(0,h/2,0)),v(.54,h,.54),'#6a767a');
    const top=p.clone().add(v(0,h,0));b.box.add(top,v(.7,.6,3.2),'#626c72',f.heading);peaks.push(top);
  }
  for(const offset of [-1.1,1.1]){
    const a=peaks[0].clone().addScaledVector(f.tangent,offset),c=peaks[1].clone().addScaledVector(f.tangent,offset),mid=a.clone().lerp(c,.5).add(v(0,-1.0,0));
    b.beam(a,mid,.074,.074,'#48525a');b.beam(mid,c,.074,.074,'#48525a');
    for(let j=0;j<3;j++){
      const t=.17+j*.31+(offset>0?.06:0),q=a.clone().lerp(c,t);q.y-=1-Math.abs(t-.5)*2;
      b.beam(q,q.clone().add(v(0,-1.65,0)),.09,.09,'#46595c');
      b.box.add(q.clone().add(v(0,-1.75,0)),v(1.64,.20,.64),'#b2483a',f.heading);
    }
  }
}
function vineyard(b:Scenery,land:Land) {
  const r=seeded(366);
  windmill(b,land.beside(.055,1,14),-.35,12);
  for(let i=0;i<42;i++){
    const u=(i+.4)/42,p=land.beside(u,i%3?1:-1,4+r()*11);
    if(land.clear(p,1.6))cypress(b,p,5+r()*4,r()*TAU);
  }
  for(let i=0;i<21;i++){
    const u=(.028+Math.floor(i/7)*.335+(i%7)*.013)%1,p=land.beside(u,-1,8+(i%3)*8);
    if(land.clear(p,5))cottage(b,p,track.at(u*track.length).heading+1,5+r()*2.5,3.7+r()*3.2,6+r()*2.5,
      i%3?'#e2cb9d':'#eac6a6','#aa6346','#5a7163');
  }
  // Rows follow the natural terraces with regularly spaced vine heads and end stakes.
  for(let i=0;i<12;i++){
    const f=track.at((.13+i*.072)%1*track.length),side=i%3?1:-1;
    for(let row=0;row<5;row++)for(let plant=0;plant<10;plant++){
      const p=point(f,side*(f.width/2+11+row*3.1),0,(plant-5)*2.2);
      if(!land.clear(p,2.0))continue;
      p.y=land.height(p.x,p.z)-.1;
      if(plant===0||plant===9)b.pole.add(p.clone().add(v(0,.84,0)),v(.14,1.78,.14),'#84694d');
      b.pole.add(p.clone().add(v(0,.48,0)),v(.15,1.02,.15),'#756143');
      b.rock.add(p.clone().add(v(0,1.16,0)),v(1.25,1.05,2.35),['#79864c','#6d834c','#8a914c'][plant%3],f.heading);
    }
  }
  for(let i=0;i<17;i++){
    const p=land.beside(r(),i%2?1:-1,26+r()*25);
    if(land.clear(p,3.6))broadleaf(b,p,4.3+r()*3,r()*TAU);
  }
}
export function createDayWorld(scene:T.Scene,id:DayCourseId) {
  const palette=palettes[id];
  scene.background=new T.Color(palette.haze);
  scene.fog=new T.Fog(palette.haze,100,id==='kar'?550:630);
  const sky=makeSky(scene,palette.sky,palette.haze,palette.seed);
  const hemisphere=new T.HemisphereLight('#eef7ff',id==='kar'?'#cbd8dd':'#c2ad82',1.84);
  const sun=new T.DirectionalLight(id==='kar'?'#fff3dc':'#fff0cf',1.76);
  sun.shadow.mapSize.set(768,768);sun.shadow.camera.left=-26;sun.shadow.camera.right=26;
  sun.shadow.camera.top=26;sun.shadow.camera.bottom=-26;sun.shadow.camera.near=1;sun.shadow.camera.far=133;
  sun.shadow.normalBias=.08;sun.shadow.bias=-.0003;scene.add(sun,sun.target,hemisphere);
  const land=landscape(scene,id), b=new Scenery();
  ridge(scene,land.center,354,-14,id==='kar'?115:id==='kanyon'?66:id==='sahil'?40:57,palette.ridge,palette.seed+2,id==='kar');
  const animate=id==='sahil'?coast(scene,b,land):null;
  if(id==='orman')forest(b,land);
  if(id==='kanyon')canyon(b,land);
  if(id==='kar')alpine(b,land);
  if(id==='bag')vineyard(b,land);
  const road=buildRoad(scene,b,id);b.finish(scene);
  const lightDirection=v(42,72,28);
  sun.position.copy(lightDirection);let high=true;
  return {
    update(time:number,focus:Vec,used?:readonly boolean[]) {
      sky.position.copy(focus);animate?.(time);road.update(used);
      // Preserve the light direction in low quality too. Only the shadow camera follows the car.
      if(high){sun.position.copy(focus).add(lightDirection);sun.target.position.copy(focus);}
    },
    setQuality(enabled:boolean){high=enabled;sun.castShadow=enabled;},
  };
}
