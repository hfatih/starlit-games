import { CHUNK, HAVEN, people, regions, traders, type Stock, type VehicleType } from './data';
import { randomKey } from './state';
import { onRoad, isWater, regionIndex, sameChunk } from './terrain';

export type SpotType = 'house'|'block'|'hangar'|'barn'|'lab'|'bunker'|'truck'|'wood'|'stone'|'metal'|'bush'|'field'|'cache'|'water'|'bed'|'note'|'radio'|'villager'|'trade'|'vehicle'|'animal'|'tower'|'loot'|'drop'|'build'|'door';
export type Spot = {id:string; type:SpotType; x:number; z:number; y?:number; variant?:string; yaw?:number; stock?:Stock; label?:string; size?:[number,number,number]; linked?:string; elevated?:number };
const authored:Spot[]=[];
const add=(type:SpotType,id:string,x:number,z:number,extra:Partial<Spot>={})=>authored.push({type,id,x,z,...extra});
add('house','haven',HAVEN.x,HAVEN.z-1.4,{variant:'shelter',size:[9,3.1,8]});
add('loot','starter',HAVEN.x-.2,HAVEN.z-3.4,{variant:'toolbox',label:'Acil durum kutusu',stock:{water:3,canned:3,pistol:1,round:19,cloth:4,nails:7,wood:6,stone:3,parts:1,potatoSeed:2,plastic:3}});
add('bed','havenBed',HAVEN.x+3,HAVEN.z-2.35,{label:'Sığınak yatağı'});
add('note','havenNote',HAVEN.x-2.55,HAVEN.z-2.5,{label:'Tahliye notu',variant:'Körçam vericisini duyanlar, frekans 17’yi deneyin. Yapabiliyorsanız Suyaka’da erzak bırakın. Çarşı düştüğünde batı çıkışı açık kaldı.'});
add('radio','havenRadio',HAVEN.x-2.9,HAVEN.z+1.4,{label:'Yerleşim radyosu',variant:'camp'});
add('water','havenWell',-65,-2.3,{label:'Sığınak kuyusu',variant:'well'});
add('cache','starterParts',-69,1.4,{label:'Bakım kasası',stock:{parts:2,scrap:4,dirty:2,chemical:1}});
add('vehicle','suburbSedan',-43,10,{variant:'sedan',yaw:Math.PI});
add('vehicle','farmPick',-136,99,{variant:'pickup',yaw:1.57});
add('vehicle','outpost4x4',42,-83,{variant:'offroad',yaw:0});
add('vehicle','riverVan',-43,112,{variant:'van',yaw:3.1});
add('vehicle','airportBike',145,-84,{variant:'bike',yaw:3});
add('radio','forestSignal',-52,-73,{label:'Körçam vericisi',variant:'story'});
add('tower','forestTower',-55,-75,{label:'Körçam anteni'});
add('lab','atlasLab',147,-12,{size:[15,4.1,12]});
add('cache','atlasFile',147,-14,{label:'Atlas saha kasası',stock:{documents:1,antibiotics:2,chemical:3,mask:1}});
add('note','atlasNote',146,-9.2,{label:'Atlas saha kaydı',variant:'İlk vakaların kuleden gelen sesten önce ortaya çıktığını doğruladık. Sinyal, enfekte gruplarını aynı noktaya çekiyor. Bulguları Körçam’a iletin.'});
add('bunker','bunkerHall',151,113,{size:[10,3.2,12]});
add('cache','bunkerChest',151,110,{label:'Yankı rezervi',stock:{rifle:1,rifleAmmo:17,parts:4,medkit:2,helmet:1}});
add('note','bunkerNote',147.4,113,{label:'Yankı vardiya defteri',variant:'Koridor kapısına son kilidi 04.20’de taktık. Üç vurma sesi içeriden geldi. Kapıyı yeniden açmayın.'});
add('water','riverFish',-79,106,{label:'Kıyıda balık tut',variant:'fishing'});
add('water','riverBank',-71,83,{label:'Nehir suyu al',variant:'river'});
add('water','farmWell',-151,99,{label:'Çiftlik kuyusu',variant:'well'});
add('tower','outpostTower',40,-105,{label:'Gözetleme noktası'});
for (const p of people) add('villager',p.id,p.x,p.z,{label:p.name,variant:p.skill});
for (const t of traders) add('trade',t.id,t.x,t.z,{label:t.name});
const styles:Record<string,{ layout:[number,number][]; type:SpotType; size:[number,number,number]; loot:string }> = {
  mountain:{layout:[[-12,12],[13,-15],[23,20]],type:'house',size:[7,2.9,6.1],loot:'cabin'},
  forest:{layout:[[12,-11],[-14,-13],[13,15]],type:'house',size:[8,3,7],loot:'cabin'},
  outpost:{layout:[[-13,-12],[-14,12],[12,-14],[13,14],[29,17]],type:'lab',size:[11,3.6,9],loot:'military'},
  airport:{layout:[[-17,-14],[-17,14],[16,-16],[20,19]],type:'hangar',size:[18,5.8,13],loot:'airport'},
  industrial:{layout:[[-14,-17],[13,-15],[-15,16],[16,17],[31,-21]],type:'hangar',size:[15,4.5,12],loot:'industry'},
  suburb:{layout:[[13,-15],[13,15],[-17,15],[-31,-24],[32,21]],type:'house',size:[9.2,3.1,7.5],loot:'house'},
  downtown:{layout:[[-13,-13],[13,-14],[-14,12],[13,13],[-27,-22],[28,21]],type:'block',size:[10,6.5,9],loot:'city'},
  research:{layout:[[-13,-14],[-17,17],[17,16],[31,-19]],type:'lab',size:[12,4,10],loot:'lab'},
  farm:{layout:[[-16,-13],[18,-13],[19,14],[-19,18]],type:'barn',size:[13,4,9],loot:'farm'},
  river:{layout:[[12,-16],[14,17],[-15,-14],[28,-18]],type:'house',size:[8,3,7],loot:'river'},
  market:{layout:[[-13,-16],[15,-13],[-17,15],[17,17]],type:'hangar',size:[14,3.9,12],loot:'shop'},
  bunker:{layout:[[-15,-16],[12,-17],[-16,16],[27,19]],type:'lab',size:[9.5,3.2,7],loot:'military'},
};
for (const [region,,,,] of regions) {
  const entry=regions.find(r=>r[0]===region)!;
  const [, , ,cx,cz]=entry;
  const { layout,type,size,loot }=styles[region];
  for (const [i,[dx,dz]] of layout.entries()) {
    const x=cx+dx,z=cz+dz,id=region+'_site_'+i;
    add(type,id,x,z,{size,variant:region});
    add('loot',id+'_a',x-.5,z-1.8,{variant:loot,label:loot==='lab'?'Tıbbi dolap':loot==='military'?'Askerî sandık':loot==='shop'?'Market rafı':'Malzeme kasası'});
    add('loot',id+'_b',x+size[0]*.29,z+1.9,{variant:loot,label:'Arka depo'});
    if (i===0) add('cache',id+'_cache',x-size[0]*.38,z-size[2]*.24,{variant:loot,label:'Gizli zula'});
  }
}
const crowd = [17,34,14,12,13,17,12,11,20,22,14,17];
const lootTables: Record<string,[string,number,number][]> = {
  house:[['canned',1,3],['water',1,2],['cloth',1,5],['wood',2,5],['bandage',1,1],['jacket',1,1],['round',3,9],['nails',2,6]],
  toolbox:[['cloth',2,4],['scrap',1,3],['parts',1,2]],
  city:[['plastic',1,5],['glass',1,5],['canned',1,4],['water',1,3],['pistol',1,1],['round',6,14],['battery',1,3],['pack',1,1]],
  cabin:[['wood',2,6],['dried',1,3],['stone',2,5],['boots',1,1],['binocular',1,1],['bow',1,1],['arrow',4,10],['cloth',2,4]],
  lab:[['antibiotics',1,1],['antiseptic',1,3],['medkit',1,2],['mask',1,1],['parts',1,3],['chemical',1,4],['bandage',1,4],['painkiller',1,2]],
  military:[['rifleAmmo',6,22],['round',6,13],['ration',1,3],['helmet',1,1],['rifle',1,1],['shotgun',1,1],['shell',2,7],['armor',1,1]],
  airport:[['fuel',1,2],['parts',1,3],['battery',1,3],['jacket',1,1],['plastic',2,5],['water',1,3]],
  industry:[['scrap',2,6],['fuel',1,2],['parts',1,3],['nails',3,7],['chemical',1,3],['crowbar',1,1],['gloves',1,1]],
  shop:[['canned',2,6],['water',1,3],['cloth',2,5],['ration',1,3],['cornSeed',1,3],['shotgun',1,1],['pants',1,1],['shell',3,8]],
  farm:[['potatoSeed',2,5],['carrotSeed',2,5],['cornSeed',2,5],['tomatoSeed',2,5],['beanSeed',2,5],['wheatSeed',2,5],['herbSeed',2,5],['fruit',2,6],['raw',2,4]],
  river:[['dirty',2,4],['water',1,3],['raw',1,3],['wood',1,6],['fuel',1,2],['pack',1,1]],
  truck:[['scrap',1,5],['fuel',1,2],['round',3,8],['battery',1,2],['cloth',1,3],['parts',1,2]],
};
export function lootFor(spot:Spot,seed:number,abundance:number) {
  if (spot.stock) return {...spot.stock};
  const x=Math.round(spot.x*10), z=Math.round(spot.z*10), r=(salt:number)=>randomKey(seed,x,z,salt);
  switch(spot.type) {
    case 'wood':return {wood:Math.max(1,Math.ceil((2+r(184)*3)*abundance))};
    case 'stone':return {stone:Math.max(1,Math.ceil((1+r(6)*4)*abundance))};
    case 'metal':return {scrap:Math.max(1,Math.ceil((1+r(86)*3)*abundance)),nails:1};
    case 'bush':return {fruit:Math.max(1,Math.ceil((1+r(80)*3)*abundance)),herbSeed:1};
    case 'field':return {potato:3,potatoSeed:2,wheatSeed:2};
    case 'animal':return {raw:2,cloth:1};
  }
  const choices=lootTables[spot.variant||'house']||lootTables.house;
  const result:Stock={};
  const n=Math.max(1,Math.round((2+r(41)*2+(spot.type==='cache'?1:0))*abundance));
  for(let i=0;i<n;i++){
    const [id,min,max]=choices[Math.floor(r(801+i*187)*choices.length)];
    result[id]=(result[id]||0)+Math.max(1,Math.round(min+r(78+i*100)*(max-min)));
  }
  return result;
}
export const staticPoints=authored.filter(s=>['cache','radio','trade','villager','bed','vehicle'].includes(s.type));
export const startVehicles=authored.filter(s=>s.type==='vehicle').map(s=>({id:s.id,type:s.variant as VehicleType,x:s.x,z:s.z,yaw:s.yaw!,fuel:s.id==='suburbSedan'?6:15,hp:72,tires:88,lights:false,stock:{}}));
export function chunkSpots(seed:number,cx:number,cz:number) {
  const result=authored.filter(s=>sameChunk(cx,cz,s)).map(s=>({...s}));
  const region=regionIndex((cx+.5)*CHUNK,(cz+.5)*CHUNK),type=regions[region][0];
  for (let i=0;i<crowd[region];i++){
    const x=cx*CHUNK+2+randomKey(seed,cx,cz,100+i*9)*28;
    const z=cz*CHUNK+2+randomKey(seed,cx,cz,900+i*9)*28;
    if (onRoad(x,z)||isWater(x,z)||authored.some(s=>Math.abs(s.x-x)<(s.size?.[0]||1)*.5+2 && Math.abs(s.z-z)<(s.size?.[2]||1)*.5+2)) continue;
    const r=randomKey(seed,cx,cz,61+i*5);
    let kind:SpotType=r<.46?'wood':r<.71?'stone':r<.88?'bush':'cache';
    if (['industrial','downtown','research','airport','outpost','market'].includes(type)) kind=r<.36?'metal':r<.57?'stone':r<.74?'truck':r<.85?'wood':'cache';
    if (type==='farm'&&r<.50) kind='field';
    if (['river','forest','farm','mountain'].includes(type)&&r>.94) kind='animal';
    result.push({id:cx+'_'+cz+'_'+i,type:kind,x,z,variant:kind==='truck'?'truck':styles[type].loot,yaw:r*Math.PI*2});
  }
  return result;
}
