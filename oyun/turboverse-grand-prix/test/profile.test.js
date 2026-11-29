import test from 'node:test';
import assert from 'node:assert/strict';
import {PlayerProfile} from '../src/profile/profile.js';
import {Storage} from '../src/profile/storage.js';
import {DRIVERS,ITEMS,TRACKS,KARTS} from '../src/data/index.js';
import {Race} from '../src/racing/race.js';
import {ArcadeAudio} from '../src/audio/audio.js';
import {arrangement} from '../src/audio/arrangements.js';

function memory() {
  let snapshot;
  return {read:async()=>({candidates:snapshot?[structuredClone(snapshot)]:[],settings:null}),
    write:async s=>{snapshot=structuredClone(s);return true;}};
}
async function player(store=memory()) {
  const p=new PlayerProfile(store);await p.ready;return p;
}
const configuration={mode:'time',track:'coast',laps:1,speedClass:150,reverse:true,mirror:true,modifier:'standard'};
const trial=(props={})=>({mode:'time',trackId:'coast',position:1,time:50,bestLap:50,lapTimes:[50],laps:1,racers:1,
  speedClass:150,reverse:true,mirror:true,coins:140,medal:'silver',ghost:{trackId:'coast',reverse:true,mirror:true,samples:[[0,1,2,3,0],[50,4,5,6,1]]},...props});

test('variant records preserve lap count, direction, mirror and speed class through save and replay',async()=>{
  const store=memory(),p=await player(store);
  const result=p.recordRace(trial({raceId:'test-1'}),configuration);
  assert.equal(result.newRecord,true);
  assert.equal(result.medal,'silver');
  const wallet=p.data.currency;
  assert.equal(p.recordRace(trial({raceId:'test-1'}),configuration),null);
  assert.equal(p.data.currency,wallet);
  const slow=p.recordRace(trial({raceId:'test-2',time:75,bestLap:75,lapTimes:[75],medal:null}),configuration);
  assert.equal(slow.newRecord,false); assert.equal(slow.medal,null);
  const q=await player(store);
  assert.equal(q.getRecord('coast',configuration).timeTrial,50);
  const ghost=q.getGhost('coast',configuration);
  assert.ok(ghost.mirror && ghost.reverse);
  for (const other of [{speedClass:100},{reverse:false},{mirror:false},{laps:2},{modifier:'lowGrip'}]) {
    assert.equal(q.getGhost('coast',{...configuration,...other}),null);
  }
  const race=new Race({...configuration,ghost});
  assert.equal(race.ghost,ghost);race.update(1/60,{});
  assert.equal(q.data.stats.wins,0);
  assert.equal(q.data.stats.timeTrials,2);
});
test('earned rewards buy real parts, named builds restore and import recovers only recognized options',async()=>{
  const p=await player(),locked=DRIVERS.find(x=>x.price>0),expensive=KARTS.at(-1);
  assert.equal(p.unlock('karts',expensive.id,0),false);
  p.recordRace(trial(),configuration);
  const wallet=p.data.currency;
  assert.ok(p.unlock('characters',locked.id));assert.equal(p.data.currency,wallet-locked.price);
  assert.ok(p.unlock('characters',locked.id));assert.equal(p.data.currency,wallet-locked.price);
  p.setBuild({character:locked.id,kart:KARTS[2].id,paint:'lagoon'});p.saveBuild('Sahil');
  p.updateSettings({bindings:{throttle:['KeyI','ArrowUp']},gamepad:{steerAxis:2,right:12},resolution:1.2});
  const exported=p.exportSave();
  await p.reset(); await assert.rejects(p.importSave('{"version":100}'));
  await p.importSave(exported);
  assert.ok(p.isUnlocked('characters',locked.id));assert.equal(p.data.garage.character,locked.id);
  p.resetBuild(); assert.ok(p.loadBuild('Sahil'));assert.equal(p.data.garage.paint,'lagoon');
  assert.deepEqual(p.data.settings.bindings.throttle,['KeyI','ArrowUp']);
  assert.equal(p.data.settings.gamepad.steerAxis,2);assert.equal(p.data.settings.gamepad.right,12);
  const bad=JSON.parse(exported);bad.data.settings.master=17;bad.data.garage.kart='unknown-option';await p.importSave(JSON.stringify(bad));
  assert.equal(p.data.settings.master,1);assert.equal(p.data.garage.kart,KARTS[0].id);
});
test('cup podium, achievements, daily claims and completion count survive a reload',async()=>{
  const store=memory(),p=await player(store);
  p.recordRace(trial({mode:'quick',racers:12,hits:10,itemsUsed:14,boosts:10,cleanLaps:3,
    tricks:4,shortcuts:1,tokens:1,driftDistance:1000,worstPosition:12,maxSpeed:140}),{...configuration,mode:'quick'});
  p.recordRace(trial({mode:'quick',racers:12}),{...configuration,mode:'quick'});
  assert.ok(p.data.daily.missions.every(m=>m.claimed));
  assert.ok(p.data.achievements.includes('first-win') && p.data.achievements.includes('comeback'));
  const entries=[{id:1,name:'Rakip',points:36},{id:0,name:'Sen',points:60}];
  const cup=p.recordCup('rookie',entries,0);assert.equal(cup.position,1);assert.equal(cup.trophy,'platinum');
  const q=await player(store);
  assert.equal(q.data.cups.rookie.position,1);assert.equal(q.data.stats.bestSpeed,140);assert.ok(q.data.achievements.includes('cup'));
});
test('localStorage fallback restores settings immediately, accepted v1 aliases and a fresh reset',async()=>{
  const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage'), map=new Map();
  Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)},configurable:true});
  try {
    const p=await player(new Storage());
    p.updateSettings({master:.2,gamepad:{item:3},bindings:{drift:'ControlLeft'}});
    const q=await player(new Storage());
    assert.equal(q.data.settings.master,.2);assert.equal(q.data.settings.bindings.drift,'ControlLeft');assert.equal(q.data.settings.gamepad.item,3);
    await q.importSave(JSON.stringify({version:1,settings:{buttons:{item:2},keys:{drift:'KeyX'}}}));
    assert.equal(q.data.settings.bindings.drift,'KeyX');assert.equal(q.data.settings.gamepad.item,2);
    await q.reset();const r=await player(new Storage());assert.equal(r.data.currency,0);assert.equal(r.data.settings.bindings.drift,'Space');
  } finally {if(old)Object.defineProperty(globalThis,'localStorage',old);else delete globalThis.localStorage;}
});
test('all circuits have distinct scores and all fourteen item sounds are distinguishable',()=>{
  const arrangements=TRACKS.map(track=>JSON.stringify(arrangement('race',track)));
  assert.equal(new Set(arrangements).size,TRACKS.length);
  const audio=new ArcadeAudio(),notes=[];
  audio.ctx={state:'running',currentTime:0};audio.tone=(bus,when,...args)=>notes.push(args);
  const sounds=ITEMS.map(item=>{audio.ctx.currentTime+=1;notes.length=0;audio.sfx('item',item.id);return JSON.stringify(notes);});
  assert.equal(new Set(sounds).size,ITEMS.length);
  audio.settings.mute=true;notes.length=0;audio.sfx('menu');assert.equal(notes.length,0);
});
