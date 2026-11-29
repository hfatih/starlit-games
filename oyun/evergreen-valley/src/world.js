import { buildKit, seeded } from './world-mesh.js';
import { buildVillage } from './world-village.js';

const locations = [
  {id:'home',label:'Çiftlik Evi',x:11,z:11.4},
  {id:'market',label:'Vadi Pazarı',x:12,z:-15.2},
  {id:'workshop',label:'Değirmen ve Atölye',x:-12,z:-17.2},
  {id:'pen',label:'Hayvan Ağılı',x:-21.5,z:13.2},
  {id:'water',label:'Söğüt İskelesi',x:27,z:3},
  {id:'mine',label:'Taş Ocağı',x:-34,z:-21.4},
  {id:'forest',label:'Çam Ormanı',x:-32,z:22},
  {id:'village',label:'Köy Meydanı',x:2,z:-24},
];
const mix=(a,b,t)=>a+(b-a)*t;
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const smooth=(a,b,n)=>{const t=clamp((n-a)/(b-a),0,1);return t*t*(3-2*t);};
const riverX=z=>34+4.3*Math.sin(z*.044)+1.5*Math.sin(z*.092);
const riverWidth=z=>4.1+1.2*Math.cos(z*.080)+3.2*Math.exp(-((z-24)**2)/145);
const waterLevel=-.60;
const bridgeZ=-3.7;
function naturalHeight(x,z) {
  const outside=Math.max(Math.abs(x)-53,Math.abs(z)-45,0);
  const rolls=4.1+3.7*Math.sin(x*.062+z*.022)+1.9*Math.sin(z*.074)+1.3*Math.sin(x*.10-z*.082);
  const banks=Math.abs(x-riverX(z))-riverWidth(z);
  const river=-1.55*(1-smooth(-.95,1.72,banks));
  return smooth(0,36,outside)*rolls*smooth(1,10,banks)+river;
}
function onBridge(x,z){return Math.abs(z-bridgeZ)<1.36 && Math.abs(x-riverX(bridgeZ))<riverWidth(bridgeZ)+2.5;}
function onDock(x,z){return x>26.64 && x<30.86 && Math.abs(z-3)<.85;}
function heightAt(x,z){
  if(onBridge(x,z))return .17;
  if(onDock(x,z))return .18;
  return naturalHeight(x,z);
}

export function createWorld(T,scene) {
  const group=new T.Group();
  group.name='Evergreen Valley';
  scene.add(group);
  const kit=buildKit(T,group),{put,box,beam}=kit;
  const rng=seeded(984532);
  const choose=arr=>arr[Math.floor(rng()*arr.length)];
  const hash=(x,z)=>{const n=Math.sin(x*127.1+z*311.7)*43758.5453;return n-Math.floor(n);};
  const cells=new Map();
  function addBox(x,z,hw,hd) {
    const b={x,z,hw,hd};
    for(let ix=Math.floor((x-hw)/8);ix<=Math.floor((x+hw)/8);ix++)for(let iz=Math.floor((z-hd)/8);iz<=Math.floor((z+hd)/8);iz++){
      const key=ix+','+iz;
      if(!cells.has(key))cells.set(key,[]);
      cells.get(key).push(b);
    }
  }
  function blocked(x,z,r=.35) {
    if(Math.abs(x)+r>138||Math.abs(z)+r>136)return true;
    if(!onBridge(x,z)&&!onDock(x,z)&&naturalHeight(x,z)<waterLevel+.06)return true;
    for(let ix=Math.floor((x-r)/8);ix<=Math.floor((x+r)/8);ix++)for(let iz=Math.floor((z-r)/8);iz<=Math.floor((z+r)/8);iz++){
      const bucket=cells.get(ix+','+iz);
      if(bucket && bucket.some(b=>Math.abs(x-b.x)<b.hw+r && Math.abs(z-b.z)<b.hd+r))return true;
    }
    return false;
  }

  const color=new T.Color(),groundTint=new T.Color();
  // Seamless original pigment textures add small-scale detail between grass blades and wheel ruts.
  function pigmentTexture(roadway) {
    const size=192,canvas=document.createElement('canvas');canvas.width=canvas.height=size;
    const ctx=canvas.getContext('2d'),r=seeded(roadway?4120:711);
    ctx.fillStyle=roadway?'#f5eee2':'#f3f7ed';ctx.fillRect(0,0,size,size);
    for(let i=0;i<(roadway?3200:4400);i++){
      const x=r()*size,y=r()*size;
      ctx.strokeStyle=roadway?(r()<.65?'rgba(124,100,76,.17)':'rgba(255,251,219,.56)'):(r()<.55?'rgba(102,130,78,.20)':'rgba(255,248,202,.52)');
      ctx.lineWidth=roadway?(r()*.9+.36):(.5+r()*.58);
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(r()-.35)*(roadway?2.2:2.1),y+(r()-.08)*(roadway?1.6:3.1));ctx.stroke();
    }
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
    tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;
    return tex;
  }
  const grassPigment=pigmentTexture(false),dirtPigment=pigmentTexture(true);
  function terrain(){
    const pos=[],cols=[],inds=[],uv=[];
    const step=1.75, half=157.5, count=Math.round(2*half/step)+1;
    const green=new T.Color('#88a46e'), gold=new T.Color('#a5b477'), moss=new T.Color('#72966d'), sand=new T.Color('#abac84');
    for(let j=0;j<count;j++)for(let i=0;i<count;i++){
      const x=-half+i*step,z=-half+j*step,y=naturalHeight(x,z);
      const meadow=.5+.25*Math.sin(x*.037+Math.cos(z*.092))+.23*Math.sin(z*.074+x*.047);
      color.copy(green).lerp(moss,clamp((.52-meadow)*1.6,0,1)).lerp(gold,clamp((meadow-.41)*1.50,0,1));
      const shore=Math.abs(x-riverX(z))-riverWidth(z);
      color.lerp(sand,1-smooth(.4,2.6,shore)).multiplyScalar(.97+.06*hash(i,j));
      pos.push(x,y,z);cols.push(color.r,color.g,color.b);uv.push(x*.33,z*.33);
      if(i<count-1 && j<count-1){
        const v=j*count+i;
        inds.push(v,v+count,v+1,v+1,v+count,v+count+1);
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.setIndex(inds);geo.computeVertexNormals();
    const mat=new T.MeshLambertMaterial({vertexColors:true,map:grassPigment});
    const m=new T.Mesh(geo,mat);m.receiveShadow=true;group.add(m);
    return mat;
  }
  const ground=terrain();
  const roadMaterial=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:dirtPigment});
  const groundRibbons={pos:[],cols:[],ind:[],uv:[]};
  function strip(points,width,palette,offset=.035) {
    const pos=[],cols=[],ind=[],uv=[],path=[];
    for(let i=0;i<points.length-1;i++){
      const [x1,z1]=points[i],[x2,z2]=points[i+1],n=Math.max(1,Math.ceil(Math.hypot(x2-x1,z2-z1)/1.7));
      for(let k=0;k<n;k++)path.push([mix(x1,x2,k/n),mix(z1,z2,k/n)]);
    }
    path.push(points[points.length-1]);
    const baseColor=new T.Color(palette);
    for(let i=0;i<path.length;i++){
      const [x,z]=path[i];
      const prev=path[Math.max(0,i-1)],next=path[Math.min(path.length-1,i+1)];
      const dx=next[0]-prev[0], dz=next[1]-prev[1],len=Math.hypot(dx,dz)||1;
      for(const t of [-1,-.73,-.12,.16,.74,1]) {
        const edge=Math.abs(t)===1;
        const w=.5*width*t*(edge?.89+hash(x,z)*.19:1);
        const xx=x-dz/len*w,zz=z+dx/len*w;
        pos.push(xx,naturalHeight(xx,zz)+offset,zz);uv.push(xx*.34,zz*.34);
        color.copy(baseColor).multiplyScalar((edge?.81:.985)+hash(i,t)*.06);
        if(Math.abs(t)<.17)color.multiplyScalar(.98);
        cols.push(color.r,color.g,color.b);
      }
      if(i===path.length-1)continue;
      for(let k=0;k<5;k++){
        const v=i*6+k;
        ind.push(v,v+1,v+6,v+1,v+7,v+6);
      }
    }
    const base=groundRibbons.pos.length/3;
    groundRibbons.pos.push(...pos);groundRibbons.cols.push(...cols);groundRibbons.uv.push(...uv);
    for(const index of ind)groundRibbons.ind.push(index+base);
  }
  const paths=[];
  function road(points,width,tone='#b9a47e',layer=.055){strip(points,width,tone,layer);paths.push({points,width});}
  road([[.5,21],[3.8,14],[4.15,9],[4.1,4],[3,-3],[3.8,-9],[4.5,-15],[3.7,-22],[4.5,-28],[8,-36],[18,-43],[28,-47],[45,-59],[63,-80],[80,-103]],3.0);
  road([[-41,-21],[-34,-21],[-27,-18],[-17,-15.8],[-9,-15.1],[-4,-15.4],[4,-15.1],[10,-15],[15,-15.2],[21,-17],[25,-24]],3.25,'#bcab88',.060);
  road([[-44,20],[-34,22],[-27,19],[-18,16.1],[-12,15],[-4,15.3],[2.8,14.2],[7,12.5],[11,11.25]],2.30,'#b8a37d',.065);
  road([[3.6,-6],[10,-4.4],[19,-5.2],[26,-4],[32,-3.7],[38,-3.7],[43,-4.1],[50,-7],[59,-13]],2.45);
  road([[20,-5],[23,-1],[25.2,1.3],[27.3,3.2]],1.5,'#b9a683');
  road([[-17.9,1],[-16.2,4.1],[-13,6.8],[-12.2,11.1],[-11.7,15]],2.07,'#b3a17b');
  road([[-22,14.5],[-21,15.9],[-17,16.1]],1.6);
  road([[4,-24],[1,-23],[-3.6,-26.1],[-4,-30.4]],2.25,'#b6a786',.07);
  const nearPath=(x,z,padding=0)=>paths.some(({points,width})=>points.slice(1).some(([ex,ez],i)=>{
    const [ax,az]=points[i],dx=ex-ax,dz=ez-az;
    const t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1);
    return (x-ax-t*dx)**2+(z-az-t*dz)**2<(width*.5+padding)**2;
  }));
  // Ribbons of moving highlights leave the shallow banks visible.
  const riverPos=[],riverIdx=[];
  for(let z=-159;z<=159;z+=1.5){
    const xx=riverX(z),w=riverWidth(z)+.6;
    riverPos.push(xx-w,waterLevel,z,xx+w,waterLevel,z);
    const ix=riverPos.length/3-2;
    if(ix>0)riverIdx.push(ix-2,ix,ix-1,ix-1,ix,ix+1);
  }
  const waterGeo=new T.BufferGeometry();waterGeo.setAttribute('position',new T.Float32BufferAttribute(riverPos,3));waterGeo.setIndex(riverIdx);waterGeo.computeVertexNormals();
  const waterMat=new T.MeshPhongMaterial({color:'#688f86',emissive:'#183c37',emissiveIntensity:.12,shininess:52,specular:'#b6c6a5',side:T.DoubleSide});
  const riverMesh=new T.Mesh(waterGeo,waterMat);group.add(riverMesh);
  const ripples=new T.Group();group.add(ripples);
  const rippleCount=360;
  const waterLines=new T.InstancedMesh(new T.CircleGeometry(1,8), new T.MeshBasicMaterial({color:'#afc4ac',transparent:true,opacity:.48,depthWrite:false}),rippleCount);
  const matrix=new T.Object3D();
  for(let i=0;i<rippleCount;i++){
    const z=rng()*145-72.5,x=riverX(z)+(rng()*2-1)*(riverWidth(z)-.7);
    matrix.position.set(x,waterLevel+.026,z);matrix.rotation.set(-Math.PI/2,0,rng()*.58-.29);matrix.scale.set(.13+rng()*.65,.024+rng()*.042,1);matrix.updateMatrix();waterLines.setMatrixAt(i,matrix.matrix);
  }
  ripples.add(waterLines);
  // Timber crossing over the river, with braced rails and stone abutments.
  const bridgeX=riverX(bridgeZ),span=riverWidth(bridgeZ)+2.4,sides=[-1,1];
  for(let i=0;i<Math.ceil(span*2/.32);i++){
    const x=bridgeX-span+.16+i*.32;
    box(x,.084,bridgeZ,.315,.17,2.66,choose(['#aa946c','#a58c66','#ae9974']));
  }
  for(const side of sides){
    const z=bridgeZ+side*1.35;
    box(bridgeX,1.0,z,span*2,.13,.12,'#947d58');
    box(bridgeX,.47,z,span*2,.09,.08,'#ac9471');
    for(let i=0;i<7;i++){
      const x=bridgeX-span+i*span/3;
      box(x,.30,z,.17,1.8,.18,'#7c6a4f');
      if(i<6)beam(x,.39,z,x+span/3,.93,z,.07,.075,'#9a8563');
    }
    addBox(bridgeX,z,span,.05);
  }
  function addRock(x,z,s){
    const y=naturalHeight(x,z);
    put('rock',x,y+.24*s,z,s*.82,s*.65,s*.79,choose(['#969682','#8d9183','#a2a18e','#8b9080']),rng()*.5,rng()*6,rng()*.19);
    if(s>1.15)addBox(x,z,s*.53,s*.52);
  }
  function modelTree(ag,x,z,s,kind,random,register){
    const y=naturalHeight(x,z);
    const a=random()*Math.PI*2;
    if(kind==='broad'){
      ag.put('tapered',x,y+1.44*s,z,.23*s,2.90*s,.23*s,'#756b4d',0,a,.025);
      const leafy=['#81955e','#91a467','#819360','#768d60','#92a169'];
      const tone=leafy[Math.floor(random()*leafy.length)];
      for(let i=0;i<4;i++){
        const d=a+i*2.22,rad=i===3?.23:1.05,tx=x+Math.cos(d)*rad*s,tz=z+Math.sin(d)*rad*s,ty=y+(3.35+(i===3?1.04:random()*.64))*s;
        if(i<3)ag.beam(x,y+1.90*s,z,tx,ty-.46*s,tz,.19*s,.19*s,'#746d4d');
        ag.put('leaf',tx,ty,tz,1.45*s,1.46*s,1.32*s,tone,.12,d,.1);
      }
    }else{
      const ht=s*(5.5+random()*.95),r=s*(1.38+random()*.25);
      ag.put('tapered',x,y+ht*.27,z,.145*s,ht*.54,.145*s,'#695b40',0,a);
      const t=Math.floor(random()*3);
      const col=[['#466852','#517557','#5e805c'],['#3f6859','#4d7560','#63836a'],['#496451','#547158','#6b8867']][t];
      ag.put('pine',x,y+ht*.42,z,r,ht*.48,r*.95,col[0],0,a);
      ag.put('pine',x,y+ht*.60,z,r*.78,ht*.46,r*.77,col[1],0,a+.32);
      ag.put('pine',x,y+ht*.82,z,r*.52,ht*.39,r*.50,col[2],0,a-.2,-.018);
    }
    if(register)addBox(x,z,.17*s,.17*s);
  }
  const tree=(x,z,s,k)=>modelTree(kit,x,z,s,k,rng,true);
  const village=buildVillage(T,group,kit,heightAt,addBox,tree,addRock);
  for(let i=0;i<530;i++){
    const z=rng()*163-80,x=riverX(z)+(rng()<.5?1:-1)*(riverWidth(z)+.45+rng()*1.15);
    if(nearPath(x,z,.4)||Math.abs(x-28)<3&&Math.abs(z-3)<1.6)continue;
    const y=naturalHeight(x,z),s=.38+rng()*.78;
    put('grass',x,y-.04,z,s*.46,s*.9,s*.43,choose(['#7d8f56','#789362','#8e9e65']),0,rng()*6);
    if(i%6===0)put('tapered',x,y+s*.64,z,.035,s*.23,.035,'#806f47',0,0,.03);
    if(i%11===0)addRock(x,z,.24+rng()*.43);
  }
  // Fallow strips and orchard alleys beyond the village are part of the terrain.
  for(const fld of [{x:-22,z:-53,w:23,d:12},{x:13,z:-58,w:18,d:11},{x:51,z:18,w:16,d:18},{x:-59,z:-17,w:16,d:17}]){
    for(let i=0;i<fld.w;i+=1.14){
      const x=fld.x+i-fld.w/2,p=[];
      for(let j=0;j<=fld.d;j+=1.5)p.push([x+.14*Math.sin(j*.11),fld.z+j-fld.d/2]);
      strip(p,.89,choose(['#9fa06b','#9a9963','#a6a46b','#9c9461']),.040);
    }
  }
  for(let i=0;i<4;i++)for(let j=0;j<5;j++)tree(-48+i*3.4,-10+j*3.5,.62+rng()*.22,'broad');
  for(let i=0;i<86;i++){
    const x=-27-rng()*14,z=15+rng()*17;
    if(nearPath(x,z,.9)||Math.hypot(x+32,z-22)<2.2)continue;
    if(i%3===0)tree(x,z,.83+rng()*.58,'pine');
    else if(i%5===0)addRock(x,z,.3+rng()*.76);
  }
  kit.finish();
  const ribbonGeo=new T.BufferGeometry();
  ribbonGeo.setAttribute('position',new T.Float32BufferAttribute(groundRibbons.pos,3));
  ribbonGeo.setAttribute('color',new T.Float32BufferAttribute(groundRibbons.cols,3));
  ribbonGeo.setAttribute('uv',new T.Float32BufferAttribute(groundRibbons.uv,2));
  ribbonGeo.setIndex(groundRibbons.ind);ribbonGeo.computeVertexNormals();
  const ribbonMesh=new T.Mesh(ribbonGeo,roadMaterial);ribbonMesh.receiveShadow=true;group.add(ribbonMesh);
  // Color the folded flanks of two mountain ranges by altitude and exposure.
  // Each ridge has its own silhouette and its own line of residual snow.
  function mountains(far) {
    const seg=128,rows=7,rowsOfPoints=[],pos=[],cols=[];
    const random=seeded(far?933:432),radius=far?183:115;
    const peaks=[],jitter=[];
    for(let i=0;i<seg;i++)jitter.push(random());
    const peakAngles=far?[.1,.57,1.07,1.74,2.28,2.95,3.54,4.14,4.73,5.42,5.95]:[.52,1.55,2.66,3.49,4.30,5.63,6.23];
    for(const a of peakAngles)peaks.push([a,far?30+random()*33:10+random()*15,.16+random()*.16]);
    for(let j=0;j<rows;j++){
      const t=j/(rows-1),line=[];
      for(let i=0;i<seg;i++){
        const a=i/seg*Math.PI*2;
        let summit=0;
        for(const [angle,h,w] of peaks){
          const diff=Math.abs(Math.atan2(Math.sin(a-angle),Math.cos(a-angle)));
          summit=Math.max(summit,h*Math.max(0,1-diff/w));
        }
        let outline=(far?16:7)+summit+3*Math.sin(a*11)+3.4*jitter[i];
        const r=radius+(far?54:59)*t+5*Math.sin(a*13+.77*t)+7*Math.sin(a*6);
        const y=-3+(outline+2.8*Math.sin(a*17+t*4)+t*jitter[(i+3)%seg]*5)*(t**(far?.80:.86));
        line.push([Math.sin(a)*r,y,Math.cos(a)*r]);
      }
      rowsOfPoints.push(line);
    }
    const farBase=new T.Color('#93aaa7'),nearBase=new T.Color('#789682'),snow=new T.Color('#e3e6dd');
    const triangle=(a,b,c)=>{
      const v=new T.Vector3().fromArray(a),normal=new T.Vector3().fromArray(b).sub(v).cross(new T.Vector3().fromArray(c).sub(v)).normalize();
      const alt=(a[1]+b[1]+c[1])/3;
      color.copy(far?farBase:nearBase);
      if(far)color.lerp(snow,smooth(23,44,alt+normal.x*4));
      color.multiplyScalar(1+.16*normal.x+.10*normal.z+random()*.047);
      for(const p of [a,b,c]){pos.push(...p);cols.push(color.r,color.g,color.b);}
    };
    for(let j=0;j<rows-1;j++)for(let i=0;i<seg;i++){
      const n=(i+1)%seg,a=rowsOfPoints[j][i],b=rowsOfPoints[j+1][i],c=rowsOfPoints[j][n],d=rowsOfPoints[j+1][n];
      triangle(a,b,c);triangle(b,d,c);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));
    const material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false});
    group.add(new T.Mesh(geo,material));
    return material;
  }
  const farRidge=mountains(true),nearRidge=mountains(false);
  // Far trees are simple single crowns, streamed near trees have layered foliage.
  const farKit=buildKit(T,group),forestRandom=seeded(5420);
  const treeCells=new Map();
  const chunkSize=29;
  const chunkKey=(x,z)=>Math.floor(x/chunkSize)+','+Math.floor(z/chunkSize);
  for(let i=0;i<2050;i++){
    const a=forestRandom()*Math.PI*2,r=43+forestRandom()*99;
    const x=Math.sin(a)*r,z=Math.cos(a)*r;
    if(Math.abs(x-riverX(z))<riverWidth(z)+2.6||nearPath(x,z,1.5))continue;
    if(Math.abs(x+50)<7 && Math.abs(z-16)<6 || Math.abs(x-28)<10&&Math.abs(z+45)<7)continue;
    if(Math.abs(x+22)<17 && Math.abs(z+53)<9 || Math.abs(x-13)<14&&Math.abs(z+58)<8 || Math.abs(x-51)<13 && Math.abs(z-18)<13 || Math.abs(x+59)<12&&Math.abs(z+17)<12)continue;
    const scale=.74+forestRandom()*.76;
    if(r>95) {
      const y=naturalHeight(x,z),s=scale*1.08;
      farKit.put('pine',x,y+2.80*s,z,1.45*s,5.6*s,1.44*s,choose(['#59765d','#526e59','#6a8265','#4f6d5a']),0,a);
    }else{
      const key=chunkKey(x,z);
      if(!treeCells.has(key))treeCells.set(key,[]);
      const k=forestRandom()<.19?'broad':'pine';
      treeCells.get(key).push([x,z,scale,k]);
      addBox(x,z,.16*scale,.16*scale);
    }
  }
  farKit.finish();
  const streamChunks=new Map();
  function makeChunk(ix,iz){
    const key=ix+','+iz,g=new T.Group();group.add(g);
    const chunk=buildKit(T,g),r=seeded(1387+Math.imul(ix,152071)+Math.imul(iz,29561));
    for(const [x,z,s,k] of treeCells.get(key)||[])modelTree(chunk,x,z,s,k,r,false);
    for(let i=0;i<320;i++){
      const x=(ix+r())*chunkSize,z=(iz+r())*chunkSize;
      if(naturalHeight(x,z)<-.10 || nearPath(x,z,.22))continue;
      if(x>=-10 && x<=2.6 && z>1.5 && z<11 || x>=-12&&x<=15&&z>=20&&z<=38 || x>-28&&x<-17&&z>5&&z<14 || x>-26&&x<20&&z>-38&&z<-14 || blocked(x,z,.17))continue;
      const y=naturalHeight(x,z),h=.14+r()*.23,tone=['#86a16c','#93a773','#809a69','#a2af77'][Math.floor(r()*4)];
      chunk.put('grass',x,y-.012,z,h*1.47,h,h*1.25,tone,0,r()*6);
      if(i%10===0 && Math.abs(x)<62&&Math.abs(z)<62) {
        for(let n=0;n<3;n++){
          const fx=x+(r()-.5)*.50,fz=z+(r()-.5)*.48,fy=naturalHeight(fx,fz)+h*(.54+r()*.42);
          chunk.put('tapered',fx,fy-h*.27,fz,.011,h*.54,.011,'#7b925e');
          chunk.put('rock',fx,fy,fz,.054,.032,.045,i%30===0?'#d1af85':'#e7d8aa',0,r()*6);
        }
      }
    }
    const meshes=chunk.finish();
    streamChunks.set(key,{g,chunk,meshes,ix,iz});
  }
  let chunkTimer=-1,lastChunk='';
  function updateChunks(x,z,dt){
    chunkTimer-=dt;
    if(chunkTimer>0)return;
    chunkTimer=.28;
    const cx=Math.floor(x/chunkSize),cz=Math.floor(z/chunkSize),key=cx+','+cz;
    if(key===lastChunk)return;
    lastChunk=key;
    for(const [k,c] of streamChunks){
      if(Math.abs(c.ix-cx)<=2 && Math.abs(c.iz-cz)<=2)continue;
      group.remove(c.g);
      for(const m of c.meshes)m.dispose();
      c.chunk.release();
      streamChunks.delete(k);
    }
    for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){
      const ix=cx+dx,iz=cz+dz;
      if(!streamChunks.has(ix+','+iz))makeChunk(ix,iz);
    }
  }
  const skyMat=new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,fog:false,
    uniforms:{top:{value:new T.Color('#81b9ce')},horizon:{value:new T.Color('#e3dbb7')},sunDir:{value:new T.Vector3(-.53,.42,-.72).normalize()},sunColor:{value:new T.Color('#ffdfac')},sunPower:{value:1}},
    vertexShader:'varying vec3 ray;void main(){ray=position;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_Position.z=gl_Position.w;}',
    fragmentShader:`uniform vec3 top,horizon,sunDir,sunColor;uniform float sunPower;varying vec3 ray;
    void main(){vec3 d=normalize(ray);float a=smoothstep(-.05,.70,d.y);vec3 col=mix(horizon,top,pow(a,.66));float s=max(dot(d,sunDir),0.);col+=sunColor*(pow(s,19.)*.13+pow(s,180.)*.13+smoothstep(.9988,.9995,s)*.82)*sunPower;gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`
  });
  const sky=new T.Mesh(new T.SphereGeometry(240,32,18),skyMat);sky.renderOrder=-100;sky.frustumCulled=false;group.add(sky);
  const clouds=new T.Group();group.add(clouds);
  const cloudColors=[];
  for(let v=0;v<4;v++){
    const canvas=document.createElement('canvas');canvas.width=256;canvas.height=96;
    const ctx=canvas.getContext('2d'),cr=seeded(1807+v*142);
    for(let k=0;k<37;k++){
      const q=cr(),xx=16+q*222,weight=Math.sin(Math.PI*q),yy=63-18*weight-cr()*weight*16;
      const rx=8+weight*(11+cr()*15),ry=5+weight*(6+cr()*12);
      ctx.save();ctx.translate(xx,yy);ctx.scale(rx,ry);
      const grad=ctx.createRadialGradient(0,0,.12,0,0,1);grad.addColorStop(0,'rgba(255,250,226,.65)');grad.addColorStop(.70,'rgba(253,245,222,.48)');grad.addColorStop(1,'rgba(252,243,221,0)');
      ctx.fillStyle=grad;ctx.fillRect(-1,-1,2,2);ctx.restore();
    }
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
    const mat=new T.SpriteMaterial({map,transparent:true,opacity:.85,depthWrite:false,fog:false});
    cloudColors.push(mat);
  }
  for(let i=0;i<21;i++){
    const a=i/21*Math.PI*2+rng()*.22,y=25+rng()*27,d=125+rng()*38;
    const cloud=new T.Sprite(cloudColors[i%4]);
    cloud.position.set(Math.sin(a)*d,y,Math.cos(a)*d);
    cloud.scale.set(17+rng()*29,6+rng()*8,1);clouds.add(cloud);
  }
  const skyLight=new T.HemisphereLight('#e9f5ff','#b6b397',1.85),sun=new T.DirectionalLight('#ffe4b8',2.12);
  group.add(skyLight,sun,sun.target);
  sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-37,right:37,top:37,bottom:-37,near:1,far:173});
  sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.036;sun.shadow.bias=-.00022;
  scene.fog=new T.Fog('#d3d6b7',46,259);
  scene.background=new T.Color('#b7d0cc');

  const precipPos=new Float32Array(165*2*3),noise=seeded(907);
  const drops=Array.from({length:165},()=>[(noise()-.5)*21,noise()*12,(noise()-.5)*21]);
  const rainGeo=new T.BufferGeometry();rainGeo.setAttribute('position',new T.BufferAttribute(precipPos,3));
  const rainMat=new T.LineBasicMaterial({color:'#c5daeb',transparent:true,opacity:.47,depthWrite:false});
  const rain=new T.LineSegments(rainGeo,rainMat);rain.frustumCulled=false;rain.visible=false;group.add(rain);
  const topDay=new T.Color('#85bbcd'),horizonDay=new T.Color('#e4dcb9'),topNight=new T.Color('#202f4a'),horizonNight=new T.Color('#61727b'),overcast=new T.Color('#9aaead');
  const fogDay=new T.Color('#d3d6b7'),fogNight=new T.Color('#526572'),sunDay=new T.Color('#fff7e4'),sunset=new T.Color('#ffddad');
  let runtime=0,prevEnv='';
  function update(dt=0,player={x:0,z:16},env={}){
    const p=player?.position||player||{},px=p.x||0,pz=p.z||0;
    dt=Number.isFinite(dt)?Math.min(.3,Math.max(0,dt)):0;
    runtime+=dt;updateChunks(px,pz,dt);
    const hour=(env.hour??10)+(env.minute||0)/60;
    const day=env.daylight??clamp(Math.sin((hour-5.75)*Math.PI/14)*1.35,0,1);
    const weather=env.weatherId||env.weather||'sunny',season=env.seasonId||env.season||'spring';
    const wet=['rain','heavyRain','storm','snow'].includes(weather),cloudy=wet?.76:weather==='fog'?.72:weather==='cloudy'?.55:.025;
    const envKey=Math.round(hour*20)+weather+season;
    if(envKey!==prevEnv){
      prevEnv=envKey;
      const light=.16+.84*day,evening=clamp(Math.abs(hour-12.3)/7,.04,1);
      skyMat.uniforms.top.value.copy(topNight).lerp(topDay,day).lerp(overcast,cloudy);
      skyMat.uniforms.horizon.value.copy(horizonNight).lerp(horizonDay,day).lerp(overcast,cloudy*.81);
      skyMat.uniforms.sunPower.value=day*(1-cloudy);
      const a=(hour-7.5)*.17-1.11;
      skyMat.uniforms.sunDir.value.set(Math.sin(a),.54+.63*day,.75*Math.cos(a)).normalize();
      for(const mat of cloudColors){mat.color.setScalar(.50+.50*day);mat.opacity=.57+.27*day;}
      skyLight.intensity=(1.04+day*.94)*(1-cloudy*.10);
      sun.intensity=(.18+2.37*day)*(1-cloudy*.65);
      sun.color.copy(sunDay).lerp(sunset,evening);
      scene.fog.color.copy(fogNight).lerp(fogDay,day).lerp(overcast,cloudy*.73);
      scene.fog.near=weather==='fog'?7:wet?26:46;scene.fog.far=weather==='fog'?85:wet?170:268;
      groundTint.set(season==='winter'?'#e1e2cd':season==='autumn'?'#edcc99':season==='summer'?'#ffead3':'#ffffff');
      ground.color.copy(groundTint);
      if(season==='winter')ground.emissive.set('#405047');else ground.emissive.set('#000000');
      farRidge.color.setScalar(.48+.52*light);nearRidge.color.setScalar(.44+.56*light);
      waterMat.color.set(season==='winter'?'#8da69b':'#698e84').multiplyScalar(.70+.30*light);
    }
    sky.position.set(px,naturalHeight(px,pz),pz);
    clouds.position.set(px*.77,0,pz*.77);clouds.rotation.y=runtime*.00062;
    sun.position.copy(skyMat.uniforms.sunDir.value).multiplyScalar(86);
    const focusX=Math.round(px/6)*6,focusZ=Math.round(pz/6)*6;
    sun.position.x+=focusX;sun.position.z+=focusZ;sun.target.position.set(focusX,0,focusZ);
    ripples.position.z=Math.sin(runtime*.68)*.16;
    waterLines.material.opacity=.39+.09*Math.sin(runtime*.62);
    village.update(dt,weather==='wind'||weather==='storm'?1.5:.28);
    rain.visible=wet;
    if(wet){
      const snow=weather==='snow',speed=snow?.85:weather==='storm'?13:8;
      rainMat.opacity=snow?.72:.48;
      rain.position.set(px,heightAt(px,pz),pz);
      for(let i=0;i<drops.length;i++){
        const d=drops[i],y=12-((d[1]+runtime*speed)%12),x=d[0]+(snow?Math.sin(runtime*.8+i)*.37:0);
        const k=i*6;precipPos[k]=x;precipPos[k+1]=y;precipPos[k+2]=d[2];
        precipPos[k+3]=x+(snow?.035:.09);precipPos[k+4]=y+(snow?.065:.42);precipPos[k+5]=d[2]+.021;
      }
      rainGeo.attributes.position.needsUpdate=true;
    }
  }
  update(0,{x:0,z:16},{hour:8,minute:10,daylight:.68,seasonId:'spring',weatherId:'sunny'});
  return {heightAt,blocked,update,locations:locations.map(p=>({...p}))};
}
