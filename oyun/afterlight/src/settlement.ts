import { buildings, crops, items, jobs, people, recipes, regions, story, technology, traders, type Recipe, type Stock } from './data';
import { addToBag, capacity, has, pay, put, take, weight } from './inventory';
import { collectReward } from './combat';
import { darkness } from './climate';
import { randomKey, type Build, type Run } from './state';

const bounded=(n:number,max=100)=>Math.max(0,Math.min(max,n));
export const hasStation=(run:Run,station:string)=>run.builds.some(b=>b.type===station&&b.hp>0&&Math.hypot(b.x-run.player.x,b.z-run.player.z)<6.5&&
  (station!=='fire'||b.charge)) || station==='bench'&&Math.hypot(run.player.x+63,run.player.z+11)<8;
export function craftAllowed(run:Run,recipe:Recipe) {
  const bag=run.player.bag;
  if(recipe.tech&&!run.tech.includes(recipe.tech))return 'Önce araştır';
  if(recipe.station&&!hasStation(run,recipe.station))return 'İstasyon gerekli';
  if(!has(bag,recipe.cost))return 'Malzeme eksik';
  const next=weight(bag)-weight(recipe.cost)+weight(recipe.out);
  if(next>capacity(run.player)+.00001)return 'Çanta ağır';
  if(Object.entries(recipe.out).some(([id,n])=>((bag[id]||0)-(recipe.cost[id]||0)+n)>(items[id].cap??5000)))return 'Yığın sınırı';
  return '';
}
export function craft(run:Run,index:number){
  const r=recipes[index];
  if(!r||craftAllowed(run,r)||!pay(run.player.bag,r.cost))return false;
  for(const [id,n] of Object.entries(r.out))addToBag(run.player,id,n);
  run.flags.crafted=true;
  return true;
}
export function research(run:Run,id:string){
  if(!technology[id]||run.tech.includes(id)||!hasStation(run,'bench')||!pay(run.player.bag,technology[id].cost))return false;
  run.tech.push(id);
  return true;
}
export function recruit(run:Run,id:string){
  const def=people.find(p=>p.id===id);
  if(!def||run.survivors.some(s=>s.id===id)||run.survivors.length>=14||id==='baran'&&run.reputation<1||!take(run.player.bag,def.want,1))return false;
  run.survivors.push({id,job:def.skill,trust:bounded(62+(run.trust[id]||0)),morale:76,hp:100,hunger:81,fatigue:84});
  run.reputation+=id==='efe'?2:1;
  return true;
}
const stationReady=(run:Run,kind:string)=>run.builds.some(b=>(b.type===kind||kind==='plot'&&b.type==='greenhouse')&&b.hp>0&&
  (kind!=='fire'||(b.charge||0)>0));
export const powerAt=(run:Run)=>run.builds.reduce((power,b)=>power+(b.type==='solar'&&darkness(run)<.36?2:b.type==='generator'&&b.charge?4:0),0);
export const foodAt=(run:Run)=>['canned','fruit','ration','dried','cooked',...crops.map(c=>c.id)].reduce((sum,id)=>sum+(run.supply[id]||0),0);
export const defenseAt=(run:Run)=>run.builds.reduce((s,b)=>s+(/wall|gate|tower|spikes|alarm/i.test(b.type)?Math.ceil(b.hp/55):0),0)+run.survivors.filter(s=>s.job==='guard').length*4;
export function advanceSettlement(run:Run,dt:number){
  let changed=false;
  let power=powerAt(run);
  for(const b of run.builds){
    if(b.hp<=0)continue;
    if(['fire','generator'].includes(b.type)&&b.charge)b.charge=Math.max(0,b.charge-dt);
    if(b.type==='collector'&&[2,3,5,7].includes(run.weather))b.charge=Math.min(8,(b.charge||0)+dt*.07);
    if(b.type==='lamp'||b.type==='alarm'){
      const lit=power>0?1:0;
      if(b.charge!==lit){b.charge=lit;changed=true;}if(lit)power--;
    }
    if(b.crop){
      const c=crops.find(c=>c.id===b.crop!.id);
      if(c&&b.crop.water>0)b.crop.water=Math.max(0,b.crop.water-dt*.34);
      else if(c)b.crop.planted+=dt*.76;
    }
  }
  while(run.elapsed>=run.jobTick){
    run.jobTick+=56;
    for(const s of run.survivors){
      const hungry=['canned','fruit','ration','dried','cooked',...crops.map(c=>c.id)].find(id=>run.supply[id]);
      const good=Boolean(hungry&&run.supply.water);
      if(hungry)take(run.supply,hungry,1);
      if(run.supply.water)take(run.supply,'water',1);
      s.hunger=bounded(s.hunger+(hungry?7:-13));
      s.fatigue=bounded(s.fatigue+(darkness(run)>.34?15:-7));
      s.morale=bounded(s.morale+(good?3:-8));
      if(s.hunger<25)s.hp=bounded(s.hp-4);
      else if(run.supply.bandage&&s.hp<85&&run.survivors.some(n=>n.job==='medic')){
        take(run.supply,'bandage',1);s.hp=bounded(s.hp+20);
      }
      if(s.morale<16||s.hp<=0)continue;
      const job=jobs[s.job]; if(!job)continue;
      if(s.job==='builder'){
        const target=run.builds.find(b=>b.hp>0&&b.hp<buildings[b.type].hp&&run.supply.wood);
        if(target){target.hp=Math.min(buildings[target.type].hp*(1+(target.level-1)*.36),target.hp+42);take(run.supply,'wood',1);}
      }
      if(job.station&&!stationReady(run,job.station))continue;
      for(const [id,n] of Object.entries(job.output))put(run.supply,id,n+(good&&id==='fruit'?1:0));
    }
    changed=true;
  }
  return changed;
}
export function consumeOrPlant(run:Run,b:Build,id:string){
  if(b.crop||!crops.some(c=>c.id===id)||!take(run.player.bag,id+'Seed',1))return false;
  b.crop={id,planted:run.elapsed,water:31};
  return true;
}
export function harvest(run:Run,b:Build){
  const c=crops.find(c=>c.id===b.crop?.id);
  if(!c||!b.crop||run.elapsed-b.crop.planted<c.time*(b.type==='greenhouse'?.77:1))return 0;
  const n=addToBag(run.player,c.id,c.yield);
  if(!n)return 0;
  addToBag(run.player,c.id+'Seed',1);
  if(n<c.yield)put(run.supply,c.id,c.yield-n);
  delete b.crop;
  return n;
}
export function repair(run:Run,b:Build){
  const spec=buildings[b.type],hp=maxHP(b);
  const id=spec.mat==='metal'?'scrap':spec.mat==='stone'?'stone':'wood';
  if(b.hp>=hp||!take(run.player.bag,id,1))return false;
  b.hp=Math.min(hp,b.hp+58);
  return true;
}
export const maxHP=(b:Build)=>Math.round(buildings[b.type].hp*(1+(b.level-1)*.36));
export function upgrade(run:Run,b:Build){
  if(b.level>=3||!run.tech.includes('build')||!pay(run.player.bag,{scrap:2,wood:2}))return false;
  b.level++;b.hp=maxHP(b);return true;
}
export function salvage(run:Run,b:Build){
  const spec=buildings[b.type];
  for(const [id,n] of Object.entries(spec.cost))put(run.supply,id,Math.floor(n/2));
  for(const [id,n] of Object.entries(b.stock||{}))put(run.supply,id,n);
  run.builds=run.builds.filter(a=>a.id!==b.id);
}
export function missionAdvance(run:Run,index:number){
  if(index!==run.plotStory)return false;
  collectReward(run,story[index].reward);
  run.storyDone.push(index);run.plotStory++;
  return true;
}
const tradeLimit=(run:Run,id:string)=>(run.flags['tradeUsed_'+id+'_'+Math.floor(run.elapsed/110)]??false);
export function tradePrice(run:Run,base:number,group:number){
  return Math.max(1,Math.ceil(base*(1+group*.15-Math.min(8,run.reputation)*.045)));
}
export function trade(run:Run,merchant:string,id:string){
  const group=traders.find(t=>t.id===merchant), base=(group?.stock as Stock|undefined)?.[id];
  if(!group||!base||run.reputation<group.base*.5||tradeLimit(run,merchant+'_'+id))return false;
  const coins=tradePrice(run,base,group.base);
  if(!has(run.player.bag,{scrap:coins})||weight(run.player.bag)-items.scrap.weight*coins+items[id].weight>capacity(run.player)||
     (run.player.bag[id]||0)>=(items[id].cap||5000))return false;
  take(run.player.bag,'scrap',coins);
  addToBag(run.player,id,1);run.reputation+=.25;
  run.flags['tradeUsed_'+merchant+'_'+id+'_'+Math.floor(run.elapsed/110)]=true;
  return true;
}
export function contractFor(run:Run){
  const index=Math.floor(run.elapsed/75);
  const pool=['canned','bandage','scrap','parts','dirty','wood','fruit','nails','water','cloth'];
  const region=regions[Math.floor(randomKey(run.key,index,21,3)*regions.length)][0];
  const item=pool[Math.floor(randomKey(run.key,index,93,3)*pool.length)];
  run.contract={region,item,count:2+Math.floor(randomKey(run.key,index,12)*3),received:false};
  return run.contract;
}
export function delivery(run:Run){
  const c=run.contract;
  if(!c||!c.received||!pay(run.player.bag,{[c.item]:c.count}))return false;
  collectReward(run,{ration:1,parts:1,scrap:3});
  run.reputation++;run.contract=null;return true;
}
export type Move = (from:Stock,to:Stock,id:string,n:number) => void;
