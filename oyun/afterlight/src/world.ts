import * as T from 'three';
import TerrainWorker from './terrain-worker?worker&inline';
import { buildings, CHUNK, MAP_X, MAP_Z, people, vehicleStats, type V3 } from './data';
import { chunkSpots, lootFor, startVehicles, type Spot } from './locations';
import { chunkAt, crossing, heightAt, isWater, makeTerrain, onRoad, regionAt, riverX, surfaceAt, type WorldResponse } from './terrain';
import { randomKey, type Build, type Run, type Vehicle } from './state';
import { has, pay } from './inventory';

const unit=new T.BoxGeometry(1,1,1);
const rock=new T.DodecahedronGeometry(.65,0);
const crown=new T.IcosahedronGeometry(.62,1);
const branch=new T.CylinderGeometry(.39,.66,1,6);
const pine=new T.ConeGeometry(.7,1,7);
const wheel=new T.CylinderGeometry(.45,.45,.23,12);
const tmp=new T.Object3D();
const col=new T.Color();
const blockMaterial=(c:number, roughness=.89,metalness=.08)=>new T.MeshStandardMaterial({color:c,roughness,metalness});
const material={
  wood:blockMaterial(0x8d7860), dark:blockMaterial(0x42433a), bark:blockMaterial(0x685441),
  siding:blockMaterial(0xc5beaa), brick:blockMaterial(0xa4806e), stone:blockMaterial(0xa1a094),
  concrete:blockMaterial(0x8a8e85), grass:blockMaterial(0x839468), leaf:blockMaterial(0x748358),
  metal:blockMaterial(0x798a87,.57,.29), roof:blockMaterial(0x545e57,.75,.18), rust:blockMaterial(0x925b48),
  soil:blockMaterial(0x604b36), cloth:blockMaterial(0x6d7759), glass:blockMaterial(0x779b9c,.42,.38),
  solar:blockMaterial(0x3d6176,.43,.42), medical:blockMaterial(0x969f82), ember:new T.MeshBasicMaterial({color:0xe5a650}),
  glassDark:blockMaterial(0x3f5754,.55,.25), light:new T.MeshBasicMaterial({color:0xf0b989}),
  water:blockMaterial(0x4a726e,.41,.13), stripe:blockMaterial(0xb3a480),
  terrain:new T.MeshStandardMaterial({vertexColors:true,roughness:.96,metalness:.02}),
};
type Mat=keyof typeof material;
type Box = { x:number;z:number; y:number; w:number;d:number;h:number; door?:string; build?:string };
type Floor = Box & { rise?:number; turn?:number };
type VisibleSpot = Spot & { y:number; mesh?:T.Object3D };
type Batch=[number,number,number,number,number,number,number,number];
type Chunk={ group:T.Group; cx:number;cz:number; spots:VisibleSpot[]; boxes:Box[]; floors:Floor[]; terrain?:T.Mesh; res:number };
type Dynamic={ spot:VisibleSpot; root:T.Group; signature:string; box?:Box; floor?:Floor };
const structureTypes=['house','block','hangar','barn','lab','bunker'];
const supplies=['loot','wood','stone','metal','bush','field','cache','truck','animal'];
const palette = [0xc1bdae,0xb9a493,0x9ca493,0xa99c80,0x8f9c96,0xb99984];
const overlap=(a:Box,b:Box,pad=0) => Math.abs(a.x-b.x)<(a.w+b.w)*.5+pad&&Math.abs(a.z-b.z)<(a.d+b.d)*.5+pad&&a.y<b.y+b.h-.05&&b.y<a.y+a.h-.05;
const patterned = (style:'grain'|'plaster'|'timber'|'brick'|'ribbed')=>{
  const canvas=document.createElement('canvas');
  canvas.width=128;canvas.height=128;
  const ctx=canvas.getContext('2d')!;
  ctx.fillStyle='#e2e2dc';ctx.fillRect(0,0,128,128);
  for(let i=0;i<1700;i++){
    const x=randomKey(8,i,3)*128,y=randomKey(16,i,4)*128;
    ctx.fillStyle=i%3?'#3536291f':'#ffffe943';
    ctx.fillRect(x,y,randomKey(21,i,i%13)*4+.5,randomKey(9,i,83)*4+.5);
  }
  if(style==='timber'||style==='ribbed')for(let i=0;i<128;i+=16){
    ctx.fillStyle=style==='timber'?'#524b333e':'#3e454044';ctx.fillRect(0,i,128,1.7);
    ctx.fillStyle='#ffffff48';ctx.fillRect(0,i+2,128,1);
    for(let j=0;j<18;j++){
      ctx.fillStyle='#524e391a';
      ctx.fillRect(randomKey(i,j,7)*128,i+3+randomKey(i,j,2)*12,10+randomKey(i,j,15)*31,.57);
    }
  }
  if(style==='brick'){
    ctx.fillStyle='#4b413040';
    for(let i=0;i<128;i+=12){
      ctx.fillRect(0,i,128,1.1);
      for(let j=(i/12)%2?0:-12;j<128;j+=24)ctx.fillRect(j,i,1.3,12);
    }
  }
  if(style==='plaster')for(let i=0;i<50;i++){
    const x=randomKey(5,i,7)*128,y=randomKey(5,i,11)*128;
    ctx.fillStyle='#6c655c29';ctx.fillRect(x,y,1.2,randomKey(5,i,14)*11);
  }
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;
  return tex;
};
let texturesReady=false;
const decay=new Set(['wood','stone','metal','bush','field','animal']);
export const available=(run:Run,s:Spot)=>!run.spent[s.id] || decay.has(s.type) && run.spent[s.id] < run.elapsed;
function signature(b:Build) {
  return [b.type,b.open,b.level,b.crop?.id,b.crop?.water ? Math.floor(b.crop.water/18):0,b.charge ? 1:0].join('/');
}

function mesh(parent:T.Object3D,mat:Mat,x:number,y:number,z:number,w:number,h:number,d:number,rot=0,geo:T.BufferGeometry=unit,color=0xffffff) {
  const m=new T.Mesh(geo,color===0xffffff ? material[mat] : material[mat].clone());
  if (color!==0xffffff) m.material.color.multiply(col.setHex(color));
  m.position.set(x,y,z);
  m.rotation.y=rot;
  m.scale.set(w,h,d);
  m.receiveShadow=mat!=='light';
  m.castShadow=mat!=='light'&&mat!=='glass';
  parent.add(m);
  return m;
}

function labelTexture(value:string, accent:string) {
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=88;
  const c=canvas.getContext('2d')!;
  c.fillStyle='#202a27';c.fillRect(0,0,512,88);
  c.fillStyle=accent;c.fillRect(13,14,6,60);
  c.fillStyle='#e2ddc7';c.textBaseline='middle';c.font='bold 38px monospace';c.fillText(value,34,46,454);
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
  return tex;
}
export class World {
  readonly chunks=new Map<string,Chunk>();
  readonly pending=new Set<string>();
  readonly wanted=new Set<string>();
  readonly dynamics=new Map<string,Dynamic>();
  readonly animated=new Map<string,VisibleSpot>();
  readonly dynamicBoxes=new Map<string,Box[]>();
  private worker:Worker|null=null;
  private stamp=0;
  private last='';
  private batch=new Map<string,{geo:T.BufferGeometry;mat:Mat; entries:Batch[]}>();
  private ghost:T.Group|null=null;
  private ghostType='';
  private ghostMat=new T.MeshBasicMaterial({color:0x9fe0a1,transparent:true,opacity:.40,depthWrite:false});
  private localLights:T.PointLight[]=[];
  changed=false;
  constructor(readonly scene:T.Scene, public run:Run) {
    try {
      this.worker=new TerrainWorker();
      this.worker.onmessage=({data}:MessageEvent<WorldResponse>)=>{
        const id=data.cx+','+data.cz;
        if (data.stamp!==this.stamp || !this.wanted.has(id)) return;
        const c=this.chunks.get(id);
        if (c) this.terrain(c,data.mesh);
        this.pending.delete(id);
      };
      this.worker.onerror=()=>{ this.worker?.terminate();this.worker=null;for(const id of this.pending){const c=this.chunks.get(id);if(c)this.terrain(c,makeTerrain(this.run.key,c.cx,c.cz,c.res));}this.pending.clear(); };
    } catch { this.worker=null; }
    if(!texturesReady){
      texturesReady=true;
      const grain=patterned('grain'), plaster=patterned('plaster'), timber=patterned('timber'), brick=patterned('brick'), ribbed=patterned('ribbed');
      for(const [mat,tex] of [[material.terrain,grain],[material.wood,timber],[material.siding,plaster],
        [material.concrete,grain],[material.brick,brick],[material.roof,ribbed],[material.metal,ribbed],[material.bark,timber]] as const){
        mat.map=tex;mat.roughness=.88;mat.needsUpdate=true;
      }
      material.siding.bumpMap=plaster;material.siding.bumpScale=.015;
    }
    this.localLights=Array.from({length:3},()=>{
      const lamp=new T.PointLight(0xffc58b,0,12,1.7);scene.add(lamp);return lamp;
    });
    this.reset(run);
  }
  reset(run:Run) {
    this.stamp++;this.last='';this.run=run;
    for (const c of this.chunks.values()) this.clearChunk(c);
    this.chunks.clear();this.pending.clear();this.wanted.clear();
    for (const d of this.dynamics.values()) this.disposeDynamic(d);
    this.dynamics.clear();this.animated.clear();this.dynamicBoxes.clear();
    this.preview(null);
    for (const v of startVehicles) if (!this.run.vehicles[v.id]) this.run.vehicles[v.id]={...v,stock:{}};
  }
  clearChunk(c:Chunk) {
    this.scene.remove(c.group);
    c.group.traverse(node=>{
      if (node instanceof T.InstancedMesh) node.dispose();
      if (node instanceof T.Mesh && node.userData.dispose) {
        node.geometry.dispose();
        if (node.material instanceof T.MeshBasicMaterial) {node.material.map?.dispose();node.material.dispose();}
      }
    });
    for (const s of c.spots) this.animated.delete(s.id);
  }
  stream(x:number,z:number,quality:number,force=false) {
    const token=chunkAt(x,z)+'/'+quality;
    if (token===this.last&&!force) return;
    this.last=token;
    const [cx,cz]=chunkAt(x,z).split(',').map(Number);
    const radius=quality>=3?3:2;
    this.wanted.clear();
    const regions:{x:number;z:number;d:number}[]=[];
    for(let dz=-radius;dz<=radius;dz++)for(let dx=-radius;dx<=radius;dx++){
      const nx=cx+dx,nz=cz+dz;
      if(nx*CHUNK>=MAP_X||(nx+1)*CHUNK<=-MAP_X||nz*CHUNK>=MAP_Z||(nz+1)*CHUNK<=-MAP_Z)continue;
      if (radius===3&&Math.abs(dx)+Math.abs(dz)>4) continue;
      this.wanted.add(nx+','+nz);regions.push({x:nx,z:nz,d:Math.max(Math.abs(dx),Math.abs(dz))});
    }
    for (const [id,c] of this.chunks) if (!this.wanted.has(id)) {this.clearChunk(c);this.chunks.delete(id);this.pending.delete(id);}
    regions.sort((a,b)=>a.d-b.d);
    for (const r of regions) {
      const id=r.x+','+r.z;
      if(this.chunks.has(id))continue;
      const c=this.makeChunk(r.x,r.z,quality===0?12:20);
      this.chunks.set(id,c);
      if (!this.worker||r.d<2) this.terrain(c,makeTerrain(this.run.key,c.cx,c.cz,c.res));
      else {
        this.pending.add(id);
        this.worker.postMessage({key:this.run.key,cx:c.cx,cz:c.cz,res:c.res,stamp:this.stamp});
      }
    }
    this.sync();
    this.changed=true;
  }
  private terrain(c:Chunk,data:ReturnType<typeof makeTerrain>) {
    if(c.terrain)return;
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(data.vertices,3));
    geometry.setAttribute('normal',new T.BufferAttribute(data.normals,3));
    const uv=new Float32Array(data.vertices.length/3*2);
    for(let i=0;i<data.vertices.length/3;i++){uv[i*2]=data.vertices[i*3]*.46;uv[i*2+1]=data.vertices[i*3+2]*.46;}
    geometry.setAttribute('uv',new T.BufferAttribute(uv,2));
    geometry.setAttribute('color',new T.BufferAttribute(data.colors,3));
    geometry.setIndex(new T.BufferAttribute(data.indices,1));
    c.terrain=new T.Mesh(geometry,material.terrain);
    c.terrain.receiveShadow=true;c.terrain.userData.dispose=true;
    c.group.add(c.terrain);
  }
  private add(mat:Mat,x:number,y:number,z:number,w:number,h:number,d:number,rot=0,tint=0xffffff,geo:T.BufferGeometry=unit) {
    const k=mat+'_'+geo.id;
    if(!this.batch.has(k))this.batch.set(k,{mat,geo,entries:[]});
    this.batch.get(k)!.entries.push([x,y,z,w,h,d,rot,tint]);
  }
  private batchMeshes(c:Chunk) {
    for (const {geo,mat,entries} of this.batch.values()) {
      const objects=new T.InstancedMesh(geo,material[mat],entries.length);
      for (const [i,[x,y,z,w,h,d,rot,tint]] of entries.entries()) {
        tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(0,rot,0);tmp.updateMatrix();
        objects.setMatrixAt(i,tmp.matrix);objects.setColorAt(i,col.setHex(tint));
      }
      objects.castShadow=mat!=='stripe'&&mat!=='grass'&&mat!=='water'&&mat!=='glass'&&mat!=='light';
      objects.receiveShadow=mat!=='light';objects.computeBoundingSphere();
      c.group.add(objects);
    }
    this.batch.clear();
  }
  private makeChunk(cx:number,cz:number,res:number):Chunk {
    const c:Chunk={group:new T.Group(),cx,cz,spots:[],boxes:[],floors:[],res};
    this.scene.add(c.group);
    const seed=this.run.key;
    const spots=chunkSpots(seed,cx,cz);
    for(const s of spots){
      const thing:VisibleSpot={...s,y:heightAt(seed,s.x,s.z)};
      if(structureTypes.includes(s.type)){this.structure(c,thing);continue;}
      if(s.type==='vehicle')continue;
      if(s.type==='loot'||s.id==='atlasFile'||s.id==='bunkerChest'||s.id==='havenNote'||s.id==='havenBed'||s.id==='havenRadio'||s.id==='atlasNote'||s.id==='bunkerNote'){
        const owner=spots.find(b=>structureTypes.includes(b.type)&&b.size&&Math.abs(s.x-b.x)<b.size[0]*.5&&Math.abs(s.z-b.z)<b.size[2]*.5);
        if(owner)thing.y=heightAt(seed,owner.x,owner.z)+.10;
      }
      c.spots.push(thing);
      this.prop(c,thing);
    }
    for(let i=0;i<64;i++){
      const x=cx*CHUNK+randomKey(seed,cx,cz,170+i*3)*CHUNK;
      const z=cz*CHUNK+randomKey(seed,cx,cz,330+i*3)*CHUNK;
      if(onRoad(x,z)||isWater(x,z)||c.boxes.some(b=>Math.abs(b.x-x)<b.w*.5+1&&Math.abs(b.z-z)<b.d*.5+1))continue;
      const y=heightAt(seed,x,z),r=randomKey(seed,cx,cz,7+i*5);
      this.add('grass',x,y+.11,z,.12+r*.14,.18+r*.37,.09,r*6, palette[i%palette.length],pine);
      if(r>.72)this.add('grass',x+.31,y+.08,z+.32,.19,.22,.13,r*2,0x9d916c,pine);
    }
    this.roads(c);
    this.landmarks(c);
    this.batchMeshes(c);
    return c;
  }
  private landmarks(c:Chunk) {
    const seed=this.run.key, at=(x:number,z:number)=>chunkAt(x,z)===c.cx+','+c.cz;
    if(at(144,-118)){
      const x=144,z=-118,y=heightAt(seed,x,z);
      this.add('metal',x,y+.77,z,2.10,1.42,10.3,0,0xc4c4ae);
      this.add('metal',x,y+.91,z-5.14,2.07,1.36,2.17,0,0xc9cbb4,rock);
      this.add('glassDark',x,y+1.36,z-4.27,1.48,.48,1.36);
      this.add('metal',x,y+.61,z-.1,12.3,.16,2.55,0,0xc4c6ad);
      this.add('metal',x,y+.84,z+4.1,4.72,.17,1.28);
      this.add('roof',x,y+1.68,z+4.06,.23,1.79,1.46,0,0x8c9c98);
      this.add('stripe',x-.26,y+.081,z+.1,11.3,.05,.14,0,0xc0b087);
      c.boxes.push({x,z,y,w:2.2,d:10,h:1.58});
    }
    if(at(-156,78)){
      for(let i=0;i<7;i++)for(let j=0;j<9;j++){
        const x=-162+i*1.65,z=72+j*1.45,y=heightAt(seed,x,z);
        this.add('soil',x,y+.006,z,.72,.03,1.44);
        this.add('grass',x,y+.23,z,.59,.51,.59,i+j,0xa8a373,pine);
      }
    }
  }
  private roads(c:Chunk) {
    const seed=this.run.key;
    for(let k=1;k<CHUNK;k+=4) {
      for(const [x,z,east] of [[c.cx*CHUNK+k,c.cz*CHUNK,true],[c.cx*CHUNK,c.cz*CHUNK+k,false]] as const){
        const [ax,az]=east?[x,Math.round(z/96)*96]:[48+Math.round((x-48)/96)*96,z];
        if(chunkAt(ax,az)!==c.cx+','+c.cz||isWater(ax,az))continue;
        const y=surfaceAt(seed,ax,az);
        this.add('stripe',ax,y+.026,az,east?1.86:.072,.023,east?.072:1.86,0,0xb5ada0);
        if(randomKey(seed,c.cx,k,c.cz)>.82)this.add('dark',ax+.63,y+.018,az+1.04,1.58,.021,.07,.44,0x8b827a);
        if(crossing(az)&&Math.abs(ax-riverX(az))<7.9&&east){
          this.add('concrete',ax,y-.14,az,4,.32,10.15);
          for(const side of [-1,1]){
            this.add('metal',ax,y+.62,az+side*4.8,4,.082,.12);
            this.add('concrete',ax,y+.31,az+side*4.78,.13,.71,.15);
          }
        }
      }
    }
    const zLine=c.cz*CHUNK+15,xLine=48+Math.round((c.cx*CHUNK+16-48)/96)*96;
    for(const side of [-1,1]){
      const X=xLine+side*6.2;
      if(chunkAt(X,zLine)!==c.cx+','+c.cz||isWater(X,zLine))continue;
      const y=heightAt(seed,X,zLine);
      this.add('wood',X,y+2.95,zLine,.24,5.9,.23,0,0x929489);
      this.add('dark',X,y+5.45,zLine,1.7,.102,.102);
      for(const dx of [-.61,.62]){
        this.add('metal',X+dx,y+5.61,zLine,.13,.36,.14,0,0x9caca7);
        this.add('dark',X+dx,y+5.62,zLine+15.98,.036,.032,32);
      }
      if(randomKey(seed,c.cx,c.cz,51)>.57){
        this.add('metal',X+side*.13,y+3.75,zLine,.19,3.11,.063);
        this.add('metal',X-side*.55,y+5.18,zLine,.91,.067,.103);
        this.add('dark',X-side*.96,y+5.13,zLine,.41,.15,.31);
      }
    }
    for(let k=0;k<CHUNK;k+=1.8){
      const z=c.cz*CHUNK+k,x=riverX(z);
      if(z>40&&chunkAt(x,z)===c.cx+','+c.cz&&!crossing(z))this.add('water',x,-.64,z,8.75,.04,1.85,0,0xabb9b1);
    }
    if (c.cx===-1&&c.cz===3) this.add('water',-21,-.55,123,19.6,.03,14.3,0,0x95a5a4,rock);
  }
  private structure(c:Chunk,s:VisibleSpot) {
    const {x,z,y,id,type}=s;
    const [w,h,d]=s.size!,hy=y+h*.5;
    const metal=type==='hangar'||type==='lab';
    const mat:Mat=metal?'metal':type==='barn'?'wood':type==='block'?'brick':type==='bunker'?'concrete':'siding';
    const muted=palette[Math.floor(randomKey(this.run.key,Math.round(x),Math.round(z),33)*palette.length)];
    const box=(X:number,Z:number,W:number,D:number,Y=y,H=h)=>c.boxes.push({x:X,z:Z,y:Y,w:W,d:D,h:H});
    this.add('concrete',x,y-.08,z,w+.3,.34,d+.28);
    c.floors.push({x,z,y:y+.08,w,d,h:.09});
    const doorW=type==='hangar'?3.9:2.0;
    for(const side of [-1,1]){
      const X=x+side*w*.5,Z=z+side*d*.5;
      this.add(mat,X,hy,z,.18,h,d,0,muted);box(X,z,.19,d);
      this.add('concrete',X,y+.21,z,.24,.42,d+.06);
      if(side===-1){this.add(mat,x,hy,Z,w,h,.19,0,muted);box(x,Z,w,.19);}
      else{
        const wing=(w-doorW)/2;
        this.add(mat,x+side*(w+doorW)*.25,hy,Z,wing,h,.19,0,muted);
        this.add(mat,x-side*(w+doorW)*.25,hy,Z,wing,h,.19,0,muted);
        box(x+(w+doorW)*.25,Z,wing,.20);box(x-(w+doorW)*.25,Z,wing,.20);
        this.add(mat,x,y+h-.39,Z,doorW,.78,.24,0,muted);
        const framed=type!=='hangar';
        if(framed){
          const dId=id+'_door';
          const door:VisibleSpot={id:dId,type:'door',x,z:Z+.02,y:y+.08,label:'Kapı',size:[doorW,2.24,.17]};
          const group=new T.Group();
          group.position.set(x-doorW*.5,y+.06,Z);c.group.add(group);
          mesh(group,type==='bunker'?'metal':'wood',doorW*.5,1.09,0,doorW-.10,2.16,.13);
          mesh(group,'dark',doorW*.83,1.04,.087,.10,.16,.045);
          door.mesh=group;
          c.spots.push(door);
          c.boxes.push({x,z:Z,y:y+.08,w:doorW,d:.19,h:2.22,door:dId});
          group.rotation.y=this.run.doors[dId]? -1.53:0;
        }
      }
      for(const where of [-1,1]) {
        const wx=x+where*w*.30,wz=z+side*d*.503;
        this.add('dark',wx,y+h*.54,wz,w*.25,h*.29,.14);
        this.add('glassDark',wx,y+h*.54,wz+side*.083,w*.22,h*.23,.057,0,side===1?0xb6c4be:0xa1a7a3);
        this.add('metal',wx,y+h*.54,wz+side*.12,.065,h*.26,.028);
        this.add('concrete',wx,y+h*.39,wz+side*.13,w*.26,.08,.16);
      }
    }
    this.add('roof',x,y+h+.02,z,w+.52,.28,d+.55,0,type==='barn'?0xa88a72:0xffffff);
    c.floors.push({x,z,y:y+h,w:w+.41,d:d+.48,h:.16});
    if(type==='house'||type==='barn'){
      for(let i=0;i<5;i++){
        this.add('roof',x,y+h+.25+i*.22,z,w+.55-i*w*.175,.33,d+.72,0,i%2?0xa9a598:0xaeb1a6);
      }
      for(const xOff of [-w*.5,w*.5])this.add('wood',x+xOff,y+h-.15,z,.16,.21,d+.62);
      this.add('brick',x+w*.31,y+h+.51,z-1,.63,1.65,.75);
      this.add('metal',x+w*.31,y+h+1.33,z-1,.79,.13,.87);
    }
    if(type==='block'||type==='lab'){
      for(let k=1;k<Math.floor(h/1.8);k++){
        for (let i=0;i<4;i++){
          const X=x-w*.48+(i+.5)*w*.24;
          this.add('glassDark',X,y+h*.26+k*1.35,z-d*.506,w*.17,.67,.13,0,0xb6c8c3);
          this.add('glassDark',X,y+h*.26+k*1.35,z+d*.506,w*.17,.67,.13,0,0xb6c8c3);
        }
      }
    }
    if(type==='block'&&id.endsWith('_0')){
      const start=z+d*.66, length=8.7;
      for(let i=0;i<15;i++)this.add('concrete',x+w*.5+1.10,y+(i+1)*h/15-.09,start-(i+.5)*length/15,1.68,.18,length/14.7);
      c.floors.push({x:x+w*.5+1.10,z:start-length*.5,y,w:1.60,d:length,h:.16,rise:h-.10,turn:0});
      this.add('concrete',x+w*.5+.67,y+h,start-length-.16,1.68,.18,1.04);
      c.floors.push({x:x+w*.5+.67,z:start-length-.16,y:y+h,w:1.68,d:1.04,h:.18});
    }
    if(type==='bunker') {
      this.add('concrete',x,y+h+.14,z,w+.4,.18,d+.4,0,0x8e9280);
      const slabZ=z+d*.53;
      this.add('light',x,y+2.53,slabZ-.45,1.7,.054,.27,0,0xffad74);
    }
    if(id==='haven'||id==='atlasLab'||id==='bunkerHall'||type==='hangar'){
      const text=id==='haven'?'SÖĞÜT / 04':id==='atlasLab'?'ATLAS / B BLOK':id==='bunkerHall'?'YANKI / SEKTÖR 3':regionAt(x,z)[1].toLocaleUpperCase('tr');
      const texture=labelTexture(text,type==='bunker'?'#e7a376':'#b7bd87');
      const sign=new T.Mesh(new T.PlaneGeometry(Math.min(w*.62,5.6),.64),new T.MeshBasicMaterial({map:texture}));
      sign.position.set(x,y+h-.41,z+d*.514);sign.userData.dispose=true;c.group.add(sign);
    }
    for(const [j,side] of [-1,1].entries()){
      const X=x+side*(w*.5-.9),Z=z-d*.5+1.0;
      if(id==='haven'&&j===0)continue;
      this.add('dark',X,y+.42,Z,1.32,.85,1.14);
      this.add('wood',X,y+.88,Z,1.41,.10,1.22);
      box(X,Z,1.32,1.14,y,.9);
    }
    this.add('light',x,y+h-.32,z,.28,.052,1.38,0,0xe6c7a6);
    if(id==='haven'){
      for(const shade of [-1,1]){
        this.add('wood',x+shade*w*.497,y+.43,z,.07,.73,d);
        this.add('wood',x,y+.41,z-d*.487,w,.81,.07);
        this.add('dark',x+shade*1.37,y+1.77,z-d*.484,1.61,1.11,.12);
        this.add('glassDark',x+shade*1.37,y+1.77,z-d*.470,1.43,.94,.079,0,0xb1c1af);
        this.add('wood',x+shade*1.37,y+1.77,z-d*.457,.074,1.02,.055);
        this.add('wood',x+shade*1.37,y+1.77,z-d*.457,1.49,.064,.053);
        this.add('wood',x+shade*1.37,y+1.24,z-d*.460,1.68,.071,.19);
      }
      const diagram=labelTexture('AFTERLIGHT // FREKANS 17','#cc9c76');
      const sign=new T.Mesh(new T.PlaneGeometry(2.74,.48),new T.MeshBasicMaterial({map:diagram}));
      sign.position.set(x,y+2.68,z-d*.467);sign.userData.dispose=true;c.group.add(sign);
      for(let i=0;i<4;i++)this.add('wood',x,y+3.00,z-3+i*2.02,8.8,.14,.18);
      this.add('cloth',x,y+.20,z+.43,2.3,.026,2.91,0,0x819080);
      const lamp=new T.PointLight(0xffdec3,20,9,1.65);lamp.position.set(x,y+2.62,z+.14);c.group.add(lamp);
      const cool=new T.PointLight(0xc0d7d6,10,8,1.8);cool.position.set(x,y+1.86,z-3.5);c.group.add(cool);
    }
  }
  private prop(c:Chunk,s:VisibleSpot) {
    const {x,z,y,type,id}=s,k=Math.floor(randomKey(this.run.key,Math.round(x*8),Math.round(z*8),87)*996);
    const tree=type==='wood',solid=(w:number,d:number,h:number)=>c.boxes.push({x,z,y,w,d,h});
    if(type==='animal'&&!available(this.run,s))return;
    if(tree){
      const biome=regionAt(x,z)[0];
      const scale=1+(k%41)/42;
      const evergreen=['forest','mountain'].includes(biome)||k%3===0;
      this.add('bark',x,y+scale*1.21,z,.38*scale,2.44*scale,.37*scale,k,0xffffff,branch);
      for(let i=0;i<3;i++){
        const tint=evergreen?[0x869d79,0x667a5d,0x74886b][i]:[0xb5a470,0x9d965d,0xb0aa86][i];
        this.add('leaf',x+(evergreen?0:(i-1)*.54),y+scale*(2.48+i*.63),z+(evergreen?0:Math.sin(i)*.43),scale*(2.41-i*.54),scale*(evergreen?2.02:1.56),scale*(2.3-i*.48),k,tint,evergreen?pine:crown);
      }
      solid(.52,.53,2.4);
    } else if(type==='stone'){
      this.add('stone',x,y+.25,z,1.06,.70,.94,k,0xaba89e,rock);
      this.add('concrete',x+.31,y+.13,z-.41,.59,.32,.60,k*.4,0xa6ad98,rock);
      solid(.61,.55,.49);
    } else if(type==='metal'||type==='truck'){
      if(type==='truck'){
        const g=new T.Group();g.position.set(x,y,z);g.rotation.y=s.yaw||0;c.group.add(g);
        this.vehicleModel(g,k%2?'sedan':'pickup',true);
        solid(1.72,1.85,1.29);
      } else {
        for(let i=0;i<4;i++)this.add(i%2?'rust':'metal',x+Math.cos(i*1.7)*.44,y+.11+i*.09,z+Math.sin(i*1.7)*.41,.75,.12,.68,k+i,0xb8b0a2);
        solid(.88,.88,.49);
      }
    } else if(type==='bush'||type==='field'){
      const tint=type==='field'?0xb1ad60:0x839766;
      for(let i=0;i<5;i++)this.add('leaf',x+Math.sin(i*2.4)*.49,y+.16+i*.033,z+Math.cos(i*2.4)*.51,.74,.55,.66,k+i,tint,crown);
    } else if(type==='loot'||type==='cache'){
      this.add('dark',x,y+.22,z,1.0,.41,.64);
      this.add(type==='cache'?'metal':'wood',x,y+.43,z,1.06,.14,.67,0,id==='starter'?0xd6a36b:0xc2bbaa);
      for (const dx of [-.31,.31]) this.add('metal',x+dx,y+.292,z+.326,.083,.15,.024);
      solid(1.0,.64,.49);
    } else if(type==='bed'){
      this.add('wood',x,y+.19,z,1.29,.35,2.3);
      this.add('cloth',x,y+.44,z,1.19,.21,2.13,0,0xe0d9b7);
      this.add('siding',x,y+.57,z-.74,.91,.15,.39);
    } else if(type==='note') {
      this.add('wood',x,y+.43,z,1.03,.87,.77);
      this.add('siding',x+.13,y+.88,z,.29,.025,.41,.28);
    } else if(type==='water') {
      if(s.variant==='well'){
        this.add('stone',x,y+.21,z,1.27,.53,1.28,0,0xffffff,branch);
        this.add('dark',x,y+.47,z,1.0,.04,1.01,0,0xffffff,branch);
        for(const dx of [-.49,.49])this.add('wood',x+dx,y+.79,z,.12,1.40,.13);
        this.add('roof',x,y+1.46,z,1.46,.19,1.19);
      } else this.add('wood',x,y+.1,z,1.11,.19,.76);
    } else if(type==='radio'||type==='trade'){
      this.add('wood',x,y+.43,z,1.57,.83,.78);
      this.add('dark',x,y+.94,z,.66,.27,.49);
      this.add('light',x-.17,y+.98,z+.25,.27,.069,.021,0,type==='trade'?0xe2bb73:0x9faf73);
      this.add('metal',x+.21,y+1.35,z,.034,.67,.035);
      solid(1.5,.76,.86);
    } else if(type==='tower'){
      for(const a of [-.43,.43])for(const b of [-.43,.43])this.add('metal',x+a,y+3.7,z+b,.076,7.4,.076);
      for(let i=0;i<7;i++)this.add('metal',x,y+.70+i*.95,z,1.13,.075,1.02);
      this.add('light',x,y+7.6,z,.19,.21,.19,0,0xff734f);
    } else if(type==='villager'||type==='animal'){
      if(type==='villager'&&this.run.survivors.some(a=>a.id===id))return;
      const group=new T.Group();group.position.set(x,y,z);c.group.add(group);s.mesh=group;
      if(type==='villager')this.human(group,people.find(p=>p.id===id)?.skill==='guard'?0xab7155:0x98a182);
      else{
        mesh(group,'cloth',0,.43,0,.53,.45,.82,0,rock,0xe2ab7c);
        mesh(group,'wood',0,.51,.44,.31,.35,.41,0,rock);
        for (const i of [-1,1]) for(const j of [-1,1])mesh(group,'wood',i*.19,.19,j*.22,.09,.39,.085);
      }
      this.animated.set(s.id,s);
    }
  }
  human(g:T.Group,tint:number) {
    mesh(g,'cloth',0,1.22,0,.53,.55,.24,.04,unit,tint);
    mesh(g,'wood',0,1.66,.018,.235,.28,.226,0,crown,0xd5b59e);
    mesh(g,'dark',0,1.77,0,.26,.105,.25,0,rock);
    for(const side of [-1,1]){
      mesh(g,'dark',side*.14,.44,0,.21,.83,.22);
      mesh(g,'cloth',side*.34,1.07,.018,.145,.55,.16,0,unit,tint);
      mesh(g,'dark',side*.14,.08,.067,.24,.15,.34);
    }
    mesh(g,'wood',0,1.25,-.196,.42,.46,.19);
  }
  vehicleModel(g:T.Group,kind:Vehicle['type'],wreck=false) {
    const spec=vehicleStats[kind], bike=kind==='bike', long=kind==='van'||kind==='pickup';
    const w=bike?.56:1.62,d=bike?1.84:long?3.78:3.18,c=spec.color;
    mesh(g,'metal',0,.52,0,w,.51,d,0,unit,c);
    mesh(g,'glassDark',0,bike?.82:.98,bike?.03:long?-.43:-.15,w*.84,bike?.35:.55,d*(long?.57:.43));
    mesh(g,'metal',0,bike?1.025:1.31,bike?.03:long?-.43:-.15,w*.86,.12,d*(long?.60:.44),0,unit,c);
    if(long&&kind==='pickup')mesh(g,'dark',0,.80,d*.31,w*.83,.092,d*.29);
    for(const z of [-d*.306,d*.306])for(const x of bike?[0]:[-w*.49,w*.49]){
      const tire=mesh(g,'dark',x,.35,z,1,1,1,0,wheel);
      tire.rotation.z=Math.PI/2;
      if(!bike){const hub=mesh(g,'metal',x*1.145,.35,z,.45,.10,.45,0,wheel);hub.rotation.z=Math.PI/2;}
    }
    for(const side of [-1,1]){
      mesh(g,'siding',side*w*.33,.62,-d*.504,w*.18,.145,.041);
      mesh(g,'rust',side*w*.33,.62,d*.504,w*.15,.12,.043);
    }
    mesh(g,'dark',0,.37,-d*.51,w*.99,.15,.133);
    if(wreck)mesh(g,'rust',.1,.80,-d*.38,w*.62,.16,.58,.27);
  }
  baseY(x:number,z:number,previous=Infinity) {
    let y=surfaceAt(this.run.key,x,z);
    for(const c of this.close(x,z))for(const f of c.floors)y=Math.max(y,this.floorAt(f,x,z,previous));
    for(const d of this.dynamics.values()) if(d.floor)y=Math.max(y,this.floorAt(d.floor,x,z,previous));
    return y;
  }
  private floorAt(f:Floor,x:number,z:number,previous:number) {
    if(Math.abs(x-f.x)>f.w*.5||Math.abs(z-f.z)>f.d*.5)return -Infinity;
    let y=f.y+f.h;
    if(f.rise){
      const angle=f.turn||0;
      const long=f.turn&&Math.abs(Math.sin(angle))>.7?f.w:f.d;
      const along=(x-f.x)*Math.sin(angle)+(z-f.z)*Math.cos(angle);
      y=f.y+f.h+T.MathUtils.clamp(.5-along/long,0,1)*f.rise;
    }
    return y<=previous+.42?y:-Infinity;
  }
  private close(x:number,z:number,r=2.5) {
    const out:Chunk[]=[];
    for(let cx=Math.floor((x-r)/CHUNK);cx<=Math.floor((x+r)/CHUNK);cx++)for(let cz=Math.floor((z-r)/CHUNK);cz<=Math.floor((z+r)/CHUNK);cz++){
      const c=this.chunks.get(cx+','+cz);if(c)out.push(c);
    }
    return out;
  }
  collides(x:number,z:number,y:number,r=.33,h=1.70) {
    if(Math.abs(x)>MAP_X-.45||Math.abs(z)>MAP_Z-.45)return true;
    const test=(b:Box)=>Math.abs(x-b.x)<b.w*.5+r&&Math.abs(z-b.z)<b.d*.5+r&&y+.10<b.y+b.h&&y+h>b.y+.07&&(!b.door||!this.run.doors[b.door]);
    for(const c of this.close(x,z,12))if(c.boxes.some(test))return true;
    for(let ix=Math.floor((x-r-2)/CHUNK);ix<=Math.floor((x+r+2)/CHUNK);ix++)for(let iz=Math.floor((z-r-2)/CHUNK);iz<=Math.floor((z+r+2)/CHUNK);iz++){
      if(this.dynamicBoxes.get(ix+','+iz)?.some(test))return true;
    }
    return false;
  }
  trace(a:V3,b:V3,ignoreUntil=.01) {
    const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,length=Math.hypot(dx,dy,dz);
    if(length<.001)return Infinity;
    let nearest=Infinity;
    const test=(box:Box)=>{
      if(box.door&&this.run.doors[box.door])return;
      let entry=0,exit=1;
      for(const [pos,delta,min,max] of [
        [a.x,dx,box.x-box.w*.5-.018,box.x+box.w*.5+.018],
        [a.y,dy,box.y+.04,box.y+box.h],
        [a.z,dz,box.z-box.d*.5-.018,box.z+box.d*.5+.018],
      ]){
        if(Math.abs(delta)<.00001){if(pos<min||pos>max)return;continue;}
        const low=(min-pos)/delta,high=(max-pos)/delta;
        entry=Math.max(entry,Math.min(low,high));exit=Math.min(exit,Math.max(low,high));
        if(entry>exit)return;
      }
      const hit=Math.max(ignoreUntil,entry*length);
      if(hit<=exit*length)nearest=Math.min(nearest,hit);
    };
    const minX=Math.floor((Math.min(a.x,b.x)-11)/CHUNK),maxX=Math.floor((Math.max(a.x,b.x)+11)/CHUNK);
    const minZ=Math.floor((Math.min(a.z,b.z)-11)/CHUNK),maxZ=Math.floor((Math.max(a.z,b.z)+11)/CHUNK);
    for(let x=minX;x<=maxX;x++)for(let z=minZ;z<=maxZ;z++){
      const key=x+','+z;
      for(const collider of this.chunks.get(key)?.boxes||[])test(collider);
      for(const collider of this.dynamicBoxes.get(key)||[])test(collider);
    }
    const n=Math.ceil(Math.min(nearest,length)/.73);
    for(let i=1;i<=n;i++){
      const d=Math.min(nearest,length)*i/n,t=d/length;
      if(d>=ignoreUntil&&a.y+dy*t<surfaceAt(this.run.key,a.x+dx*t,a.z+dz*t)-.06)return d;
    }
    return nearest;
  }
  indoor(x:number,z:number,y:number) {
    for(const c of this.close(x,z,12))if(c.floors.some(f=>Math.abs(x-f.x)<f.w*.5-.15&&Math.abs(z-f.z)<f.d*.5-.15&&f.y-y>1.7&&f.y-y<9))return true;
    return this.run.builds.some(b=>b.type==='roof'&&Math.hypot(b.x-x,b.z-z)<1.65&&b.y-y>1.1);
  }
  nearby(x:number,z:number,r:number):VisibleSpot[] {
    const live=(s:VisibleSpot)=>Math.abs(s.x-x)<=r&&Math.abs(s.z-z)<=r&&available(this.run,s)&&
      (s.type!=='villager'||!this.run.survivors.some(n=>n.id===s.id));
    return [...this.close(x,z,r).flatMap(c=>c.spots.filter(live)),...[...this.dynamics.values()].map(d=>d.spot).filter(live)];
  }
  loot(s:Spot) { return this.run.containers[s.id] || lootFor(s,this.run.key,this.run.difficulty.abundance); }
  flip(s:Spot) {
    this.run.doors[s.id]=!this.run.doors[s.id];
  }
  consume(s:VisibleSpot) {
    this.run.spent[s.id]=decay.has(s.type)?this.run.elapsed+380:Number.MAX_SAFE_INTEGER;
    if(s.mesh&&(decay.has(s.type)||s.type==='drop'))s.mesh.visible=false;
  }
  refreshAround(x:number,z:number,quality:number) {this.stream(x,z,quality,true);}
  private disposeDynamic(d:Dynamic) {
    this.scene.remove(d.root);
    d.root.traverse(node=>{if(node instanceof T.Mesh&&!Object.values(material).includes(node.material as never)&&node.material instanceof T.Material)node.material.dispose();});
  }
  sync() {
    const needed=new Set<string>(), run=this.run;
    const add=(spot:VisibleSpot,sig:string,draw:(g:T.Group)=>void,box?:Box,floor?:Floor)=>{
      if(!this.wanted.has(chunkAt(spot.x,spot.z)))return;
      needed.add(spot.id);
      let current=this.dynamics.get(spot.id);
      if(current&&current.signature!==sig){this.disposeDynamic(current);current=undefined;}
      if(!current){
        const root=new T.Group();root.position.set(spot.x,spot.y,spot.z);root.rotation.y=spot.yaw||0;this.scene.add(root);
        draw(root);
        current={spot,root,signature:sig,box,floor};this.dynamics.set(spot.id,current);
      }else{
        current.spot=spot;current.box=box;current.floor=floor;
        current.root.position.set(spot.x,spot.y,spot.z);current.root.rotation.y=spot.yaw||0;
      }
    };
    for(const b of run.builds){
      const spec=buildings[b.type];if(!spec||b.hp<=0)continue;
      const [w,h,d]=spec.size,swapped=Math.abs(Math.sin(b.turn))>.7;
      const box:Box={x:b.x,z:b.z,y:b.y,w:swapped?d:w,d:swapped?w:d,h,build:b.id};
      const floor:Floor|undefined=spec.pass&&['floor','stoneFloor','reinforced','stairs','tower'].includes(b.type)?
        {...box,h:b.type==='stairs'||b.type==='tower'?.10:h,rise:b.type==='stairs'||b.type==='tower'?h-.03:0,turn:b.turn}:b.type==='roof'?{...box}:undefined;
      add({id:b.id,type:'build',x:b.x,z:b.z,y:b.y,yaw:b.turn,label:spec.name,size:spec.size},signature(b),g=>this.drawBuild(g,b),
        spec.pass||b.open||b.type==='roof'?undefined:box,floor);
    }
    for(const v of Object.values(run.vehicles)){
      const spec=vehicleStats[v.type];if(!spec)continue;
      const y=heightAt(run.key,v.x,v.z),box={x:v.x,z:v.z,y,w:2*spec.r,d:2*spec.r,h:1.18,build:v.id};
      add({id:v.id,type:'vehicle',x:v.x,z:v.z,y,yaw:v.yaw,label:spec.name,variant:v.type},v.lights?'lit':'dark',g=>{
        this.vehicleModel(g,v.type);
        if(v.lights){
          const beam=new T.SpotLight(0xffe0ad,42,20,.51,.66,1.46);
          beam.position.set(0,.65,-1.5);beam.target.position.set(0,.08,-7);g.add(beam,beam.target);
        }
      },box);
    }
    for(const drop of run.drops)if(Object.keys(drop.stock).length){
      add({...drop,type:'drop',label:'Bırakılan çanta',y:this.baseY(drop.x,drop.z,heightAt(run.key,drop.x,drop.z)+.15)},'drop',g=>{
        mesh(g,'cloth',0,.17,0,.55,.33,.39,.22,unit,0x9f9f6d);mesh(g,'bark',0,.32,0,.31,.08,.23);
      });
    }
    for(const member of run.survivors){
      const home=run.player.bed, spec=jobsSite(run,member.job);
      const phase=run.elapsed*.065+run.survivors.indexOf(member)*2.4;
      const x=(spec?.x??home.x)+Math.cos(phase)*(spec?2.05:5.7),z=(spec?.z??home.z)+Math.sin(phase)*(spec?2.05:5.7);
      const spot={id:'resident_'+member.id,type:'villager' as const,x,z,y:this.baseY(x,z,0),yaw:-phase,label:people.find(p=>p.id===member.id)?.name};
      add(spot,member.job,g=>this.human(g,member.job==='guard'?0xac795d:0xb1ad8e));
    }
    for(const [id,d] of this.dynamics)if(!needed.has(id)){this.disposeDynamic(d);this.dynamics.delete(id);}
    this.dynamicBoxes.clear();
    for(const d of this.dynamics.values())if(d.box&&d.spot.id!==this.drivenId){
      const id=chunkAt(d.spot.x,d.spot.z);
      const list=this.dynamicBoxes.get(id)||[];list.push(d.box);this.dynamicBoxes.set(id,list);
    }
  }
  drivenId='';
  drawBuild(group:T.Group,b:Build) {
    const s=buildings[b.type], [w,h,d]=s.size, mat=s.mat as Mat;
    if (b.type==='stairs'||b.type==='tower'){
      for(let i=0;i<9;i++)mesh(group,'wood',0,(i+1)*h/9-.07,d*.5-(i+.5)*d/9,w,.14,d/8);
      for(const side of [-1,1])mesh(group,'dark',side*w*.5,.6,-d*.36,.09,1.2,.09);
    } else if (b.type==='wall'||b.type==='metalWall'||b.type==='window'){
      for(let i=0;i<7;i++){
        if (b.type==='window'&&i>=2&&i<=4){
          mesh(group,'wood',-w*.353,h*(i+.5)/7,0,w*.294,h/7-.022,d);
          mesh(group,'wood',w*.353,h*(i+.5)/7,0,w*.294,h/7-.022,d);
        } else mesh(group,mat,0,h*(i+.5)/7,0,w,h/7-.020,d);
      }
      if(b.type==='window')mesh(group,'glass',0,h*.50,0,w*.40,h*.41,.07);
      for(const a of [-1,1])mesh(group,'dark',a*w*.43,h*.5,d*.60,.094,h,.056);
    } else if (b.type==='door'||b.type==='gate') {
      const pivot=new T.Group();pivot.position.x=-w*.5;group.add(pivot);
      pivot.rotation.y=b.open?-1.45:0;
      mesh(pivot,mat,w*.5,h*.5,0,w,h,d);
      mesh(pivot,'dark',w*.82,h*.48,d*.62,.12,.18,.081);
    } else if (b.type==='plot'||b.type==='greenhouse'){
      mesh(group,'soil',0,.08,0,w*.95,.17,d*.95);
      for(const side of [-1,1]){
        mesh(group,'wood',side*w*.47,.15,0,.13,.18,d);
        mesh(group,'wood',0,.15,side*d*.47,w,.18,.13);
        if(b.type==='greenhouse')for (const z of [-d*.48,d*.48])mesh(group,'metal',side*w*.47,.83,z,.061,1.65,.061);
      }
      if(b.type==='greenhouse')mesh(group,'glass',0,1.66,0,w,.06,d);
      if(b.crop)for(let i=0;i<5;i++)mesh(group,'leaf',Math.cos(i*2.4)*.58,.35,Math.sin(i*2.4)*.58,.38,.62,.28,i,pine,0xb6b687);
    } else if (b.type==='fire'){
      for(let i=0;i<8;i++)mesh(group,'stone',Math.sin(i*.78)*.41,.10,Math.cos(i*.78)*.41,.27,.24,.27,i,rock);
      if(b.charge)mesh(group,'ember',0,.32,0,.28,.49,.32,.4,pine);
    } else if (b.type==='lamp'||b.type==='alarm') {
      mesh(group,'metal',0,h*.45,0,.09,h*.9,.094);
      mesh(group,'dark',0,h*.88,0,.59,.25,.36);
      mesh(group,b.charge?'light':'glassDark',0,h*.88,-.205,.48,.15,.041);
    } else if (b.type==='spikes'){
      for(let i=0;i<5;i++)mesh(group,'wood',(i-2)*.41,.48,0,.20,.96,.25,i*.31,pine);
      mesh(group,'dark',0,.26,0,w,.33,.52);
    } else {
      mesh(group,mat,0,h*.5,0,w,h,d);
      if(s.utility)mesh(group,'dark',0,h*.78,d*.513,w*.52,.083,.052);
      if(b.type==='collector')mesh(group,'metal',0,h*.96,0,w*.94,.19,d*.92);
      if(b.type==='bench'||b.type==='chest'||b.type==='medic')mesh(group,'wood',0,h*.94,0,w*1.05,.102,d*1.05);
    }
  }
  candidate(x:number,z:number,y:number,type:string,turn:number,grid:boolean) {
    const spec=buildings[type];
    if(!spec)return null;
    if(grid){x=Math.round(x/1.5)*1.5;z=Math.round(z/1.5)*1.5;}
    const base=this.baseY(x,z,y);
    const placeY=spec.support ? base+2.54:base;
    const [w,h,d]=spec.size,swapped=Math.abs(Math.sin(turn))>.7;
    const shape={x,z,y:placeY,w:swapped?d:w,d:swapped?w:d,h};
    const layers=this.run.builds.filter(b=>b.hp>0);
    const supports=layers.some(b=>/wall|window|door|gate/i.test(b.type)&&Math.hypot(x-b.x,z-b.z)<2.3&&Math.abs(b.y-base)<.42);
    const duplicate=layers.some(b=>b.type===type&&Math.hypot(b.x-x,b.z-z)<.48&&Math.abs(b.y-placeY)<.27);
    const obstructed=[...this.close(x,z,12).flatMap(c=>c.boxes),...[...this.dynamics.values()].flatMap(u=>u.box?[u.box]:[])]
      .some(b=>overlap(b,shape,-.108));
    const p=this.run.player;
    let valid=!duplicate&&!obstructed&&!isWater(x,z)&&Math.abs(x)<MAP_X-2&&Math.abs(z)<MAP_Z-2&&
      (!spec.support||supports)&&Math.hypot(x-p.x,z-p.z)>1.07&&has(p.bag,spec.cost)&&(!spec.tech||this.run.tech.includes(spec.tech));
    if(this.run.builds.length>=500)valid=false;
    return {x,z,y:placeY,valid,type,turn};
  }
  preview(place:ReturnType<World['candidate']>) {
    if(!place){if(this.ghost)this.scene.remove(this.ghost);this.ghost=null;this.ghostType='';return;}
    if(!this.ghost||this.ghostType!==place.type){
      if(this.ghost)this.scene.remove(this.ghost);
      this.ghost=new T.Group();this.ghostType=place.type;
      const [w,h,d]=buildings[place.type].size;
      const mesh=new T.Mesh(unit,this.ghostMat);mesh.position.y=h*.5;mesh.scale.set(w,h,d);this.ghost.add(mesh);this.scene.add(this.ghost);
    }
    this.ghost.position.set(place.x,place.y,place.z);this.ghost.rotation.y=place.turn;
    this.ghostMat.color.setHex(place.valid?0xaacb94:0xef725b);
  }
  place(p:NonNullable<ReturnType<World['candidate']>>) {
    const spec=buildings[p.type];
    if(!p.valid||!pay(this.run.player.bag,spec.cost))return false;
    this.run.builds.push({id:'build_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,6),type:p.type,x:p.x,z:p.z,y:p.y,turn:p.turn,hp:spec.hp,level:1,stock:p.type==='chest'?{}:undefined});
    this.sync();return true;
  }
  update(time:number,dt:number,quality:number,raining:number) {
    material.terrain.roughness=.96-raining*.38;
    const p=this.run.player;
    const active=this.run.builds.filter(b=>['fire','lamp'].includes(b.type)&&b.hp>0&&b.charge&&Math.hypot(b.x-p.x,b.z-p.z)<19)
      .sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z));
    for(const [i,light] of this.localLights.entries()){
      const b=active[i];light.visible=!!b&&(quality>0||i===0);
      if(!b)continue;
      const fire=b.type==='fire';
      light.color.setHex(fire?0xffb076:0xe0dfab);light.position.set(b.x,b.y+(fire?.52:1.87),b.z);
      light.intensity=fire?23+Math.sin(time*13)*5:38;
    }
    for(const s of this.animated.values()){
      if(!s.mesh)continue;
      if(s.type==='villager')s.mesh.visible=!this.run.survivors.some(n=>n.id===s.id);
      if(s.type==='animal'){
        const t=time*.53+s.x;const x=s.x+Math.cos(t)*1.35,z=s.z+Math.sin(t)*1.35;
        s.mesh.position.set(x,heightAt(this.run.key,x,z)+Math.abs(Math.sin(time*6))*.045,z);s.mesh.rotation.y=t;
      }
    }
    for(const c of this.close(this.run.player.x,this.run.player.z,16))for(const s of c.spots)if(s.type==='door'&&s.mesh){
      s.mesh.rotation.y=T.MathUtils.damp(s.mesh.rotation.y,this.run.doors[s.id]?-1.53:0,9,dt);
    }
    if(quality>0)for(const b of this.run.builds)if(b.type==='fire'&&b.charge){
      const g=this.dynamics.get(b.id)?.root;if(g&&g.children.length>8)g.children[8].scale.y=.49+Math.sin(time*12)*.11;
    }
  }
}
export function jobsSite(run:Run,job:string) {
  const type:Record<string,string>={farmer:'plot',engineer:'bench',medic:'medic',cook:'fire',researcher:'medic'};
  return run.builds.find(b=>b.type===type[job]&&b.hp>0);
}
export const isSupply = (s:Spot) => supplies.includes(s.type);
