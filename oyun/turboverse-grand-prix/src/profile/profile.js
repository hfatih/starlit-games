import {CHALLENGES,TRACKS} from '../data/index.js';
import {settingsFrom,DEFAULT_SETTINGS} from './settings.js';
import {applyAwards,ACHIEVEMENTS} from './rewards.js';
import {Storage} from './storage.js';
import {fresh,normalize,buildFrom,category,option,integer,positive,cleanName,cleanGhost,standingsFrom,recordFrom} from './schema.js';
export {DEFAULT_SETTINGS,ACHIEVEMENTS};

const copy = value => typeof structuredClone==='function' ? structuredClone(value) : JSON.parse(JSON.stringify(value));
const idOf = value=>typeof value==='string'?value:value?.id;
const runKey = (id,c)=>[id,c.modifier==='short'?1:c.modifier==='long'?5:c.laps||3,Number(c.speedClass)||100,c.reverse?'r':'f',c.mirror?'m':'n',c.modifier||'standard'].join(':');
const better = (prev,value)=>value>0 && (!prev || value<prev);
const ranks = {bronze:1,silver:2,gold:3};
function trialMedal(lap,track,speedClass) {
  if (!lap || !track?.length) return null;
  const pace=track.length/(Math.max(75,Number(speedClass)||150)*.04+30);
  return lap<=pace*1.32?'gold':lap<=pace*1.63?'silver':lap<=pace*2.05?'bronze':null;
}
function awardRecord(record,time,bestLap,trial) {
  if (better(record.bestLap,bestLap)) record.bestLap=bestLap;
  if (better(record.bestTime,time)) record.bestTime=time;
  if (trial && better(record.timeTrial,time)) record.timeTrial=time;
}
function addStats(stats,inc) {
  for (const [key,value] of Object.entries(inc)) if (typeof stats[key]==='number') stats[key]+=value;
}

export class PlayerProfile {
  constructor(store=new Storage()) {
    this.store=store;
    this.data=fresh();
    this.listeners=new Set();
    this.processed=new WeakMap();
    this.ready=this.load();
  }
  async load() {
    const {candidates,settings}=await this.store.read();
    let valid=false;
    for (const raw of candidates) {
      try { this.data=normalize(raw); valid=true; break; } catch { /* Try the recovery copy. */ }
    }
    if (!valid && settings) this.data.settings=settingsFrom(settings);
    this.notify();
    return this.data;
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return ()=>this.listeners.delete(listener);
  }
  notify() { for (const listener of this.listeners) listener(this.data); }
  save() {
    this.data.savedAt=Math.max(Date.now(),this.data.savedAt+1);
    this.notify();
    return this.store.write(copy(this.data));
  }
  updateSettings(patch) {
    const current=this.data.settings;
    this.data.settings=settingsFrom({...current,...patch,
      bindings:{...current.bindings,...patch.bindings},gamepad:{...current.gamepad,...patch.gamepad}});
    this.save(); return this.data.settings;
  }
  setBuild(patch) {
    this.data.garage=buildFrom({...this.data.garage,...patch},this.data.unlocked);
    this.save(); return this.data.garage;
  }
  resetBuild() { this.data.garage=buildFrom({},this.data.unlocked); this.save(); return this.data.garage; }
  saveBuild(name) {
    name=cleanName(name);
    if (!name) return false;
    const existing=this.data.builds.find(b=>b.name===name);
    if (existing) existing.build={...this.data.garage};
    else if (this.data.builds.length>=24) return false;
    else this.data.builds.push({name,build:{...this.data.garage}});
    this.save(); return true;
  }
  loadBuild(name) {
    const entry=this.data.builds.find(b=>b.name===name);
    if (!entry) return false;
    this.setBuild(entry.build); return true;
  }
  isUnlocked(kind,id) { return this.data.unlocked[category(kind)]?.includes(id)===true; }
  unlock(kind,id) {
    kind=category(kind);
    const item=option(kind,id);
    if (!item) return false;
    if (this.isUnlocked(kind,id)) return true;
    const price=integer(item.price);
    if (this.data.currency<price) return false;
    this.data.currency-=price;
    this.data.unlocked[kind].push(id); this.save(); return true;
  }
  getGhost(id,config={}) { return this.data.ghosts[runKey(idOf(id),config)] || null; }
  getRecord(id,config={}) { return this.data.runs[runKey(idOf(id),config)] || null; }
  recordRace(r,config={}) {
    if (!r || !r.position) return null;
    if (this.processed.has(r)) return this.processed.get(r);
    const d=this.data, receipt=cleanName(r.raceId,100);
    if (receipt && d.receipts.includes(receipt)) return null;
    const mode=r.mode || config.mode || 'quick';
    const id=r.trackId || idOf(config.track) || 'coast';
    const arena=mode==='battle', trial=mode==='time', competitive=!trial && mode!=='practice';
    const finish=positive(r.time);
    const validLaps=Array.isArray(r.lapTimes)?r.lapTimes.filter(n=>Number.isFinite(n)&&n>0):[];
    const lap=positive(r.bestLap) || (validLaps.length?Math.min(...validLaps):0);
    const position=integer(r.position,12);
    const eligible=mode!=='practice';
    const field=integer(r.racers||config.racers,12);
    const win=competitive && field>1 && position===1 && !r.eliminated;
    const increments={
      races:eligible?1:0,playTime:finish,wins:Number(win),podiums:Number(competitive && field>1 && position<=3 && !r.eliminated),
      coins:integer(r.coins),driftDistance:positive(r.driftDistance),hits:integer(r.hits),itemsUsed:integer(r.itemsUsed),
      shortcuts:integer(r.shortcuts),crashes:integer(r.collisions??r.crashes),cleanLaps:integer(r.cleanLaps),tokens:integer(r.tokens),
      tricks:integer(r.tricks),boosts:integer(r.boosts),comebacks:Number(win && field>=6 && ((r.worstPosition??r.startPosition??r.openingPosition)===field)),
      battleWins:Number(arena && win),battles:Number(arena),timeTrials:Number(trial),challenges:Number(mode==='challenge' && r.challengeSuccess===true)
    };
    addStats(d.stats,increments);
    d.stats.bestSpeed=Math.max(d.stats.bestSpeed,positive(r.bestSpeed??r.maxSpeed));
    const circuitFinish=!arena && !r.eliminated && r.finished!==false && validLaps.length>0;
    if (eligible && circuitFinish && !d.stats.completedTracks.includes(id)) d.stats.completedTracks.push(id);
    let newRecord=false, medal=null, medalReward=0;
    if (eligible && circuitFinish) {
      const key=runKey(id,{...r,...config});
      const record=d.records[id] ||= recordFrom();
      const variant=d.runs[key] ||= recordFrom();
      newRecord=better(trial?variant.timeTrial:variant.bestLap,trial?finish:lap);
      if (trial) {
        const track=TRACKS.find(t=>t.id===id);
        medal='medal' in r ? r.medal : trialMedal(lap,track,config.speedClass);
        if (ranks[medal]>(ranks[variant.medal]||0)) {
          medalReward=([0,30,60,100][ranks[medal]] || 0)-([0,30,60,100][ranks[variant.medal]||0]||0);
          if (medal==='gold') d.stats.goldMedals++;
          variant.medal=medal;
        }
        if (ranks[medal]>(ranks[record.medal]||0)) record.medal=medal;
        if (newRecord) {
          const ghost=cleanGhost(r.ghost);
          if (ghost) {
            delete d.ghosts[key];
            d.ghosts[key]={...ghost,trackId:id,time:finish,reverse:Boolean(config.reverse??r.reverse??ghost.reverse),mirror:Boolean(config.mirror??r.mirror??ghost.mirror)};
            // Retain the most recently improved trajectories within the export and storage budgets.
            const newest=Object.keys(d.ghosts).reverse();
            let frames=0;
            newest.forEach((savedKey,index)=>{
              frames+=d.ghosts[savedKey].samples.length;
              if (index>=64 || frames>100000) delete d.ghosts[savedKey];
            });
          }
        }
      }
      awardRecord(variant,finish,lap,trial);
      awardRecord(record,finish,lap,trial);
    }
    let challengeReward=0;
    if (mode==='challenge' && r.challengeSuccess) {
      const cid=idOf(config.challenge)||r.challengeId;
      const challenge=CHALLENGES.find(c=>c.id===cid);
      if (challenge && !d.challenges.includes(cid)) {
        challengeReward=integer(challenge.reward)||80;
        d.challenges.push(cid);
      }
    }
    const raceReward=eligible ? 25+(competitive?Math.max(0,12-position)*4:10)+increments.coins+increments.tokens*15 : 0;
    const awards=eligible?applyAwards(d,increments):{achievements:[],missions:[],bonus:0};
    const reward=raceReward+awards.bonus+medalReward+challengeReward;
    d.currency+=reward;
    d.history.push({id:receipt,mode,trackId:arena?(r.arenaId||id):id,position,time:finish,date:Date.now(),reward});
    if (d.history.length>100) d.history.shift();
    if (receipt) {d.receipts.push(receipt); if (d.receipts.length>200) d.receipts.shift();}
    const summary={...awards,reward,raceReward,newRecord,medal,challengeReward,medalReward};
    this.processed.set(r,summary); this.save(); return summary;
  }
  recordCup(cupId,entries,playerId) {
    const standings=standingsFrom(entries);
    const index=standings.findIndex(x=>x.isPlayer || (playerId!=null && x.id===String(playerId)));
    if (!cupId || index===-1) return null;
    const position=index+1, points=standings[index].points;
    const trophy=position===1?(points>=60?'platinum':'gold'):position===2?'silver':position===3?'bronze':null;
    const reward=[0,200,150,110][position]||65;
    const old=this.data.cups[cupId];
    const summary={position,points,trophy,standings,completed:(old?.completed||0)+1};
    if (!old || position<old.position || (position===old.position && points>=old.points)) this.data.cups[cupId]=summary;
    else old.completed++;
    this.data.stats.cups++;
    if (position===1) this.data.stats.cupWins++;
    const awards=applyAwards(this.data);
    this.data.currency+=reward+awards.bonus;
    this.save();
    return {...summary,...awards,reward:reward+awards.bonus};
  }
  exportSave() { return JSON.stringify({format:'turboverse-grand-prix',data:this.data}); }
  async importSave(text) {
    if (typeof text!=='string'||text.length>12e6) throw new Error('Kayıt dosyası çok büyük veya okunamıyor.');
    let json;
    try { json=JSON.parse(text); } catch { throw new Error('Dosya geçerli JSON içermiyor.'); }
    const clean=normalize(json);
    this.data=clean; this.processed=new WeakMap(); return this.save();
  }
  async reset() {
    this.data=fresh(); this.processed=new WeakMap(); return this.save();
  }
}

export const profile=new PlayerProfile();
