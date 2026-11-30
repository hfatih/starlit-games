import * as T from 'three';
import type { RaceGrid } from './grid';

type Pickup = RaceGrid['pickups'][number];

/** The painted service token carries a spanner on both faces. */
function tokenTexture() {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const c=canvas.getContext('2d')!;
  c.fillStyle='#edb539';c.fillRect(0,0,128,128);
  c.strokeStyle='#403c31';c.lineWidth=8;c.strokeRect(6,6,116,116);
  c.save();c.translate(66,65);c.rotate(.65);
  c.fillStyle='#343529';c.beginPath();c.roundRect(-8,-5,16,46,8);c.fill();
  c.beginPath();c.arc(0,-13,20,-Math.PI*.26,Math.PI*1.28);c.lineTo(-6,-15);c.lineTo(6,-15);c.closePath();c.fill();
  c.fillStyle='#edb539';c.beginPath();c.arc(0,32,3,0,Math.PI*2);c.fill();c.restore();
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;return map;
}
export class RaceProps {
  readonly group = new T.Group();
  private tokens: T.Mesh[] = [];
  private shields: T.Mesh[] = [];
  private waves: T.Mesh[] = [];
  constructor(grid: RaceGrid) {
    const map=tokenTexture();
    const face=new T.MeshStandardMaterial({map,roughness:.65,emissive:'#65390a',emissiveIntensity:.3});
    const edge=new T.MeshStandardMaterial({color:'#e7a739',metalness:.24,roughness:.55});
    const geo=new T.BoxGeometry(1.5,1.5,.36), materials=[edge,edge,edge,edge,face,face];
    for(const p of grid.pickups) {
      const obj=new T.Mesh(geo,materials);this.tokens.push(obj);this.group.add(obj);
      this.place(obj,p,0);
    }
    const guardGeo=new T.SphereGeometry(1,20,10), waveGeo=new T.RingGeometry(.9,1,40);
    const guard=new T.MeshBasicMaterial({color:'#69d2dc',transparent:true,opacity:.18,depthWrite:false,wireframe:true});
    const wave=new T.MeshBasicMaterial({color:'#ffd35b',transparent:true,opacity:.56,depthWrite:false,side:T.DoubleSide});
    for(let i=0;i<=grid.rivals.length;i++){
      const shield=new T.Mesh(guardGeo,guard);shield.scale.set(1.65,1.35,2.5);shield.visible=false;
      const pulse=new T.Mesh(waveGeo,wave);pulse.rotation.x=-Math.PI/2;pulse.visible=false;
      this.group.add(shield,pulse);this.shields.push(shield);this.waves.push(pulse);
    }
  }
  private place(obj:T.Mesh,p:Pickup,t:number) {
    obj.position.copy(p.position);
    obj.position.y+=.16*Math.sin(t*2.4+p.s);
    obj.rotation.set(.08,t*1.45+p.lane,.12);
  }
  update(grid:RaceGrid, point:T.Vector3, time:number, visible:boolean) {
    this.group.visible=visible;
    if (!visible) return;
    for(let i=0;i<this.tokens.length;i++){
      const obj=this.tokens[i],p=grid.pickups[i];obj.visible=p.ready && point.distanceToSquared(p.position)<25000;
      if(obj.visible)this.place(obj,p,time);
    }
    for(let i=0;i<this.shields.length;i++){
      const rival=grid.rivals[i-1], subject=i===0?grid:rival;
      const pos=i===0?point:rival.position;
      const s=this.shields[i],w=this.waves[i];
      s.visible=subject.shield>0;w.visible=subject.pulse>0;
      if(s.visible)s.position.copy(pos);
      if(w.visible){w.position.copy(pos);w.position.y-=.55;w.scale.setScalar(1+14*Math.max(0,1-subject.pulse));}
    }
  }
}
export function disposeScene(root:T.Object3D) {
  const geo=new Set<T.BufferGeometry>(), mats=new Set<T.Material>(), textures=new Set<T.Texture>();
  root.traverse(obj=>{
    if(obj instanceof T.Light && 'shadow' in obj) (obj.shadow as T.LightShadow).dispose();
    if(obj instanceof T.InstancedMesh)obj.dispose();
    const mesh=obj as T.Mesh;
    if(mesh.geometry)geo.add(mesh.geometry);
    if(mesh.material)for(const mat of Array.isArray(mesh.material)?mesh.material:[mesh.material])mats.add(mat);
  });
  for(const mat of mats){
    for(const value of Object.values(mat))if(value instanceof T.Texture)textures.add(value);
    if(mat instanceof T.ShaderMaterial)for(const uniform of Object.values(mat.uniforms))if(uniform.value instanceof T.Texture)textures.add(uniform.value);
    mat.dispose();
  }
  for(const texture of textures)texture.dispose();
  for(const g of geo)g.dispose();
  root.clear();
}
