import {catalog, npcPosition} from './simulation.js'
import {farmArt} from './farm-art.js'

const tools = ['hoe','seed','water','harvest','hand']
const plotActions = {hoe:['till','Toprağı sür'],seed:['plant','Tohum ek'],water:['water','Sula'],harvest:['harvest','Hasat et']}
const locationVerbs = {home:'Eve gir',market:'Pazarı aç',workshop:'Atölyeyi kullan',pen:'Ağılı incele',water:'Balık tut',mine:'Madene git',forest:'Ormanı araştır',village:'Köy meydanını incele'}
const inside = (a,min,max)=>Math.max(min, Math.min(max,a))
const angleGap = (a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))
const growthBand = n=>n>=1?5:n>=.72?4:n>=.4?3:n>=.22?2:1

export function createPlay({THREE:T,scene,camera,canvas,world,getState,onAction,onPanel,onPrompt,onSound,onActivity}) {
  const art=farmArt(T), activeKeys=new Set(), root=new T.Group()
  scene.add(root)
  if(!camera.parent)scene.add(camera)
  const dynamic=new Map(), cropMeshes=new Map(), toolModels=new Map()
  const hand=new T.Group()
  camera.add(hand)
  const markerMaterial = new T.LineBasicMaterial({color:0xf8e0a0,transparent:true,opacity:.76,depthWrite:false})
  const markerPoints=[]
  for(const sx of [-1,1])for(const sz of [-1,1]){
    markerPoints.push(sx*1.03,0,sz*1.3,sx*1.3,0,sz*1.3,sx*1.3,0,sz*1.3,sx*1.3,0,sz*1.03)
  }
  const markerGeometry=new T.BufferGeometry()
  markerGeometry.setAttribute('position',new T.Float32BufferAttribute(markerPoints,3))
  const marker=new T.LineSegments(markerGeometry,markerMaterial)
  marker.visible=false
  root.add(marker)
  const ghostMat=new T.MeshBasicMaterial({color:0xbcd6a1,transparent:true,opacity:.4,depthWrite:false})
  // Pool the little bursts of soil, grain and water. The plot is updated by the simulation.
  const particleCount=30,particleXYZ=new Float32Array(particleCount*3),particleRGB=new Float32Array(particleCount*3)
  const particleGeometry=new T.BufferGeometry(),particleVelocity=new Float32Array(particleCount*3)
  particleGeometry.setAttribute('position',new T.BufferAttribute(particleXYZ,3).setUsage(T.DynamicDrawUsage))
  particleGeometry.setAttribute('color',new T.BufferAttribute(particleRGB,3).setUsage(T.DynamicDrawUsage))
  const particleMat=new T.PointsMaterial({size:.069,vertexColors:true,transparent:true,depthWrite:false})
  const particles=new T.Points(particleGeometry,particleMat);particles.visible=false;particles.frustumCulled=false;root.add(particles)
  let particleLife=0
  function burst(action,plot,player,crop){
    const watering=action==='water', colour={water:'#99cadd',till:'#9c7654',plant:'#ceaa65',fertilize:'#a78d61',weed:'#869b56',harvest:crop?.color||'#e9c76a'}[action]
    if(!colour)return
    const tint=new T.Color(colour),baseY=height(plot.x,plot.z)+.14
    const noseX=player.x-Math.sin(player.yaw)*.78+.24*Math.cos(player.yaw),noseZ=player.z-Math.cos(player.yaw)*.78-.24*Math.sin(player.yaw)
    for(let i=0;i<particleCount;i++){
      const k=i*3,a=i*2.39996,rad=.18+.65*(i%7)/7
      const x=plot.x+Math.cos(a)*rad,z=plot.z+Math.sin(a)*rad
      particleXYZ[k]=watering?noseX+Math.sin(a)*.05:x
      particleXYZ[k+1]=watering?height(player.x,player.z)+1.18-i*.009:baseY
      particleXYZ[k+2]=watering?noseZ+Math.cos(a)*.05:z
      particleVelocity[k]=watering?(x-noseX)*2.17:Math.cos(a)*(.43+rad)
      particleVelocity[k+1]=watering?.36+(i%6)*.05:1.3+(i%8)*.15
      particleVelocity[k+2]=watering?(z-noseZ)*2.17:Math.sin(a)*(.43+rad)
      for(let j=0;j<3;j++)particleRGB[k+j]=[tint.r,tint.g,tint.b][j]*(.72+i%4*.09)
    }
    particleGeometry.attributes.color.needsUpdate=true;particleGeometry.attributes.position.needsUpdate=true
    particleLife=.56;particles.visible=true
  }
  function stepBurst(dt){
    if(particleLife<=0)return
    particleLife-=dt;particles.visible=particleLife>0;particleMat.opacity=Math.min(1,Math.max(0,particleLife*6))
    for(let i=0;i<particleCount*3;i+=3){
      particleVelocity[i+1]-=dt*8.8
      for(let j=0;j<3;j++)particleXYZ[i+j]+=particleVelocity[i+j]*dt
    }
    particleGeometry.attributes.position.needsUpdate=true
  }
  let active=false,locked=false,drag=null,viewTime=0,stride=0,lift=0,liftSpeed=0,eyeHeight=1.65
  let target=null,lastPrompt='',swing=0,stepAfter=0,chosen='',placement=null,speed=0,wasDriving=false,engineAfter=0
  let previousState=null,nextSync=0,lookYaw=0,lookPitch=0,restoringLock=false
  const listeners=[], ray=new T.Vector3(), goal=new T.Vector3()
  const notify=(kind,arg)=>onActivity?.(kind,arg)
  const sound=kind=>onSound?.(kind)
  const act=(kind,p={})=>onAction?.(kind,p)||{ok:false}
  const vehicleOf=s=>s.vehicles?.find(v=>v.id===s.driving)
  const fieldVehicle=v=>Boolean(v&&catalog.vehicles?.[v.type]?.attachment)
  const height=(x,z)=>world.heightAt(x,z)
  function listen(el,name,fn,options) {
    el.addEventListener(name,fn,options)
    listeners.push(()=>el.removeEventListener(name,fn,options))
  }
  function safePrompt(prompt) {
    const key=prompt?prompt.key+'|'+prompt.label+'|'+prompt.detail:''
    if(key!==lastPrompt){lastPrompt=key;onPrompt?.(prompt)}
  }
  function selectTool(id) {
    if(typeof id==='number') id=tools[id-1]
    if(!tools.includes(id))return
    const s=getState()
    if(s)s.selectedTool=id
    if(chosen===id)return
    chosen=id
    if(!toolModels.has(id)) {
      const model=art.held(id)
      toolModels.set(id,model);hand.add(model)
    }
    for(const [key,model] of toolModels)model.visible=key===id
    notify('tool',id)
  }
  function newObject(key,make,rootNode=root) {
    const object=make()
    rootNode.add(object)
    const record={object,tag:null}
    dynamic.set(key,record)
    return record
  }
  function removeObject(object) {
    if(!object)return
    object.removeFromParent();art.disposeObject(object)
  }
  function resetObjects() {
    for(const record of dynamic.values()) removeObject(record.object)
    for(const entry of cropMeshes.values()) {
      removeObject(entry.soil);removeObject(entry.plant)
    }
    dynamic.clear();cropMeshes.clear()
  }
  function syncPlots(s) {
    const seen=new Set()
    for(const plot of s.plots) {
      seen.add(plot.id)
      let record=cropMeshes.get(plot.id)
      if(!record){record={};cropMeshes.set(plot.id,record)}
      const soilKey=[plot.tilled||!!plot.crop,plot.moisture>46,plot.weeds>.08].join('/')
      const plantKey=plot.crop?plot.crop+'/'+growthBand(plot.growth):''
      const y=height(plot.x,plot.z)
      if(record.soilKey!==soilKey){
        removeObject(record.soil);record.soil=art.field(plot);record.soil.position.set(plot.x,y,plot.z)
        root.add(record.soil);record.soilKey=soilKey
      }
      if(record.plantKey!==plantKey){
        removeObject(record.plant);record.plant=null
        if(plot.crop) {
          const growth=plot.growth>=1?1:plot.growth
          record.plant=art.plants({...plot,growth},catalog.crops[plot.crop])
          record.plant.position.set(plot.x,y,plot.z);root.add(record.plant)
        }
        record.plantKey=plantKey
      }
    }
    for(const [id,p] of cropMeshes)if(!seen.has(id)){removeObject(p.soil);removeObject(p.plant);cropMeshes.delete(id)}
  }
  function syncObjects(s,force=false) {
    if(previousState!==s){
      resetObjects();previousState=s;force=true;speed=0;wasDriving=false;selectTool(s.selectedTool||'hand');clearPlacement()
    }
    if(viewTime<nextSync&&!force)return
    nextSync=viewTime+.21
    syncPlots(s)
    const keep=new Set()
    function record(id,make){keep.add(id);return dynamic.get(id)||newObject(id,make)}
    for(const a of s.animals){
      const id='a'+a.id,index=String(a.id).split('').reduce((v,c)=>v+c.charCodeAt(0),0)
      const v=record(id,()=>art.animal(a.species,index));v.data=a;v.phase=index*1.73
      if(a.product>0){
        const eggs=record('product'+a.id,()=>art.produce(a.species))
        eggs.object.position.set(a.x+.37,height(a.x+.37,a.z+.24),a.z+.24)
      }
    }
    for(const [i,npc] of Object.values(catalog.npcs).entries()){
      const v=record('n'+npc.id,()=>art.person(i));v.data=npc;v.phase=i
    }
    for(const v of s.vehicles){
      const r=record('v'+v.id,()=>art.vehicle(v.type))
      r.object.position.set(v.x,height(v.x,v.z),v.z);r.object.rotation.y=v.yaw||0
      if(r.tag!==v.attachment){
        removeObject(r.attachment);r.attachment=null;r.tag=v.attachment
        if(v.attachment){
          r.attachment=art.implement(v.attachment);r.object.add(r.attachment)
        }
      }
    }
    for(const b of s.buildings){
      if(b.type==='field')continue
      const r=record('b'+b.id,()=>art.building(b.type))
      r.object.position.set(b.x,height(b.x,b.z),b.z);r.object.rotation.y=b.yaw||0
    }
    for(const [id,v] of dynamic)if(!keep.has(id)){removeObject(v.object);dynamic.delete(id)}
  }
  function animateActors(s,dt){
    for(const a of s.animals){
      const r=dynamic.get('a'+a.id);if(!r)continue
      const moving=a.species!=='bee'&&a.health>0
      const phase=viewTime*.24+r.phase
      const x=a.x+(moving?.76*Math.sin(phase):0),z=a.z+(moving?.50*Math.sin(phase*.71):0)
      const heading=Math.atan2(-.76*Math.cos(phase),-.355*Math.cos(phase*.71))
      r.object.position.set(x,height(x,z)+(moving?.018*Math.abs(Math.sin(phase*8)):0),z)
      if(moving)r.object.rotation.y+=angleGap(heading,r.object.rotation.y)*Math.min(1,dt*3)
      r.object.rotation.x=moving?.035*Math.sin(phase*2):0
    }
    for(const npc of Object.values(catalog.npcs)) {
      const r=dynamic.get('n'+npc.id);if(!r)continue
      const pos=npcPosition(s,npc.id)
      if(!pos)continue
      const old=r.object.position, delta=Math.hypot(old.x-pos.x,old.z-pos.z)
      const heading=delta>.002&&delta<.7?Math.atan2(old.x-pos.x,old.z-pos.z):r.phase*1.4+Math.sin(viewTime*.14+r.phase)*.18
      old.set(pos.x,height(pos.x,pos.z)+(delta>.002&&delta<.7?.035*Math.abs(Math.sin(viewTime*6+r.phase)):0),pos.z)
      r.object.rotation.y+=angleGap(heading,r.object.rotation.y)*Math.min(1,4*dt)
    }
  }
  function clearPlacement(){
    if(placement){removeObject(placement.ghost);placement=null}
  }
  function beginPlacement(type){
    if(!catalog.buildings[type])return false
    clearPlacement()
    let ghost
    if(type==='field'){
      ghost=new T.Mesh(new T.BoxGeometry(5.7,.07,5.7),ghostMat)
    }else{
      ghost=art.building(type);ghost.material=ghostMat
    }
    ghost.castShadow=false;ghost.receiveShadow=false
    root.add(ghost);placement={type,ghost,x:0,z:0,yaw:0,valid:false}
    return true
  }
  function solidAt(x,z,r,s,ignoreVehicle=false){
    if(world.blocked(x,z,r))return true
    for(const b of s.buildings) {
      if(b.type==='field')continue
      const rad=b.type==='irrigation'?.35:1.4
      if(Math.abs(b.x-x)<rad+r&&Math.abs(b.z-z)<rad+r)return true
    }
    if(!ignoreVehicle)for(const v of s.vehicles){
      const dx=x-v.x,dz=z-v.z,cos=Math.cos(v.yaw||0),sin=Math.sin(v.yaw||0)
      if(Math.abs(dx*cos-dz*sin)<.72+r&&Math.abs(dx*sin+dz*cos)<1.27+r)return true
    }
    return false
  }
  function updatePlacement(s){
    if(!placement)return
    const p=placement, a=s.player
    p.x=Math.round(a.x-5*Math.sin(a.yaw));p.z=Math.round(a.z-5*Math.cos(a.yaw))
    const r=p.type==='field'?2.9:p.type==='irrigation'?.55:1.58
    p.valid=!solidAt(p.x,p.z,r,s)&&s.plots.every(t=>Math.max(Math.abs(t.x-p.x),Math.abs(t.z-p.z))>r+.8)
    p.ghost.position.set(p.x,height(p.x,p.z)+.04,p.z);p.ghost.rotation.y=p.yaw
    ghostMat.color.set(p.valid?0xaee095:0xe27e5d)
    safePrompt({key:'E',label:catalog.buildings[p.type].name+(p.valid?' yerleştir':' · Buraya kurulamaz'),detail:'R döndür · X vazgeç'})
  }
  function plotInteraction(p,s) {
    const crop=p.crop&&catalog.crops[p.crop]
    let [action,label]=plotActions[chosen]||[]
    if(chosen==='hoe'&&p.weeds>.08){action='weed';label='Otları temizle'}
    if(chosen==='hand') {
      if(crop&&p.growth>=1){action='harvest';label='Hasat et'}
      else if(p.weeds>.08){action='weed';label='Otları temizle'}
      else {action='inspect';label='Toprağı incele'}
    }
    if(action==='plant')label=(catalog.crops[s.selectedSeed]?.name||'Tohum')+' ek'
    const detail=crop?crop.name+' · '+(p.growth>=1?'Hasada hazır':'Büyüme %'+Math.floor(p.growth*100)):(p.tilled?'Sürülmüş parsel':'Boş parsel')
    return {action,label,detail}
  }
  function findTarget(s){
    const player=s.player
    const candidates=[]
    camera.getWorldDirection(ray)
    function add(kind,item,x,y,z,max,radius,bias=0) {
      goal.set(x-camera.position.x,y-camera.position.y,z-camera.position.z)
      const length=goal.length(), horizontal=Math.hypot(x-player.x,z-player.z)
      if(horizontal>max||length<.0001)return
      const along=goal.dot(ray)
      if(along<-.02)return
      const miss=Math.sqrt(Math.max(0,length*length-along*along))
      if(miss>radius+Math.max(0,along)*.12)return
      candidates.push({kind,item,x,z,score:miss/(.45+radius)+horizontal*.065+bias})
    }
    for(const p of s.plots)add('plot',p,p.x,height(p.x,p.z)+(p.crop?.31:.1),p.z,4.65,1.5)
    for(const a of s.animals){
      const o=dynamic.get('a'+a.id)?.object
      if(o)add('animal',a,o.position.x,o.position.y+.55,o.position.z,3.8,.9,-.10)
    }
    for(const npc of Object.values(catalog.npcs)){
      const o=dynamic.get('n'+npc.id)?.object
      if(o)add('npc',npc,o.position.x,o.position.y+1.19,o.position.z,3.65,.85,-.07)
    }
    for(const v of s.vehicles)add('vehicle',v,v.x,height(v.x,v.z)+1.04,v.z,4,1.52,-.08)
    for(const loc of world.locations)add('location',loc,loc.x,height(loc.x,loc.z)+1,loc.z,4,1.4,.12)
    for(const b of s.buildings){
      if(b.type!=='field')add('building',b,b.x,height(b.x,b.z)+1.15,b.z,4.8,1.45)
    }
    candidates.sort((a,b)=>a.score-b.score)
    return candidates[0]||null
  }
  function targetPrompt(s){
    marker.visible=false
    if(placement){updatePlacement(s);return}
    if(s.driving){safePrompt({key:'E',label:'Araçtan in',detail:fieldVehicle(vehicleOf(s))?'W/S sür · A/D yön ver · Boşluk tarlayı işle':'W/S sür · A/D yön ver'});return}
    target=findTarget(s)
    if(!target){safePrompt(null);return}
    const {kind,item}=target
    let label='',detail=''
    switch(kind){
      case 'plot': {
        const a=plotInteraction(item,s);label=a.label;detail=a.detail+(s.inventory.fertilizer?' · F gübrele':'')
        marker.position.set(item.x,height(item.x,item.z)+.11,item.z);marker.visible=true
        break
      }
      case 'vehicle':label=(catalog.vehicles?.[item.type]?.name||'Traktör')+' · Araca bin';detail='Yakıt %'+Math.floor(item.fuel)+' · Durum %'+Math.floor(item.condition);break
      case 'npc':label=item.name+' ile konuş';detail=item.role;break
      case 'animal': {
        label=item.product>0?'Ürünü topla':'Hayvanla ilgilen'
        detail=catalog.animals[item.species]?.name||'Hayvan';break
      }
      case 'building':label=catalog.buildings[item.type]?.name||'Bina';detail='Tesisi aç';break
      case 'location':label=locationVerbs[item.id]||item.label;detail=item.label;break
    }
    safePrompt({key:'E',label,detail})
  }
  function enterOrLeave(s){
    if(s.driving){
      const v=vehicleOf(s)
      const res=act('exit')
      if(res.ok&&v){
        for(const [dx,dz] of [[1.8,0],[-1.8,0],[0,2.1],[0,-2.1],[2,2],[-2,-2]]){
          const x=v.x+dx,z=v.z+dz
          if(!solidAt(x,z,.32,s)){s.player.x=x;s.player.z=z;break}
        }
        s.player.yaw=v.yaw||0;s.player.pitch=-.08;speed=0;sound('exit');setView()
      }
    }else if(target?.kind==='vehicle'){
      if(act('drive',{id:target.item.id}).ok){speed=0;sound('enter');setView()}
    }
  }
  function interact(key='E'){
    if(!active)return
    const s=getState()
    if(s.driving){
      if(key==='E')enterOrLeave(s)
      else {const v=vehicleOf(s);if(fieldVehicle(v))act('tractorWork',{x:v.x,z:v.z})}
      return
    }
    if(placement){
      updatePlacement(s)
      if(!placement.valid)return
      const {type,x,z,yaw}=placement
      if(act('build',{id:type,x,z,yaw}).ok)clearPlacement()
      syncObjects(s,true)
      return
    }
    target=findTarget(s)
    swing=1
    if(!target){sound('tool');return}
    const {kind,item}=target
    if(kind==='vehicle'){enterOrLeave(s);return}
    if(kind==='npc'){act('talk',{id:item.id});return}
    if(kind==='animal'){
      if(item.product>0)act('collect',{id:item.id})
      else onPanel?.('pen',{id:item.id})
    }
    if(kind==='location'){
      if(!s.discovered.includes(item.id))act('visit',{id:item.id})
      onPanel?.(item.id)
    }
    if(kind==='building'){
      const page=({barn:'pen',coop:'pen',warehouse:'inventory',greenhouse:'farm',irrigation:'farm',fishpond:'workshop'})[item.type]||'workshop'
      onPanel?.(page,{id:item.id})
    }
    if(kind==='plot'){
      const action=plotInteraction(item,s).action,crop=catalog.crops[item.crop]
      if(act(action,{id:item.id}).ok)burst(action,item,s.player,crop)
    }
    syncObjects(s,true);targetPrompt(s)
  }
  const options={sensitivity:1,invertY:false,headBob:true}
  function setOptions(values={}){
    if(Number.isFinite(values.sensitivity))options.sensitivity=inside(values.sensitivity,.12,4)
    if(typeof values.invertY==='boolean')options.invertY=values.invertY
    if(typeof values.headBob==='boolean')options.headBob=values.headBob
  }
  function look(dx,dy) {
    if(!active)return
    const s=getState()
    const turn=.0022*options.sensitivity
    if(s.driving){
      lookYaw=inside(lookYaw-dx*turn,-2.7,2.7)
      lookPitch=inside(lookPitch-dy*turn*(options.invertY?-1:1),-.45,.52)
    }else{
      s.player.yaw-=dx*turn
      s.player.pitch=inside(s.player.pitch-dy*turn*(options.invertY?-1:1),-1.34,1.25)
    }
  }
  function positionCamera(s) {
    const p=s.player
    const v=vehicleOf(s)
    if(v) {
      if(!wasDriving){lookYaw=0;lookPitch=0;wasDriving=true}
      const yaw=(v.yaw||0)+lookYaw,y=height(v.x,v.z)
      let back=5.6
      while(back>1.35&&world.blocked(v.x+Math.sin(yaw)*back,v.z+Math.cos(yaw)*back,.14))back-=.4
      camera.position.set(v.x+Math.sin(yaw)*back,y+3.02+lookPitch*1.7,v.z+Math.cos(yaw)*back)
      camera.position.y=Math.max(camera.position.y,height(camera.position.x,camera.position.z)+.5)
      camera.lookAt(v.x,y+1.15+lookPitch,v.z)
      hand.visible=false
    }else {
      wasDriving=false
      const bob=options.headBob&&stepAfter>0?.027*Math.sin(stride*2):0
      camera.position.set(p.x,height(p.x,p.z)+eyeHeight+lift+bob,p.z)
      camera.rotation.set(p.pitch||0,p.yaw||0,0,'YXZ')
      hand.visible=active
      // Position the tools in view space so that the slot remains visible over varying FOVs.
      const depth=.65,halfHeight=Math.tan(camera.fov*Math.PI/360)*depth
      hand.position.set(Math.min(.54,halfHeight*camera.aspect*.62),-halfHeight*.74,-depth)
      const animation=Math.sin(swing*Math.PI)
      hand.position.y+=bob*.75+animation*.05
      hand.rotation.set(-.12-animation*.88,.11+animation*.16,-.13+animation*.1)
      hand.scale.setScalar(inside(halfHeight/.43,.78,1.25))
    }
    camera.updateMatrixWorld()
  }
  function setView(pose) {
    const s=getState()
    if(!s)return
    if(pose)for(const k of ['x','z','yaw','pitch'])if(Number.isFinite(pose[k]))s.player[k]=pose[k]
    positionCamera(s)
  }
  function slide(actor,dx,dz,r,s,ignoreVehicle){
    if(!solidAt(actor.x+dx,actor.z,r,s,ignoreVehicle))actor.x+=dx
    if(!solidAt(actor.x,actor.z+dz,r,s,ignoreVehicle))actor.z+=dz
  }
  const pressed=(...codes)=>codes.some(k=>activeKeys.has(k))
  function move(s,dt){
    const p=s.player
    const forward=Number(pressed('KeyW','KeyZ'))-Number(pressed('KeyS'))
    const strafe=Number(pressed('KeyD'))-Number(pressed('KeyA','KeyQ'))
    const turn=Number(pressed('ArrowLeft'))-Number(pressed('ArrowRight'))
    const tilt=Number(pressed('ArrowUp'))-Number(pressed('ArrowDown'))
    const v=vehicleOf(s)
    if(v) {
      const maxSpeed=v.speed||catalog.vehicles?.[v.type]?.speed||({pickup:10,truck:8,forklift:3.7,heavyTractor:6.5,harvester:4.8})[v.type]||6.4
      let desired=forward>0?maxSpeed:forward<0?-maxSpeed*.52:0
      if(v.fuel<=0||v.condition<=0)desired=0
      speed+=inside(desired-speed,-dt*5,dt*4)
      if(Math.abs(speed)>.05){
        v.yaw=(v.yaw||0)+(-strafe+turn)*Math.sign(speed)*Math.min(1.45,Math.abs(speed)*.55)*dt
        const oldX=v.x,oldZ=v.z
        slide(v,-Math.sin(v.yaw)*speed*dt,-Math.cos(v.yaw)*speed*dt,.92,s,true)
        const driveDist=Math.hypot(oldX-v.x,oldZ-v.z)
        if(driveDist<.0002)speed*=.64
        v.fuel=Math.max(0,v.fuel-driveDist*.028);v.condition=Math.max(0,v.condition-driveDist*.002)
        const model=dynamic.get('v'+v.id)?.object
        if(model){
          model.position.set(v.x,height(v.x,v.z),v.z);model.rotation.y=v.yaw
          for(const wheel of model.userData.wheels)wheel.rotation.x-=Math.sign(speed)*driveDist/.52
        }
        engineAfter-=dt
        if(engineAfter<=0){sound('tractor');engineAfter=1.1}
      }
      p.x=v.x;p.z=v.z;p.yaw=v.yaw||0
      lookPitch=inside(lookPitch+tilt*dt*.7,-.45,.52)
      return
    }
    p.yaw=(p.yaw||0)+turn*dt*1.65
    p.pitch=inside((p.pitch||0)+tilt*dt*1.25,-1.34,1.25)
    const crouch=pressed('ControlLeft','ControlRight','KeyC')
    const sprint=!crouch&&pressed('ShiftLeft','ShiftRight')&&(s.stamina??100)>1
    eyeHeight+=((crouch?1.08:1.65)-eyeHeight)*Math.min(1,dt*11)
    if(lift>0||liftSpeed>0){
      liftSpeed-=dt*13.7
      lift+=liftSpeed*dt
      if(lift<=0){lift=0;liftSpeed=0;sound('land')}
    }
    if(!forward&&!strafe){stepAfter=0;return}
    const mag=Math.hypot(forward,strafe),vstep=dt*(crouch?1.65:sprint?5.8:3.45)/mag
    const angle=p.yaw,oldX=p.x,oldZ=p.z
    slide(p,(strafe*Math.cos(angle)-forward*Math.sin(angle))*vstep,(-strafe*Math.sin(angle)-forward*Math.cos(angle))*vstep,.30,s,false)
    const dist=Math.hypot(p.x-oldX,p.z-oldZ)
    if(dist<.002)return
    if(sprint)s.stamina=Math.max(0,(s.stamina??100)-dt)
    stride+=dist*1.57;stepAfter-=dist
    if(!lift&&stepAfter<=0){
      sound(sprint?'run':'step');stepAfter=sprint?1.65:1.42
    }
  }
  function update(seconds) {
    const s=getState();if(!s?.player)return
    const dt=inside(seconds,0,.10)
    viewTime+=dt;stepBurst(dt)
    syncObjects(s)
    if(chosen!==s.selectedTool)selectTool(s.selectedTool||'hand')
    animateActors(s,dt)
    if(active)move(s,dt)
    swing=Math.max(0,swing-2.6*dt)
    positionCamera(s)
    if(active)targetPrompt(s)
  }
  function requestLook() {
    if(document.pointerLockElement===canvas||!canvas.requestPointerLock)return
    try{
      const result=canvas.requestPointerLock()
      result?.catch(()=>{})
    }catch{}
  }
  function start(){
    active=true;drag=null;activeKeys.clear()
    const s=getState()
    if(s){syncObjects(s,true);selectTool(s.selectedTool||'hand');setView();targetPrompt(s)}
    canvas.focus({preventScroll:true})
    requestLook()
  }
  function pause(){
    active=false;drag=null;activeKeys.clear();safePrompt(null)
    marker.visible=false;hand.visible=false
    if(document.pointerLockElement===canvas){
      restoringLock=true;document.exitPointerLock()
    }
  }
  function keyDown(e){
    if(!active||e.isComposing||e.metaKey||e.altKey)return
    const code=e.code
    if(['ArrowUp','ArrowRight','ArrowLeft','ArrowDown','Space','Tab','ControlLeft','ControlRight','KeyW','KeyA','KeyS','KeyD'].includes(code))e.preventDefault()
    activeKeys.add(code)
    if(e.repeat)return
    const s=getState()
    if(/^Digit[1-5]$/.test(code)){selectTool(tools[Number(code.slice(-1))-1]);return}
    if(code==='KeyE'){interact();return}
    if(code==='KeyF'&&!s.driving&&!placement){
      const aimed=findTarget(s)
      if(aimed?.kind==='plot'){
        swing=1
        if(act('fertilize',{id:aimed.item.id}).ok)burst('fertilize',aimed.item,s.player)
        syncObjects(s,true)
      }
      return
    }
    if(code==='Space'){
      if(s.driving)interact('work')
      else if(!lift&&!liftSpeed){liftSpeed=5.35;sound('jump')}
      return
    }
    if(placement){
      if(code==='KeyR')placement.yaw+=Math.PI/2
      if(code==='KeyX')clearPlacement()
    }
    const page=({KeyI:'inventory',Tab:'inventory',KeyM:'map',KeyJ:'journal',KeyB:'construction'})[code]
    if(page){e.preventDefault();onPanel?.(page);return}
    if(code==='Escape'&&!locked){if(placement)clearPlacement();else notify('pause')}
  }
  listen(document,'keydown',keyDown)
  listen(document,'keyup',e=>activeKeys.delete(e.code))
  listen(document,'pointerlockchange',()=>{
    const entered=document.pointerLockElement===canvas
    if(!entered&&locked&&!restoringLock&&active)notify('pause')
    restoringLock=false;locked=entered
  })
  listen(window,'blur',()=>{activeKeys.clear();drag=null})
  listen(document,'visibilitychange',()=>{if(document.hidden){activeKeys.clear();drag=null}})
  listen(canvas,'contextmenu',e=>e.preventDefault())
  listen(canvas,'pointerdown',e=>{
    if(!active||e.button>2)return
    e.preventDefault()
    if(locked){if(e.button===0)interact('click');return}
    drag={x:e.clientX,y:e.clientY,distance:0,id:e.pointerId,button:e.button}
    try{canvas.setPointerCapture(e.pointerId)}catch{}
  })
  listen(document,'pointermove',e=>{
    if(!active)return
    if(locked){look(e.movementX||0,e.movementY||0);return}
    if(!drag||e.pointerId!==drag.id)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    drag.x=e.clientX;drag.y=e.clientY;drag.distance+=Math.abs(dx)+Math.abs(dy);look(dx,dy)
  })
  listen(canvas,'pointerup',e=>{
    if(!active||locked||!drag||drag.id!==e.pointerId)return
    const click=drag.button===0&&drag.distance<7;drag=null
    if(click)interact('click')
  })
  listen(canvas,'pointercancel',()=>{drag=null})
  listen(canvas,'wheel',e=>{
    if(!active||getState().driving)return
    e.preventDefault()
    selectTool(tools[(Math.max(0,tools.indexOf(chosen))+(e.deltaY>0?1:-1)+5)%5])
  },{passive:false})
  function dispose(){
    pause();for(const off of listeners)off()
    clearPlacement();resetObjects()
    for(const model of toolModels.values())removeObject(model)
    camera.remove(hand);scene.remove(root);markerGeometry.dispose();markerMaterial.dispose();ghostMat.dispose();particleGeometry.dispose();particleMat.dispose();art.dispose()
  }
  return {start,pause,setView,update,selectTool,beginPlacement,setOptions,dispose}
}
