import { angle, clamp, wrap } from './layout.js';

const surfaces = {
  asphalt:[1,1,1], dirt:[.84,.7,.86], grass:[.58,.66,.65], ice:[.93,.43,.84], sand:[.76,.7,.64],
  mud:[.61,.62,.56], water:[.76,.66,.81], antigravity:[1.07,.85,1.03], lava:[.7,.62,.7], snow:[.89,.7,.83],
  rock:[.91,.85,.92], metal:[1.01,.94,1], wood:[.95,.85,.95], gravel:[.9,.84,.9], boost:[1.1,1,1],
};
const approach = (a,b,n) => a + (b-a) * (1 - Math.exp(-n));

export function dynamics(driver, kart, speedClass) {
  const stat = key => ((Number(driver.stats?.[key]) || 5) * .42 + (Number(kart.stats?.[key]) || 5) * .58) / 10;
  return {top:(32 + 10*stat('speed')) * (.73 + .0018 * speedClass), acceleration:15+12*stat('acceleration'),
    steer:1.28+.58*stat('handling'), weight:.8+.45*stat('weight'), grip:3.1+3*stat('traction'),
    drift:.76+.53*stat('drift'), turbo:.82+.41*stat('turbo'), offroad:stat('offroad')};
}

export function spawnRacer(race, id, driver, kart) {
  const arena = race.layout.kind === 'arena';
  const grid = arena ? race.layout.arenaRadius * .66 : 0;
  const theta = id * 2 * Math.PI / race.count;
  // The player starts halfway back on a staggered two-column grid.
  const slot = id === 0 ? Math.floor(race.count/2) : id <= Math.floor(race.count/2) ? id-1 : id;
  const distance = -2.5 - Math.floor(slot/2)*4.2;
  const lane = race.count === 1 ? 0 : (slot % 2 ? 1 : -1) * 2;
  const pose = arena ? {x:Math.sin(theta)*grid,z:Math.cos(theta)*grid,y:0,heading:angle(theta+Math.PI)} : race.layout.sample(distance/race.layout.length,lane);
  return {id,driverId:driver.id,kartId:kart.id,character:driver,kart,color:driver.color,name:driver.name,stats:dynamics(driver,kart,race.config.speedClass),
    ...pose,distance,lane,startLane:lane,yaw:0,lateral:0,speed:0,steer:0,air:0,vy:0,trick:false,trickTime:0,
    drift:false,driftSide:0,driftTime:0,driftLevel:0,boost:0,shield:0,veil:0,slow:0,repair:0,spin:0,invulnerable:1,
    item:null,roulette:0,queuedItem:null,defending:false,cooldown:0,trail:0,target:null,hitCooldown:0,
    nextGate:0,gates:0,validDistance:distance,progress:wrap(distance/race.layout.length),lap:1,lapTimes:[],lapStart:0,
    finishTime:null,finished:false,eliminated:false,position:slot+1,score:0,coins:0,tokens:0,hits:0,collisions:0,itemsUsed:0,
    driftDistance:0,boosts:0,tricks:0,shortcuts:0,cleanLaps:0,openingPosition:slot+1,bestPosition:slot+1,
    gateCrashes:0,wrongWay:0,lastObject:-1,lastShortcut:-1,respawnTime:0,
    aiTime:0,aiLane:lane,aiItemTime:1+race.random()*3,aiPhase:race.random()*6.28,aiError:0,arenaTarget:null,
    lastPickup:new Map(), _wasDrift:false};
}

export function addBoost(race, r, seconds, label) {
  r.boost = Math.max(r.boost, seconds*r.stats.turbo);
  r.boosts++;
  if (r === race.player) race.emit('boost',label || 'Turbo!',{level:r.driftLevel});
}

function drift(race,r,dt,input) {
  const turn = input.steer || 0;
  const start = input.drift && !r._wasDrift && Math.abs(turn)>.12 && r.speed>6 && r.air<.06 && !r.spin;
  if (start) {
    r.drift = true; r.driftSide=Math.sign(turn); r.driftTime=0; r.driftLevel=0;
    if (r===race.player) race.emit('drift','Drift');
  }
  if (r.drift && input.drift && r.speed>4 && !r.spin) {
    r.driftTime+=dt*r.stats.drift*(.82+.36*Math.abs(turn));
    r.driftDistance+=dt*Math.abs(r.speed);
    const level = r.driftTime>2.4 ? 3 : r.driftTime>1.45 ? 2 : r.driftTime>.62 ? 1 : 0;
    if (level>r.driftLevel && r===race.player) race.emit('charge','Drift '+level,{level});
    r.driftLevel=level;
  } else if (r.drift) {
    if (r.driftLevel && !r.spin) addBoost(race,r,[0,.7,1.25,2][r.driftLevel],'Mini turbo');
    r.drift=false;r.driftTime=0;r.driftLevel=0;r.driftSide=0;
  }
  r._wasDrift=Boolean(input.drift);
}

export function launch(race,r,power=6) {
  if(r.air>.05 || r.vy>0) return;
  r.vy=power; r.air=.065;r.trick=false;
  if(r===race.player) race.emit('jump','Sıçrama');
}

function airborne(race,r,dt,input) {
  if(r.air<=0 && r.vy<=0) return;
  if(input.trick && r.air>.18 && !r.trick) {r.trick=true;r.trickTime=0;}
  if(r.trick) r.trickTime+=dt;
  r.vy-=16.5*dt; r.air+=r.vy*dt;
  if(r.air<=0) {
    if(r.trick) {r.tricks++;addBoost(race,r,.75,'Akrobasi turbosu');}
    if(r===race.player) race.emit('land','İniş',{trick:r.trick});
    r.air=0;r.vy=0;r.trick=false;r.trickTime=0;
  }
}

export function drive(race,r,dt,input) {
  const layout=race.layout, arena=layout.kind==='arena';
  const previous=arena ? null : layout.sample(r.distance/layout.length,r.lane);
  const roadSurface=arena ? 'asphalt' : layout.surfaceAt(r.distance,r.lane);
  const rawSurface=typeof roadSurface==='string' ? roadSurface : roadSurface?.type || 'asphalt';
  r.surface=rawSurface;
  const off=!arena && Math.abs(r.lane)>layout.width;
  const surf=surfaces[rawSurface.toLowerCase().replace(/[-_ ]/g,'')] || (off ? surfaces.grass : surfaces.asphalt);
  const grip=surf[1]*(race.config.modifier==='lowGrip' ? .64 : 1)*(r.air>.1 ? .55 : 1);
  const s=r.stats;
  r.steer=approach(r.steer,clamp(input.steer || 0,-1,1),dt*10.5);
  drift(race,r,dt,input);
  airborne(race,r,dt,input);
  const turbo=r.boost>0, stalled=r.spin>0;
  const high=race.config.modifier==='highSpeed' ? 1.16 : 1;
  const terrain=surf[0]+(1-surf[0])*s.offroad*.30;
  const limit=s.top*terrain*high*(r.slow>0 ? .60 : 1)*(turbo ? 1.47 : 1);
  const gas=clamp(input.throttle || 0,0,1),brake=clamp(input.brake || 0,0,1);
  const acceleration=gas*s.acceleration*surf[2]*(r.speed<0 ? 1.7 : clamp(1-.72*Math.max(0,r.speed)/limit,.22,1));
  const resistance=r.speed>0 ? 1.7+.0018*r.speed*r.speed : r.speed<0 ? -1.2 : 0;
  let force=acceleration-brake*(r.speed>1 ? 33 : 8)-resistance+(turbo ? 20 : 0)-(previous?.slope || 0)*8;
  if(stalled) force=-r.speed*2.8;
  r.speed=clamp(r.speed+force*dt,-8,limit+8);
  if(r.speed>limit) r.speed=approach(r.speed,limit,dt*4.5);
  if(!gas && !brake && !turbo && Math.abs(r.speed)<.20) r.speed=0;
  const direction=Math.sign(r.speed || 1);
  const turnRate=s.steer*r.steer*direction*clamp(Math.abs(r.speed)/5,0,1)*(1.36-.43*clamp(Math.abs(r.speed)/s.top,0,1.4))*(r.repair>0?1.15:1);
  if(arena) {
    r.heading=angle(r.heading+(turnRate*(r.drift?1.18:1)+(stalled?2:0))*dt);
    r.yaw=approach(r.yaw,r.drift ? -.27*r.driftSide : 0,dt*grip*s.grip);
    r.x+=Math.sin(r.heading+r.yaw)*r.speed*dt;
    r.z+=Math.cos(r.heading+r.yaw)*r.speed*dt;
    const radius=Math.hypot(r.x,r.z), edge=layout.arenaRadius-1.5;
    if(radius>edge){
      r.x*=edge/radius;r.z*=edge/radius;
      if(r.hitCooldown<=0 && Math.abs(r.speed)>5) race.crash(r);
      r.speed*=.94;
    }
    r.y=r.air;return;
  }
  // Tangent-space bicycle approximation: longitudinal speed and wheel heading
  // evolve separately from lateral momentum. Curvature turns the reference plane.
  const assist= r.id===0 ? race.config.assist : false;
  const curve=clamp(previous.curvature || 0,-.10,.10);
  const steerRate=turnRate*(r.drift ? 1.09 : 1);
  const steerAssist=assist ? curve*r.speed*.76-r.yaw*(Math.abs(r.steer)<.1?2.4:1.15) : -r.yaw*.5;
  const yawChange=steerRate+steerAssist-curve*r.speed;
  r.yaw=clamp(r.yaw+yawChange*dt,-1.04,1.04);
  const slip=r.drift ? r.driftSide*.16 : 0;
  const targetLateral=r.speed*Math.sin(r.yaw-slip);
  r.lateral=approach(r.lateral,targetLateral,dt*(r.drift ? 2.1 : s.grip)*grip);
  r.lane+=r.lateral*dt;
  const bound=layout.width+4.8;
  if(Math.abs(r.lane)>bound){
    r.lane=Math.sign(r.lane)*bound;
    if(r.hitCooldown<=0 && Math.abs(r.lateral)>1.3) race.crash(r);
    r.yaw*=.70;r.lateral*=.4;
  }
  // An offset line around a bend has a different radius than the centerline.
  const arc=clamp(1-curve*r.lane,.63,1.45);
  r.distance+=r.speed*Math.cos(r.yaw-slip)*dt/arc;
  r.progress=wrap(r.distance/layout.length);
  const pose=layout.sample(r.progress,r.lane);
  r.x=pose.x;r.z=pose.z;r.y=pose.y+r.air;r.heading=angle(pose.heading+r.yaw+slip);
}
