import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const cylinder = (top, bottom, height, n) => new T.CylinderGeometry(top, bottom, height, n);
export const forms = {
  box: new T.BoxGeometry(1, 1, 1),
  ball: new T.SphereGeometry(.5, 14, 10),
  gem: new T.OctahedronGeometry(.5),
  rock: new T.IcosahedronGeometry(.5, 0),
  boulder: new T.IcosahedronGeometry(.5, 1),
  pole: cylinder(.5, .5, 1, 10),
  drum: cylinder(.5, .5, 1, 20),
  cone: cylinder(0, .5, 1, 7),
  stump: cylinder(.34, .5, 1, 9),
  leaf: new T.SphereGeometry(.5, 6, 4),
  ring: new T.TorusGeometry(.41, .09, 8, 36)
};
export const paintMat = new T.MeshStandardMaterial({ roughness: .69, metalness: .1, vertexColors: true });
export const lampMat = new T.MeshBasicMaterial({ vertexColors: true });
const helper = new T.Object3D();
const paint = new T.Color();

export function matrix(x, y, z, w=1, h=1, d=1, rx=0, ry=0, rz=0) {
  helper.position.set(x,y,z);
  helper.scale.set(w,h,d);
  helper.rotation.set(rx,ry,rz,'YXZ');
  helper.updateMatrix();
  return helper.matrix.clone();
}

// One draw call per primitive family for all immobile roadside objects.
export class Batch {
  constructor() { this.parts=new Map(); }
  add(shape, color, x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0, glow=false) {
    const key=shape + (glow?'*':'');
    if (!this.parts.has(key)) this.parts.set(key,[]);
    this.parts.get(key).push([matrix(x,y,z,w,h,d,rx,ry,rz),color]);
  }
  finish(root) {
    const matte=new T.MeshStandardMaterial({roughness:.83,metalness:.05});
    const emissive=new T.MeshBasicMaterial();
    for (const [key,parts] of this.parts) {
      const lit=key.endsWith('*');
      const geom=forms[lit?key.slice(0,-1):key];
      const mesh=new T.InstancedMesh(geom,lit?emissive:matte,parts.length);
      parts.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m); mesh.setColorAt(i,paint.set(c));});
      mesh.computeBoundingSphere();
      mesh.receiveShadow=!lit;
      root.add(mesh);
    }
    this.parts.clear();
  }
}
// Compact per-kart geometry with vertex colors.
export class Parts {
  constructor() { this.groups=[[],[]]; }
  add(shape,color,x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0,glow=false) {
    const base=forms[shape] || shape;
    const geo=base.index ? base.toNonIndexed() : base.clone();
    geo.deleteAttribute('uv');
    geo.applyMatrix4(matrix(x,y,z,w,h,d,rx,ry,rz));
    const colors=new Float32Array(geo.attributes.position.count*3);
    paint.set(color);
    for(let i=0;i<colors.length;i+=3) paint.toArray(colors,i);
    geo.setAttribute('color',new T.BufferAttribute(colors,3));
    this.groups[+glow].push(geo);
  }
  finish(parent) {
    this.groups.forEach((parts,i)=>{
      if (!parts.length) return;
      const merged=mergeGeometries(parts);
      const mesh=new T.Mesh(merged,i?lampMat:paintMat);
      mesh.castShadow=!i;
      mesh.receiveShadow=!i;
      parent.add(mesh);
      for (const g of parts) g.dispose();
    });
  }
}
export function disposeTree(root) {
  const shared=new Set(Object.values(forms));
  const geoms=new Set(), mats=new Set(), maps=new Set();
  root.traverse(o=>{
    if(o.isInstancedMesh) o.dispose();
    if(o.geometry&&!shared.has(o.geometry)) geoms.add(o.geometry);
    const mm=Array.isArray(o.material)?o.material:[o.material];
    for(const m of mm) if(m && m!==paintMat && m!==lampMat) {
      mats.add(m);
      if(m.map && !m.map.userData.shared) maps.add(m.map);
    }
  });
  geoms.forEach(g=>g.dispose()); mats.forEach(m=>m.dispose()); maps.forEach(m=>m.dispose());
}
export function seeded(seed) {
  let n=0x811c9dc5;
  for(const c of String(seed)) n=Math.imul(n ^ c.charCodeAt(0),16777619);
  return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};
}
export function tint(hex,light) { return '#'+new T.Color(hex).multiplyScalar(light).getHexString(); }
export const TAU=Math.PI*2;
