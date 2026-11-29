import {DRIVERS,KARTS,PARTS,TRACKS} from '../data/index.js';
import {settingsFrom} from './settings.js';
import {ACHIEVEMENTS,dailyMissions} from './rewards.js';

export const VERSION = 2;
const catalogs = () => ({characters:DRIVERS,karts:KARTS,...PARTS});
export const category = name => ({paints:'paint',decals:'decal',trails:'trail',horns:'horn',drivers:'characters'}[name] || name);
export const option = (kind,id) => catalogs()[category(kind)]?.find(entry=>entry.id===id);
export const integer = (n,limit=1e9) => Math.floor(positive(n,limit));
export const positive = (n,limit=1e9) => Number.isFinite(n) ? Math.min(limit,Math.max(0,n)) : 0;
export const cleanName = (name,max=48) => typeof name==='string' ? name.replace(/[<>&"'\u0000-\u001f]/g,'').trim().slice(0,max) : '';
const unique = list => [...new Set(list)];

export function unlockedFrom(raw={}) {
  const result={};
  for (const [kind,catalog] of Object.entries(catalogs())) {
    const saved=raw?.[kind] || (kind==='characters' ? raw?.drivers : []);
    result[kind]=catalog.filter((e,i)=>!i || !e.price || (Array.isArray(saved) && saved.includes(e.id))).map(e=>e.id);
  }
  return result;
}
export function buildFrom(raw,unlocked) {
  const value = raw && typeof raw === 'object' ? raw : {};
  const result={};
  for (const [key,catalog] of Object.entries({character:DRIVERS,kart:KARTS,...PARTS})) {
    const kind=key==='character'?'characters':key==='kart'?'karts':key;
    const choice=value[key] || (key==='decal'?value.decals:null);
    result[key]=unlocked[kind]?.includes(choice) ? choice : catalog[0].id;
  }
  return result;
}
const totals=['races','wins','podiums','coins','driftDistance','hits','itemsUsed','playTime','bestSpeed','shortcuts','crashes','cleanLaps','comebacks','cupWins','goldMedals','battleWins','tokens','tricks','challenges','cups','battles','timeTrials','boosts'];
function statsFrom(raw={}) {
  const stats=Object.fromEntries(totals.map(k=>[k,positive(raw?.[k])]));
  stats.completedTracks=TRACKS.filter(t=>raw?.completedTracks?.includes?.(t.id)).map(t=>t.id);
  return stats;
}

export function cleanGhost(raw) {
  if (!raw || !Array.isArray(raw.samples) || raw.samples.length<2 || raw.samples.length>20000) return null;
  let previous=-1;
  const samples=[];
  for (const s of raw.samples) {
    if (!Array.isArray(s) || s.length!==5 || !s.every(Number.isFinite) || s[0]<0 || s[0]>86400 || s[0]<previous || s.some(n=>Math.abs(n)>1e6)) return null;
    previous=s[0];
    samples.push(s.map(n=>Math.round(n*1000)/1000));
  }
  return {samples,trackId:cleanName(raw.trackId),reverse:raw.reverse===true,mirror:raw.mirror===true,time:positive(raw.time)||previous};
}
export function recordFrom(raw) {
  return {
    bestLap:positive(raw?.bestLap)||null,bestTime:positive(raw?.bestTime)||null,timeTrial:positive(raw?.timeTrial)||null,
    medal:['gold','silver','bronze'].includes(raw?.medal) ? raw.medal : null
  };
}
export function standingsFrom(raw=[]) {
  if (!Array.isArray(raw)) return [];
  return raw.slice(0,12).filter(e=>e && typeof e==='object').map((e,i)=>({
    id:cleanName(String(e.id??e.racerId??i)),name:cleanName(e.name||e.driverName||e.id)||('Pilot '+(i+1)),
    points:integer(e.points,1000),isPlayer:e.isPlayer===true||e.player===true
  })).sort((a,b)=>b.points-a.points);
}
function cupsFrom(raw={}) {
  const entries=[];
  for (const [id,c] of Object.entries(raw||{}).slice(0,60)) {
    if (!safeId(id) || !c || typeof c!=='object') continue;
    entries.push([id,{points:integer(c.points),position:integer(c.position,12),completed:integer(c.completed),
      trophy:['platinum','gold','silver','bronze'].includes(c.trophy)?c.trophy:null,standings:standingsFrom(c.standings)}]);
  }
  return Object.fromEntries(entries);
}
const safeId = value=> typeof value==='string' && /^[a-zA-Z0-9:_-]{1,140}$/.test(value) && !['__proto__','prototype','constructor'].includes(value);
function cleanMap(raw,convert,limit) {
  if (!raw || typeof raw!=='object') return {};
  return Object.fromEntries(Object.entries(raw).filter(([key])=>safeId(key)).slice(-limit).map(([key,val])=>[key,convert(val)]).filter(([,val])=>val));
}
export function fresh() {
  const unlocked=unlockedFrom();
  return {version:VERSION,savedAt:0,player:{name:'Pilot',id:'local-player'},currency:0,settings:settingsFrom(),
    unlocked,garage:buildFrom({},unlocked),builds:[],records:{},runs:{},ghosts:{},achievements:[],
    stats:statsFrom(),daily:dailyMissions(),history:[],cups:{},challenges:[],receipts:[]};
}
export function normalize(raw) {
  if (raw?.format==='turboverse-grand-prix') raw=raw.data;
  if (!raw || Array.isArray(raw) || typeof raw!=='object' || ![1,2].includes(raw.version) || !(raw.garage || raw.unlocked || raw.stats || raw.settings)) throw new Error('Geçerli bir Turboverse kayıt dosyası seç.');
  const unlocked=unlockedFrom(raw.unlocked);
  const records=cleanMap(raw.records,recordFrom,64);
  const history=Array.isArray(raw.history)?raw.history.slice(-100).filter(Boolean).map(r=>({
    id:cleanName(r.id,100),trackId:cleanName(r.trackId),mode:cleanName(r.mode),position:integer(r.position,12),time:positive(r.time),date:positive(r.date,1e14),reward:positive(r.reward)
  })):[];
  return {...fresh(),savedAt:positive(raw.savedAt,1e14),player:{name:cleanName(raw.player?.name)||'Pilot',id:'local-player'},
    currency:integer(raw.currency),unlocked,garage:buildFrom(raw.garage,unlocked),settings:settingsFrom(raw.settings),
    records,runs:cleanMap(raw.runs,recordFrom,1024),ghosts:cleanMap(raw.ghosts,cleanGhost,64),history,
    cups:cupsFrom(raw.cups),daily:dailyMissions(raw.daily),stats:statsFrom(raw.stats),
    achievements:ACHIEVEMENTS.filter(a=>raw.achievements?.includes?.(a.id)).map(a=>a.id),
    builds:(Array.isArray(raw.builds)?raw.builds:[]).slice(0,24).filter(b=>cleanName(b?.name)).map(b=>({name:cleanName(b.name),build:buildFrom(b.build,unlocked)})),
    challenges:unique((Array.isArray(raw.challenges)?raw.challenges:[]).filter(safeId)).slice(0,256),
    receipts:unique((Array.isArray(raw.receipts)?raw.receipts:[]).filter(safeId)).slice(-200)};
}
