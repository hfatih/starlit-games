import './style.css';
import * as THREE from 'three';
import { Drive, FIXED_DT } from './drive';
import { Race } from './race';
import { RecordStore, lerpYaw } from './records';
import { track, setCourse, type CourseId } from './track';
import type { CarKind } from './cars';
import { RaceGrid, ITEM_NAMES } from './grid';
import { Cup, cupItinerary } from './cup';
import { RaceProps, disposeScene } from './race-props';
import { createWorld } from './world';
import { createVehicle } from './vehicle';
import { RaceCamera } from './camera';
import { createUI } from './ui';
import { createInput } from './input';
import { RaceAudio } from './audio';
import { Sparks } from './sparks';

type Phase = 'menu' | 'countdown' | 'race' | 'paused' | 'finish' | 'results' | 'lost';
type EngineVoiceKind = 'rally' | 'hatch' | 'gt';
function engineVoice(kind:CarKind):EngineVoiceKind {
  if(kind==='roadster'||kind==='muscle')return 'gt';
  if(kind==='pickup')return 'rally';
  if(kind==='buggy')return 'hatch';
  return kind;
}

function boot() {
  const canvas = document.querySelector<HTMLCanvasElement>('#game')!;
  const drive = new Drive(), grid = new RaceGrid(), cup = new Cup();
  const saved = new Map<CourseId, RecordStore>();
  let records = new RecordStore(), race = new Race(records);
  saved.set(track.course.id, records);
  let rounds: CourseId[] = [], roundIndex = 0;
  let steering = 0, throttle = false, braking = false;
  const sound = new RaceAudio();
  let phase: Phase = 'menu';
  let resumePhase: 'race' | 'countdown' = 'race';
  let elapsed = 0, sceneTime = 0, remaining = 3, finishTime = 0;
  let previousStamp = 0, accumulator = 0, lastHud = 0;
  let blockedSeconds = 0;
  let turboHint = 0, firstDrive = true, steered = false, braked = false, boosted = false;
  let renderer: THREE.WebGLRenderer;
  let world: ReturnType<typeof createWorld>;
  let previousFull = false;
  const ui = createUI({
    start, pause, resume, recover, menu, choose, useItem, nextRound,
    settings: value => {
      sound.toggle(value.sound);
      if (renderer && world) applyQuality();
    },
    retry: () => location.reload()
  });
  sound.enabled = ui.settings.sound;
  const input = createInput({
    isDriving: () => phase === 'race' || phase === 'countdown',
    recover, useItem, pause: () => phase === 'paused' ? resume() : pause(),
    escape: () => ui.escape(), blur: pause
  });
  try {
    const context = canvas.getContext('webgl2', {alpha:false,antialias:true,powerPreference:'high-performance'});
    if (!context) throw new Error('webgl2');
    renderer = new THREE.WebGLRenderer({canvas,context,antialias:true,alpha:false});
  } catch {
    ui.error('Bu tarayıcıda WebGL 2 açılamadı. Donanım hızlandırmasını etkinleştirip tekrar dene.');
    return;
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.07;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const cam = new THREE.PerspectiveCamera(56,1,.12,2300);
  let scene = new THREE.Scene();
  type Vehicle = ReturnType<typeof createVehicle>;
  let ship: Vehicle, ghost: Vehicle, rivals: Vehicle[] = [], props: RaceProps, sparks: Sparks;
  const cameraRig = new RaceCamera(cam);
  const pose = { x:0,y:0,z:0,yaw:0,pitch:0,s:0,speed:0,turbo:false };
  function loadCircuit(id: CourseId, kind: CarKind) {
    if (!world || id !== track.course.id) {
      disposeScene(scene); scene = new THREE.Scene();
      setCourse(id); grid.reset();
      records = saved.get(id) ?? new RecordStore(undefined, id); saved.set(id, records);
      race = new Race(records);
      world = createWorld(scene,id);
      props = new RaceProps(grid); sparks = new Sparks(); scene.add(props.group,sparks.lines);
      rivals = grid.rivals.map(r => createVehicle(false,r.kind,r.color,r.number));
      scene.add(...rivals.map(r => r.group));
      ship = createVehicle(false,kind); ghost = createVehicle(true,kind);
      scene.add(ship.group,ghost.group);
      drive.kind=kind; applyQuality();
    } else if(kind!==drive.kind) {
      scene.remove(ship.group,ghost.group); disposeScene(ship.group); disposeScene(ghost.group);
      drive.kind=kind;
      ship=createVehicle(false,kind); ghost=createVehicle(true,kind);
      scene.add(ship.group,ghost.group);
    }
    ghost.group.visible=false;drive.reset();cameraRig.reset();
  }
  function choose(id: CourseId, kind: CarKind, _mode: 'single'|'cup') {
    if(phase!=='menu')return;
    loadCircuit(id,kind);
    ui.menu(records.bestRace);
  }
  function useItem() {
    if(phase==='race' && grid.useItem(drive)) {sound.item();updateHud();}
  }
  const strips = [false,false];
  const point = new THREE.Vector3();
  let renderedWidth = 0, renderedHeight = 0;
  let adaptiveRatio = 1;
  function resize() {
    const w=canvas.clientWidth || innerWidth, h=canvas.clientHeight || innerHeight;
    if (!w || !h) return;
    const high=ui.settings.quality==='high';
    const pixelBudget = high ? 2200000 : 680000;
    const ratio = Math.min(devicePixelRatio || 1, high ? 1.6 : 1, Math.sqrt(pixelBudget/(w*h))) * adaptiveRatio;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w,h,false);
    cam.aspect=w/h;
    cam.updateProjectionMatrix();
    renderedWidth=w; renderedHeight=h;
  }
  function applyQuality() {
    const high=ui.settings.quality==='high';
    renderer.shadowMap.enabled=high;
    world.setQuality(high);
    adaptiveRatio=1;
    resize();
  }
  function clearClock() { previousStamp=0; accumulator=0; }
  function menu() {
    phase='menu'; rounds=[]; roundIndex=0; cup.clear();
    loadCircuit(ui.selection.courseId,ui.selection.carKind);
    input.clear(); clearClock();
    sound.engine(0,false,false); ghost.group.visible=false;
    cameraRig.reset(); ui.menu(records.bestRace); lastHud=0;
  }
  function start() {
    rounds=ui.selection.mode==='cup'?cupItinerary(ui.selection.courseId):[ui.selection.courseId];
    cup.clear(); roundIndex=0; beginRound();
  }
  function nextRound() {
    if(phase!=='results' || roundIndex+1>=rounds.length)return;
    roundIndex++; beginRound();
  }
  function beginRound() {
    loadCircuit(rounds[roundIndex],ui.selection.carKind);
    grid.reset(); steering=0;throttle=false;braking=false;
    sound.unlock();
    phase='countdown'; drive.reset(); remaining=3; finishTime=0; elapsed=0;
    clearClock(); input.clear(); ghost.group.visible=false;
    steered=braked=boosted=false; turboHint=blockedSeconds=0;
    try { firstDrive=!localStorage.getItem('starlit.neon-akinti.tutorial'); } catch { firstDrive=!previousFull; }
    // A retry can start from the results camera. The countdown settles behind the vehicle.
    ui.race(); updateHud(); ui.countdown('3'); sound.count();
  }
  function pause() {
    if (phase!=='countdown' && phase!=='race') return;
    resumePhase=phase; phase='paused'; input.clear(); clearClock();
    sound.engine(0,false,false); ui.pause(resumePhase === 'race');
  }
  function resume() {
    if (phase!=='paused') return;
    phase=resumePhase; input.clear(); clearClock();
    sound.unlock(); ui.race(); updateHud();
    if (phase==='countdown') ui.countdown(String(Math.ceil(remaining)));
  }
  function recover() {
    if (phase==='paused' && resumePhase==='race') resume();
    if (phase!=='race') return;
    input.clear(); blockedSeconds=0; drive.recover(race.recover()); grid.recover(drive,race); cameraRig.reset(); accumulator=0;
    updateHud();
  }
  function updateHud() {
    const racing = phase !== 'countdown';
    const u = drive.frame.u;
    let hint = '';
    if(firstDrive && racing && race.lap===1) {
      if (!steered && u<.095) hint=input.touch?'Yön vermek için sol ve sağ düğmelerine dokun.':'W ile hızlan, A ve D ile yön ver.';
      else if (!braked && u>.155 && u<.25) hint=input.touch?'Viraj yaklaşıyor · Fren ve yön ile kay.':'Viraj yaklaşıyor · S ve yön ile kay.';
      else if (!boosted && turboHint>0) hint=input.touch?'Şerit doldu · Turbo düğmesini basılı tut.':'Şerit doldu · Turbo için Boşluk tuşunu basılı tut.';
    }
    const warning = racing && race.wrongWay ? 'Ters yön' : racing && race.missedGate
      ? (race.nextGate ? 'Sıradaki kontrol kapısı '+race.nextGate+'/8' : 'Sıradaki kapı finiş çizgisi') : '';
    if(grid.notice && racing)hint=grid.notice;
    else if(grid.item && firstDrive && racing && race.lap===1)
      hint=input.touch?'Aldığın ekipmanı kullanmak için simgesine dokun.':'Aldığın ekipmanı E ile kullan.';
    ui.hud({position:grid.position,item:grid.item?ITEM_NAMES[grid.item]:null,
      round:rounds.length>1?roundIndex+1:undefined,courseName:track.course.name,lap:racing?race.lap:1,time:racing?race.elapsed:0,speed:drive.speed,energy:drive.energy,
      sector:track.sectors[drive.frame.sector].name,invalid:racing && !race.valid,turbo:drive.turbo||grid.boost>0,warning,hint});
  }
  function step() {
    if (phase==='countdown') {
      const n=Math.ceil(remaining);
      remaining-=FIXED_DT;
      if (remaining<=1e-8) {
        phase='race'; drive.reset(0,22); race.start(drive);
        ui.race(); ui.countdown('BAŞLA'); sound.count(true); updateHud();
      } else if(Math.ceil(remaining)!==n) {
        ui.countdown(String(Math.ceil(remaining))); sound.count();
      }
      return;
    }
    if (phase==='finish') {
      finishTime+=FIXED_DT;
      if (finishTime>=(ui.settings.reducedMotion ? .16 : 1.15)) {
        phase='results';
        const r=race.result!;
        const multi=rounds.length>1;
        ui.results({...r,medal:['Altın','Gümüş','Bronz'][grid.position-1] ?? null,newRace:r.newRaceRecord,newLap:r.newLapRecord,
          courseName:track.course.name,position:grid.position,standings:grid.standings(),
          round:multi?roundIndex+1:undefined,hasNextRound:roundIndex+1<rounds.length,
          cupStandings:multi?cup.standings():undefined});
      }
      return;
    }
    if (phase!=='race') return;
    const controls=input.read();
    steering=controls.steer;throttle=controls.gas;braking=controls.brake;
    steered ||= controls.steer!==0; braked ||= controls.brake; boosted ||= controls.turbo;
    drive.step(FIXED_DT,controls);
    if (!Number.isFinite(drive.position.x+drive.position.z+drive.speed)) { recover(); return; }
    const event=race.step(FIXED_DT,drive);
    grid.step(FIXED_DT,drive,race);
    if(grid.bumped && !drive.impact)sound.scrape();
    blockedSeconds = controls.gas && drive.contact && drive.speed < 1.8 ? blockedSeconds + FIXED_DT : 0;
    if (blockedSeconds >= 4 && !event.finished) recover();
    elapsed=race.elapsed;
    turboHint=Math.max(0,turboHint-FIXED_DT);
    if(event.charge){ sound.charge(); turboHint=5; }
    if(drive.impact){ sound.scrape(); if(!ui.settings.reducedMotion) sparks.burst(drive.position,drive.yaw,drive.lateral); }
    if(elapsed>=.8 && elapsed<.8+FIXED_DT) ui.countdown('');
    if(event.finished) {
      grid.finalize(drive,race);
      if(rounds.length>1)cup.score(track.course.id,grid.standings());
      updateHud(); phase='finish'; previousFull=true; finishTime=0;
      input.clear(); sound.finish();
      try {localStorage.setItem('starlit.neon-akinti.tutorial','1');} catch { /* session fallback */ }
    }
  }
  function paint(dt: number, alpha: number) {
    const waiting = phase==='paused' || phase==='lost';
    if (!waiting) sceneTime+=dt;
    point.lerpVectors(drive.previous,drive.position,alpha);
    const yaw=lerpYaw(drive.previousYaw,drive.yaw,alpha);
    ship.group.position.copy(point);
    ship.group.rotation.set(drive.pitch,yaw,0,'YXZ');
    ship.update(sceneTime,phase==='finish'||phase==='results'?0:drive.speed,drive.drift,drive.turbo||grid.boost>0,drive.roll,steering);
    const showGrid=phase!=='menu';
    for(let i=0;i<rivals.length;i++){
      const car=rivals[i], r=grid.rivals[i];
      const finishedEarlier=phase==='race' && r.finishTime!==null && race.elapsed-r.finishTime>1.1;
      car.group.visible=showGrid && !finishedEarlier && r.position.distanceToSquared(point)<370*370;
      if(!car.group.visible)continue;
      car.group.position.lerpVectors(r.previous,r.position,alpha);
      car.group.rotation.set(r.pitch,lerpYaw(r.previousYaw,r.yaw,alpha),0,'YXZ');
      car.update(sceneTime,r.speed,false,r.turbo,r.roll,r.steer);
    }
    props.update(grid,point,sceneTime,showGrid);
    const ghostPose = (phase==='race' || (phase==='paused' && resumePhase==='race')) && ui.settings.ghost ? race.ghostPose(Math.max(0,race.lapTime-(1-alpha)*FIXED_DT)) : null;
    ghost.group.visible=!!ghostPose;
    if(ghostPose) {
      ghost.group.position.set(ghostPose.x,ghostPose.y,ghostPose.z);
      ghost.group.rotation.set(0,ghostPose.yaw,0,'YXZ');
      ghost.update(sceneTime,0,false,false);
    }
    const duringRace=phase==='race'||(phase==='paused' && resumePhase==='race')||phase==='finish'||phase==='results';
    strips[0]=duringRace&&race.usedStrips.has(0);strips[1]=duringRace&&race.usedStrips.has(1);
    world.update(sceneTime,point,strips);
    sparks.update(waiting?0:dt);
    Object.assign(pose,{x:point.x,y:point.y,z:point.z,yaw,pitch:drive.pitch,s:drive.s,speed:drive.speed,turbo:drive.turbo || grid.boost>0});
    const mode=phase==='paused'?resumePhase:phase==='finish'||phase==='results'?'results':phase==='lost'?'menu':phase;
    if (!waiting) cameraRig.update(mode,pose,dt,ui.settings.reducedMotion,Math.min(1,1-remaining/3));
    renderer.render(scene,cam);
  }
  let perfTime=0, perfFrames=0;
  function frame(stamp: number) {
    requestAnimationFrame(frame);
    if(document.hidden || phase==='lost') return;
    const delta=previousStamp?Math.max(0,(stamp-previousStamp)/1000):0;
    previousStamp=stamp;
    if(canvas.clientWidth!==renderedWidth || canvas.clientHeight!==renderedHeight) resize();
    // Cap catch-up after stalls. A pause always discards the previous wall clock.
    const dt=Math.min(delta,.15);
    if (phase!=='paused') {
      accumulator=Math.min(accumulator+dt, FIXED_DT*9);
      while(accumulator>=FIXED_DT){ step(); accumulator-=FIXED_DT; }
    }
    if(phase==='race' && stamp-lastHud>=50){updateHud(); lastHud=stamp;}
    sound.engine(drive.speed,drive.turbo||grid.boost>0,phase==='race'||phase==='countdown',
      throttle,drive.drift,track.course.id==='orman',grid.nearby,engineVoice(drive.kind),braking);
    paint(dt,phase==='paused'||phase==='finish'||phase==='results'?1:Math.min(1,accumulator/FIXED_DT));
    if(delta>0 && delta<1 && phase!=='paused') {
      perfTime+=delta;perfFrames++;
      if(perfTime>=3){
        if(perfFrames/perfTime<26 && adaptiveRatio>.58) {adaptiveRatio=Math.max(.56,adaptiveRatio*.84);resize();}
        perfTime=perfFrames=0;
      }
    }
  }
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault(); pause(); phase='lost'; input.clear(); sound.engine(0,false,false);
    ui.error('Grafik bağlantısı kesildi. Oyunu yeniden açmak için tekrar dene.');
  });
  menu();
  requestAnimationFrame(frame);
}
boot();
