import * as T from 'three';
import { track } from './track';
import { createDayWorld, type DayCourseId } from './scenic-world';

export interface HarborWorld {
  update(timeSeconds: number, focus: T.Vector3, usedStrips?: readonly boolean[]): void;
  setQuality(high: boolean): void;
}
type Frame = ReturnType<typeof track.at>;
type Vec = T.Vector3;
const v = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
const up = v(0, 1, 0);
const tau = Math.PI * 2;
const fract = (x: number) => x - Math.floor(x);
function randomSequence(seed: number) {
  return () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296; };
}
function point(f: Frame, side: number, height = 0, ahead = 0) {
  return f.center.clone().addScaledVector(f.right, side).addScaledVector(f.tangent, ahead).addScaledVector(up, height);
}
function texture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  draw(ctx);
  const t = new T.CanvasTexture(canvas);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function containerSkin() {
  const rand = randomSequence(8221);
  return texture(256, 100, c => {
    c.fillStyle = '#bcc4c7'; c.fillRect(0, 0, 256, 100);
    for (let x = 5; x < 253; x += 8) {
      c.fillStyle = '#64727b'; c.fillRect(x, 3, 3, 94);
      c.fillStyle = '#d1d9d9'; c.fillRect(x + 3, 4, 1, 91);
    }
    c.fillStyle = '#8b969c'; c.fillRect(0, 0, 256, 4); c.fillRect(0, 94, 256, 6);
    c.fillStyle = '#949fa3'; c.fillRect(0, 3, 5, 93); c.fillRect(251, 3, 5, 93);
    for (let j = 0; j < 270; j++) {
      c.fillStyle = rand() > .45 ? 'rgba(30,29,28,.18)' : 'rgba(245,240,220,.17)';
      c.fillRect(rand()*256, rand()*100, 1, rand()*6);
    }
    c.fillStyle = '#ecf0ec'; c.font = 'bold 13px monospace'; c.fillText('NK', 13, 24);
    c.fillStyle = '#dadfdc'; c.font = '6px monospace'; c.fillText('SNLU 017 2', 152, 18);
    c.fillRect(221, 66, 13, 2); c.fillRect(221, 71, 9, 1); c.fillRect(221, 75, 11, 1);
    for (const x of [2,246]) for(const y of [2,93]) { c.fillStyle='#5d696e'; c.fillRect(x,y,7,4); }
  });
}
const glowMap = () => texture(64,64,c=>{
  const grad=c.createRadialGradient(32,32,0,32,32,32);
  grad.addColorStop(0,'white'); grad.addColorStop(.075,'rgba(255,255,255,.88)');
  grad.addColorStop(.2,'rgba(255,255,255,.33)'); grad.addColorStop(.52,'rgba(255,255,255,.08)'); grad.addColorStop(1,'rgba(255,255,255,0)');
  c.fillStyle=grad;c.fillRect(0,0,64,64);
});
type Instance = {matrix:T.Matrix4,color:T.Color};
class Batch {
  items: Instance[] = [];
  readonly orientation = new T.Object3D();
  constructor(public geom:T.BufferGeometry, public mat:T.Material, public shadow=false) {}
  add(p:Vec, size:Vec, color:string|number, rotation=0, q?:T.Quaternion) {
    const a=this.orientation;
    a.position.copy(p); a.scale.copy(size);
    if(q) a.quaternion.copy(q); else a.rotation.set(0,rotation,0);
    a.updateMatrix(); this.items.push({matrix:a.matrix.clone(),color:new T.Color(color)});
  }
  finish(scene:T.Scene) {
    if(!this.items.length) return;
    const mesh=new T.InstancedMesh(this.geom,this.mat,this.items.length);
    for(let i=0;i<this.items.length;i++){mesh.setMatrixAt(i,this.items[i].matrix);mesh.setColorAt(i,this.items[i].color);}
    mesh.castShadow=this.shadow;mesh.receiveShadow=this.shadow;scene.add(mesh);
    this.items.length=0;
  }
}
function sky(scene:T.Scene) {
  const mesh=new T.Mesh(new T.SphereGeometry(1500,36,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,fog:false,
    vertexShader:`varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 ray;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      float fbm(vec2 p){return .53*noise(p)+.26*noise(p*2.1+9.)+.13*noise(p*4.4)+.08*noise(p*9.);}
      void main(){vec3 r=normalize(ray);float h=max(r.y,0.);
        vec3 horizon=mix(vec3(.040,.108,.19),vec3(.145,.079,.148),smoothstep(.1,.98,dot(r,normalize(vec3(-.32,.08,1.))))*.33);
        vec3 col=mix(horizon,vec3(.007,.019,.069),smoothstep(-.028,.57,h));
        vec2 uv=r.xz*1.9/(h+.14);
        float cloud=fbm(uv*vec2(.82,1.36));
        col=mix(col,col*.47+vec3(.008,.012,.022),smoothstep(.39,.85,cloud)*smoothstep(.005,.13,h));
        vec3 m=normalize(vec3(-.38,.229,1.));float d=length(r-m);
        float moon=1.-smoothstep(.024,.0258,d);
        col+=vec3(.22,.25,.32)*exp(-d*17.)*.36;
        col=mix(col,vec3(.85,.87,.9)*(1.-.11*noise(r.xz*825.)),moon*(1.-.64*smoothstep(.35,.78,cloud)));
        float stars=step(.997,hash(floor(r.xz*570.)))*smoothstep(.14,.5,h)*(1.-cloud)*.18;col+=stars;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));
  mesh.frustumCulled=false;mesh.renderOrder=-10;scene.add(mesh);return mesh;
}
function ribbon(scene:T.Scene, span:(f:Frame)=>[number,number], height:number, material:T.Material, vertical=0) {
  const pos:number[]=[],uv:number[]=[],idx:number[]=[];
  const n=Math.ceil(track.length/1.65);
  for(let i=0;i<=n;i++){
    const s=i/n*track.length, f=track.at(i===n?0:s), [a,b]=span(f);
    for(const [j,side] of [a,b].entries()){
      const p=point(f,side,height+j*vertical);pos.push(p.x,p.y,p.z);uv.push(j,s);
    }
    if(i<n){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const mesh=new T.Mesh(g,material);mesh.receiveShadow=true;scene.add(mesh);return mesh;
}
function asphalt() {
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    vertexShader:`varying vec2 road;varying vec3 wp;void main(){road=uv;wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
    fragmentShader:`varying vec2 road;varying vec3 wp;
      float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){float u=road.x,s=road.y;float x=(u-.5)*15.;
        float n=noise(vec2(x*.94,s*.65));float broad=noise(vec2(x*.47,s*.091));float broken=noise(vec2(x*3.7,s*2.8));
        float puddle=smoothstep(.46,.74,broad*.70+n*.22+broken*.08);
        float grazing=1.-clamp(normalize(cameraPosition-wp).y,0.,1.);
        vec3 c=mix(vec3(.012,.020,.032),vec3(.034,.048,.07),broad)+vec3(.005,.007,.008)*n;
        c+=vec3(.025,.043,.067)*pow(grazing,2.)*(.35+puddle*.85);
        float edge=1.-abs(u*2.-1.);float turquoise=exp(-edge*5.7)*(.18+.82*noise(vec2(x*1.5,s*.26)));
        float marker=pow(max(0.,cos(s*1.122+x*.38+n*.6)),3.);
        c+=vec3(.002,.27,.26)*turquoise*(.45+.7*puddle)*(.48+marker);
        float edgeStreak=exp(-edge*13.)*marker*(.55+.45*broken);
        c+=vec3(.006,.21,.19)*edgeStreak;
        float poleIndex=floor((s-13.)/38.+.5);
        float nearPole=abs((s-13.)-38.*poleIndex);
        float litSide=mod(poleIndex+3.,3.)==1. ? .10 : .90;
        float glint=exp(-nearPole*.14-abs(u-litSide)*7.5);
        c+=vec3(.44,.18,.045)*glint*(.24+.96*puddle)*(.30+.70*broken);
        float grain=noise(vec2(x*26.,s*17.)); c+=(grain-.5)*.013*clamp(34./max(12.,distance(wp,cameraPosition)),.05,1.);
        float fog=1.-exp(-pow(distance(wp,cameraPosition)*.0028,2.));c=mix(c,vec3(.070,.109,.165),fog);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}
function arrowsTexture(direction:number) {
  return texture(256,80,c=>{
    c.fillStyle='#121d25';c.fillRect(0,0,256,80);
    c.strokeStyle='#8c6942';c.lineWidth=3;c.strokeRect(2,2,252,76);
    if(direction<0){c.translate(256,0);c.scale(-1,1);}
    c.fillStyle='#ffc376';
    for(let x=20;x<230;x+=77) {
      c.beginPath();c.moveTo(x,11);c.lineTo(x+25,11);c.lineTo(x+55,40);c.lineTo(x+25,69);c.lineTo(x,69);c.lineTo(x+30,40);c.closePath();c.fill();
    }
  });
}
export function createWorld(scene:T.Scene, courseId: DayCourseId | 'liman' = 'liman'):HarborWorld {
  if (courseId !== 'liman') return createDayWorld(scene, courseId);
  const r=randomSequence(67123);
  const sceneSky=sky(scene);
  scene.background=new T.Color('#345676'); scene.fog=new T.FogExp2('#416380',.0025);
  const hemi=new T.HemisphereLight('#cbdaf9','#35455a',1.6);scene.add(hemi);
  const key=new T.DirectionalLight('#d7dff5',1.95);key.position.set(-90,150,65);
  key.target.position.set(0,4,0);scene.add(key,key.target);
  key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-27;key.shadow.camera.right=27;
  key.shadow.camera.top=27;key.shadow.camera.bottom=-27;key.shadow.camera.far=260;key.shadow.normalBias=.06;
  const rim=new T.DirectionalLight('#ffa86d',.76);rim.position.set(100,55,25);scene.add(rim);
  const metal=new T.MeshStandardMaterial({color:'white',roughness:.7,metalness:.25});
  const concrete=new T.MeshStandardMaterial({color:'white',roughness:.82,metalness:.06});
  const unlit=new T.MeshBasicMaterial({color:'white',toneMapped:false});
  const unitBox=new T.BoxGeometry(1,1,1);
  const solid=new Batch(unitBox,metal,true), blocks=new Batch(unitBox,concrete);
  const cylinders=new Batch(new T.CylinderGeometry(.5,.5,1,12),metal,true);
  const lights=new Batch(unitBox,unlit);
  const bulbs=new Batch(new T.SphereGeometry(.5,8,5),unlit);
  const container=new Batch(unitBox,new T.MeshStandardMaterial({map:containerSkin(),roughness:.72,metalness:.17}),true);
  const beam=(a:Vec,b:Vec,w:number,depth:number,color:string,batch:Batch=solid)=>{
    const delta=b.clone().sub(a); if(delta.lengthSq()<.0001)return;
    batch.add(a.clone().lerp(b,.5),v(w,delta.length(),depth),color,0,new T.Quaternion().setFromUnitVectors(up,delta.normalize()));
  };
  const pipe=(a:Vec,b:Vec,d:number,color:string)=>beam(a,b,d,d,color,cylinders);
  const haloPos:number[]=[],haloColor:number[]=[],haloSizes:number[]=[];
  const lamp=(p:Vec,color:string,size=.7)=>{
    const c=new T.Color(color).convertLinearToSRGB();
    bulbs.add(p,v(.26,.21,.26).multiplyScalar(size),color);
    haloPos.push(p.x,p.y,p.z);haloColor.push(c.r,c.g,c.b);haloSizes.push(size);
  };
  // Uneven waterline glints keep the basin legible between the quay and the far bank.
  const water=new T.Mesh(new T.PlaneGeometry(2500,2500),new T.ShaderMaterial({
    uniforms:{time:{value:0}},
    vertexShader:`varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
    fragmentShader:`varying vec3 wp;uniform float time;
      float wave(vec2 p){return .5+.5*sin(p.y*2.6+.52*sin(p.x*.87+time*.5)+.75*sin(p.y*.94-time*.7)+time*.65);}
      void main(){vec2 p=wp.xz;float d=length(cameraPosition-wp);
        float a=wave(p)*wave(p*vec2(.57,1.33));
        float glint=pow(a,5.)*(.6+.4*sin(p.x*.17+p.y*.063));
        vec3 c=mix(vec3(.005,.036,.059),vec3(.025,.095,.124),a*.43);
        c+=vec3(.034,.112,.12)*glint*clamp(190./max(52.,d),.1,1.);
        float breakUp=.22+.78*wave(p*vec2(1.1,.74));
        float amberLane=exp(-abs(p.x+54.)*.075)*exp(-abs(mod(p.y+8.,18.)-9.)*.39);
        float aquaLane=exp(-abs(p.x-25.)*.11)*exp(-abs(mod(p.y+3.,19.)-9.5)*.31);
        c+=(vec3(.88,.32,.035)*amberLane+vec3(.005,.34,.34)*aquaLane)*pow(a,.92)*breakUp;
        c=mix(c,vec3(.067,.112,.168),1.-exp(-pow(d*.00265,2.)));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));
  water.rotation.x=-Math.PI/2;water.position.y=-2.5;scene.add(water);
  const asphaltMat=asphalt();
  ribbon(scene,f=>[-f.width/2,f.width/2],0,asphaltMat);
  const flat=(color:string)=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.8,metalness:.12});
  const deck=flat('#4c5f70'),barrier=flat('#435c6a'),walltop=flat('#6a8996');
  const white=new T.MeshBasicMaterial({color:'#b4c3c8',side:T.DoubleSide});
  const teal=new T.MeshBasicMaterial({color:'#24ccc8',side:T.DoubleSide,toneMapped:false});
  for(const side of [-1,1]){
    ribbon(scene,f=>[side*(f.width/2+.46),side*(f.width/2+.46)],-1.25,deck,1.25);
    ribbon(scene,f=>[side*(f.width/2-.04),side*(f.width/2+.40)],.58,walltop);
    ribbon(scene,f=>[side*(f.width/2-.04),side*(f.width/2-.04)],0,barrier,.59);
    ribbon(scene,f=>[side*(f.width/2+.4),side*(f.width/2+.4)],0,barrier,.58);
    ribbon(scene,f=>[side*(f.width/2-.08),side*(f.width/2-.08)],.28,teal,.055);
    ribbon(scene,f=>[side*(f.width/2-.57),side*(f.width/2-.47)],.018,white);
  }
  const stripMat=['#a0ffff','#5c888b'];
  for(let s=0;s<track.length;s+=5.6){
    const f=track.at(s), cs=f.sector===1||f.sector===3;
    for(const sign of [-1,1]){
      const lateral=sign*(f.width/2-.055);
      lights.add(point(f,lateral,.49),v(.075,.12,cs?1.12:1.65),cs?'#ffc075':'#45fff0',f.heading);
      if(Math.round(s/5.6)%2===0){
        solid.add(point(f,sign*(f.width/2+.17),.37),v(.16,.75,.13),'#394c59',f.heading);
      }
      if(f.sector===2){
        const g=track.at(s+5.6),sg=sign*(g.width/2+.16);
        beam(point(f,sign*(f.width/2+.16),1.17),point(g,sg,1.17),.1,.12,'#839ba7');
        solid.add(point(f,sign*(f.width/2+.16),.90),v(.13,.65,.12),'#73848b',f.heading);
      }
    }
  }
  for(let s=1;s<track.length;s+=11){
    const f=track.at(s);
    for (const side of [-1, 1]) lights.add(point(f,side*f.width/6,.025),v(.16,.03,3.5),'#b0bcb6',f.heading);
  }
  // Stiffened bridge spans leave open water visible below the elevated road.
  for(let s=0;s<track.length;s+=24){
    const f=track.at(s), a=point(f,-f.width*.31,-1.05),b=point(f,f.width*.31,-1.05);
    beam(a,b,.82,.8,'#52616e',blocks);
    for(const p of [a,b]){
      const depth=p.y+3;
      blocks.add(v(p.x,p.y-depth/2,p.z),v(1.72,depth,2),'#566775',f.heading);
      blocks.add(v(p.x,-2.12,p.z),v(2.65,.68,3.15),'#525e65',f.heading);
    }
  }
  const boardMaterials=[-1,1].map(d=>new T.MeshBasicMaterial({map:arrowsTexture(d),side:T.DoubleSide}));
  for(const u of [.16,.235,.365,.475,.59,.687,.742,.815,.865,.924]){
    const turn=track.at(u*track.length), sign=turn.curvature>=0?-1:1;
    const f=track.at(u*track.length-32), side=-sign;
    const p=point(f,side*(f.width/2+1.12),2.32);
    const face=new T.Mesh(new T.PlaneGeometry(4.5,1.40),boardMaterials[sign===1?1:0]);
    face.position.copy(p);face.rotation.y=f.heading+Math.PI;scene.add(face);
    for(const dz of [-1.4,1.4]){
      const base=point(f,side*(f.width/2+1.15)+dz,.1);
      // Keep board supports beyond the wall; panels angle slightly out at the verge.
      base.copy(p).addScaledVector(f.right,dz); base.y-=1.6;
      if(Math.abs(base.clone().sub(f.center).dot(f.right))<f.width/2)base.addScaledVector(f.right,side*.85);
      solid.add(base,v(.12,1.8,.18),'#576679',f.heading);
    }
  }
  const stripes:T.Group[]=[];
  const chargeTexture=texture(128,256,c=>{
    c.fillStyle='#0c6869';c.fillRect(0,0,128,256);
    c.strokeStyle='#6af3ed';c.lineWidth=5;c.strokeRect(3,3,122,250);
    c.strokeStyle='#b1ffec';c.lineWidth=9;c.lineJoin='miter';
    for(const y of [45,122,199])for(const x of [37,90]){
      c.beginPath();c.moveTo(x-16,y+12);c.lineTo(x,y-10);c.lineTo(x+16,y+12);c.stroke();
    }
  });
  for(const strip of track.strips){
    const group=new T.Group(); const pos:number[]=[],uv:number[]=[],idx:number[]=[];
    const n=12;
    for(let j=0;j<=n;j++){
      const f=track.at(strip.s+j/n*strip.length);
      for(const [k,off] of [-1,1].entries()){const p=point(f,strip.offset+off*strip.width/2,.031);pos.push(p.x,p.y,p.z);uv.push(k,j/n);}
      if(j<n){const k=j*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);}
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
    group.add(new T.Mesh(g,new T.MeshBasicMaterial({map:chargeTexture,color:stripMat[0],side:T.DoubleSide})));
    const f=track.at(strip.s+strip.length*.51);
    const used=new T.Mesh(new T.PlaneGeometry(strip.width*.85,.20),new T.MeshBasicMaterial({color:'#9bafae',side:T.DoubleSide}));
    used.rotation.order='YXZ';used.rotation.y=f.heading;used.rotation.x=-Math.PI/2;used.position.copy(point(f,strip.offset,.058));used.visible=false;group.add(used);
    stripes.push(group);scene.add(group);
  }
  const start=track.at(0);
  for(let i=0;i<28;i++)for(let j=0;j<3;j++){
    if((i+j)%2===0)lights.add(point(start,(i-13.5)*.52,.026,(j-1)*.48),v(.50,.024,.47),'#d9e1df',start.heading);
  }
  for(const side of [-1,1]){
    const edge=side*(start.width/2+1.15);
    solid.add(point(start,edge,3.25),v(.72,7,1.0),'#46525f',start.heading);
    for(const d of [-.45,.45])beam(point(start,edge,0,d),point(start,edge-side*1.5,6.64,d),.14,.16,'#9a785d');
    lights.add(point(start,edge-side*.39,3.6),v(.06,4.2,.24),'#78e4d9',start.heading);
  }
  for(const z of [-.48,.48])beam(point(start,-9.1,7.14,z),point(start,9.1,7.14,z),.27,.22,'#53626b');
  for(let i=-9;i<9;i+=1.5){
    beam(point(start,i,6.38,.49),point(start,i+1.5,7.14,.49),.10,.11,'#9da9a9');
    beam(point(start,i+1.5,7.14,.49),point(start,i+1.5,6.38,.49),.1,.11,'#7e9196');
  }
  beam(point(start,-9.15,6.37,.48),point(start,9.15,6.37,.48),.18,.2,'#657a80');
  const signText=(w:number,h:number,line:string,color:string,bg:string)=>{
    const t=texture(512,96,c=>{
      c.fillStyle=bg;c.fillRect(0,0,512,96);c.fillStyle=color;
      c.fillRect(0,91,512,3);c.font='bold 48px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(line,256,48,470);
    });
    return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,side:T.DoubleSide}));
  };
  const startBoard=signText(6.7,1.23,'BAŞLANGIÇ','#c8fcf0','#1a333c');
  startBoard.position.copy(point(start,0,6.79,-.59));startBoard.rotation.y=start.heading+Math.PI;scene.add(startBoard);
  const hasClearance=(x:number,z:number,clearance:number)=>{
    const near=track.near(x,z,0);return Math.hypot(near.center.x-x,near.center.z-z)>near.width/2+clearance;
  };
  // Landside aprons and bollards bracket the open basin at the start.
  const quay=(x:number,z:number,w:number,l:number,sy=1.85)=>{
    blocks.add(v(x,-.70,z),v(w,sy+2.8,l),'#415361');
    blocks.add(v(x,.79+sy*.45,z),v(w+.38,.22,l+.48),'#758088');
  };
  quay(-66,55,25,152);quay(-149,132,55,102);quay(38,63,26,94);
  // Pier-edge fixtures cast broken lines of colour across the channel.
  for (const [x, firstZ, endZ, spacing, tint] of [
    [-53.35,-9,124,18,'#ffb366'],[24.8,25,108,19,'#47e2d7'],
  ] as const) {
    for (let z=firstZ; z<=endZ; z+=spacing) {
      solid.add(v(x,2.12,z),v(.46,.57,1.7),'#394f62');
      lights.add(v(x+(x<0?.25:-.25),2.13,z),v(.10,.18,1.26),tint);
      lamp(v(x+(x<0?.34:-.34),2.14,z),tint,.90);
    }
  }
  const factory=(x:number,z:number,w:number,h:number,d:number,heading:number)=>{
    const local=(a:number,b:number,c:number)=>v(x+a*Math.cos(heading)+c*Math.sin(heading),b,z-a*Math.sin(heading)+c*Math.cos(heading));
    blocks.add(local(0,h*.50,0),v(w,h,d),'#384d5f',heading);
    solid.add(local(0,h+.35,0),v(w+1.3,.7,d+.9),'#5c6f7a',heading);
    for(let a=-w/2+2;a<w/2;a+=4){
      blocks.add(local(a,h*.5,-d/2-.08),v(.23,h,.24),'#61727c',heading);
      lights.add(local(a,h*.69,-d/2-.16),v(1.5,.58,.1),r()>.4?'#ffd191':'#91d0e2',heading);
    }
    for(let k=0;k<4;k++)solid.add(local((r()-.5)*w*.68,h+1.05,(r()-.5)*d*.63),v(2+r()*3,1.45,2),'#657780',heading);
  };
  factory(-102,81,42,13,20,-.16);factory(-171,151,31,18,25,.06);factory(88,66,43,15,26,-.2);
  const containerColors=['#654c4b','#916551','#536777','#435b69','#5e7376','#817057','#3b6167','#53586c'];
  const crate=(pos:Vec,h:number,n:number=1)=>{
    for(let k=0;k<n;k++){
      const p=pos.clone();p.y+=k*2.66;
      container.add(p,v(12.0,2.60,2.55),containerColors[Math.floor(r()*containerColors.length)],h);
    }
  };
  for(let x=-70;x<=-58;x+=3.2)for(let z=-9;z<120;z+=13){
    if(r()>.19)crate(v(x,3.18,z),Math.PI/2,1+Math.floor(r()*3));
  }
  for(let x=30;x<47;x+=3.2)for(let z=25;z<108;z+=13.0){
    if(r()>.23&&hasClearance(x,z,8))crate(v(x,3.2,z),Math.PI/2,1+Math.floor(r()*3));
  }
  for(let s=.211*track.length;s<.414*track.length;s+=13.4){
    const f=track.at(s);
    for(const side of [-1,1]){
      const p=point(f,side*(f.width/2+6.2));p.y=f.center.y-.80;
      blocks.add(p,v(8.4,2,14.3),'#54616c',f.heading);
      for(let row=0;row<2;row++){
        const cp=point(f,side*(f.width/2+4.0+2.9*row),1.54);
        crate(cp,f.heading+Math.PI/2,r()>.44?3:2);
      }
    }
  }
  // Repeated portal-crane trusses use thin paired chords, full-depth diagonal webs, trolleys and hanging spreaders.
  function crane(x:number,z:number,k:number,angle:number,steel:string,idx:number){
    const local=(a:number,b:number,c:number)=>v(x+k*(a*Math.cos(angle)+c*Math.sin(angle)),1.62+b*k,z+k*(-a*Math.sin(angle)+c*Math.cos(angle)));
    const bar=(a:number[],b:number[],w:number,col=steel)=>beam(local(a[0],a[1],a[2]),local(b[0],b[1],b[2]),w*k,w*k,col);
    const box=(a:number,b:number,c:number,w:number,h:number,d:number,col:string,batch=solid)=>batch.add(local(a,b,c),v(w*k,h*k,d*k),col,angle);
    const mast='#646c72',brace='#7c6257',paint='#916752';
    for(const side of [-1,1]){
      for(const j of [-1,1]){
        const ax=side*5,cz=j*4.2;
        box(ax,.52,cz,3.5,1.04,2.13,'#364753');box(ax,1.43,cz,1.55,1.24,1.4,'#7d7667');
        bar([ax,1.7,cz],[side*3.6,19.3,j*3.2],1.03);
        box(ax,.46,cz+1.03,1.45,.36,.15,'#bf965f');
      }
      bar([side*4.86,3.2,-4.1],[side*3.65,18.3,3.3],.31,brace);
      bar([side*4.86,3.2,4.1],[side*3.65,18.3,-3.3],.31,brace);
    }
    for(const j of [-1,1]){
      bar([-4.75,4.1,j*4.05],[3.6,19,j*3.23],.48);
      bar([4.75,4.1,j*4.05],[-3.6,19,j*3.23],.48);
      bar([-10,19.35,j*2.16],[28,19.35,j*2.16],.54,paint);
      bar([-10,21.8,j*2.16],[28,21.32,j*2.16],.36,paint);
      for(let a=-10;a<27.5;a+=3.8){
        bar([a,19.4,j*2.16],[a+1.9,21.57,j*2.16],.158,paint);
        bar([a+1.9,21.57,j*2.16],[a+3.8,19.4,j*2.16],.158,paint);
      }
      bar([-2.8,20,j*2.11],[-2.6,33.8,j*1.4],.41,paint);
      bar([1.2,20,j*2.1],[-2.6,33.8,j*1.4],.22,paint);
      bar([-2.6,33.8,j*1.4],[26.5,21.3,j*2.1],.12,mast);
      bar([-2.6,33.8,j*1.4],[14.6,21.43,j*2.1],.093,mast);
      bar([-2.6,33.8,j*1.4],[-9.6,21.8,j*2.1],.12,mast);
    }
    for(let a=-10;a<28;a+=3.8)bar([a,19.45,-2.12],[a,19.45,2.12],.22,paint);
    box(-6.2,22.32,0,5.0,2.68,4.23,'#8e7267');box(-6.2,23.84,0,5.49,.42,4.74,'#4d606d');
    for(const j of [-1,1])box(-6.2,22.44,j*2.13,3.67,.59,.06,'#b2cacd',lights);
    box(13.6,19.04,0,3.5,.87,4.57,'#64727a');box(13.6,17.9,2.35,1.23,1.55,1.05,'#a58a69');
    box(13.6,18.11,2.90,.97,.47,.06,'#b9dccf',lights);
    const spread=7+idx%3*1.25;
    for(const side of [-1,1])bar([13.6,18.9,side*1.3],[13.6,spread,side*1.3],.058,'#798890');
    box(13.6,spread,0,2.55,.42,4.4,'#b78756');
    lamp(local(-2.6,34.0,0),'#ff7a64',k*1.5);lamp(local(27.7,21.7,0),'#ff8d64',k);
    for(const a of [-8,3,24]){
      box(a,19.0,-2.35,1.02,.19,.46,'#ffd293',lights);
      lamp(local(a,18.86,-2.51),'#ffb86d',k*1.7);
    }
    const plaque=signText(3.5*k,.84*k,'NK / '+String(idx).padStart(2,'0'),'#e2d4be','#4f5559');
    plaque.position.copy(local(-6.0,21.7,-2.15));plaque.rotation.y=angle+Math.PI;scene.add(plaque);
  }
  crane(-56,28,1.29,-.17,'#4c5965',4);
  crane(-59,76,1.08,-.10,'#596675',6);
  crane(-65,117,.96,.04,'#505a68',8);
  crane(42,104,1.05,2.65,'#596471',9);
  crane(-149,136,1.48,-.32,'#4e5e6b',12);
  crane(214,223,.96,2.80,'#596576',15);
  crane(310,-152,1.30,-.45,'#576471',18);
  // Relays, process tanks and pipe bridges identify the pumping plant from the viaduct above.
  for(const u of [.666,.706,.748,.786,.838,.869]){
    const f=track.at(u*track.length), side=u<.755?1:-1;
    const p=point(f,side*(f.width/2+14));
    const h=8+r()*5;blocks.add(v(p.x,p.y-1.8,p.z),v(20,3.2,22),'#4b5864',f.heading);
    cylinders.add(v(p.x,p.y+h/2,p.z),v(6.8,h,6.8),'#687680',f.heading);
    cylinders.add(v(p.x,p.y+h,p.z),v(7.18,.24,7.18),'#92a0a8',f.heading);
    for(let k=1;k<=3;k++)cylinders.add(v(p.x,p.y+h*k/4,p.z),v(6.91,.14,6.91),'#414f5d',f.heading);
    const c=point(f,side*(f.width/2+21));const ch=14+r()*11;
    cylinders.add(v(c.x,c.y+ch/2,c.z),v(2,ch,2),'#6c717a');
    for(let j=0;j<3;j++)cylinders.add(v(c.x,c.y+ch-1-j*1.48,c.z),v(2.03,.65,2.03),'#98685f');
    lamp(v(c.x,c.y+ch+.21,c.z),'#ff6859',1.27);
    pipe(point(f,side*(f.width/2+3),2.1),point(f,side*(f.width/2+8),2.1),.66,'#8a8074');
    if(u===.706||u===.838){
      for(const sign of [-1,1]){
        const base=sign*(f.width/2+2.1);
        for(const z of [-1.08,1.08])solid.add(point(f,base,3.43,z),v(.38,7.45,.42),'#687681',f.heading);
      }
      for(const [j,off] of [-1.05,0,1.03].entries())pipe(point(f,-f.width/2-3.6,7.1,off),point(f,f.width/2+3.6,7.1,off),j===1?.71:.44,'#857d74');
      for(let k=-f.width/2;k<=f.width/2;k+=2.7)beam(point(f,k,6.7,-1.31),point(f,k,6.7,1.32),.14,.18,'#475865');
      lamp(point(f,f.width/2+1.67,7.62),'#f78368',.95);
    }
  }
  // Far-bank buildings are grouped into an irregular low skyline, punctuated by towers and beacons.
  for(let i=0;i<141;i++){
    const a=i/141*tau+.013*r(),rad=270+r()*168;
    const x=138+Math.cos(a)*rad,z=27+Math.sin(a)*rad;
    const w=7+r()*16,d=8+r()*18,h=4+Math.pow(r(),2)*32;
    const color=r()>.48?'#475768':'#3a4e62';blocks.add(v(x,h/2-2.4,z),v(w,h,d),color);
    if(i%7===0){solid.add(v(x,h+.4,z),v(.35,6,.35),'#5e6874');lamp(v(x,h+3.43,z),'#f08269',1.24);}
    for(let row=0;row<Math.min(6,h/3);row++)for(let col=0;col<Math.min(5,w/3);col++){
      if(r()>.60) lights.add(v(x-w/2+1.35+col*2.75,row*2.8+.65,z-d/2-.04),v(1.18,.58,.08),r()>.63?'#ffce96':'#9bd2df');
      if(r()>.72) lights.add(v(x+w/2+.04,row*2.8+.62,z-d/2+1.4+col*2.48),v(.08,.58,1.12),'#b5d7dc');
    }
  }
  // Service vessel on the outer channel, separate from the player's collision space.
  const ship=new T.Group();scene.add(ship);
  const boatPart=(w:number,h:number,d:number,p:Vec,col:string)=>{
    const m=new T.Mesh(unitBox,new T.MeshStandardMaterial({color:col,roughness:.65,metalness:.25}));m.scale.set(w,h,d);m.position.copy(p);ship.add(m);
  };
  const shape=new T.Shape();shape.moveTo(-15,-2.3);shape.lineTo(10,-2.3);shape.lineTo(16.5,-.77);shape.lineTo(18,0);shape.lineTo(16.5,.77);shape.lineTo(10,2.3);shape.lineTo(-15,2.3);shape.closePath();
  const hull=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:2.0,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.44,bevelThickness:.39}),new T.MeshStandardMaterial({color:'#354f5b',roughness:.6}));
  hull.rotation.x=-Math.PI/2;hull.position.y=-.15;ship.add(hull);
  boatPart(4.6,3.45,4,v(-10.2,3.1,0),'#928e87');boatPart(5.3,.50,4.6,v(-10.2,5.06,0),'#3b535f');
  boatPart(3.8,.64,.09,v(-10.1,4.26,-2.04),'#d9b784');
  for(let j=0;j<3;j++)boatPart(5,2.0,3.5,v(-3+j*5.34,2.8,0),containerColors[j]);
  ship.rotation.y=-.24;ship.position.set(-103,-2.1,82);
  // Widely spaced luminaires leave the dark asphalt and the distant port silhouette intact.
  for(let s=13;s<track.length;s+=38){
    const f=track.at(s),side=(Math.floor(s/38)%3===1)?-1:1,lateral=side*(f.width/2+1.0);
    const base=point(f,lateral,0);const head=point(f,lateral-side*.8,5.65,.12);
    solid.add(point(f,lateral,.36),v(.42,.72,.44),'#53636c',f.heading);
    pipe(base,point(f,lateral,5.05),.148,'#66757e');beam(point(f,lateral,5.0),head,.105,.12,'#80929a');
    solid.add(head,v(.65,.14,.46),'#51616e',f.heading);
    lights.add(head.clone().addScaledVector(up,-.072),v(.55,.04,.37),'#ffddaf',f.heading);
    lamp(head.clone().addScaledVector(up,-.1),'#ffd09c',1.22);
  }
  // Keep halos in one point batch after all beacons and road lamps have been registered.
  const lightGeo=new T.BufferGeometry();
  lightGeo.setAttribute('position',new T.Float32BufferAttribute(haloPos,3));
  lightGeo.setAttribute('tint',new T.Float32BufferAttribute(haloColor,3));
  lightGeo.setAttribute('size',new T.Float32BufferAttribute(haloSizes,1));
  const halo=new T.Points(lightGeo,new T.ShaderMaterial({
    uniforms:{density:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`attribute vec3 tint;attribute float size;varying vec3 c;uniform float density;
      void main(){c=tint;vec4 mv=modelViewMatrix*vec4(position,1.);mv.z+=.24;gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(size*1050.*density/max(8.,-mv.z),5.,90.);}`,
    fragmentShader:`varying vec3 c;void main(){
      vec2 p=gl_PointCoord*2.-1.;float r=length(p);
      float lens=exp(-r*5.2)*(1.-smoothstep(.65,1.,r));
      float core=exp(-r*22.);
      gl_FragColor=vec4(mix(c,vec3(1.,.96,.83),core*.64),lens*.89+core*.40);}`
  }));
  scene.add(halo);
  // A thin vapour band rises from the plant without occluding the next turn.
  const steamPos:number[]=[],steamSize:number[]=[];
  for(const u of [.731,.804,.861]){
    const f=track.at(u*track.length);
    for(let j=0;j<7;j++){
      const p=point(f,f.width/2+3.8+j*.15,1.0+j*.52,j*.31);
      steamPos.push(p.x,p.y,p.z);steamSize.push(1.05+j*.14);
    }
  }
  const steamGeo=new T.BufferGeometry();steamGeo.setAttribute('position',new T.Float32BufferAttribute(steamPos,3));steamGeo.setAttribute('size',new T.Float32BufferAttribute(steamSize,1));
  const steam=new T.Points(steamGeo,new T.ShaderMaterial({
    uniforms:{time:{value:0},sprite:{value:glowMap()}},transparent:true,depthWrite:false,
    vertexShader:`attribute float size;uniform float time;void main(){vec3 p=position;p.x+=sin(time*.49+p.y)*.47;p.y+=sin(time*.66+p.z)*.4;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(740.*size/max(7.,-mv.z),2.,70.);}`,
    fragmentShader:`uniform sampler2D sprite;void main(){gl_FragColor=vec4(.63,.73,.8,texture2D(sprite,gl_PointCoord).a*.16);}`
  }));scene.add(steam);
  const dropPos:number[]=[],fall:number[]=[];
  for(let i=0;i<300;i++){
    const x=(r()-.5)*46,z=(r()-.5)*46,y=r()*25;
    for(const end of [0,1]){dropPos.push(x+end*.037,y-end*.38,z+end*.021);fall.push(y);}
  }
  const rainGeo=new T.BufferGeometry();rainGeo.setAttribute('position',new T.Float32BufferAttribute(dropPos,3));rainGeo.setAttribute('fall',new T.Float32BufferAttribute(fall,1));
  const rain=new T.LineSegments(rainGeo,new T.ShaderMaterial({
    uniforms:{time:{value:0}},transparent:true,depthWrite:false,
    vertexShader:`attribute float fall;uniform float time;varying float fade;void main(){vec3 p=position;p.y+=mod(fall-time*13.,25.)-fall-5.;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;fade=smoothstep(1.,9.,-mv.z);}`,
    fragmentShader:`varying float fade;void main(){gl_FragColor=vec4(.55,.75,.84,.15*fade);}`
  }));
  rain.frustumCulled=false;scene.add(rain);
  for(const batch of [solid,blocks,cylinders,lights,bulbs,container])batch.finish(scene);
  let quality=true;
  return {
    update(time,focus,used){
      sceneSky.position.copy(focus);
      ship.position.x=-113+Math.sin(time*.022)*27;ship.position.y=-2.11+Math.sin(time*.68)*.07;
      water.material.uniforms.time.value=time;steam.material.uniforms.time.value=time;rain.material.uniforms.time.value=time;
      rain.position.set(Math.round(focus.x/12)*12,focus.y,Math.round(focus.z/12)*12);
      if(quality){
        key.position.set(focus.x-64,focus.y+112,focus.z+53);key.target.position.copy(focus);
      }
      for(let j=0;j<stripes.length;j++){
        const dim=!!used?.[j], group=stripes[j];
        if(group.children[1].visible!==dim){
          group.children[1].visible=dim;
          ((group.children[0] as T.Mesh).material as T.MeshBasicMaterial).color.set(dim?stripMat[1]:stripMat[0]);
        }
      }
    },
    setQuality(high){
      quality=high;key.castShadow=high;halo.material.uniforms.density.value=high?1:.69;steam.visible=high;
      rain.geometry.setDrawRange(0,high?600:120);
    }
  };
}
