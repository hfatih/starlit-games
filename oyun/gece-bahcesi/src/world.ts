import * as T from 'three'
import { Architecture, brass, canvasArt, plaque, seeded } from './architecture.ts'
import { createAtmosphere, makeWinChannels } from './world-atmosphere.ts'
import { PATHS, SLOTS, worldPoint, type Lane, type SlotId } from './data.ts'

export function createWorld(scene: T.Scene) {
  const root = new T.Group()
  root.name = 'Gece serası'
  scene.add(root)
  const art = new Architecture()
  const random = seeded(82541)
  const colors = ['#6d7975','#7c7c70','#697772','#847d6b','#646f71']
  for (let z=0;z<9;z++) for(let x=0;x<11;x++) {
    art.add('box','matte','#172536',x*2,-.38,z*2,1.98,.72,1.98)
    art.add('block','matte',colors[Math.floor(random()*colors.length)],x*2,.04,z*2,1.94,.12,1.94,0,(random()-.5)*.015)
    art.add('box','matte','#43575a',x*2,-.025,z*2,1.96,.035,1.96)
  }
  art.add('box','metal','#b48c55',10,.16,-.9,22.1,.15,.14)
  art.add('box','metal','#b48c55',10,.16,16.9,22.1,.15,.14)
  art.add('box','metal','#b48c55',-.9,.16,8,.15,.15,17.9)
  art.add('box','metal','#b48c55',20.9,.16,8,.15,.15,17.9)
  const nodes=new Set<string>()
  for(const path of Object.values(PATHS)) for(let i=0;i<path.length;i++){
    const [x,z]=path[i];nodes.add(x+','+z)
    if(i<path.length-1){
      const [nx,nz]=path[i+1],count=Math.max(Math.abs(nx-x),Math.abs(nz-z))
      for(let j=1;j<count;j++)nodes.add((x+(nx-x)*j/count)+','+(z+(nz-z)*j/count))
    }
  }
  for(const node of nodes){
    const [cx,cz]=node.split(',').map(Number),x=cx*2,z=cz*2
    art.add('box','metal','#756c59',x,.14,z,1.68,.14,1.68)
    art.add('box','wet','#c9c1aa',x,.23,z,1.46,.10,1.46)
    art.add('box','light','#e8d9bb',x,.286,z,1.30,.018,1.30)
  }
  const glass=new T.MeshPhysicalMaterial({color:'#8fbdc0',roughness:.2,metalness:.14,transparent:true,opacity:.11,depthWrite:false,side:T.DoubleSide})
  const paneGeometry=new T.PlaneGeometry(1,1)
  for(const x of [-.68,4.4,10,15.6,20.68]){
    art.add('round','metal','#a58653',x,2.25,16.85,.16,4.2,.16)
    art.add('round','metal','#c4a061',x,4.38,16.85,.23,.18,.23)
  }
  for(const [x0,x1] of [[-.65,4.2],[4.3,9.9],[10.1,15.7],[15.8,20.65]]){
    const pane=new T.Mesh(paneGeometry,glass)
    pane.position.set((x0+x1)/2,2.35,16.8);pane.scale.set(x1-x0,3.85,1);root.add(pane)
  }
  for(const x of [-.67,20.67]){
    for(const z of [-.4,4,8.4,12.7,16.8]) art.add('round','metal','#a58653',x,2.2,z,.16,4.1,.16)
    const pane=new T.Mesh(paneGeometry,glass)
    pane.position.set(x,2.35,8.2);pane.scale.set(1,3.8,17.2);pane.rotation.y=Math.PI/2;root.add(pane)
  }
  art.add('box','metal','#775e42',10,4.47,16.82,21.8,.14,.16)
  for(const z of [-.2,4,8.4,12.8]) art.strut('metal','#a58653',new T.Vector3(-.67,4.2,z),new T.Vector3(20.67,4.2,z),.09)
  const hits:T.Mesh[]=[]
  const rings=new Map<SlotId,T.Mesh>()
  const ringGeo=new T.RingGeometry(.76,.82,48)
  const ringMat=new T.MeshBasicMaterial({color:'#a7edb5',transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide})
  for(const slot of SLOTS){
    const [x,z]=worldPoint(slot.cell)
    art.add('box','metal','#9b7b50',x,.34,z,1.72,.17,1.72)
    art.add('box','matte','#443e34',x,.44,z,1.48,.10,1.48)
    art.add('box','matte','#283b36',x,.52,z,1.34,.08,1.34)
    for(const [dx,dz] of [[-.58,-.58],[.58,-.58],[-.58,.58],[.58,.58]]) art.add('round','metal','#c09b60',x+dx,.58,z+dz,.055,.07,.055)
    const soil=new T.Mesh(new T.BoxGeometry(1.30,.065,1.30),new T.MeshStandardMaterial({color:'#4b4437',roughness:1}))
    soil.position.set(x,.594,z);soil.userData.slotId=slot.id;soil.userData.cell=slot.cell;root.add(soil);hits.push(soil)
    const ring=new T.Mesh(ringGeo,ringMat)
    ring.rotation.x=-Math.PI/2;ring.position.set(x,.64,z);ring.visible=false;root.add(ring);rings.set(slot.id,ring)
  }
  const marker=canvasArt(128,128,ctx=>{
    ctx.fillStyle='#121d2a';ctx.beginPath();ctx.arc(64,64,59,0,Math.PI*2);ctx.fill()
    ctx.strokeStyle='#b6eaa2';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(64,99);ctx.bezierCurveTo(22,62,48,31,98,27);ctx.bezierCurveTo(98,68,86,96,64,99);ctx.stroke()
  })
  const sign=plaque(marker,1.2,1.2);sign.position.set(0,.9,1.3);sign.rotation.x=-.45;root.add(sign)
  const drop=canvasArt(128,128,ctx=>{
    ctx.fillStyle='#121d2a';ctx.beginPath();ctx.arc(64,64,59,0,Math.PI*2);ctx.fill()
    ctx.strokeStyle='#90dfeb';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(64,26);ctx.bezierCurveTo(80,51,99,69,98,84);ctx.bezierCurveTo(96,117,32,117,30,84);ctx.bezierCurveTo(29,69,48,51,64,26);ctx.stroke()
  })
  const signB=plaque(drop,1.2,1.2);signB.position.set(0,.9,11.3);signB.rotation.x=-.45;root.add(signB)
  const atmosphere=createAtmosphere(root,art)
  const channels=makeWinChannels([[1,0,2],[5,0,2],[9,0,2],[15,0,4],[19,0,6],[17,0,9],[13,0,11],[9,0,15],[3,0,17],[20,0,11]])
  root.add(channels)
  let winProgress=0
  art.finish(root,true)
  return {
    hitMeshes:hits,
    setMirror(lane:Lane){atmosphere.changeLane(lane)},
    setHighlight(selected:SlotId|null,intro:boolean){
      for(const [id,ring] of rings){
        const first=intro&&(id==='Y2'||id==='Y7')
        ring.visible=id===selected||first
        ;(ring.material as T.MeshBasicMaterial).color.set(id===selected?'#eff2a7':'#79d9e5')
      }
    },
    setPhase(_phase:'menu'|'preparation'|'active'|'won'|'lost'){},
    update(dt:number,time:number,high:boolean,reduced:boolean,won:boolean){
      atmosphere.update(dt,time,high,reduced,won)
      if(reduced)winProgress=won?1:0
      else if(won)winProgress=Math.min(1,winProgress+dt*.10)
      else winProgress=0
      if(channels.material instanceof T.ShaderMaterial)channels.material.uniforms.progress.value=winProgress
    },
    dispose(){
      atmosphere.dispose();art.dispose();glass.dispose();paneGeometry.dispose();marker.dispose();drop.dispose();ringGeo.dispose();ringMat.dispose()
      for(const mesh of hits){mesh.geometry.dispose();(mesh.material as T.Material).dispose()}
      root.traverse(item=>{if(item instanceof T.Mesh)item.geometry.dispose()})
      root.removeFromParent()
    },
  }
}
