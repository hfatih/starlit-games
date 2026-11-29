import {TRACKS,ARENAS,DRIVERS,KARTS,CHALLENGES} from '../data/index.js';
import {createLayout,objectsFor,clamp,wrap,angle,near} from './layout.js';
import {drive,spawnRacer,addBoost,launch} from './physics.js';
import {aiInput} from './ai.js';
import {rollItem,updateRacerItems,updateItems} from './items.js';

const points = [15,12,10,8,7,6,5,4,3,2,1,0];
const choose = (list, value) => typeof value==='object' && value ? value : list.find(v=>v.id===value) || list[0];
const byStanding=(a,b)=>a.position-b.position;
const inZone=(t,start,end)=>start<=end ? t>=start && t<=end : t>=start || t<=end;
const active=r=>!r.finished && !r.eliminated;

export class Race {
  constructor(config={}) {
    this.config={mode:'quick',assist:true,items:true,laps:3,racers:8,speedClass:100,difficulty:'normal',modifier:'standard',...config};
    const c=this.config;
    this.mode=c.mode;
    this.raceId=globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    this.track=choose(TRACKS,c.track || c.trackId);
    const arena=choose(ARENAS,typeof c.arena==='number'? ARENAS[c.arena] : c.arena || c.arenaId);
    if(this.mode==='battle') this.track=choose(TRACKS,arena.theme);
    this.layout=createLayout(this.track,{...c,arena});
    this.challenge=choose(CHALLENGES,c.challenge || c.challengeId);
    this.laps=c.modifier==='short'?1:c.modifier==='long'?5:clamp(Math.round(c.laps)||3,1,5);
    this.count=['time','practice'].includes(this.mode)?1:clamp(Math.round(c.racers)||8,2,12);
    c.speedClass=clamp(Number(c.speedClass)||100,50,200);
    c.items=this.mode==='battle' || (this.mode!=='time' && c.modifier!=='noItems' && c.items!==false);
    this.random=typeof c.random==='function'?c.random:Math.random;
    this.state='countdown';this.countdown=3;this.elapsed=0;this.events=[];this.effects=[];this.deployables=[];this.nextId=1000;
    this.battleDuration=75;this.remaining=this.battleDuration;this.eliminationClock=26;this.eliminations=0;this.result=null;
    this.startPress=null;this.startHeld=false;this.lastRankAt=0;this.ghostPose=null;this.ghostIndex=0;this.ghostClock=0;
    this.ghostSamples=[];this.recordEvery=.18;
    this.ghost=c.ghost && c.ghost.trackId===this.track.id && Boolean(c.ghost.reverse)===Boolean(c.reverse)
      && Boolean(c.ghost.mirror)===Boolean(c.mirror) && Array.isArray(c.ghost.samples)?c.ghost:null;
    const objects=objectsFor(this.layout,c.modifier);
    this.pickups=objects.pickups.filter(p=>p.kind!=='box'||c.items);
    this.hazards=objects.hazards;
    this.racers=[];
    const playerDriver=choose(DRIVERS,c.driverId || c.character || c.build?.character);
    const playerKart=choose(KARTS,c.kartId || c.kart || c.build?.kart);
    const others=DRIVERS.filter(d=>d.id!==playerDriver.id);
    for(let i=0;i<this.count;i++){
      const r=spawnRacer(this,i,i?others[(i-1)%others.length]:playerDriver,i?KARTS[(i*7+2)%KARTS.length]:playerKart);
      this.racers.push(r);
    }
    this.player=this.racers[0];
    if(this.mode==='battle') for(const r of this.racers) rollItem(this,r);
    this.rank();this.emit('countdown','3',{value:3});
  }
  emit(type,text,extra={}){
    if(this.events.length>=64) this.events.shift();
    this.events.push({type,text,time:this.elapsed,...extra});
  }
  drainEvents(){const out=this.events;this.events=[];return out;}
  effect(kind,pose,life=.45,radius=2){
    if(this.effects.length>=48) this.effects.shift();
    this.effects.push({id:this.nextId++,kind,x:pose.x,y:pose.y+.7,z:pose.z,life,duration:life,radius});
  }
  pause(){
    if(this.state==='racing'||this.state==='countdown'){this.beforePause=this.state;this.state='paused';}
  }
  resume(){if(this.state==='paused') this.state=this.beforePause;}
  update(dt,input={}){
    if(this.state==='paused'||this.state==='finished'||!Number.isFinite(dt)||dt<=0) return this;
    // A stalled tab must not advance a whole race when it becomes visible.
    const total=Math.min(dt,.25),steps=Math.ceil(total*60),step=total/steps;
    for(let i=0;i<steps && this.state!=='finished';i++){
      if(this.state==='countdown'){
        const before=Math.ceil(this.countdown);
        this.countdown=Math.max(0,this.countdown-step);
        if(input.throttle>.2 && !this.startHeld) this.startPress=this.countdown;
        this.startHeld=input.throttle>.2;
        if(this.countdown<.000001) {
          this.countdown=0;this.state='racing';this.emit('go','Başla!');
          if(this.startHeld && this.startPress>=.08 && this.startPress<=.75) addBoost(this,this.player,1.05,'Start turbosu');
        } else if(before!==Math.ceil(this.countdown)) this.emit('countdown',String(Math.ceil(this.countdown)),{value:Math.ceil(this.countdown)});
        continue;
      }
      let controls=input;
      if(i>0 && (input.item||input.trick||input.respawn)) controls={...input,item:false,trick:false,respawn:false};
      this.step(step,controls);
    }
    return this;
  }
  step(dt,input) {
    this.elapsed+=dt;this.remaining=Math.max(0,this.battleDuration-this.elapsed);
    for(const p of this.pickups) if(!p.active){
      p.cooldown-=dt;
      if(p.cooldown<=0) p.active=true;
    }
    for(const e of this.effects) e.life-=dt;
    this.effects=this.effects.filter(e=>e.life>0);
    this.updateHazards();
    for(const r of this.racers) {
      if(!active(r)) continue;
      const old=r.distance;
      let control=r===this.player?input:aiInput(this,r,dt);
      if(r===this.player && this.config.autoAccelerate && !control.brake) control={...control,throttle:1};
      if(control.respawn && r.respawnTime<=0) this.respawn(r);
      updateRacerItems(this,r,dt,control);
      drive(this,r,dt,control);
      r.maxSpeed=Math.max(r.maxSpeed || 0,Math.abs(r.speed)*3.6);
      this.interact(r,dt);
      if(this.layout.kind==='circuit') {
        this.gates(r,old);
        if(r.speed<-1) r.wrongWay+=dt; else r.wrongWay=0;
        if(r===this.player && r.wrongWay>=1 && r.wrongWay-dt<1) this.emit('notification','Ters yön');
      }
    }
    this.collisions();
    updateItems(this,dt);
    this.rank();
    if(this.mode==='time') this.updateGhost(dt);
    if(this.config.modifier==='elimination' && this.count-this.eliminations>1) {
      this.eliminationClock-=dt;
      if(this.eliminationClock<=0){
        this.eliminationClock=18;
        const runners=this.racers.filter(active).sort(byStanding);
        if(runners.length>1){
          const last=runners.at(-1);last.eliminated=true;last.eliminatedAt=this.elapsed;this.eliminations++;
          this.emit('eliminated',last===this.player?'Elendin':last.name+' elendi');this.rank();
        }
      }
    }
    if(!this.classifying && (!active(this.player) || (this.mode==='battle' && this.remaining<=.0001) ||
      (this.config.modifier==='elimination' && this.eliminations>=this.count-1))) this.finish();
  }
  updateHazards(){
    if(this.layout.kind==='arena') return;
    for(const h of this.hazards){
      const phase=this.elapsed*(Math.PI*2/(h.period||5))+(h.phase||0);
      h.lane=h.baseLane+Math.sin(phase)*(h.amplitude||1.8);
      h.active=!['lava','rock','gate','platform'].includes(h.kind) || Math.sin(phase)>.02;
      const pose=this.layout.sample(h.t,h.lane);
      h.x=pose.x;h.y=pose.y;h.z=pose.z;h.heading=pose.heading;
    }
  }
  crash(r){
    if(r.hitCooldown>0 || r.finished) return;
    r.hitCooldown=1.05;r.speed*=.70;r.collisions++;
    this.effect('collision',r,.32,1.15);
    if(r===this.player) this.emit('collision','Çarpışma');
  }
  collisions(){
    for(let i=0;i<this.racers.length;i++){
      const a=this.racers[i];if(!active(a)||a.veil>0) continue;
      for(let j=i+1;j<this.racers.length;j++){
        const b=this.racers[j];
        if(!active(b)||b.veil>0||!near(a,b,1.65)||Math.abs(a.y-b.y)>1.15) continue;
        if(this.layout.kind==='arena'){
          const dx=a.x-b.x,dz=a.z-b.z,dist=Math.hypot(dx,dz)||1;
          const push=(1.65-dist)*.42;
          a.x+=dx/dist*push;b.x-=dx/dist*push;a.z+=dz/dist*push;b.z-=dz/dist*push;
        } else {
          const sign=Math.sign(a.lane-b.lane)||1;
          a.lateral+=.27*sign/a.stats.weight;b.lateral-=.27*sign/b.stats.weight;
        }
        if(Math.abs(a.speed-b.speed)>5){const fast=a.speed>b.speed?a:b;this.crash(fast);}
      }
    }
  }
  portalZone(r){
    if(this.layout.kind==='arena') return true;
    return this.pickups.some(p=>p.kind==='pad' && Math.min(wrap(r.progress-p.t),wrap(p.t-r.progress))<.065)
      || this.track.shortcuts.some(z=>inZone(this.layout.toT(r.progress),z.t,z.end));
  }
  interact(r,dt){
    const circuit=this.layout.kind==='circuit';
    for(const p of this.pickups){
      if(!p.active||Math.abs(r.y-p.y)>3.6) continue;
      const lengthwise=(p.kind==='pad'||p.kind==='ramp');
      const intersects=circuit?Math.min(wrap(r.progress-p.t),wrap(p.t-r.progress))*this.layout.length<(lengthwise?3.3:1.75)
        && Math.abs(r.lane-p.lane)<(lengthwise?p.width/2+.4:1.65) : near(p,r,2.45);
      if(!intersects || (r.lastPickup.get(p.id)||0)>this.elapsed) continue;
      if(p.kind==='box'){
        if(!rollItem(this,r)) continue;
        p.active=false;p.cooldown=circuit?2.7:3.5;
      } else if(p.kind==='coin'||p.kind==='token') {
        if(p.kind==='coin') r.coins++; else r.tokens++;
        if(r===this.player) this.emit(p.kind,p.kind==='coin'?'+1 kredi':'Gizli rozet');
        p.active=false;p.cooldown=p.kind==='coin'?5:22;
      } else if(p.kind==='pad') addBoost(this,r,.88,'Turbo pedi');
      else if(p.kind==='ramp'&&r.speed>7) launch(this,r,4.6+r.speed*.058);
      r.lastPickup.set(p.id,this.elapsed+(lengthwise?1.65:2));
    }
    if((!r.hitCooldown || !circuit)&&r.air<1.3){
      for(const h of this.hazards){
        if(!h.active||!near(r,h,circuit ? Math.max(1.55,h.width*.52) : h.radius+1)) continue;
        if(!circuit){
          const dx=r.x-h.x,dz=r.z-h.z,len=Math.hypot(dx,dz)||1;
          r.x=h.x+dx/len*(h.radius+1.15);r.z=h.z+dz/len*(h.radius+1.15);
          if(!r.hitCooldown) r.heading=angle(r.heading+Math.sign(dx*Math.cos(r.heading)-dz*Math.sin(r.heading)||1)*.44);
        }
        if(h.kind==='wind'){r.lateral+=3.5;r.hitCooldown=.6;}
        else if(['ice','water'].includes(h.kind)){r.slow=.8;r.lateral+=2;r.hitCooldown=.8;}
        else if(h.kind==='platform'){launch(this,r,4);r.hitCooldown=.8;}
        else this.crash(r);
      }
    }
    if(circuit){
      const t=this.layout.toT(r.progress),lane=this.layout.toLane(r.lane);
      const index=this.track.shortcuts.findIndex(z=>inZone(t,z.t,z.end) && Math.abs(lane-z.lane)<z.width*.5);
      if(index!==-1 && r.speed>4){
        if(r.lastShortcut!==index){
          r.shortcuts++;
          if(r===this.player) this.emit('shortcut','Kestirme!');
        }
        r.distance+=Math.max(0,r.speed)*dt*(this.track.shortcuts[index].speedFactor-1);
        r.boost=Math.max(r.boost,.18);
      }
      r.lastShortcut=index;
    }
  }
  gates(r,old){
    if(r.distance<=old || r.distance-old>18) return;
    const length=this.layout.length;
    const checkpoints=this.track.checkpoints;
    const n=checkpoints.length;
    const gateDistance=k=>k===0?0:(Math.floor((k-1)/n)+checkpoints[(k-1)%n])*length;
    let gate=gateDistance(r.nextGate);
    while(old<=gate+1e-7 && r.distance>=gate){
      r.gates++;r.validDistance=gate;r.nextGate++;
      if(r.nextGate>1 && (r.nextGate-1)%n===0){
        const crossing=this.elapsed-(r.distance-gate)/Math.max(1,Math.abs(r.speed));
        const lapTime=Math.max(.01,crossing-r.lapStart);
        r.lapTimes.push(lapTime);r.lapStart=crossing;
        if(r.collisions===r.gateCrashes) r.cleanLaps++;
        r.gateCrashes=r.collisions;
        if(r.lap>=this.laps){
          r.finished=true;r.finishTime=crossing;r.progress=0;break;
        }
        r.lap++;
        if(r===this.player) this.emit(r.lap===this.laps?'finalLap':'lap',r.lap===this.laps?'Son tur!':'Tur '+r.lap,{lap:r.lap});
      }
      gate=gateDistance(r.nextGate);
    }
  }
  respawn(r=this.player){
    if(!active(r)) return;
    if(this.layout.kind==='arena'){
      const theta=r.id/this.count*Math.PI*2;
      r.x=Math.sin(theta)*this.layout.arenaRadius*.77;r.z=Math.cos(theta)*this.layout.arenaRadius*.77;r.heading=angle(theta+Math.PI);r.y=0;
    } else {
      r.distance=r.nextGate>0?r.validDistance+.1:-2;r.lane=0;
      r.progress=wrap(r.distance/this.layout.length);
      const p=this.layout.sample(r.progress,0);r.x=p.x;r.y=p.y;r.z=p.z;r.heading=p.heading;
    }
    Object.assign(r,{air:0,vy:0,trick:false,speed:3.4,lateral:0,yaw:0,drift:false,driftLevel:0,spin:0,boost:0,
      invulnerable:1,respawnTime:1.25,wrongWay:0,slow:0});
    if(r===this.player) this.emit('respawn','Piste döndün');
  }
  validatedProgress(r){
    const gates=this.track.checkpoints, k=r.nextGate;
    const next=k===0?0:(Math.floor((k-1)/gates.length)+gates[(k-1)%gates.length])*this.layout.length;
    return Math.min(r.distance,next);
  }
  rank(){
    const sorted=[...this.racers].sort((a,b)=>{
      if(a.eliminated!==b.eliminated) return a.eliminated?1:-1;
      if(a.eliminated) return b.eliminatedAt-a.eliminatedAt;
      if(this.mode==='battle') return b.score-a.score || b.coins-a.coins || a.collisions-b.collisions || a.id-b.id;
      if(this.config.modifier==='coins' && a.coins!==b.coins) return b.coins-a.coins;
      if(a.finished || b.finished) return (a.finishTime??Infinity)-(b.finishTime??Infinity);
      return this.validatedProgress(b)-this.validatedProgress(a) || a.id-b.id;
    });
    sorted.forEach((r,i)=>{r.position=i+1;r.bestPosition=Math.min(r.bestPosition,r.position);r.worstPosition=Math.max(r.worstPosition||r.openingPosition,r.position);});
  }
  updateGhost(dt){
    const r=this.player;
    this.ghostClock-=dt;
    if(this.ghostClock<=0 && this.ghostSamples.length<12000){
      const round=x=>Math.round(x*1000)/1000;
      this.ghostSamples.push([round(this.elapsed),round(r.x),round(r.y),round(r.z),round(r.heading)]);
      this.ghostClock+=this.recordEvery;
    }
    const frames=this.ghost?.samples;
    if(!frames?.length) return;
    while(this.ghostIndex+1<frames.length && frames[this.ghostIndex+1][0]<=this.elapsed) this.ghostIndex++;
    const a=frames[this.ghostIndex],b=frames[this.ghostIndex+1];
    if(!b){this.ghostPose=null;return;}
    const f=clamp((this.elapsed-a[0])/(b[0]-a[0]||1),0,1);
    this.ghostPose={x:a[1]+(b[1]-a[1])*f,y:a[2]+(b[2]-a[2])*f,z:a[3]+(b[3]-a[3])*f,heading:a[4]+angle(b[4]-a[4])*f};
  }
  challengeMet(){
    if(this.mode!=='challenge'||!this.player.finished) return false;
    const r=this.player,t=this.challenge.target;
    switch(this.challenge.kind){
      case 'noItems':return r.position===1 && !r.itemsUsed;
      case 'cleanLap':return r.cleanLaps>=t;
      case 'hits':return r.hits>=t;
      case 'driftDistance':return r.driftDistance>=t;
      case 'coins':return r.coins>=t;
      case 'time':return r.finishTime<=t;
      case 'stockKart':return r.position===1 && r.kartId===KARTS[0].id;
      default:return false;
    }
  }
  finish(){
    // A cup uses actual finish-line crossings, including for racers behind the
    // player. Fast-forward only the remaining competitors on the same physics,
    // waypoint and item systems, without inventing elapsed times for them.
    if(this.mode==='gp' || this.config.modifier==='coins'){
      this.classifying=true;
      const deadline=this.elapsed+this.laps*120;
      while(this.racers.some(active) && this.elapsed<deadline) this.step(1/30,{});
      this.classifying=false;
    }
    this.state='finished';this.rank();
    const p=this.player,best=p.lapTimes.length?Math.min(...p.lapTimes):null;
    const pace=best===null?0:this.track.length/best;
    const medal=this.mode!=='time'?null:pace>p.stats.top*.77?'gold':pace>p.stats.top*.62?'silver':pace>p.stats.top*.46?'bronze':null;
    const standings=[...this.racers].sort(byStanding).map(r=>({id:r.id,name:r.name,driverId:r.driverId,position:r.position,finished:this.mode==='battle'||r.finished,
      eliminated:r.eliminated,time:r.finishTime,score:r.score,coins:r.coins,points:points[r.position-1]}));
    this.result={raceId:this.raceId,id:this.raceId,startPosition:p.openingPosition,worstPosition:p.worstPosition,maxSpeed:p.maxSpeed||0,mode:this.mode,trackId:this.track.id,cupId:this.config.cupId,arenaId:this.layout.arena.id,characterId:p.driverId,kartId:p.kartId,
      position:p.position,startingPosition:p.openingPosition,racers:this.count,lapTimes:[...p.lapTimes],bestLap:best,time:p.finishTime??this.elapsed,laps:this.laps,
      coins:p.coins,tokens:p.tokens,hits:p.hits,collisions:p.collisions,driftDistance:p.driftDistance,itemsUsed:p.itemsUsed,shortcuts:p.shortcuts,
      boosts:p.boosts,cleanLaps:p.cleanLaps,tricks:p.tricks,battleScore:p.score,challengeId:this.challenge.id,challengeSuccess:this.challengeMet(),
      medal,eliminated:p.eliminated,standings,speedClass:this.config.speedClass,reverse:Boolean(this.config.reverse),mirror:Boolean(this.config.mirror),
      ghost:this.mode==='time'?{trackId:this.track.id,reverse:Boolean(this.config.reverse),mirror:Boolean(this.config.mirror),samples:this.ghostSamples}:null};
    this.emit('finish',this.mode==='battle'?'Süre doldu':p.eliminated?'Elendin':'Finiş!',{position:p.position});
  }
}
