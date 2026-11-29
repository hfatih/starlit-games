import assert from 'node:assert/strict';
import test from 'node:test';
import {Race} from '../src/racing/race.js';
import {aiInput} from '../src/racing/ai.js';
import {damage,rollItem,useItem,updateItems} from '../src/racing/items.js';
import {TRACKS,ARENAS,ITEMS,CUPS} from '../src/data/index.js';

function seeded(seed=2047) {
  return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
}
function start(config={}) {
  const race=new Race({laps:1,racers:5,random:seeded(),...config});
  for(let i=0;i<181 && race.state==='countdown';i++) race.update(1/60,{});
  assert.equal(race.state,'racing');return race;
}
function pilot(race,limit=180) {
  let overtakes=false, prev=race.racers.map(r=>r.position);
  for(let i=0;i<limit*30 && !race.result;i++){
    race.update(1/30,aiInput(race,race.player,1/30));
    if(race.racers.some((r,i)=>r.position!==prev[i])) overtakes=true;
    prev=race.racers.map(r=>r.position);
  }
  assert.equal(race.state,'finished',race.track.id);
  return overtakes;
}
function align(race,r,t,lane=0){
  r.distance=t*race.layout.length;r.lane=lane;r.progress=t;r.lateral=0;r.yaw=0;
  const pose=race.layout.sample(t,lane);Object.assign(r,{x:pose.x,y:pose.y,z:pose.z,heading:pose.heading});
}

test('twelve circuits complete by driving; all eleven opponents cross every GP finish',()=>{
  const totals={items:0,hits:0,drifts:0,boosts:0,passes:0};
  for(const [i,t] of TRACKS.entries()){
    const race=start({mode:'gp',trackId:t.id,racers:12,reverse:i%2===1,mirror:i%3===1});
    totals.passes+=Number(pilot(race));
    assert.ok(race.result.standings.every(r=>r.finished&&r.time>0),t.id);
    assert.equal(new Set(race.result.standings.map(r=>r.position)).size,12);
    assert.deepEqual(race.result.standings.map(r=>r.points),[15,12,10,8,7,6,5,4,3,2,1,0]);
    assert.ok(race.racers.every(r=>r.gates===9&&r.lapTimes.length===1&&Number.isFinite(r.x)));
    for(const r of race.racers){totals.items+=r.itemsUsed;totals.hits+=r.hits;totals.drifts+=r.driftDistance;totals.boosts+=r.boosts;}
  }
  assert.ok(totals.passes===12 && totals.items>70 && totals.hits>10 && totals.drifts>300 && totals.boosts>50);
});

test('quick, versus, time, challenge, and practice complete via normal controls',()=>{
  for(const mode of ['quick','versus','time','challenge','practice']){
    const r=start({mode,laps:2,challengeId:'clock'});
    pilot(r);
    assert.equal(r.result.lapTimes.length,2);
    assert.ok(r.result.bestLap>0 && r.result.time>=r.result.bestLap);
    assert.equal(r.result.mode,mode);
    if(mode==='challenge') assert.equal(r.result.challengeSuccess,true);
    assert.ok(r.result.worstPosition>=1 && r.result.startPosition>=1 && r.result.maxSpeed>65);
    assert.ok(r.result.raceId.length>4);
    if(mode==='time'){
      assert.equal(r.count,1);assert.equal(r.pickups.some(p=>p.kind==='box'),false);
      assert.ok(r.result.ghost.samples.length>10);
      assert.ok(r.result.ghost.samples.every(s=>s.length===5&&s.every(Number.isFinite)));
      const replay=start({mode,ghost:r.result.ghost});replay.update(.1,{throttle:1});
      assert.ok(Number.isFinite(replay.ghostPose.x));assert.ok(r.result.medal);
    }
  }
  assert.ok(CUPS.every(c=>c.tracks.length===4 && c.tracks.every(id=>TRACKS.find(t=>t.id===id))));
});

test('three timed arenas use pickups and attack scoring; pause freezes timers',()=>{
  for(const arena of ARENAS){
    const race=start({mode:'battle',arenaId:arena.id,racers:9});
    race.pause();race.update(.25,{throttle:1});assert.equal(race.elapsed,0);race.resume();
    pilot(race,76);
    assert.equal(race.layout.arena.id,arena.id);
    assert.ok(Math.abs(race.result.time-75)<.05);
    assert.equal(race.player.gates,0);
    const standings=race.result.standings;
    assert.ok(standings[0].score>0);
    assert.ok(standings.every((r,i)=>i===0||r.score<=standings[i-1].score));
    for(const r of race.racers) assert.ok(Math.hypot(r.x,r.z)<=arena.radius+.5);
  }
});

test('a finish line recross cannot replace gates and respawn retains the last validated checkpoint',()=>{
  const race=start({mode:'time',laps:1}), p=race.player,n=race.layout.length;
  p.distance=.1;race.gates(p,-.3);
  assert.equal(p.nextGate,1);
  p.distance=n-.1;race.gates(p,.1);
  p.distance=n+.4;race.gates(p,n-.1);
  assert.equal(p.finished,false);assert.equal(p.lapTimes.length,0);
  race.respawn();assert.ok(p.distance<1);
  p.distance=n*.125+.12;race.gates(p,n*.125-.12);
  assert.equal(p.nextGate,2);
  p.distance=0;race.respawn();assert.ok(Math.abs(p.distance-(n*.125+.1))<.001);
});

test('acceleration, steering, drift charges, mini turbo, braking, reverse and wrong way',()=>{
  const race=start({mode:'practice'}), p=race.player;
  for(let i=0;i<95;i++)race.update(1/60,{throttle:1});
  assert.ok(p.speed>15);
  for(let i=0;i<182;i++)race.update(1/60,{throttle:1,steer:.20,drift:true});
  assert.equal(p.driftLevel,3);assert.ok(p.driftDistance>20);
  race.update(1/60,{throttle:1});
  assert.ok(p.boost>1.1);
  for(let i=0;i<480;i++)race.update(1/60,{brake:1});
  assert.ok(p.speed<-3 && p.wrongWay>1);
  assert.ok(race.drainEvents().some(e=>e.text==='Ters yön'));
});

test('pads, ramps, tricks, landings, hidden token and item roulette use on-track collisions',()=>{
  const race=start({mode:'practice'}),r=race.player;
  const at=kind=>{
    const p=race.pickups.find(o=>o.kind===kind);align(race,r,p.t,p.lane);r.speed=19;
    race.interact(r,1/60);return p;
  };
  at('box');assert.ok(r.roulette>0 && !r.item);
  for(let i=0;i<50;i++)race.update(1/60,{});
  assert.ok(ITEMS.some(i=>i.id===r.item));
  at('pad');assert.ok(r.boost>0);
  at('token');assert.ok(r.tokens>0 && r.shortcuts>0);
  at('ramp');assert.ok(r.vy>0);
  for(let i=0;i<100;i++) race.update(1/60,{trick:i===6,throttle:1});
  assert.equal(r.air,0);assert.equal(r.tricks,1);
});

test('all fourteen items activate, resolve their specific effects, target and respect shields',()=>{
  for(const item of ITEMS){
    const race=start(),r=race.player,q=race.racers[1];
    const pad=race.pickups.find(o=>o.kind==='pad');
    align(race,r,pad.t,pad.lane);align(race,q,pad.t+3/race.layout.length,pad.lane);
    race.racers.slice(2).forEach((other,i)=>align(race,other,.75+i*.01,0));
    r.speed=21;q.invulnerable=0;q.speed=18;
    r.item=item.id;
    const before=r.distance;
    assert.ok(useItem(race,r),item.id);assert.equal(r.item,null);assert.equal(r.itemsUsed,1);
    switch(item.id){
      case 'mine':case 'decoy': {
        const obj=race.deployables.at(-1);Object.assign(q,{x:obj.x,z:obj.z,y:obj.y});
        updateItems(race,1/60);assert.equal(r.hits,1);break;
      }
      case 'rocket':case 'disc':
        for(let i=0;i<18;i++) updateItems(race,1/60);
        assert.equal(r.hits,1);break;
      case 'wave':case 'gravity':case 'bubble':
        assert.equal(r.hits,1);assert.ok(q.spin>0);
        if(item.id==='gravity') assert.ok(q.vy>0);
        if(item.id==='bubble') assert.ok(q.slow>=2);break;
      case 'shield':
        r.invulnerable=0;assert.equal(damage(race,r,q,'rocket'),false);assert.equal(r.shield,0);break;
      case 'hook':assert.equal(r.target,q.id);assert.ok(r.boost>0);break;
      case 'veil':assert.ok(r.veil>0);break;
      case 'trail':race.update(.1,{});assert.ok(race.deployables.some(o=>o.kind==='trail'));break;
      case 'turbo':assert.ok(r.boost>1);break;
      case 'repair':assert.ok(r.repair>0);break;
      case 'portal':assert.ok(r.distance>before+5);break;
      default:assert.fail(item.id);
    }
  }
  const race=start(),p=race.player;
  p.item='mine';p.invulnerable=0;assert.ok(useItem(race,p,true));assert.equal(p.defending,true);
  assert.equal(damage(race,p,race.racers[1],'disc'),false);assert.equal(p.item,null);
});

test('race rules change track objects, grip, speed, budget, elimination, classification and lap count',()=>{
  const normal=start();
  const rules=modifier=>start({mode:'versus',modifier});
  assert.ok(rules('doubleItems').pickups.length>normal.pickups.length);
  const no=rules('noItems');assert.equal(rollItem(no,no.player),false);
  assert.equal(rules('short').laps,1);assert.equal(rules('long').laps,5);
  const coins=rules('coins');assert.ok(coins.pickups.length>normal.pickups.length);
  coins.racers[1].coins=5;coins.rank();assert.equal(coins.racers[1].position,1);
  const el=rules('elimination');el.eliminationClock=.015;el.update(1/60,{});
  assert.equal(el.racers.filter(r=>r.eliminated).length,1);
  const fast=rules('highSpeed'),slick=rules('lowGrip');
  for(const r of [normal,fast,slick]){
    r.player.speed=r.player.stats.top;
    for(let i=0;i<20;i++)r.update(1/60,{throttle:1,steer:.37});
  }
  assert.ok(fast.player.speed>normal.player.speed);assert.notEqual(slick.player.lateral,normal.player.lateral);
});
