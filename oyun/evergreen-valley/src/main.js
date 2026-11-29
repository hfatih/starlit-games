import * as THREE from 'three'
import {createWorld} from './world.js'
import {createPlay} from './play.js'
import {createPanels} from './panels.js'
import {createAudio} from './audio.js'
import {createDialogs} from './dialogs.js'
import {createGame, advance, act, envFor, storyQuests} from './simulation.js'
import {readSave, writeSave, listSaves} from './saves.js'
import {icon} from './icons.js'

const $=selector=>document.querySelector(selector)
const canvas=$('#world-canvas'), hud=$('#hud'), title=$('#title-screen'), root=$('#panel-root')
const toolNames={hoe:'Çapa',seed:'Tohum kesesi',water:'Sulama kabı',harvest:'Orak',hand:'El'}
const currency=new Intl.NumberFormat('tr-TR',{maximumFractionDigits:0})
let slots=[],state=null,slot=0,phase='title',opening=false
let renderer,world,scene,camera,play,waypoint=null,saveElapsed=0,pendingSave=Promise.resolve()
let hudElapsed=0,simElapsed=0,clock=performance.now(),lastWeather='',storageWarning=false
const config={volume:.65,music:true,muted:false,quality:'medium',sensitivity:1,headBob:!matchMedia('(prefers-reduced-motion: reduce)').matches}
try{
  const v=JSON.parse(localStorage.getItem('starlit.evergreen.settings')||'{}')
  for(const k of ['music','muted','headBob'])if(typeof v[k]==='boolean')config[k]=v[k]
  if(Number.isFinite(v.volume))config.volume=Math.max(0,Math.min(1,v.volume))
  if(Number.isFinite(v.sensitivity))config.sensitivity=Math.max(.3,Math.min(3,v.sensitivity))
  if(['low','medium','high'].includes(v.quality))config.quality=v.quality
}catch{}
const audio=createAudio()
audio.configure(config)
function toast(message,success=true){
  if(!message)return
  const rack=$('#toasts'), node=document.createElement('div')
  node.className='toast'+(success?'':' bad');node.textContent=message
  while(rack.children.length>=2)rack.firstElementChild.remove()
  rack.append(node)
  setTimeout(()=>{node.classList.add('out');setTimeout(()=>node.remove(),260)},3600)
}
const dialogs=createDialogs({slots:()=>slots,config:()=>config,configure,read:readSave,resume,save:()=>save(true),toTitle,begin,panel:openPanel,current:()=>state,toast})
const panels=createPanels({root,getState:()=>state,onAction:action,onClose:resume,
  onTravel:point=>{waypoint=point;resume();toast(point.label+' haritada işaretlendi.')},
  onPlace:type=>{resume();play.beginPlacement(type)}})
function quality(){
  if(!renderer)return
  const dpr=config.quality==='low'?1:config.quality==='high'?1.85:1.3
  renderer.setPixelRatio(Math.min(dpr,window.devicePixelRatio||1))
  renderer.shadowMap.enabled=config.quality!=='low'
  resize()
}
function resize(){
  if(!renderer)return
  const w=Math.max(1,window.innerWidth),h=Math.max(1,window.innerHeight)
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
}
function configure(patch){
  Object.assign(config,patch)
  try{localStorage.setItem('starlit.evergreen.settings',JSON.stringify(config))}catch{}
  audio.configure(config);play?.setOptions(config);if('quality' in patch)quality()
  const b=$('#mute-title');b.innerHTML=icon(config.muted?'mute':'volume');b.title=b.ariaLabel=config.muted?'Sesi aç':'Sesi kapat';b.setAttribute('aria-pressed',String(config.muted))
}
function initWorld(){
  if(renderer&&play)return
  const eng=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
  try{
    renderer=eng;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.type=THREE.PCFSoftShadowMap
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06
    scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(67,1,.055,570)
    quality()
    world=createWorld(THREE,scene)
    play=createPlay({THREE,scene,camera,canvas,world,getState:()=>state,onAction:action,onPanel:openPanel,onPrompt:prompt,onSound:audio.effect,
      onActivity:(kind,arg)=>{if(kind==='pause'&&phase==='playing')pauseGame();if(kind==='tool')showTool(arg)}
    })
    play.setOptions(config)
  }catch(err){eng.dispose();renderer=null;throw err}
}
function showTool(id){
  $('#tool-name').textContent=toolNames[id]||''
  for(const b of document.querySelectorAll('#belt button')){const on=b.dataset.tool===id;b.classList.toggle('chosen',on);b.setAttribute('aria-pressed',String(on))}
}
function prompt(data){
  const el=$('#context');el.hidden=!data
  if(data){el.querySelector('kbd').textContent=data.key;el.querySelector('b').textContent=data.label;el.querySelector('small').textContent=data.detail||''}
}
function action(id,payload={}){
  if(!state)return {ok:false,message:'Önce bir çiftlik aç.'}
  const result=act(state,id,payload)
  if(id!=='visit'||!result.ok)toast(result.message,result.ok)
  if(result.ok){
    if(!['inspect','visit','talk','drive','exit'].includes(id))audio.effect(id)
    syncHud()
    if(id!=='inspect')save()
  }
  return result
}
function syncHud(){
  if(!state)return
  const e=envFor(state)
  $('#hud-day').textContent=e.season+' · '+e.dayOfSeason+'. gün'
  $('#hud-time').textContent=e.time+' · '+e.weather
  $('#hud-money').textContent=currency.format(state.money)+' ₺'
  const weather=(e.weatherId==='snow'?'snow':['rain','heavyRain','storm'].includes(e.weatherId)?'rain':['cloudy','fog','wind'].includes(e.weatherId)?'cloud':e.daylight<.13?'moon':'sun')
  if(lastWeather!==weather){$('#weather-icon').innerHTML=icon(weather);lastWeather=weather}
  const energy=Math.round(state.stamina)
  $('#stamina b').textContent=energy+'%'
  $('#stamina .energy-track span').style.width=energy+'%'
  const quest=storyQuests.find(o=>!state.story.includes(o.id))
  $('#hud-quest').textContent=quest?(state.stats[quest.stat]>=quest.goal?'Ödülünü günlükten al (J)':quest.description):'Pazardaki yeni siparişlere göz at.'
  const marker=$('#waypoint')
  marker.hidden=!waypoint
  if(waypoint){
    const dx=waypoint.x-state.player.x,dz=waypoint.z-state.player.z,d=Math.hypot(dx,dz)
    if(d<2.4){waypoint=null;marker.hidden=true}
    else{
      const target=Math.atan2(-dx,-dz)-state.player.yaw
      const a=Math.atan2(Math.sin(target),Math.cos(target))
      marker.querySelector('span').textContent=(a>.28?'◀  ':a<-.28?'▶  ':'◆  ')+waypoint.label+' · '+Math.round(d)+' m'
    }
  }
}
function save(manual=false){
  if(!state||!slot)return Promise.resolve(false)
  const id=slot,snapshot=structuredClone(state)
  const work=pendingSave.then(()=>writeSave(id,snapshot))
  pendingSave=work.catch(()=>{})
  return work.then(meta=>{
    slots=[...slots.filter(o=>o.slot!==id),meta].sort((a,b)=>b.updated-a.updated)
    storageWarning=false;if(manual)toast('Çiftlik '+id+'. yuvaya kaydedildi.');return true
  },err=>{if(manual||!storageWarning)toast(err.message||'Kayıt yazılamadı. Tarayıcı depolama alanını kontrol et.',false);storageWarning=true;return false})
}
function updateMenu(){
  const saved=slots.length>0
  $('#main-play span').textContent=saved?'Devam et':'Yeni oyun';$('#new-extra').hidden=!saved
}
async function newGame(){
  await ready
  const i=[1,2,3].find(i=>!slots.some(s=>s.slot===i))
  if(i)await begin(i,null,'new');else dialogs.slots('new')
}
async function begin(index,imported=null,mode='new'){
  if(opening)return
  opening=true
  $('#main-play').disabled=true
  try{
    await ready
    const data=mode==='load'?await readSave(index):imported||createGame()
    if(!data)throw Error('Bu kayıt yuvası boş.')
    state=data;slot=index
    initWorld()
    waypoint=null;hudElapsed=0;saveElapsed=0;simElapsed=0
    title.hidden=true;canvas.hidden=false
    syncHud();resize();world.update(0,state.player,envFor(state));resume()
    if(mode!=='load')await save()
    if(mode==='new')toast('WASD ile yürü. Olgun buğdaya yaklaş ve E ile hasat et.')
  }catch(err){
    console.error('Evergreen Valley',err)
    dialogs.hide();panels.close();state=null;slot=0;phase='title';title.hidden=false;hud.hidden=true;canvas.hidden=true;audio.suspend()
    const msg=/webgl|context/i.test(err.message)?'3B görüntü başlatılamadı. WebGL destekli bir masaüstü tarayıcısında donanım hızlandırmayı açıp yeniden dene.':err.message
    dialogs.error(msg)
  }finally{opening=false;$('#main-play').disabled=false}
}
function resume(){
  if(!state||!play)return
  phase='playing';dialogs.hide();panels.close();root.hidden=true
  canvas.hidden=false;hud.hidden=false;clock=performance.now()
  audio.unlock();syncHud();play.start()
}
function pauseGame(){
  if(phase!=='playing')return
  phase='pause';play.pause();audio.suspend();hud.hidden=true;save();dialogs.pause()
}
function openPanel(id,details){
  if(!state)return
  phase='panel';play.pause();audio.suspend();hud.hidden=true;dialogs.hide();root.hidden=false;panels.open(id,details)
}
async function toTitle(){
  if(!await save(true))return
  phase='title';play.pause();audio.suspend();panels.close();dialogs.hide();root.hidden=true;hud.hidden=true;canvas.hidden=true;title.hidden=false
  state=null;slot=0;waypoint=null;updateMenu();$('#main-play').focus()
}
function frame(now){
  requestAnimationFrame(frame)
  const dt=Math.min(Math.max(0,(now-clock)/1000),.2);clock=now
  if((phase!=='playing'&&phase!=='panel')||document.hidden)return
  simElapsed+=dt
  if(simElapsed>=.17){advance(state,simElapsed);simElapsed=0}
  saveElapsed+=dt
  if(saveElapsed>=5){saveElapsed=0;save()}
  if(phase==='panel'){
    hudElapsed+=dt
    if(hudElapsed>=2 && !['INPUT','SELECT'].includes(document.activeElement?.tagName)){
      hudElapsed=0;panels.refresh()
    }
    return
  }
  const env=envFor(state)
  play.update(dt);world.update(dt,state.player,env)
  audio.ambience(dt,env,{driving:!!state.driving,location:world.locations.find(l=>Math.hypot(l.x-state.player.x,l.z-state.player.z)<9)?.id||'farm'})
  renderer.render(scene,camera)
  hudElapsed+=dt
  if(hudElapsed>.3){
    hudElapsed=0;syncHud()
    if(state.notifications.length)toast(state.notifications.shift())
  }
}
const ready=listSaves().then(records=>{slots=records.sort((a,b)=>b.updated-a.updated);updateMenu()},()=>{toast('Tarayıcı kayıt alanına erişilemedi.',false)})
for(const i of document.querySelectorAll('[data-i]'))i.innerHTML=icon(i.dataset.i)
$('#belt').innerHTML=Object.keys(toolNames).map((id,i)=>'<button type="button" data-tool="'+id+'" title="'+toolNames[id]+' ('+(i+1)+')" aria-label="'+toolNames[id]+'"><small>'+(i+1)+'</small>'+icon(id)+'</button>').join('')
configure({})
$('#main-play').onclick=async()=>{await ready;if(slots.length)await begin(slots[0].slot,null,'load');else await newGame()}
$('#new-extra').onclick=newGame
$('#main-load').onclick=async()=>{await ready;dialogs.slots()}
$('#main-settings').onclick=()=>dialogs.settings()
$('#main-credits').onclick=()=>dialogs.credits()
$('#mute-title').onclick=()=>configure({muted:!config.muted})
$('#fullscreen-title').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('Tam ekran bu pencerede kullanılamıyor.',false)}}
$('#hud-pause').onclick=pauseGame
hud.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.dataset.menu)openPanel(b.dataset.menu)
  if(b.dataset.tool)play.selectTool(b.dataset.tool)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(dialogs.visible()){e.preventDefault();e.stopImmediatePropagation();dialogs.escape()}
    else if(phase==='panel'){e.preventDefault();e.stopImmediatePropagation();resume()}
  }else if(e.key==='Enter'&&phase==='title'&&!dialogs.visible()&&(document.activeElement===document.body||document.activeElement===canvas)){e.preventDefault();$('#main-play').click()}
},true)
window.addEventListener('resize',resize)
window.addEventListener('pagehide',()=>{if(state)save()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='playing')pauseGame()})
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(phase==='playing')pauseGame();toast('3B görüntü kesildi. İlerleme kaydediliyor.',false)})
canvas.addEventListener('webglcontextrestored',()=>toast('3B görüntü geri geldi. Oyuna dönebilirsin.'))
requestAnimationFrame(frame)
