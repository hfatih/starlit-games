import { CHUNK, MAP_X, MAP_Z, REGION_COLORS, regions, type Vec } from './data';
import { randomKey } from './state';

const mix = (a:number,b:number,t:number) => a+(b-a)*t;
const clamp = (x:number) => Math.max(0,Math.min(1,x));
const smooth = (x:number) => { const t=clamp(x);return t*t*(3-2*t); };
export function regionIndex(x:number,z:number) {
  return Math.max(0,Math.min(3,Math.floor((x+MAP_X)/96))) + Math.max(0,Math.min(2,Math.floor((z+MAP_Z)/96)))*4;
}
export const regionAt = (x:number,z:number) => regions[regionIndex(x,z)];
export const chunkAt = (x:number,z:number) => Math.floor(x/CHUNK)+','+Math.floor(z/CHUNK);
const roadX = [-144,-48,48,144];
const roadZ = [-96,0,96];
export const riverX = (z:number) => -77 + Math.sin(z * .031) * 5;
export const crossing = (z:number) => Math.abs(z-96) < 5.5;
export function onRoad(x:number,z:number) {
  const nearestX=Math.min(...roadX.map(road=>Math.abs(x-road)));
  const nearestZ=Math.min(...roadZ.map(road=>Math.abs(z-road)));
  return nearestX < 4.1 || nearestZ < 4.3;
}
export function isWater(x:number,z:number) {
  return (z>39 && Math.abs(x-riverX(z))<4.6 && !crossing(z)) || ((x+21)/13)**2 + ((z-123)/10)**2 < 1;
}
function value(seed:number,x:number,z:number,scale:number,salt:number) {
  const ix=Math.floor(x/scale),iz=Math.floor(z/scale),fx=smooth(x/scale-ix),fz=smooth(z/scale-iz);
  return mix(mix(randomKey(seed,ix,iz,salt),randomKey(seed,ix+1,iz,salt),fx),
    mix(randomKey(seed,ix,iz+1,salt),randomKey(seed,ix+1,iz+1,salt),fx),fz);
}
export function heightAt(seed:number,x:number,z:number) {
  let h=(value(seed,x,z,31,9)-.48)*1.7+(value(seed,x,z,12,87)-.5)*.28;
  const mountain=smooth((-x-96)/67)*smooth((-z-47)/64);
  h+=mountain*(3.8+value(seed,x,z,27,19)*13.8);
  h+=smooth((-z-50)/60)*smooth((x+86)/22)*smooth((-x+3)/36)*value(seed,x,z,20,63)*3;
  if (z>31) h-=smooth((8-Math.abs(x-riverX(z)))/5.2)*smooth((z-31)/17)*1.60;
  const lake=((x+21)/15)**2+((z-123)/12)**2;
  h-=smooth((1.2-lake)/.54)*1.55;
  const bunker=Math.max(Math.abs(x-151)/10,Math.abs(z-112)/(z<112 ? 16:9));
  h-=smooth((1.22-bunker)/.74)*2.36;
  const roadEdge=Math.min(...roadX.map(r=>Math.abs(x-r)),...roadZ.map(r=>Math.abs(z-r)));
  return h*(.42+smooth((roadEdge-2.7)/7)*.58);
}
export function surfaceAt(seed:number,x:number,z:number) {
  if (z>39 && Math.abs(x-riverX(z))<7 && crossing(z)) return Math.max(.24,heightAt(seed,x,z));
  return heightAt(seed,x,z);
}
export function makeTerrain(seed:number,cx:number,cz:number,res:number) {
  const vertices=new Float32Array((res+1)**2*3), normals=new Float32Array(vertices.length), colors=new Float32Array(vertices.length);
  const indices=new Uint16Array(res*res*6);
  const step=CHUNK/res;
  let i=0,j=0;
  for (let z=0;z<=res;z++) for (let x=0;x<=res;x++) {
    const wx=cx*CHUNK+x*step,wz=cz*CHUNK+z*step,y=heightAt(seed,wx,wz);
    vertices.set([wx,y,wz],i);
    const dx=heightAt(seed,wx-.25,wz)-heightAt(seed,wx+.25,wz);
    const dz=heightAt(seed,wx,wz-.25)-heightAt(seed,wx,wz+.25);
    const len=Math.hypot(dx,.5,dz);
    normals.set([dx/len,.5/len,dz/len],i);
    const biome=REGION_COLORS[regionIndex(wx,wz)];
    const road=onRoad(wx,wz);
    const color=road ? 0x55584f : isWater(wx,wz) ? 0x535d49 : biome;
    const grain=.73+value(seed,wx,wz,10,40)*.27+randomKey(seed,Math.floor(wx*5),Math.floor(wz*5),9)*.12;
    const srgb=(n:number) => ((n/255+.055)/1.055)**2.4*grain;
    colors.set([srgb(color>>16),srgb(color>>8&255),srgb(color&255)],i);
    i+=3;
    if (z===res || x===res) continue;
    const v=z*(res+1)+x;
    indices.set([v,v+res+1,v+1,v+1,v+res+1,v+res+2],j);
    j+=6;
  }
  return {vertices,normals,colors,indices};
}
export type Terrain = ReturnType<typeof makeTerrain>;
export type WorldRequest = { key:number; cx:number; cz:number; res:number; stamp:number };
export type WorldResponse = WorldRequest & { mesh:Terrain };
export const sameChunk = (cx:number,cz:number,p:Vec) => Math.floor(p.x/CHUNK)===cx && Math.floor(p.z/CHUNK)===cz;
