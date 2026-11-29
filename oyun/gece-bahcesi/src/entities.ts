import * as T from 'three'
import { buildBotany, createCore } from './botanical.ts'
import { CELL_SIZE, PLANTS, ROBOTS, SLOT_BY_ID, type PlantType, type SlotId } from './data.ts'
import type { GardenState, Robot, SimulationEvent } from './simulation.ts'

type Quality={high:boolean;reducedMotion:boolean}
const position=(cell:readonly [number,number])=>new T.Vector3(cell[0]*CELL_SIZE,.64,cell[1]*CELL_SIZE)

function addMesh(group:T.Group,geometry:T.BufferGeometry,material:T.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,rotation=0){
  const mesh=new T.Mesh(geometry,material);mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);mesh.rotation.y=rotation;group.add(mesh);return mesh
}

function makeRobotFactory(){
  const mats={
    armor:new T.MeshStandardMaterial({color:'#38424b',roughness:.48,metalness:.63}),
    edge:new T.MeshStandardMaterial({color:'#a3804e',roughness:.32,metalness:.72}),
    dark:new T.MeshStandardMaterial({color:'#171e26',roughness:.46,metalness:.51}),
    amber:new T.MeshStandardMaterial({color:'#f18d50',emissive:'#e56b32',emissiveIntensity:.18,roughness:.38}),
    cyan:new T.MeshStandardMaterial({color:'#66c8e2',emissive:'#40a4ce',emissiveIntensity:.22,roughness:.36}),
    shell:new T.MeshStandardMaterial({color:'#53616a',roughness:.32,metalness:.76}),
    leg:new T.MeshStandardMaterial({color:'#818078',roughness:.48,metalness:.58}),
    gold:new T.MeshStandardMaterial({color:'#d2b16e',metalness:.7,roughness:.33}),
  }
  const box=new T.BoxGeometry(1,1,1)
  const sphere=new T.IcosahedronGeometry(1,1)
  const cylinder=new T.CylinderGeometry(.5,.5,1,8)
  const cone=new T.ConeGeometry(.5,1,7)
  return{
    make(type:string){
      const group=new T.Group(),parts:T.Mesh[]=[]
      const piece=(geo:T.BufferGeometry,mat:T.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,ry=0)=>{
        const item=addMesh(group,geo,mat,x,y,z,sx,sy,sz,ry)
        item.userData.baseScale=item.scale.clone()
        parts.push(item)
        return item
      }
      if(type==='B'){
        piece(sphere,mats.dark,0,.32,0,.76,.48,.70)
        piece(sphere,mats.shell,0,.50,-.03,.57,.39,.59)
        piece(sphere,mats.amber,0,.49,.298,.18,.15,.07)
        for(let i=0;i<3;i++)for(const side of [-1,1]){
          const x=side*.28
          const leg=piece(cylinder,mats.leg,x,.18,(i-1)*.25,.075,.38,.075,side*.53)
          leg.rotation.z=side*.5
          piece(sphere,mats.dark,x+side*.12,.035,(i-1)*.25+side*.06,.13,.09,.12)
        }
        for(const side of [-1,1]){
          const feeler=piece(cylinder,mats.edge,side*.13,.79,-.16,.025,.3,.025,side*.34);feeler.rotation.z=side*.4
          piece(sphere,mats.amber,side*.23,.93,-.16,.08,.08,.08)
        }
      }else if(type==='K'){
        piece(box,mats.dark,0,.48,0,.45,.88,.42)
        piece(box,mats.amber,0,.66,.018,.49,.37,.47)
        piece(sphere,mats.cyan,0,.61,.26,.18,.16,.08)
        piece(cone,mats.edge,0,1.03,0,.2,.23,.2)
        for(const side of [-1,1]){
          piece(cylinder,mats.leg,side*.3,.12,.03,.10,.22,.12)
          piece(box,mats.edge,side*.30,.38,-.27,.13,.33,.13)
        }
      }else if(type==='Z'){
        piece(box,mats.dark,0,.49,0,1.02,.74,.83)
        piece(box,mats.shell,0,.62,-.02,.93,.56,.77)
        piece(box,mats.edge,0,.78,.02,.78,.12,.70)
        piece(sphere,mats.amber,0,.59,.43,.22,.15,.07)
        for(const side of [-1,1]){
          piece(box,mats.edge,side*.39,.49,.14,.18,.68,.80)
          piece(cylinder,mats.leg,side*.30,.10,-.02,.15,.19,.15)
        }
      }else{
        piece(box,mats.dark,0,.85,0,.69,1.12,.67)
        for(const side of [-1,1]){
          const shell=piece(box,mats.shell,side*.17,.91,-.04,.35,.73,.69)
          shell.userData.phaseSide=side;shell.userData.baseX=side*.17
        }
        piece(box,mats.edge,0,1.25,-.02,.60,.14,.55)
        piece(sphere,mats.amber,0,.93,.37,.24,.17,.075)
        for(const side of [-1,1]){
          const arm=piece(cylinder,mats.gold,side*.55,.87,0,.16,.82,.16,side*.10);arm.rotation.z=side*.17
          piece(box,mats.edge,side*.56,.43,.10,.27,.35,.26)
          piece(box,mats.dark,side*.48,.15,0,.25,.26,.28)
        }
        piece(sphere,mats.cyan,0,1.56,-.03,.17,.19,.17)
      }
      return{group,parts}
    },
    dispose(){box.dispose();sphere.dispose();cylinder.dispose();cone.dispose();Object.values(mats).forEach(material=>material.dispose())}
  }
}

export function createEntities(scene:T.Scene){
  const botany=buildBotany()
  const plantMaterial=new T.MeshStandardMaterial({color:'#ffffff',roughness:.65,flatShading:true})
  const glowMaterial=new T.MeshBasicMaterial({color:'#ffffff',toneMapped:false})
  const root=new T.Group();root.name='Sera canlıları';scene.add(root)
  const core=createCore(plantMaterial,glowMaterial);core.group.position.set(20,.19,10);root.add(core.group)
  const robots=makeRobotFactory()
  const robotGroups=new Map<number,{group:T.Group;parts:T.Mesh[];flash:number;data:Robot;targetYaw:number}>()
  const plants=new Map<SlotId,{group:T.Group;head:T.Group;glow:T.Mesh;base:T.Mesh;upgrade:T.Mesh;type:PlantType;level:number;attack:number}>()
  const effects:{object:T.Object3D;life:number;duration:number;update:(dt:number)=>void}[]=[]
  const ringMaterial=new T.MeshBasicMaterial({color:'#d3f0a4',transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false})
  const rangeRing=new T.Mesh(new T.RingGeometry(.96,1,64),ringMaterial);rangeRing.rotation.x=-Math.PI/2;rangeRing.position.y=.625;rangeRing.visible=false;root.add(rangeRing)
  const preview=new T.Group();root.add(preview)
  const previewMaterial=new T.MeshBasicMaterial({color:'#c5ffc8',transparent:true,opacity:.34,depthWrite:false})
  let victory=0
  let coreValue=1

  function placePlant(id:SlotId,type:PlantType,level:number){
    const art=botany[type],group=new T.Group(),position=Array.from(SLOT_BY_ID[id].cell)
    group.position.set(position[0]*2,.625,position[1]*2)
    const base=addMesh(group,art.base,plantMaterial,0,0,0,1,1,1)
    const headGroup=new T.Group();headGroup.position.y=art.lift;group.add(headGroup)
    const head=addMesh(headGroup,art.head,plantMaterial,0,0,0,1,1,1)
    const glow=addMesh(group,art.glow,glowMaterial,0,0,0,1,1,1)
    const upgrade=addMesh(group,art.upgrade,glowMaterial,0,0,0,1,1,1);upgrade.visible=level===2
    root.add(group);return{group,head:headGroup,glow,base,upgrade,type,level,attack:0}
  }
  function clearPreview(){
    preview.traverse(child=>{if(child instanceof T.Mesh)child.geometry.dispose()})
    preview.clear();preview.visible=false;rangeRing.visible=false
  }
  function setPreview(slot:SlotId|null,type:PlantType|null,range=0){
    clearPreview()
    if(!slot)return
    const [cx,cz]=SLOT_BY_ID[slot].cell,x=cx*2,z=cz*2
    rangeRing.position.set(x,.626,z);rangeRing.scale.setScalar(range||.01);rangeRing.visible=range>0
    if(type){
      const art=botany[type],ghost=new T.Group();ghost.position.set(x,.63,z)
      ghost.add(new T.Mesh(art.base.clone(),previewMaterial))
      const head=new T.Mesh(art.head.clone(),previewMaterial);head.position.y=art.lift;ghost.add(head)
      const glow=new T.Mesh(art.glow.clone(),previewMaterial);ghost.add(glow)
      preview.add(ghost);preview.visible=true
    }
  }
  function projectile(slot:SlotId,points:readonly {x:number;z:number}[],kind:string){
    const plant=plants.get(slot),start=new T.Vector3(plant?.group.position.x??0,plant?plant.group.position.y+botany[kind as PlantType].lift*.72+.12:1,plant?.group.position.z??0)
    for(const point of points){
      const mesh=new T.Mesh(new T.SphereGeometry(kind==='mushroom'?.18:.07,8,6),new T.MeshBasicMaterial({color:kind==='fern'?'#91e8e0':kind==='mushroom'?'#ffe0a0':'#ffd183',transparent:true,opacity:.95,depthWrite:false,blending:T.AdditiveBlending}))
      mesh.position.copy(start);root.add(mesh)
      let phase=0;const end=new T.Vector3(point.x,.92,point.z),travel=.18
      effects.push({object:mesh,life:travel,duration:travel,update(dt){phase+=dt;mesh.position.lerpVectors(start,end,Math.min(1,phase/travel));mesh.scale.setScalar(1+phase*1.8);(mesh.material as T.MeshBasicMaterial).opacity=Math.max(0,1-phase/travel)}})
    }
  }
  return{
    setPreview,
    sync(state:GardenState){
      for(const [slot,plant] of Object.entries(state.plants) as [SlotId,NonNullable<GardenState['plants'][SlotId]>][]){
        const existing=plants.get(slot)
        if(existing&&existing.type===plant.type){existing.level=plant.level;existing.upgrade.visible=plant.level===2;continue}
        if(existing){root.remove(existing.group);plants.delete(slot)}
        plants.set(slot,placePlant(slot,plant.type,plant.level))
      }
      for(const [slot,plant] of plants)if(!state.plants[slot]){root.remove(plant.group);plants.delete(slot)}
      const living=new Set(state.robots.map(robot=>robot.id))
      for(const robot of state.robots){
        let actor=robotGroups.get(robot.id)
        if(!actor){const model=robots.make(robot.type);root.add(model.group);actor={...model,flash:0,data:robot,targetYaw:robot.yaw};actor.group.rotation.y=robot.yaw;robotGroups.set(robot.id,actor)}
        actor.data=robot
        actor.targetYaw=robot.yaw
        actor.group.position.set(robot.x,.59,robot.z)
        actor.group.scale.setScalar(robot.phaseTwo?1.05:1)
        actor.flash=Math.max(0,actor.flash)
      }
      for(const [id,actor] of robotGroups)if(!living.has(id)){root.remove(actor.group);robotGroups.delete(id)}
      coreValue=state.core/20
      core.setStatus(coreValue,victory,0,state.waveTime,false)
    },
    consume(events:readonly SimulationEvent[]){
      for(const event of events){
        if(event.type==='attack'){
          projectile(event.slot,event.targets,event.plant)
          for(const hit of event.targets){const actor=robotGroups.get(hit.id);if(actor)actor.flash=.65}
          if(event.plant==='mushroom'&&event.targets[0]){
            const center=event.targets[0]
            const area=new T.Mesh(new T.RingGeometry(Math.max(.1,event.radius-.08),event.radius,40),new T.MeshBasicMaterial({color:'#ffe0a0',transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false}))
            area.rotation.x=-Math.PI/2;area.position.set(center.x,.74,center.z);root.add(area)
            effects.push({object:area,life:.54,duration:.54,update(dt){const age=(area.userData.age=(area.userData.age??0)+dt);(area.material as T.MeshBasicMaterial).opacity=Math.max(0,.7*(1-age/.54))}})
          }
        }
        if(event.type==='phase'){const actor=robotGroups.get(event.robot.id);if(actor)actor.flash=.8}
      }
    },
    render(dt:number,time:number,quality:Quality){
      for(const plant of plants.values()){
        plant.attack=Math.max(0,plant.attack-dt)
        plant.head.rotation.y=quality.reducedMotion?0:Math.sin(time*.62+plant.group.position.x)*.09
        plant.glow.visible=plant.attack>0||plant.level===2
        plant.glow.scale.setScalar(plant.attack>0?1.12:1)
      }
      for(const actor of robotGroups.values()){
        actor.group.position.y=.59+(quality.reducedMotion?0:Math.sin(time*4+actor.data.id)*.045)
        if(dt>0){const delta=T.MathUtils.euclideanModulo(actor.targetYaw-actor.group.rotation.y+Math.PI,Math.PI*2)-Math.PI;actor.group.rotation.y+=delta*Math.min(1,dt*9)}
        actor.flash=Math.max(0,actor.flash-dt)
        for(const part of actor.parts){
          const initial=part.userData.baseScale as T.Vector3|undefined;if(initial)part.scale.y=initial.y*(1+actor.flash*.12)
          const side=part.userData.phaseSide as number|undefined
          if(side){part.position.x=(part.userData.baseX as number)+side*(actor.data.phaseTwo?.12:0);part.rotation.z=side*(actor.data.phaseTwo?.18:0)}
        }
      }
      core.setStatus(coreValue,victory,dt,time,quality.reducedMotion)
      for(let i=effects.length-1;i>=0;i--){const effect=effects[i];effect.life-=dt;effect.update(dt);if(effect.life<=0){root.remove(effect.object);if(effect.object instanceof T.Mesh){effect.object.geometry.dispose();(effect.object.material as T.Material).dispose()}effects.splice(i,1)}}
    },
    setCore(value:number){coreValue=Math.max(0,Math.min(1,value))},
    setVictory(progress:number){victory=T.MathUtils.clamp(progress,0,1)},
    dispose(){
      for(const plant of plants.values())root.remove(plant.group)
      for(const actor of robotGroups.values())root.remove(actor.group)
      for(const effect of effects)root.remove(effect.object)
      core.dispose();robots.dispose()
      Object.values(botany).forEach(art=>{art.base.dispose();art.head.dispose();art.glow.dispose();art.upgrade.dispose()})
      plantMaterial.dispose();glowMaterial.dispose();previewMaterial.dispose();ringMaterial.dispose();rangeRing.geometry.dispose();root.removeFromParent()
    },
    slots:plants,
  }
}
