import './base.css';
import './race.css';
import {TRACKS,CUPS} from './data/index.js';
import {Race} from './racing/race.js';
import {aiInput} from './racing/ai.js';
import {RaceView} from './render/RaceView.js';
import {FallbackView} from './render/FallbackView.js';
import {InputManager} from './controls/input.js';
import {profile} from './profile/profile.js';
import {audio} from './audio/audio.js';
import {applyIcons,icon} from './ui/icons.js';
import {setupModeGrid} from './ui/lobby.js';
import {createPanels} from './ui/panels.js';
import {Hud} from './ui/hud.js';
import {createSeries,advanceSeries,resultDialog} from './ui/results.js';

const el=id=>document.getElementById(id);
let race=null, view=null, hud=null, series=null, lastConfig=null, demo=null, demoView=null;
let previous=0,frameClock=0,lastInteraction=performance.now(),automaticCamera=true;
let shownResults=false, noticeTimer=0, videoFallback=false, changedView=false;
const app=el('app'),screen=el('race-screen'),overlay=el('race-overlay'),lobby=el('lobby');
const collection=el('collection-menu'),toggle=el('collection-toggle');
const input=new InputManager({settings:profile.data.settings,onPause:togglePause,onBlur:()=>{if(race&&race.state!=='paused')pause()}});
input.bindTouch(screen);
const panels=createPanels({root:el('panel-root'),home:goHome,startRace,save:profile,sound:(type)=>audio.sfx(type)});
function inform(text){
  const n=el('notice');n.textContent=text;n.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.hidden=true,3500);
}
function settingsChanged(data){
  const s=data.settings;audio.configure(s);input.setSettings(s);view?.setSettings(s);demoView?.setSettings({...s,shadows:'off'});
  if(hud)hud.settings=s;
  document.body.classList.toggle('motionless',Boolean(s.reducedMotion));
  el('balance').textContent=data.currency.toLocaleString('tr-TR');
  el('sound-btn').innerHTML=icon(s.mute?'muted':'volume');
  const label=s.mute?'Sesi aç':'Sesi kapat';el('sound-btn').title=label;el('sound-btn').setAttribute('aria-label',label);
  if(s.reducedMotion&&demo)stopDemo();
}
function closeCollection(){collection.hidden=true;toggle.setAttribute('aria-expanded','false')}
function showPanel(page){
  closeCollection();stopDemo();lastInteraction=performance.now();
  if(page==='home'){goHome();return}
  if(panels.open(page)){lobby.inert=true;document.querySelector('.masthead').inert=true;document.querySelector('.lobby-footer').inert=true;}
}
function enableLobby(){
  lobby.inert=false;document.querySelector('.masthead').inert=false;document.querySelector('.lobby-footer').inert=false;
}
function makeView(id,settings){
  let canvas=el(id);
  if(!videoFallback){
    try{return new RaceView(canvas,settings)}
    catch{
      videoFallback=true;
      const replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);canvas=replacement;
    }
  }
  return new FallbackView(canvas,settings);
}
function releaseView(instance,id){
  if(!instance)return;
  instance.dispose();
  const canvas=el(id);canvas.replaceWith(canvas.cloneNode(false));
}
function startDemo(){
  if(race||panels.page||demo||document.hidden)return;
  const canvas=el('attract-canvas');canvas.hidden=false;
  try{
    demo=new Race({mode:'quick',trackId:TRACKS[0].id,racers:4,laps:5,assist:false,difficulty:'hard'});
    demo.countdown=0;demo.state='racing';
    demoView=demoView||makeView('attract-canvas',{...profile.data.settings,shadows:'off',resolution:.75});
    demoView.setRace(demo);
    el('track-camera').title='Pist çizimine dön';
    el('track-camera').setAttribute('aria-pressed','true');
  }catch{
    stopDemo();automaticCamera=false;inform('Pist kamerası açılamadı.');
  }
}
function stopDemo(){
  demo=null;el('attract-canvas').hidden=true;el('track-camera').title='Pist kamerasını aç';el('track-camera').setAttribute('aria-pressed','false');
}
function goHome(){
  closeCollection();panels.close();enableLobby();
  if(race){audio.stopEngine();audio.pause(false);audio.music('menu');}
  input.setActive(false);race=null;hud=null;series=null;shownResults=false;
  screen.hidden=true;app.hidden=false;overlay.hidden=true;overlay.replaceChildren();
  releaseView(view,'race-canvas');view=null;
  lastInteraction=performance.now();
}
function openOverlay(markup){
  overlay.innerHTML=markup;overlay.hidden=false;overlay.querySelector('button')?.focus({preventScroll:true});
}
function pause(){
  if(!race||race.state==='finished'||race.state==='paused')return;
  race.pause();audio.pause(true);
  openOverlay('<section class="race-dialog" role="dialog" aria-modal="true" aria-label="Yarış duraklatıldı"><div class="eyebrow">'+race.track.name+'</div><h2>Duraklatıldı</h2><div class="race-actions"><button class="race-action primary" data-race-action="resume">'+icon('play')+'Devam et</button><button class="race-action" data-race-action="retry">'+icon('reset')+'Yeniden başlat</button><button class="race-action" data-race-action="home">'+icon('home')+'Yarış merkezi</button></div></section>');
}
function togglePause(){
  if(race?.state==='paused'){race.resume();audio.pause(false);overlay.hidden=true;el('race-canvas').focus({preventScroll:true});}
  else pause();
}
function startRace(config={},nextStage=false){
  if(config.mode==='gp'&&!nextStage)series=createSeries(CUPS.find(c=>c.id===config.cupId)||CUPS[0]);
  else if(config.mode!=='gp')series=null;
  const g=profile.data.garage,s=profile.data.settings;
  const c={difficulty:'normal',laps:3,racers:8,speedClass:100,modifier:'standard',trackId:'coast',mode:'quick',...config,
    assist:s.assist,autoAccelerate:s.autoAccelerate,driverId:g.character,kartId:g.kart,build:{...g}};
  if(series)c.trackId=series.cup.tracks[series.stage];
  if(c.mode==='time')c.ghost=profile.getGhost(c.trackId,c);
  lastConfig=c;shownResults=false;
  panels.close();enableLobby();closeCollection();stopDemo();releaseView(demoView,'attract-canvas');demoView=null;
  app.hidden=true;screen.hidden=false;overlay.hidden=true;overlay.replaceChildren();
  try{
    race=new Race(c);
    view=view||makeView('race-canvas',s);view.setRace(race);
    hud=new Hud(el('race-hud'),race,s,togglePause);
    input.setActive(false);input.setActive(true);previous=performance.now();frameClock=0;
    audio.stopEngine();audio.pause(false);audio.music(c.mode==='battle'?'battle':'race',race.track.id);
    view.render(race,1/60);el('race-canvas').focus({preventScroll:true});
  }catch(error){
    console.error('Yarış başlatılamadı',error);goHome();inform('Yarış başlatılamadı. Sayfayı yenileyerek tekrar dene.');
  }
}
function finish(){
  if(shownResults)return;
  shownResults=true;input.setActive(false);audio.stopEngine();
  const result=race.result, reward=profile.recordRace(result,lastConfig)||{reward:0};
  let award=null;
  if(series){
    const entries=advanceSeries(series,result.standings);
    if(series.stage===series.cup.tracks.length-1){
      award=profile.recordCup(series.cup.id,entries,0);
      series.closed=true;
    }
  }
  audio.music(result.position<=3?'victory':'results');
  openOverlay(resultDialog(race,reward,series,award));
}
function doFrame(now){
  requestAnimationFrame(doFrame);
  const dt=Math.min(.25,Math.max(0,(now-(previous||now))/1000));previous=now;
  if(document.hidden)return;
  if(!race){
    if(!demo&&automaticCamera&&!panels.page&&!profile.data.settings.reducedMotion&&now-lastInteraction>48000&&!changedView)startDemo();
    if(demo){
      frameClock+=dt;if(frameClock<1/24)return;
      const t=Math.min(frameClock,.2);frameClock=0;
      demo.update(t,aiInput(demo,demo.player,t));demo.drainEvents();demoView.render(demo,t,{attract:true});
      if(demo.state==='finished'){stopDemo();lastInteraction=now}
    }
    return;
  }
  frameClock+=dt;
  const interval=1/(profile.data.settings.fps||60);
  if(frameClock+0.0005<interval)return;
  const t=Math.min(frameClock,.25);frameClock=0;
  const control=input.read();
  if(race.state==='paused')return;
  if(!shownResults){
    if(control.horn)audio.sfx('horn',profile.data.garage.horn);
    race.update(t,control);
    for(const ev of race.drainEvents()){
      audio.event(ev);hud.event(ev);
      if(ev.type==='collision')input.vibrate(.5,130);
      if(ev.type==='boost')input.vibrate(.22,90);
    }
    hud.draw(t,1/(t||.016));audio.engine(race.player.speed,race.player.drift?race.player.driftLevel||1:0,race.player.boost);
    if(race.state==='finished')finish();
  }
  view.render(race,t,{lookBack:control.lookBack});
}

async function init(){
  setupModeGrid();applyIcons();
  await profile.ready;
  profile.subscribe(settingsChanged);settingsChanged(profile.data);audio.music('menu');
  const gesture=()=>{audio.unlock()};window.addEventListener('pointerdown',gesture,{once:true});window.addEventListener('keydown',gesture,{once:true});
  document.addEventListener('pointerdown',()=>{lastInteraction=performance.now()}, {passive:true});
  document.addEventListener('keydown',event=>{
    lastInteraction=performance.now();
    if(event.key==='Escape'&&!collection.hidden)closeCollection();
  });
  const camera=el('track-camera');camera.setAttribute('aria-pressed','false');camera.onclick=()=>{changedView=true;if(demo)stopDemo();else startDemo()};
  el('quick-start').onclick=()=>startRace();
  el('sound-btn').onclick=()=>profile.updateSettings({mute:!profile.data.settings.mute});
  toggle.onclick=()=>{const show=collection.hidden;collection.hidden=!show;toggle.setAttribute('aria-expanded',String(show))};
  document.addEventListener('click',event=>{
    const btn=event.target.closest('button');
    if(btn?.dataset.open){audio.sfx('menu');showPanel(btn.dataset.open);return}
    if(!collection.hidden&&!toggle.contains(event.target)&&!collection.contains(event.target))closeCollection();
    const act=btn?.dataset.raceAction;if(!act)return;
    if(act==='resume')togglePause();
    if(act==='home')goHome();
    if(act==='retry')startRace(lastConfig,series&&!series.closed);
    if(act==='next'&&series&&!series.closed){series.stage++;startRace(lastConfig,true);}
  });
  requestAnimationFrame(doFrame);
}
init().catch(error=>{console.error(error);inform('Oyun yüklenemedi. Sayfayı yenileyerek tekrar dene.');});
