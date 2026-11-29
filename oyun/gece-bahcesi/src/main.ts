import * as T from 'three'
import { GardenAudio } from './audio.ts'
import { CELL_SIZE, PLANTS, SLOT_BY_ID, SLOTS, type Lane, type PlantType, type SlotId } from './data.ts'
import { createEntities } from './entities.ts'
import { GardenStorage, type Settings } from './save.ts'
import { STEP_SECONDS, Simulation, type GardenState, type Preparation, type SimulationEvent } from './simulation.ts'
import { GardenUI } from './ui.ts'
import { createWorld } from './world.ts'

const storage=new GardenStorage()
const callbacks={
  newGame:(confirmed=false)=>startNewGame(confirmed),continueGame:()=>continueGame(),
  pause:()=>pauseGame(),resume:()=>resumeGame(),mainMenu:()=>mainMenu(),retry:()=>sceneReady?startNewGame(true):boot(),replay:()=>startNewGame(true),
  startWave:()=>startWave(),selectSlot:(slot:SlotId|null)=>selectSlot(slot),selectPlant:(type:PlantType)=>selectPlant(type),
  plant:()=>plant(),upgrade:()=>upgrade(),sell:()=>sell(),setMirror:(lane:Lane)=>setMirror(lane),setSpeed:(speed:1|2)=>{speedFactor=speed;ui.setSpeed(speed)},
  changeSettings:(settings:Settings)=>changeSettings(settings),
}
const ui=new GardenUI(callbacks)
let settings=storage.loadSettings()
ui.setSettings(settings)
ui.setSave(!!storage.loadPreparation(),storage.loadBest())
const audio=new GardenAudio(settings)

let renderer:T.WebGLRenderer
let scene:T.Scene
let camera:T.OrthographicCamera
let world:ReturnType<typeof createWorld>
let entities:ReturnType<typeof createEntities>
let simulation:Simulation|null=null
let running=false
let isPaused=false
let speedFactor:1|2=1
let selectedSlot:SlotId|null=null
let selectedPlant:PlantType='needle'
let intro=true
let elapsed=0
let victoryProgress=0
let lastCoreAlert=0
let lastFrame=0
let accumulator=0
let pauseWorldTime=0
let dpr=1
let sceneReady=false
const raycaster=new T.Raycaster()
const pointer=new T.Vector2()
let pointerStart:{x:number;y:number;id:number}|null=null

function settingsQuality(){
  const memory=(navigator as Navigator&{deviceMemory?:number}).deviceMemory??4
  const high=settings.quality==='high'||(settings.quality==='auto'&&(navigator.hardwareConcurrency??4)>=6&&memory>=4)
  return {high,reducedMotion:settings.reducedMotion}
}
function createScene(){
  ui.setLoading('Cam kubbeler ışıkla doluyor…')
  const context=ui.canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'})
  if(!context)throw new Error('Bu tarayıcıda WebGL 2 kullanılamıyor. Güncel bir tarayıcıda donanım hızlandırmasını açıp yeniden dene.')
  renderer=new T.WebGLRenderer({canvas:ui.canvas,context,antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false})
  if(!renderer.capabilities.isWebGL2)throw new Error('Bu tarayıcıda WebGL 2 kapalı. Güncel bir tarayıcıda donanım hızlandırmasını açıp yeniden dene.')
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;renderer.setClearColor('#08111e',1)
  scene=new T.Scene();scene.fog=new T.FogExp2('#0b1421',.004)
  const hemi=new T.HemisphereLight('#c4e5df','#20272a',1.15);scene.add(hemi)
  const moon=new T.DirectionalLight('#d4e4e1',2.4);moon.position.set(-12,23,-7);scene.add(moon)
  const warm=new T.PointLight('#e7b875',150,30,1.7);warm.position.set(9,5,5);scene.add(warm)
  const cold=new T.PointLight('#7cced6',80,25,1.8);cold.position.set(7,4,12);scene.add(cold)
  camera=new T.OrthographicCamera(-15,15,15,-15,.1,180)
  camera.position.set(36,38,44);camera.lookAt(10,.45,8)
  world=createWorld(scene);entities=createEntities(scene)
  world.setMirror('A')
  const resize=()=>resizeRenderer()
  new ResizeObserver(resize).observe(ui.stage);window.addEventListener('resize',resize);resize()
  bindSceneInput()
}
function resizeRenderer(){
  if(!renderer||!camera)return
  const rect=ui.stage.getBoundingClientRect();if(rect.width<2||rect.height<2)return
  const aspect=rect.width/rect.height
  const viewHeight=Math.max(27,Math.min(43,27.6/Math.max(.62,aspect)))
  camera.left=-viewHeight*aspect/2;camera.right=viewHeight*aspect/2;camera.top=viewHeight/2;camera.bottom=-viewHeight/2;camera.updateProjectionMatrix()
  const quality=settingsQuality();dpr=Math.min(window.devicePixelRatio||1,quality.high?1.6:1.1)
  renderer.setPixelRatio(dpr);renderer.setSize(rect.width,rect.height,false)
}
function bindSceneInput(){
  ui.canvas.addEventListener('pointerdown',event=>{if(event.button!==0&&event.pointerType==='mouse')return;pointerStart={x:event.clientX,y:event.clientY,id:event.pointerId};ui.canvas.setPointerCapture(event.pointerId)})
  ui.canvas.addEventListener('pointerup',event=>{
    if(!pointerStart||event.pointerId!==pointerStart.id)return
    const distance=Math.hypot(event.clientX-pointerStart.x,event.clientY-pointerStart.y);pointerStart=null
    if(distance>9||!running)return
    const bounds=ui.canvas.getBoundingClientRect();pointer.set(((event.clientX-bounds.left)/bounds.width)*2-1,-((event.clientY-bounds.top)/bounds.height)*2+1)
    raycaster.setFromCamera(pointer,camera)
    const hit=raycaster.intersectObjects(world.hitMeshes,false)[0]?.object
    const slot=hit?.userData.slotId as SlotId|undefined
    if(slot)selectSlot(slot);else if(selectedSlot)selectSlot(null)
    audio.unlock()
  })
  ui.canvas.addEventListener('pointercancel',()=>{pointerStart=null})
}
function startNewGame(_confirmed:boolean){
  audio.unlock();storage.startNewGame();simulation=new Simulation();running=true;isPaused=false;speedFactor=1;ui.setSpeed(1);intro=true;victoryProgress=0;lastCoreAlert=0;selectedSlot=null;selectedPlant='needle';
  ui.setSave(false,storage.loadBest());ui.show('playing');ui.setSelection(null);world.setMirror('A');syncState();
}
function continueGame(){
  audio.unlock();const prep=storage.loadPreparation()??storage.startNewGame();simulation=new Simulation(prep);running=true;isPaused=false;speedFactor=1;ui.setSpeed(1);intro=false;selectedSlot=null;ui.show('playing');ui.setSelection(null);world.setMirror(prep.mirror);syncState();
}
function pauseGame(){if(!running||isPaused)return;pauseWorldTime=elapsed;isPaused=true;ui.show('pause')}
function resumeGame(){if(!running)return;isPaused=false;ui.show('playing');lastFrame=performance.now()}
function mainMenu(){
  if(simulation?.state.mode==='preparation')storage.savePreparation(simulation.snapshot())
  simulation=null;running=false;isPaused=false;selectedSlot=null;ui.setSelection(null);entities.sync(emptyState());world.setHighlight(null,false);ui.setSave(!!storage.loadPreparation(),storage.loadBest());ui.show('title')
}
function startWave(){
  if(!simulation||!running||isPaused||simulation.state.mode!=='preparation')return
  storage.savePreparation(simulation.snapshot())
  if(!simulation.startWave())return
  intro=false;accumulator=0;lastFrame=performance.now();audio.cue('wave');ui.notify(`Dalga ${simulation.state.wave} başladı.`);syncState()
}
function selectSlot(slot:SlotId|null){
  selectedSlot=slot
  const state=simulation?.state,plant=slot?state?.plants[slot]:null
  if(plant)selectedPlant=plant.type
  ui.setSelection(slot,selectedPlant)
  const range=plant?PLANTS[plant.type].levels[plant.level-1].range:slot?PLANTS[selectedPlant].levels[0].range:0
  entities.setPreview(slot,plant?null:state?.mode==='preparation'?selectedPlant:null,range)
  world.setHighlight(slot,intro&&state?.wave===1&&Object.keys(state.plants).length===0)
  if(slot)ui.canvas.focus({preventScroll:true})
}
function selectPlant(type:PlantType){selectedPlant=type;ui.setSelection(selectedSlot,type);selectSlot(selectedSlot)}
function plant(){
  if(!simulation||!selectedSlot)return
  if(simulation.plant(selectedSlot,selectedPlant)){saveCurrentPreparation();audio.cue(`plant-${selectedPlant}`);ui.notify(`${PLANTS[selectedPlant].name} ekildi.`);syncState()}
}
function upgrade(){if(!simulation||!selectedSlot)return;const plant=simulation.state.plants[selectedSlot];if(simulation.upgrade(selectedSlot)){saveCurrentPreparation();audio.cue('upgrade');ui.notify(`${PLANTS[plant!.type].name} geliştirildi.`);syncState()}}
function sell(){if(!simulation||!selectedSlot)return;if(simulation.sell(selectedSlot)){saveCurrentPreparation();audio.cue('sell');ui.notify('Bitki söküldü, tohumların iade edildi.');selectedPlant='needle';selectSlot(selectedSlot)}}
function setMirror(lane:Lane){
  if(!simulation||simulation.state.mode!=='preparation')return
  if(simulation.setMirror(lane)){world.setMirror(lane);audio.cue('mirror');saveCurrentPreparation();syncState()}
}
function changeSettings(next:Settings){
  settings={...next};storage.saveSettings(settings);audio.setSettings(settings)
  if(renderer){const before=dpr;resizeRenderer();if(before!==dpr)renderer.setPixelRatio(dpr)}
}
function saveCurrentPreparation(){if(simulation?.state.mode==='preparation'){const okay=storage.savePreparation(simulation.snapshot());ui.setStorageWarning(okay?'':'Bu tarayıcıda kayıt alanı kullanılamıyor; ilerleme bu sekmede kalır.');ui.setSave(true,storage.loadBest())}}
function emptyState():GardenState{return {mode:'preparation',wave:1,seeds:0,core:20,mirror:'A',plants:{},stats:{stopped:0,escaped:0},robots:[],pending:0,waveTime:0}}
function syncState(){
  const state=simulation?.state??emptyState();entities.sync(state);ui.update(state)
  if(running){const plant=selectedSlot?state.plants[selectedSlot]:null;entities.setPreview(selectedSlot,plant?null:state.mode==='preparation'?selectedPlant:null,plant?PLANTS[plant.type].levels[plant.level-1].range:selectedSlot?PLANTS[selectedPlant].levels[0].range:0);world.setHighlight(selectedSlot,intro&&state.wave===1&&Object.keys(state.plants).length===0)}
}
function processEvents(events:SimulationEvent[]){
  entities.consume(events)
  for(const event of events){
    if(event.type==='attack')audio.cue('hit')
    if(event.type==='escaped'){
      audio.cue('escape')
      const core=simulation?.state.core??20,now=performance.now()
      if(core<=5&&now-lastCoreAlert>5500){lastCoreAlert=now;ui.notify(`Çekirdek tehlikede · ${core} dayanıklılık kaldı.`)}
    }
    if(event.type==='phase'){audio.cue('phase');ui.notify('Hasatçı ikinci evreye geçti.')}
    if(event.type==='wave-completed'){
      if(simulation?.state.mode==='preparation'){saveCurrentPreparation();ui.notify(`Dalga tamamlandı · 25 tohum kazandın.`)}
      if(simulation?.state.mode==='won')storage.clearPreparation()
    }
    if(event.type==='won'){
      running=false;isPaused=false;const state=simulation!.state;storage.clearPreparation();storage.recordVictory({core:state.core,stopped:state.stats.stopped});const best=storage.loadBest();ui.setSave(false,best);ui.setResult(true,state);ui.show('victory');audio.cue('win')
    }
    if(event.type==='lost'){
      running=false;isPaused=false;storage.clearPreparation();const state=simulation!.state;ui.setSave(false,storage.loadBest());ui.setResult(false,state);ui.show('defeat');audio.cue('loss')
    }
  }
}
function frame(now:number){
  requestAnimationFrame(frame)
  const dt=Math.min(.08,Math.max(0,(now-lastFrame)/1000||0));lastFrame=now;elapsed+=dt
  if(running&&!isPaused&&simulation?.state.mode==='wave'){
    accumulator+=dt*speedFactor
    let steps=0
    while(accumulator>=STEP_SECONDS&&steps<24){simulation.step();processEvents(simulation.drainEvents());accumulator-=STEP_SECONDS;steps++}
    if(steps===24)accumulator=0
  }else if(simulation){processEvents(simulation.drainEvents())}
  const frozen=running&&isPaused
  const worldTime=frozen?pauseWorldTime:elapsed,worldDelta=frozen?0:dt
  const quality=settingsQuality()
  if(simulation){entities.sync(simulation.state);ui.update(simulation.state)}
  if(simulation?.state.mode==='won')victoryProgress=Math.min(1,victoryProgress+worldDelta*.20);else if(!simulation||simulation.state.mode==='preparation')victoryProgress=0
  entities.setVictory(victoryProgress)
  entities.render(quality.reducedMotion?0:worldDelta,worldTime,quality)
  world.update(worldDelta,worldTime,quality.high,quality.reducedMotion,simulation?.state.mode==='won')
  renderer.render(scene,camera)
}
function boot(){
  try{
    createScene();sceneReady=true;ui.show('title');ui.setStorageWarning(storage.persistent?'':'Bu tarayıcıda kayıt alanı kullanılamıyor; ilerleme bu sekmede kalır.')
    requestAnimationFrame(frame)
  }catch(error){
    console.error(error)
    ui.setError(error instanceof Error?error.message:'Sera sahnesi açılamadı. Tarayıcını yenileyip yeniden dene.')
  }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running&&simulation?.state.mode==='wave')pauseGame()})
window.addEventListener('pagehide',()=>{if(simulation?.state.mode==='preparation')storage.savePreparation(simulation.snapshot());entities?.dispose();world?.dispose();renderer?.dispose();audio.dispose();ui.dispose()})
boot()
