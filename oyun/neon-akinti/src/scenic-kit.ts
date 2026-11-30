import * as T from 'three';
import { track, type TrackFrame } from './track';

export type Vec = T.Vector3;
export const v = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const up = v(0, 1, 0);
export const TAU = Math.PI * 2;
export function point(f: TrackFrame, lateral: number, height = 0, ahead = 0) {
  return f.center.clone().addScaledVector(f.right, lateral).addScaledVector(f.tangent, ahead).addScaledVector(up, height);
}
export function seeded(seed: number) {
  return () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
}
export function texture(w: number, h: number, paint: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  paint(canvas.getContext('2d')!);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}

// A mesh per reusable silhouette, with color and position kept in the instance buffer.
class ShapeBatch {
  private matrices: T.Matrix4[] = [];
  private colors: T.Color[] = [];
  private object = new T.Object3D();
  constructor(private geometry: T.BufferGeometry, private mat: T.Material) {}
  add(pos: Vec, size: Vec, color: string, facing: number | T.Quaternion = 0) {
    this.object.position.copy(pos); this.object.scale.copy(size);
    if (typeof facing === 'number') this.object.rotation.set(0, facing, 0);
    else this.object.quaternion.copy(facing);
    this.object.updateMatrix();
    this.matrices.push(this.object.matrix.clone());
    this.colors.push(new T.Color(color));
  }
  flush(scene: T.Scene) {
    if (!this.matrices.length) { this.geometry.dispose(); return; }
    const obj = new T.InstancedMesh(this.geometry, this.mat, this.matrices.length);
    for (let i = 0; i < this.matrices.length; i++) {
      obj.setMatrixAt(i, this.matrices[i]); obj.setColorAt(i, this.colors[i]);
    }
    obj.receiveShadow = obj.castShadow = true;
    scene.add(obj); this.matrices.length = this.colors.length = 0;
  }
}
function makePrism() {
  // Gabled roof, length along local Z, eaves exactly at half width.
  const p = [
    -.5, 0, -.5, 0, .5, -.5, .5, 0, -.5, -.5, 0, .5, 0, .5, .5, .5, 0, .5,
  ];
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setIndex([0,1,2, 3,5,4, 0,3,4, 0,4,1, 1,4,5, 1,5,2, 0,2,5, 0,5,3]);
  const flat = g.toNonIndexed(); g.dispose(); flat.computeVertexNormals();
  return flat;
}
function palmLeaf() {
  const pos: number[] = [], idx: number[] = [];
  for (let j=0;j<=8;j++) {
    const t=j/8, width=.5*Math.pow(Math.sin(Math.PI*t),.72);
    const y=.35*Math.sin(t*Math.PI)-.21*t*t;
    pos.push(-width,y,t, 0,y+.09*width,t, width,y-.035*Math.sin(t*17),t);
    if(j<8) { const i=j*3; idx.push(i,i+3,i+1,i+1,i+3,i+4,i+1,i+4,i+2,i+2,i+4,i+5); }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;
}
export class Scenery {
  private mat = new T.MeshLambertMaterial({color:'white',flatShading:true,side:T.DoubleSide});
  readonly box = new ShapeBatch(new T.BoxGeometry(1,1,1),this.mat);
  readonly pole = new ShapeBatch(new T.CylinderGeometry(.5,.5,1,12),this.mat);
  readonly cone = new ShapeBatch(new T.ConeGeometry(.5,1,10),this.mat);
  readonly rock = new ShapeBatch(new T.IcosahedronGeometry(.55,0),this.mat);
  readonly leaf = new ShapeBatch(palmLeaf(),this.mat);
  readonly roof = new ShapeBatch(makePrism(),this.mat);
  readonly oval = new ShapeBatch(new T.SphereGeometry(.5,9,5),this.mat);
  beam(a:Vec,b:Vec,width:number,depth:number,color:string,round=false) {
    const delta = b.clone().sub(a);
    (round?this.pole:this.box).add(a.clone().lerp(b,.5),v(width,delta.length(),depth),color,
      new T.Quaternion().setFromUnitVectors(up,delta.normalize()));
  }
  finish(scene:T.Scene){for(const batch of [this.box,this.pole,this.cone,this.rock,this.leaf,this.roof,this.oval])batch.flush(scene);}
}

export function makeRibbon(scene:T.Scene, span: (f:TrackFrame)=>[number,number], heights:[number,number], mat:T.Material,
  from=0, to=track.length, uvRepeat=8) {
  const positions:number[]=[], uv:number[]=[], indices:number[]=[];
  const count=Math.max(1,Math.ceil((to-from)/2));
  for(let i=0;i<=count;i++) {
    const s=from+(to-from)*i/count, f=track.at(s), offsets=span(f);
    for(let j=0;j<2;j++){
      const p=point(f,offsets[j],heights[j]);positions.push(p.x,p.y,p.z);uv.push(j,(s-from)/uvRepeat);
    }
    if(i<count){const k=i*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();
  const mesh=new T.Mesh(g,mat);mesh.receiveShadow=true;scene.add(mesh);return mesh;
}

// A few hundred metres remain visible in both menu and chase views.
export function ridge(scene:T.Scene, center:Vec, distance:number, base:number, elevation:number, color:string, seed:number, snow:boolean) {
  const rand=seeded(seed), n=88, verts:number[]=[], colors:number[]=[];
  const low:Vec[] = [], mid:Vec[] = [], high:Vec[] = [], caps:Vec[]=[];
  for(let i=0;i<n;i++){
    const a=i/n*TAU, x=Math.cos(a), z=Math.sin(a);
    const accent=Math.pow(.5+.5*Math.sin(a*7+1.1),2);
    const h=elevation*(.37+accent*.48+rand()*.22+.19*Math.sin(3*a));
    const r=distance*(.95+rand()*.10);
    low.push(v(center.x+r*.76*x,base-28,center.z+r*.76*z));
    mid.push(v(center.x+(r-30)*x,base+h*.38,center.z+(r-30)*z));
    caps.push(v(center.x+(r-7)*x,base+h*(.77+rand()*.10),center.z+(r-7)*z));
    high.push(v(center.x+r*x,base+h,center.z+r*z));
  }
  function face(a:Vec,b:Vec,c:Vec,col:T.Color){
    verts.push(...a.toArray(),...b.toArray(),...c.toArray());
    for(let i=0;i<3;i++) colors.push(col.r,col.g,col.b);
  }
  const tones=[new T.Color(color),new T.Color(color).multiplyScalar(.83),new T.Color('#fbfcff')];
  for(let i=0;i<n;i++){
    const j=(i+1)%n;
    for(const [k,pair] of [[low,mid],[mid,caps],[caps,high]].entries()){
      const a=pair[0], b=pair[1], c=(snow&&k===2?tones[2]:tones[i%2]).clone();
      c.multiplyScalar(.83+.20*rand());
      face(a[i],a[j],b[i],c);face(a[j],b[j],b[i],c.clone().multiplyScalar(.93));
    }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
  scene.add(new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide})));
}

export function makeSky(scene:T.Scene, zenith:string, horizon:string, seed:number) {
  // Clouds are painted once on a wrapping panorama. Sampling stays inexpensive on phones.
  const r=seeded(seed);
  const tex=texture(1536,512,c=>{
    const grad=c.createLinearGradient(0,0,0,512);grad.addColorStop(0,zenith);grad.addColorStop(.31,zenith);grad.addColorStop(.58,horizon);grad.addColorStop(1,horizon);
    c.fillStyle=grad;c.fillRect(0,0,1536,512);
    for(let i=0;i<48;i++){
      const x=r()*1536,y=146+r()*91,sz=3+r()*14;
      const circles=Array.from({length:7},()=>({dx:(r()-.5)*sz*4.5,dy:r()*sz*.36,rad:sz*(.3+r()*.65)}));
      for(const wrap of [-1536,0,1536]){
        for(const cloud of circles) {
          c.fillStyle='rgba(255,250,230,.53)';c.beginPath();c.ellipse(x+wrap+cloud.dx,y+cloud.dy,cloud.rad*1.9,cloud.rad*.65,0,0,TAU);c.fill();
        }
      }
    }
  });
  const sky=new T.Mesh(new T.SphereGeometry(1250,36,16),new T.MeshBasicMaterial({map:tex,side:T.BackSide,depthWrite:false,fog:false,toneMapped:false}));
  sky.renderOrder=-100;sky.frustumCulled=false;scene.add(sky);
  return sky;
}
