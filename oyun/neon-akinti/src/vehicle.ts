import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { cars, type CarKind } from './cars';

type Point = [number, number, number];
const dark='#202431', rubber='#23252b', ivory='#fff0cf', chrome='#bdc7c5', recess='#272936';
const mix=(a:string,b:string,t:number)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString();
const vector=(p: Point)=>new T.Vector3(...p);

// Keep a car's opaque surfaces in one draw call. Vertex colours preserve panel work,
// trim and wheel markings without a material switch for each detail.
class Parts {
  private geometries:T.BufferGeometry[]=[];
  add(g:T.BufferGeometry,c:string,p:Point=[0,0,0],rot:Point=[0,0,0]) {
    const geo=g.index ? g.toNonIndexed() : g;
    if(geo!==g) g.dispose();
    const transform=new T.Matrix4().compose(vector(p),new T.Quaternion().setFromEuler(new T.Euler(...rot)),new T.Vector3(1,1,1));
    geo.applyMatrix4(transform);
    for(const key of Object.keys(geo.attributes)) if(key!=='position' && key!=='normal')geo.deleteAttribute(key);
    if(!geo.hasAttribute('normal'))geo.computeVertexNormals();
    const rgb=new T.Color(c), colors=new Float32Array(geo.getAttribute('position').count*3);
    for(let i=0;i<colors.length;i+=3){ colors[i]=rgb.r;colors[i+1]=rgb.g;colors[i+2]=rgb.b; }
    geo.setAttribute('color',new T.BufferAttribute(colors,3));this.geometries.push(geo);
  }
  box(p:Point,size:Point,c:string,rot:Point=[0,0,0]){this.add(new T.BoxGeometry(...size),c,p,rot);}
  quad(a:Point,b:Point,c:Point,d:Point,color:string){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...d,...b,...c,...d],3));
    this.add(g,color);
  }
  cylinder(p:Point,r:number,r2:number,h:number,rot:Point,c:string,n=18){
    this.add(new T.CylinderGeometry(r,r2,h,n),c,p,rot);
  }
  beam(a:Point,b:Point,r:number,c:string,n=6){
    const direction=vector(b).sub(vector(a));
    const geo=new T.CylinderGeometry(r,r,direction.length(),n);
    geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),direction.normalize()));
    this.add(geo,c,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2]);
  }
  finish(){
    const result=mergeGeometries(this.geometries)!;
    this.geometries.forEach(g=>g.dispose());this.geometries=[];
    return result;
  }
}

type Profile = { length:number; width:number; axle:number; radius:number; roof:number; winBack:number; roofBack:number; roofFront:number; winFront:number; sill:number; tail:number; nose:number };
const profiles:Record<CarKind,Profile>={
  rally:{length:4.22,width:1.94,axle:1.26,radius:.36,roof:1.43,winBack:-1.44,roofBack:-.72,roofFront:.21,winFront:.91,sill:.86,tail:.81,nose:.76},
  hatch:{length:3.55,width:1.86,axle:1.17,radius:.355,roof:1.54,winBack:-1.58,roofBack:-1.32,roofFront:.21,winFront:.85,sill:.90,tail:.94,nose:.76},
  gt:{length:4.47,width:2.02,axle:1.32,radius:.365,roof:1.18,winBack:-1.0,roofBack:-.51,roofFront:.23,winFront:1.01,sill:.73,tail:.76,nose:.54},
};
const at=(a:Point,b:Point,t:number):Point=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const cardigits=['1110111','0010010','1011101','1011011','0111010','1101011','1101111','1010010','1111111','1111011'];
function numerals(parts:Parts,digits:string,p:Point,scale:number,face:'tail'|'left'|'right',color:string) {
  const bars=[[0,2,1.5,.36],[-.85,1,.35,1.65],[.85,1,.35,1.65],[0,0,1.5,.36],[-.85,-1,.35,1.65],[.85,-1,.35,1.65],[0,-2,1.5,.36]];
  [...digits].forEach((digit,idx)=>{
    [...cardigits[Number(digit)]].forEach((bit,k)=>{
      if(bit!=='1')return;
      const [x,y,w,h]=bars[k],u=(x+2.9*(idx-(digits.length-1)/2))*scale;
      if(face==='tail')parts.box([p[0]-u,p[1]+y*scale,p[2]],[w*scale,h*scale,.006],color);
      else parts.box([p[0],p[1]+y*scale,p[2]+(face==='right'?-u:u)],[.006,h*scale,w*scale],color);
    });
  });
}

function coachwork(parts:Parts,kind:CarKind,paint:string,no:number) {
  const p=profiles[kind], L=p.length/2,W=p.width/2;
  const number=String(no).padStart(2,'0').slice(-2);
  const skirt=kind==='gt'? .21:.29, well=p.radius+.046;
  const sideAt=(z:number)=>W*(1-.09*Math.pow(Math.abs(z/L),3));
  const topAt=(z:number)=>z<0 ? T.MathUtils.lerp(p.sill,p.tail,Math.pow(-z/L,2)) : T.MathUtils.lerp(p.sill,p.nose,Math.pow(z/L,1.65));
  const wheelAt=(z:number)=>Math.min(Math.abs(z-p.axle),Math.abs(z+p.axle));
  const lowAt=(z:number)=>{
    const dz=wheelAt(z);
    return dz<well ? p.radius+Math.sqrt(Math.max(0,well*well-dz*dz)) : skirt;
  };
  // Folding the flank around each tyre leaves an open wheel arch, even side-on.
  const span=new Set<number>([-L,-L+.09,-L+.25,-.63,0,.63,L-.25,L-.09,L]);
  for(const center of [-p.axle,p.axle]){
    span.add(center-well-.012);span.add(center+well+.012);
    for(let i=0;i<=12;i++)span.add(center+well*Math.cos(i*Math.PI/12));
  }
  const rings=[...span].sort((a,b)=>a-b);
  function edge(z:number,sign:number) {
    const w=sideAt(z),top=topAt(z),low=lowAt(z), fender=Math.max(top-.105,low+.068);
    return [[sign*w*.80,top,z],[sign*w*.925,top+.021,z],[sign*w,fender,z],[sign*w*.985,low,z],[sign*(w-.185),low+.015,z]] as Point[];
  }
  for(let i=0;i+1<rings.length;i++) {
    const z=rings[i],z2=rings[i+1];
    const l=edge(z,-1),r=edge(z,1),l2=edge(z2,-1),r2=edge(z2,1);
    parts.quad(l[0],l2[0],r2[0],r[0],paint);
    for(const side of [-1,1]){
      const a=side===1?r:l,b=side===1?r2:l2;
      for(let j=0;j<4;j++) {
        const c=j===3?dark:j===1?mix(paint,ivory,.07):paint;
        if(side===1)parts.quad(a[j],b[j],b[j+1],a[j+1],c);
        else parts.quad(a[j+1],b[j+1],b[j],a[j],c);
      }
    }
    // The ivory ribbon follows the metal over both the boot and the bonnet.
    if((z2<=p.winBack || z>=p.winFront) && kind!=='hatch'){
      const stripes=kind==='gt'?[[-.23,-.085],[.085,.23]]:[[-.20,.045],[.07,.095]];
      for(const [x1,x2] of stripes)
        parts.quad([x1,topAt(z)+.005,z],[x1,topAt(z2)+.005,z2],[x2,topAt(z2)+.005,z2],[x2,topAt(z)+.005,z],ivory);
    }
  }
  for(const sign of [-1,1]){
    const z=L*sign,w=sideAt(z),top=topAt(z);
    parts.quad([-w*.985,skirt,z],[w*.985,skirt,z],[w,top-.09,z],[-w,top-.09,z],paint);
    parts.quad([-w,top-.09,z],[w,top-.09,z],[w*.8,top,z],[-w*.8,top,z],paint);
    for(const a of [-p.axle,p.axle]){
      for(let j=0;j<12;j++){
        const ring=(k:number):Point=>{
          const t=k*Math.PI/12,z=a+well*Math.cos(t);
          return [sign*(sideAt(z)+.006),p.radius+well*Math.sin(t),z];
        };
        parts.beam(ring(j),ring(j+1),.023,kind==='gt'?paint:dark,4);
      }
    }
  }
  parts.box([0,skirt+.10,0],[p.width-.41,.18,p.length-.11],dark);
  const cm=kind==='rally'?.80:kind==='gt'?.88:.86;
  const cw=W*(kind==='gt'?.92:.88),rw=cw*cm,deck=p.sill+.024,rt=p.roof-.038;
  const rearB=(s:number):Point=>[s*cw,deck,p.winBack],rearT=(s:number):Point=>[s*rw,rt,p.roofBack];
  const frontB=(s:number):Point=>[s*cw,deck,p.winFront],frontT=(s:number):Point=>[s*rw,rt,p.roofFront];
  const window=(a:Point,b:Point,c:Point,d:Point,side:boolean)=>{
    // A graded sky tint gives windows a reflection even in the unlit paddock.
    const bottom=side?'#253b49':'#304b59',top=side?'#405b6c':'#6b91a3';
    const line=.72, loL=at(a,d,line),loR=at(b,c,line);
    parts.quad(a,b,loR,loL,bottom);parts.quad(loL,loR,c,d,top);
    parts.beam(a,b,.024,kind==='rally'?chrome:dark);
    parts.beam(d,c,.031,paint);parts.beam(a,d,.043,paint);parts.beam(b,c,.043,paint);
  };
  window(frontB(1),frontB(-1),frontT(-1),frontT(1),false);
  window(rearB(-1),rearB(1),rearT(1),rearT(-1),false);
  for(let j=1;j<=4;j++){
    const y=j*.16,a=at(rearB(-1),rearT(-1),y),b=at(rearB(1),rearT(1),y);
    a[2]-=.007;b[2]-=.007;parts.beam(a,b,.005,'#70858a',4);
  }
  for(const s of [-1,1]){
    window(rearB(s),frontB(s),frontT(s),rearT(s),true);
    parts.beam(at(rearB(s),frontB(s),.43),at(rearT(s),frontT(s),.41),kind==='hatch'?.057:.037,kind==='rally'?chrome:dark,5);
    const atSide=sideAt(0);
    parts.box([s*(atSide-.014),.45,0],[.052,.075,p.axle*1.37],kind==='gt'?dark:ivory);
    parts.box([s*atSide,.755,-.23],[.032,.033,.16],chrome);
    const mirror=frontB(s);
    parts.beam([mirror[0],p.sill+.055,mirror[2]-.17],[s*(W+.065),p.sill+.142,mirror[2]-.21],.025,dark);
    parts.box([s*(W+.09),p.sill+.156,mirror[2]-.215],[.14,.10,.19],kind==='rally'?chrome:paint);
    parts.box([s*(W+.089),p.sill+.157,mirror[2]-.314],[.113,.073,.01],'#657f8a');
    const badgeX=s*(atSide+.02),badgeY=kind==='gt'?.54:.605;
    parts.cylinder([badgeX,badgeY,0],.192,.192,.013,[0,0,Math.PI/2],ivory,20);
    numerals(parts,number,[badgeX+s*.014,badgeY,0],.040,s>0?'right':'left','#26313b');
  }
  const roofColor=kind==='hatch'?'#f5edcf':paint;
  parts.box([0,p.roof-.026,(p.roofBack+p.roofFront)/2],[rw*2,.069,p.roofFront-p.roofBack+.032],roofColor);
  if(kind!=='hatch') {
    const z=(p.roofBack+p.roofFront)/2,d=p.roofFront-p.roofBack+.025;
    for(const x of kind==='gt'?[-.16,.16]:[-.077,.084])parts.box([x,p.roof+.012,z],[kind==='gt'?.14:x<0?.25:.028,.008,d],ivory);
  }
  // Split bumpers, lamps and rear panels give each silhouette its own face.
  const rear=-L-.018,nose=L+.018;
  const light=(x:number,y:number,z:number,r:number,color:string)=>{
    parts.cylinder([x,y,z],r+.031,r+.031,.06,[Math.PI/2,0,0],dark,16);
    parts.cylinder([x,y,z+Math.sign(z)*.040],r,r,.032,[Math.PI/2,0,0],color,16);
  };
  parts.box([0,skirt+.043,rear],[p.width*.91,.10,.12],kind==='rally'?chrome:dark);
  parts.box([0,skirt+.043,nose],[p.width*.91,.10,.12],kind==='rally'?chrome:dark);
  parts.box([0,p.nose-.18,nose],[p.width*.70,.17,.04],recess);
  for(let j=0;j<3;j++)parts.box([0,p.nose-.235+j*.047,nose+.026],[p.width*.62,.012,.016],chrome);
  parts.box([0,p.tail-.23,rear],[.61,.187,.045],ivory);
  parts.box([.269,p.tail-.231,rear-.025],[.054,.164,.01],'#38618a');
  numerals(parts, '06'+number,[0,p.tail-.23,rear-.03],.024,'tail',dark);
  for(const s of [-1,1]){
    if(kind==='rally'){
      light(s*.7,p.nose-.11,nose,.128,'#fff3cf');
      light(s*.32,p.nose-.19,nose+.083,.103,'#ffd979');
      parts.box([s*.645,p.tail-.12,rear],[.42,.14,.052],dark);
      parts.box([s*.68,p.tail-.12,rear-.03],[.23,.095,.039],'#df3026');
      parts.box([s*.519,p.tail-.12,rear-.031],[.08,.095,.04],'#ffac39');
      parts.box([s*.6,skirt+.055,rear-.07],[.09,.16,.082],dark);
      parts.box([s*.84,.225,-p.axle-.32],[.24,.25,.052],'#30323a');
    }else if(kind==='hatch'){
      parts.box([s*.63,p.nose-.13,nose+.024],[.32,.176,.058],ivory);
      parts.box([s*.76,p.tail-.16,rear-.024],[.174,.30,.055],dark);
      parts.box([s*.76,p.tail-.10,rear-.061],[.14,.14,.045],'#f04337');
      parts.box([s*.76,p.tail-.235,rear-.061],[.14,.083,.045],'#ff9c3b');
      parts.box([s*.83,.286,0],[.12,.13,1.62],dark);
    }else{
      parts.box([s*.64,p.nose-.095,nose+.024],[.38,.06,.057],'#f0fcf5',[0,0,-s*.10]);
      for(const x of [.55,.79])light(s*x,p.tail-.14,rear,.071,'#ff493c');
      parts.box([s*.72,p.tail+.12,-L+.235],[.064,.27,.13],dark);
      for(let j=0;j<3;j++)parts.box([s*.67,p.tail+.024,-1.64+j*.075],[.31,.02,.027],recess);
    }
  }
  if(kind==='gt')parts.box([0,p.tail+.256,-L+.19],[1.89,.076,.255],dark,[-.11,0,0]);
  if(kind==='hatch')parts.box([0,p.roof-.01,p.roofBack-.105],[1.49,.078,.26],paint,[.11,0,0]);
  if(kind==='rally'){
    parts.box([0,p.tail+.043,-L+.105],[1.43,.096,.14],paint,[-.12,0,0]);
    for(const s of [-1,1])parts.box([s*.29,p.sill+.008,1.03],[.32,.022,.07],dark);
  }
  for(const x of kind==='gt'?[-.48,.48]:[-.57]){
    parts.cylinder([x,.25,rear-.06],.075,.078,.19,[Math.PI/2,0,0],chrome,12);
    parts.cylinder([x,.25,rear-.162],.052,.052,.01,[Math.PI/2,0,0],dark,12);
  }
}

function rim(kind:CarKind,r:number) {
  const builder=new Parts(), axis:Point=[0,0,-Math.PI/2];
  builder.cylinder([0,0,0],r*.93,r*.93,.278,axis,rubber,22);
  builder.cylinder([0,0,0],r,r,.195,axis,'#29292c',24);
  builder.cylinder([.114,0,0],r*.91,r,.046,axis,rubber,24);
  builder.cylinder([.142,0,0],r*.685,r*.72,.018,axis,chrome,22);
  builder.cylinder([.154,0,0],r*.565,r*.565,.01,axis,recess,20);
  const n=kind==='rally'?8:kind==='gt'?5:6;
  for(let i=0;i<n;i++){
    const a=i*Math.PI*2/n;
    builder.box([.164,Math.cos(a)*r*.34,Math.sin(a)*r*.34],[.024,r*.58,r*(kind==='gt'?.13:.16)],kind==='gt'?'#b7b3a7':ivory,[a,0,0]);
  }
  builder.cylinder([.179,0,0],r*.18,r*.18,.028,axis,kind==='gt'?'#ed7e39':chrome,10);
  return builder.finish();
}

function footprint() {
  const size=32,bytes=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const u=(x+.5)/size*2-1,v=(y+.5)/size*2-1;
    const d=Math.pow(Math.abs(u),3.6)+Math.pow(Math.abs(v),4);
    bytes[(y*size+x)*4+3]=Math.round(175*(1-T.MathUtils.smoothstep(d,.31,1)));
  }
  const tex=new T.DataTexture(bytes,size,size);tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;tex.needsUpdate=true;
  return tex;
}

export function createVehicle(ghost=false,kind:CarKind='rally',color?:string,number=7) {
  const spec=profiles[kind], group=new T.Group(),body=new T.Group(), base=new T.Group();
  group.rotation.order='YXZ';group.name=kind;base.position.y=-.8;
  group.add(base);base.add(body);
  const sections=new Parts();coachwork(sections,kind,color??cars.find(c=>c.id===kind)!.color,number);
  const surface=ghost ? new T.MeshBasicMaterial({color:'#b6edf8',transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide}) :
    new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.085,side:T.DoubleSide});
  const shell=new T.Mesh(sections.finish(),surface);shell.castShadow=!ghost;body.add(shell);
  if(ghost)body.add(new T.LineSegments(new T.EdgesGeometry(shell.geometry,34),new T.LineBasicMaterial({color:'#e6f7ff',transparent:true,opacity:.34,depthWrite:false})));
  const wheels=new T.InstancedMesh(rim(kind,spec.radius),surface,4);wheels.castShadow=!ghost;
  wheels.instanceMatrix.setUsage(T.DynamicDrawUsage);base.add(wheels);
  // One soft footprint keeps contact readable with real-time shadows turned off.
  if(!ghost) {
    const shade=new T.Mesh(new T.PlaneGeometry(spec.width*1.22,spec.length*1.12),new T.MeshBasicMaterial({map:footprint(),transparent:true,opacity:.80,depthWrite:false}));
    shade.rotation.x=-Math.PI/2;shade.position.y=.046;shade.renderOrder=1;base.add(shade);
  }

  const axle=new T.Object3D();
  let previousTime=0,spin=0;
  function update(time:number,speed:number,drift:boolean,turbo:boolean,roll=0,steer=0) {
    const dt=T.MathUtils.clamp(time-previousTime,0,.16);previousTime=time;
    spin=(spin+speed*dt/spec.radius)%(Math.PI*2);
    const banking=T.MathUtils.clamp(roll*.27,-.055,.055);
    body.rotation.z=banking;body.rotation.x=turbo?-.009:0;
    body.position.y=Math.min(Math.abs(speed)/40,1)*.008*Math.sin(time*22);
    let i=0;
    for(const front of [-1,1]) for(const side of [-1,1]){
      axle.position.set(side*(spec.width*.5-.089),spec.radius,front*spec.axle);
      const turn=front===1?-T.MathUtils.clamp(steer||roll*4,-1,1)*(drift?.34:.25):0;
      axle.rotation.set(spin*(side===1?1:-1),turn+(side===1?0:Math.PI),0,'YXZ');
      axle.updateMatrix();wheels.setMatrixAt(i++,axle.matrix);
    }
    wheels.instanceMatrix.needsUpdate=true;
  }
  update(0,0,false,false);wheels.computeBoundingSphere();
  return {group,update};
}
