import { angle, clamp, wrap } from './layout.js';

const SKILL={easy:.43,normal:.66,hard:.83,expert:1};

function arenaInput(race,r,dt,skill) {
  r.aiTime-=dt;
  if(r.aiTime<=0 || !r.arenaTarget || r.arenaTarget.active===false) {
    r.aiTime=.35+race.random()*.40;
    const candidates=r.item ? race.racers.filter(q=>q!==r && !q.veil) : race.pickups.filter(o=>o.kind==='box'&&o.active);
    r.arenaTarget=candidates.reduce((best,q)=>!best || Math.hypot(q.x-r.x,q.z-r.z)<Math.hypot(best.x-r.x,best.z-r.z) ? q : best,null) || race.player;
  }
  const target=r.arenaTarget, dx=target.x-r.x,dz=target.z-r.z;
  const error=angle(Math.atan2(dx,dz)-r.heading);
  let steer=clamp(error*1.6,-1,1);
  for(const ob of race.hazards){
    const dx=ob.x-r.x,dz=ob.z-r.z, forward=dx*Math.sin(r.heading)+dz*Math.cos(r.heading);
    const side=dx*Math.cos(r.heading)-dz*Math.sin(r.heading);
    if(forward>0 && forward<9 && Math.abs(side)<ob.radius+1.8) steer=side>0 ? -1 : 1;
  }
  const corner=Math.abs(error);
  const targetSpeed=(corner>1.5 ? 8 : corner>.6 ? 14 : 23)+skill*3;
  return {steer,throttle:r.speed<targetSpeed?1:0,brake:r.speed>targetSpeed+2?.55:0,item:Boolean(r.item && r.aiItemTime<=0),drift:corner>.9 && r.speed>14};
}

export function aiInput(race,r,dt) {
  const skill=SKILL[race.config.difficulty] || SKILL.normal;
  const traits=r.character.ai || {};
  r.aiItemTime-=dt;
  if(race.layout.kind==='arena') return arenaInput(race,r,dt,skill);
  const l=race.layout, look=9+Math.max(0,r.speed)*(.45+.40*skill);
  const ahead=l.sample((r.distance+look)/l.length);
  const before=l.sample((r.distance+look*.3)/l.length);
  const bend=clamp(angle(ahead.heading-before.heading)/Math.max(1,look*.70),-.11,.11);
  const now=l.sample(r.progress);
  r.aiTime-=dt;
  if(r.aiTime<=0){
    r.aiTime=.12+(1-skill)*.45;
    const pref=traits.overtake || (r.id%2 ? -1 : 1);
    let lane=clamp(bend*51,-l.width*.36,l.width*.36)+Math.sin(r.progress*12+r.aiPhase)*.85+pref*.6;
    const obstacle=race.hazards.find(q=>q.active && wrap(q.t-r.progress)*l.length<look && Math.abs(q.lane-lane)<2.6);
    if(obstacle) lane=obstacle.lane>0 ? -2.5 : 2.5;
    else {
      const obj=race.pickups.find(o=>o.active && (o.kind==='pad'||(o.kind==='box'&&!r.item&&!r.roulette)) && wrap(o.t-r.progress)*l.length<look*1.3 && Math.abs(o.lane-r.lane)<4.8);
      if(obj) lane=obj.lane;
      const other=race.racers.find(q=>q!==r&&!q.finished && q.distance-r.distance>0 && q.distance-r.distance<12 && Math.abs(q.lane-lane)<1.6);
      if(other) lane=other.lane+(other.lane>0?-1:1)*(2.1+.6*(traits.aggression||.5));
    }
    if(race.random()<(.016*(1-skill)+.0015)) r.aiError=(race.random()-.5)*(1.1+(1-skill)*4);
    else r.aiError*=.80;
    r.aiLane=clamp(lane+r.aiError,-l.width*.76,l.width*.76);
  }
  const desired=clamp((r.aiLane-r.lane)*(.075+.045*skill),-.48,.48);
  const targetYawRate=(desired-r.yaw)*2.9-r.lateral*.012 + now.curvature*r.speed;
  const steer=clamp(targetYawRate/(r.stats.steer*1.04),-1,1);
  const risk=traits.risk ?? .5;
  let targetSpeed=r.stats.top*(.83+.15*skill+.025*risk)/
    Math.sqrt(1+Math.abs(bend)*(20-10*skill-2*risk));
  if(race.config.modifier==='highSpeed') targetSpeed*=1.22;
  if(r.boost>0) targetSpeed*=1.43;
  const useItem=Boolean(r.item && r.aiItemTime<=0);
  return {steer,throttle:r.speed<targetSpeed+.1 ? 1 : .04,brake:r.speed>targetSpeed+1.8 ? clamp((r.speed-targetSpeed)*.1,0,.78) : 0,
    drift:skill>.5 && Math.abs(bend)>.021 && Math.sign(steer)===Math.sign(bend) && r.speed>14,
    item:useItem,trick:r.air>.3 && skill>.5};
}
