import { ITEMS } from '../data/index.js';
import { addBoost, launch } from './physics.js';
import { near, wrap } from './layout.js';

const balanced=['rocket','wave','turbo','mine','shield','veil','gravity','hook','trail','decoy','disc','repair','portal','bubble'];
const front=['mine','decoy','shield','trail','repair','disc'];
const back=['rocket','turbo','gravity','hook','portal','bubble','veil'];
function visible(r,q){return q!==r && !q.finished && !q.eliminated && q.veil<=0;}
function targetAhead(race,r){
  const eligible=race.racers.filter(q=>visible(r,q));
  if(race.layout.kind==='arena') return eligible.sort((a,b)=>Math.hypot(a.x-r.x,a.z-r.z)-Math.hypot(b.x-r.x,b.z-r.z))[0];
  return eligible.sort((a,b)=>wrap(a.progress-r.progress)-wrap(b.progress-r.progress))[0];
}
function behindPose(race,r){
  if(race.layout.kind==='arena') return {x:r.x-Math.sin(r.heading)*3.4,z:r.z-Math.cos(r.heading)*3.4,y:0};
  return race.layout.sample((r.distance-3.4)/race.layout.length,r.lane);
}
export function rollItem(race,r){
  if(!race.config.items||r.item||r.roulette>0) return false;
  const pool=race.random()<.55? balanced : r.position<=Math.max(1,race.count*.3)?front:back;
  r.queuedItem=pool[Math.floor(race.random()*pool.length)];
  r.roulette=.75;
  if(r===race.player) race.emit('pickup','Eşya kutusu');
  return true;
}
export function damage(race,q,attacker,kind){
  if(q.finished || q.invulnerable>0 || q.eliminated) return false;
  if(q.shield>0 || q.defending){
    q.shield=0;
    if(q.defending){q.defending=false;q.item=null;q.itemsUsed++;}
    q.invulnerable=.8;race.effect('block',q,.40,2.4);
    if(q===race.player) race.emit('notification','Saldırı engellendi');
    return false;
  }
  q.spin=.54;q.speed*=.56;q.slow=kind==='bubble'?2.5:Math.max(q.slow,.40);q.invulnerable=1.35;
  q.lateral+=(q.id%2?-1:1)*2.9;
  q.collisions++;
  if(attacker && attacker!==q){
    attacker.hits++; attacker.score+=1;
    if(attacker===race.player) race.emit('hit','İsabet!',{item:kind});
  }
  if(q===race.player) race.emit('collision','Darbe aldın',{item:kind});
  race.effect('impact',q,.42,2.5);
  return true;
}
function deploy(race,r,kind,life,radius,pose){
  if(race.deployables.length>=96) race.deployables.shift();
  race.deployables.push({id:race.nextId++,kind,owner:r.id,x:pose.x,z:pose.z,y:pose.y+.3,life,radius,age:0,heading:r.heading});
}
export function useItem(race,r,held=false){
  const kind=r.item;
  if(!kind || r.cooldown>0 || r.finished || r.eliminated) return false;
  if((kind==='mine'||kind==='decoy') && held){r.defending=true;return true;}
  const target=targetAhead(race,r);
  if(kind==='portal' && race.layout.kind==='circuit' && !race.portalZone(r)){
    if(r===race.player && r.cooldown<=0) race.emit('notification','Geçidi bir turbo pedi veya kestirmede kullan');
    r.cooldown=.5;return false;
  }
  r.defending=false;r.item=null;r.itemsUsed++;r.cooldown=.38;
  r.aiItemTime=1+race.random()*(3.4-1.5*(r.character.ai?.usage||.5));
  if(r===race.player) race.emit('item',ITEMS.find(i=>i.id===kind)?.name || kind,{item:kind});
  race.effect(kind,r,.45,kind==='wave'?12:2.1);
  switch(kind){
    case 'turbo': addBoost(race,r,2.25,'Turbo kapsülü');break;
    case 'shield':r.shield=15;break;
    case 'veil':r.veil=4.2;r.invulnerable=Math.max(r.invulnerable,.55);break;
    case 'repair':r.spin=0;r.slow=0;r.repair=5;r.invulnerable=.8;addBoost(race,r,.48,'Onarım dronu');break;
    case 'wave':
    case 'gravity':
    case 'bubble':
      for(const q of race.racers) if(visible(r,q) && near(r,q,kind==='wave'?14:kind==='gravity'?22:27)) {
        if(damage(race,q,r,kind)) {
          if(kind==='gravity') launch(race,q,6.1);
          if(kind==='wave') q.lateral+=Math.sign(q.lane-r.lane||1)*6;
          if(kind==='bubble') q.slow=3;
        }
      } break;
    case 'mine':case 'decoy':deploy(race,r,kind,kind==='decoy'?25:18,kind==='decoy'?1.65:1.55,behindPose(race,r));break;
    case 'trail':r.trail=3.2;r.trailTick=0;break;
    case 'hook':
      if(target){r.target=target.id;r.hook=2.2;}
      addBoost(race,r,target?1.6:.8,'Manyetik kanca'); break;
    case 'portal':
      if(race.layout.kind==='arena'){
        const limit=race.layout.arenaRadius-3;
        r.x+=Math.sin(r.heading)*12; r.z+=Math.cos(r.heading)*12;
        const dist=Math.hypot(r.x,r.z); if(dist>limit){r.x*=limit/dist;r.z*=limit/dist;}
      } else {r.distance+=10;r.invulnerable=.7;}
      addBoost(race,r,.55,'Yıldız geçidi');break;
    case 'rocket':case 'disc': {
      const p={...r};p.x+=Math.sin(r.heading)*2;p.z+=Math.cos(r.heading)*2;p.y=r.y+.6;
      deploy(race,r,kind,kind==='rocket'?5:3.2,kind==='disc'?1.85:1.45,p);
      const ob=race.deployables.at(-1);ob.target=target?.id;ob.speed=Math.max(r.speed,12)+(kind==='rocket'?24:29);
      ob.distance=r.distance+2;ob.lane=r.lane;break;
    }
  }
  return true;
}
export function updateItems(race,dt){
  for(const obj of race.deployables){
    obj.life-=dt;obj.age+=dt;
    if(obj.kind==='rocket'||obj.kind==='disc'){
      const target=race.racers[obj.target], circuit=race.layout.kind==='circuit';
      if(circuit){
        obj.distance+=obj.speed*dt;
        if(obj.kind==='rocket' && target && target.veil<=0) obj.lane+=Math.max(-6*dt,Math.min(6*dt,target.lane-obj.lane));
        const pose=race.layout.sample(obj.distance/race.layout.length,obj.lane);
        Object.assign(obj,{x:pose.x,z:pose.z,y:pose.y+.7,heading:pose.heading});
      } else {
        if(obj.kind==='rocket' && target && !target.veil){
          const desired=Math.atan2(target.x-obj.x,target.z-obj.z);
          obj.heading+=Math.max(-2.5*dt,Math.min(2.5*dt,Math.atan2(Math.sin(desired-obj.heading),Math.cos(desired-obj.heading))));
        }
        obj.x+=Math.sin(obj.heading)*obj.speed*dt;obj.z+=Math.cos(obj.heading)*obj.speed*dt;
        if(Math.hypot(obj.x,obj.z)>race.layout.arenaRadius) obj.life=0;
      }
    }
    for(const q of race.racers){
      if(q.id===obj.owner || q.finished || q.eliminated || q.veil>0 || !near(obj,q,obj.radius+1.05) || Math.abs(obj.y-q.y)>3) continue;
      damage(race,q,race.racers[obj.owner],obj.kind);obj.life=0;break;
    }
  }
  race.deployables=race.deployables.filter(o=>o.life>0);
}
export function updateRacerItems(race,r,dt,input){
  for(const key of ['boost','shield','veil','spin','slow','repair','cooldown','invulnerable','hitCooldown','respawnTime']) if(r[key]>0) r[key]=Math.max(0,r[key]-dt);
  if(r.roulette>0){
    r.roulette=Math.max(0,r.roulette-dt);
    if(!r.roulette){r.item=r.queuedItem;r.queuedItem=null;}
  }
  if(r.trail>0){
    r.trail-=dt;r.trailTick-=dt;
    if(r.trailTick<=0){deploy(race,r,'trail',3.5,1.30,behindPose(race,r));r.trailTick=.17;}
  }
  if(r.hook>0 && race.layout.kind==='circuit'){
    r.hook-=dt;
    const q=race.racers[r.target];
    if(q && wrap(q.progress-r.progress)*race.layout.length<35) r.lateral+=Math.max(-1,Math.min(1,q.lane-r.lane))*dt*4;
  }
  if(input.item) useItem(race,r,!!input.itemHeld && r.id===0);
  else if(r.defending && !input.itemHeld) useItem(race,r,false);
}
