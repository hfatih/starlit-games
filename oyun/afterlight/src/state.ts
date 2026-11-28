import { buildings, crops, DAY, HAVEN, items, jobs, people, presets, regions, vehicleStats, weapons, type Difficulty, type Stock, type Vec, type VehicleType, type WeaponId } from './data';

export type Player = Vec & {
  y:number; yaw:number; pitch:number; hp:number; hunger:number; thirst:number; stamina:number; temp:number; fatigue:number;
  infection:number; bleeding:number; pain:number; wet:number; flash:number; flashlight:boolean;
  bag:Stock; gear:Record<string,string>; clips:Stock; condition:Stock; hotbar:WeaponId[]; active:WeaponId; bed:Vec;
};
export type Build = Vec & { id:string; type:string; y:number; turn:number; hp:number; level:number; open?:boolean; stock?:Stock;
  charge?:number; crop?:{ id:string; planted:number; water:number } };
export type Survivor = { id:string; job:string; trust:number; morale:number; hp:number; hunger:number; fatigue:number };
export type Vehicle = Vec & { id:string; type:VehicleType; yaw:number; fuel:number; hp:number; tires:number; lights:boolean; stock:Stock };
export type Drop = Vec & { id:string; stock:Stock; };
export type Run = {
  version:2; id:string; name:string; seed:string; key:number; updated:number; elapsed:number; weather:number; weatherUntil:number;
  difficulty:Difficulty; player:Player; spent:Record<string,number>; containers:Record<string,Stock>; doors:Record<string,boolean>; drops:Drop[]; builds:Build[];
  survivors:Survivor[]; vehicles:Record<string,Vehicle>; discovered:string[]; marks:Vec[]; explored:string[];
  tech:string[]; supply:Stock; reputation:number; trust:Stock; visited:string[]; plotStory:number; storyDone:number[];
  flags:Record<string,boolean>; killed:Record<string,number>; jobTick:number; raidClock:number; raidEnd:number; threatAt:number;
  radio:number; contract:null|{ region:string; item:string; count:number; received:boolean }; score:number; dead:boolean;
};
export type Options = { look:number; invert:boolean; bob:boolean; quality:number; volume:number; fps:boolean };
export const defaults: Options = { look:1, invert:false, bob:true, quality:2, volume:.62, fps:false };

export function hashSeed(seed:string) {
  let hash = 2166136261;
  for (const c of seed) hash = Math.imul(hash ^ c.charCodeAt(0), 16777619);
  return hash >>> 0;
}
export function randomKey(seed:number, x:number, z:number, salt = 0) {
  let bits = seed ^ Math.imul(x, 1597334677) ^ Math.imul(z, 3812015801) ^ Math.imul(salt, 958282639);
  bits ^= bits >>> 15;
  bits = Math.imul(bits, 2246822519);
  return ((bits ^ bits >>> 13) >>> 0) / 4294967296;
}

export function createRun(name:string, seed:string, difficulty:Difficulty): Run {
  return {
    version:2,id:globalThis.crypto?.randomUUID?.() || 'haven-' + Date.now() + '-' + Math.random().toString(36).slice(2),
    name,seed,key:hashSeed(seed),updated:Date.now(),elapsed:DAY*.32,weather:0,weatherUntil:DAY*.66,difficulty:{...difficulty},
    player:{
      x:HAVEN.x,z:HAVEN.z-1.7,y:0,yaw:0,pitch:-.12,hp:100,hunger:73,thirst:69,stamina:100,temp:36.8,
      fatigue:86,infection:0,bleeding:0,pain:0,wet:0,flash:100,flashlight:false,
      bag:{knife:1,bandage:1,wood:2,stone:2},gear:{},clips:{},condition:{knife:96},hotbar:['knife','fists'],active:'knife',bed:{...HAVEN},
    },
    spent:{},containers:{},doors:{},drops:[],builds:[],survivors:[],vehicles:{},discovered:['suburb'],marks:[],explored:[],tech:[],
    supply:{canned:6,water:7,bandage:2},reputation:0,trust:{},visited:[],plotStory:0,storyDone:[],flags:{},killed:{},
    jobTick:DAY*.32+45,raidClock:DAY*.85,raidEnd:0,threatAt:0,radio:0,contract:null,score:0,dead:false,
  };
}
type Loose = Record<string,unknown>;
const plain = (value:unknown): value is Loose => !!value && typeof value === 'object' && !Array.isArray(value);
const numeric = (value:unknown): value is number => typeof value === 'number' && Number.isFinite(value);
const stock = (value:unknown): value is Stock => plain(value) && Object.entries(value).every(([k,v]) => Object.hasOwn(items,k) && numeric(v) && v >= 0 && v <= 5000 && Number.isInteger(v));
const arrayOf = (v:unknown, limit:number, fn:(value:unknown)=>boolean) => Array.isArray(v) && v.length <= limit && v.every(fn);
const strings = (limit:number) => (val:unknown) => arrayOf(val,limit,v => typeof v === 'string' && v.length <= 128);
const vector = (v:unknown): v is Loose & Vec => plain(v) && numeric(v.x) && numeric(v.z) && Math.abs(v.x) < 200 && Math.abs(v.z) < 152;
const objectWith = (fn:(v:unknown)=>boolean) => (v:unknown) => plain(v) && Object.entries(v).length <= 30000 && Object.entries(v).every(([k,value])=>!['__proto__','constructor','prototype'].includes(k)&&fn(value));
const booleanValue = (v:unknown) => typeof v === 'boolean';
const numberFields = (value:Loose, keys:string[]) => keys.every(key => numeric(value[key]));
const typeField = (value:Loose, key:string) => typeof value[key] === 'string';
const gear = objectWith(v => typeof v === 'string' && !!items[v]?.slot);

export function validate(input:unknown): Run | null {
  if (!plain(input) || (input.version !== 1 && input.version !== 2) || !typeField(input,'id') || !typeField(input,'name') || !typeField(input,'seed')) return null;
  if ((input.id as string).length > 100 || !(input.name as string).trim() || (input.name as string).length > 64 || (input.seed as string).length > 128) return null;
  const staged:Loose = input.version === 1 ? { ...input, version:2, radio:0, contract:null, marks:input.marks || [], threatAt:0, containers:input.containers || {} } : { ...input, containers:input.containers || {} };
  const p = staged.player, d = staged.difficulty;
  if (!plain(p) || !vector(p) || !plain(d) || !vector(p.bed) || !stock(p.bag) || !gear(p.gear) ||
      !objectWith(numeric)(p.clips) || !objectWith(numeric)(p.condition) || typeof p.active !== 'string' || !Object.hasOwn(weapons,p.active) ||
      !arrayOf(p.hotbar,6,id => typeof id === 'string' && Object.hasOwn(weapons,id)) || !booleanValue(p.flashlight) ||
      !numberFields(p,['y','yaw','pitch','hp','hunger','thirst','stamina','temp','fatigue','infection','bleeding','pain','wet','flash']) ||
      !numberFields(d,['density','abundance','hunger','thirst','infection','day','raid']) || !typeField(d,'label') ||
      !['keep','drop','hardcore'].includes(String(d.death)) ||
      !numberFields(staged,['key','updated','elapsed','weather','weatherUntil','reputation','plotStory','jobTick','raidClock','raidEnd','threatAt','radio','score']) ||
      !numeric(staged.weather) || !Number.isInteger(staged.weather) || staged.weather < 0 || staged.weather > 7 || !numeric(staged.plotStory) || !Number.isInteger(staged.plotStory) || staged.plotStory < 0 || staged.plotStory > 5 ||
      !booleanValue(staged.dead) || !stock(staged.supply) || !objectWith(numeric)(staged.killed) || !objectWith(numeric)(staged.spent) ||
      !objectWith(stock)(staged.containers) || !objectWith(numeric)(staged.trust) || !objectWith(booleanValue)(staged.flags) || !objectWith(booleanValue)(staged.doors) ||
      !strings(16)(staged.discovered) || !strings(2000)(staged.explored) || !strings(500)(staged.visited) || !strings(30)(staged.tech) ||
      !arrayOf(staged.marks,64,vector) || !arrayOf(staged.storyDone,6,numeric) ||
      !arrayOf(staged.drops,1000,v => plain(v) && vector(v) && typeField(v,'id') && stock(v.stock)) ||
      !arrayOf(staged.builds,700,v => plain(v) && vector(v) && typeField(v,'id') && typeof v.type==='string' && Object.hasOwn(buildings,v.type) &&
        numberFields(v,['y','turn','hp','level']) && (v.stock === undefined || stock(v.stock)) &&
        (v.crop === undefined || plain(v.crop) && crops.some(c=>c.id===(v.crop as Loose).id) && numberFields(v.crop,['planted','water']))) ||
      !arrayOf(staged.survivors,30,v => plain(v) && people.some(p=>p.id===v.id) && typeof v.job==='string' && Object.hasOwn(jobs,v.job) && numberFields(v,['trust','morale','hp','hunger','fatigue'])) ||
      !objectWith(v => plain(v) && vector(v) && typeField(v,'id') && typeof v.type==='string' && Object.hasOwn(vehicleStats,v.type) && numberFields(v,['yaw','fuel','hp','tires']) && stock(v.stock))(staged.vehicles)) return null;
  const contract = staged.contract;
  if (contract !== null && (!plain(contract) || !regions.some(r=>r[0]===contract.region) || typeof contract.item!=='string' || !Object.hasOwn(items,contract.item) || !numeric(contract.count) || !booleanValue(contract.received))) return null;
  const result = staged as unknown as Run;
  if(result.elapsed<0||result.elapsed>2e9)return null;
  result.jobTick=Math.max(result.elapsed-56,result.jobTick);
  result.key = hashSeed(result.seed);
  const player=result.player;
  if(player.active!=='fists'&&!player.bag[player.active])player.active='fists';
  player.hotbar=player.hotbar.filter(id=>id==='fists'||player.bag[id]);
  if(!player.hotbar.length)player.hotbar=['fists'];
  if(!result.flags.realWorld)result.flags.realWorld=true;
  result.difficulty = {...presets[1], ...result.difficulty};
  for (const field of ['density','abundance','hunger','thirst','infection','day','raid'] as const) {
    result.difficulty[field] = Math.min(3, Math.max(.2, result.difficulty[field]));
  }
  return result;
}
