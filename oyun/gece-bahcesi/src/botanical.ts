import * as T from 'three'
import { Form, type BotanicalArt, type V3 } from './entity-art.ts'
import type { PlantType } from './data.ts'

const turn = Math.PI * 2
const moss = '#126144'
const young = '#458a59'
const sap = '#b9e08d'

function needle(): BotanicalArt {
  const base = new Form(), head = new Form(), glow = new Form(), upgrade = new Form()
  const h = 1.36
  base.lathe(moss, 0, 0, 0, [[.26,0],[.23,.13],[.14,.34],[.103,.63],[.087,.92],[.116,1.19],[.14,h]])
  for (let i = 0; i < 7; i++) {
    const a = i * turn / 7 + .1
    const y = .15 + i * .12
    base.blade(i % 2 ? '#3f8560' : '#2e9b5b', [0,y,0], a, .48 + (i%2)*.09, .104, .28, .19)
    base.tube(young, [0,y+.008,0], [.39*Math.sin(a),y+.31,.39*Math.cos(a)], .015, .008, 5)
  }
  head.ball('#406d48', 0, 0, -.13, .31, .31, .38)
  head.tube('#ae612e', [0,0,-.04], [0,0,.16], .27, .18, 12)
  head.tube('#3d2b27', [0,0,.135], [0,0,.23], .135, .115, 12)
  for (let i = 0; i < 11; i++) {
    const a = i*turn/11
    const x = Math.sin(a), y = Math.cos(a)
    head.tube(i%2?'#e18448':'#be5036', [x*.235,y*.235,.06],[x*.43,y*.43,.31],.076,.045,5)
    glow.tube(i%3?'#ffa754':'#ffd58d', [x*.423,y*.423,.305],[x*.55,y*.55,.52],.045,0,5)
    head.tube('#7b7139', [x*.23,y*.23,-.02],[x*.35,y*.35,-.21],.06,0,5)
  }
  glow.gem('#fff2a8', 0,0,.231,.136,.136,.124)
  glow.ring('#ffaf73', 0,0,.196,.166,.013,false)
  upgrade.ball('#ffad54', 0,1.04,0,.198,.025,.198)
  upgrade.ring('#f0a761', 0,1.06,0,.23,.025)
  for (const offset of [-.28,.28]) upgrade.blade(sap,[0,.72,0],turn*offset,.53,.084,.44,.25)
  return {base:base.build(),head:head.build(),glow:glow.build(),upgrade:upgrade.build(),lift:h}
}

function fern(): BotanicalArt {
  const base = new Form(), head = new Form(), glow = new Form(), upgrade = new Form()
  const h = .57
  base.lathe('#245c5c',0,0,0,[[.28,0],[.19,.08],[.15,.26],[.09,.47],[.062,.60]])
  for (let i=0;i<8;i++) {
    const a=i*turn/8+.17*(i%2), sin=Math.sin(a), cos=Math.cos(a)
    const reach=i<6?.72:.53, apex=i<6?.58:.78, blend=i<6?.27:.15
    let last: V3 = [0,0,0]
    for(let j=1;j<=6;j++) {
      const f=j/6,r=f*reach,y=apex*Math.sin(f*Math.PI*.68)+f*blend
      const next: V3=[sin*r,y,cos*r]
      head.tube('#83cbb0',last,next,.017-j*.0015,.013-j*.001,5)
      for(const side of [-1,1]) {
        const size=.225*Math.sin(Math.PI*(f*.84+.13))*(1.05-f*.28)
        head.blade(j%2 ? '#258a86' : '#39ac9c',next,a+side*.85,size,.055*(1.1-f*.47),.06,.041)
        if(j%2===0) glow.gem('#8af3c0',next[0]+Math.sin(a+side*.85)*size*.78,y+.063,next[2]+Math.cos(a+side*.85)*size*.78,.022,.023,.022)
      }
      last=next
    }
  }
  for(let i=0;i<7;i++) {
    const a=i*turn/7
    const x=Math.sin(a)*.12, z=Math.cos(a)*.12
    glow.gem('#78f6cf',x,.11+i*.028,z,.043,.082,.042)
    upgrade.blade('#6899e4',[0,.47,0],a+.22,.48,.075,.22,.14)
    upgrade.gem('#a2fff0',x*3.9,.8,z*3.9,.045,.058,.045)
  }
  return {base:base.build(),head:head.build(),glow:glow.build(),upgrade:upgrade.build(),lift:h}
}

function mushroom(): BotanicalArt {
  const base = new Form(), head = new Form(), glow = new Form(), upgrade = new Form()
  const h = 1.14
  base.lathe('#9a7869',0,0,0,[[.37,0],[.28,.09],[.2,.21],[.15,.42],[.13,.76],[.18,1.08],[.25,1.15]])
  for(let i=0;i<6;i++) base.blade(i%2?'#735661':'#8d6864',[0,.13,0],i*turn/6,.55,.102,.045,.095)
  head.lathe('#e8c6a1',0,0,0,[[0,-.15],[.26,-.15],[.51,-.17],[.73,-.11],[.76,-.03],[.69,.07],[.57,.19],[.44,.30],[.22,.40],[.065,.435],[0,.44]],1,1,1,22)
  head.lathe('#c9937d',0,0,0,[[.38,.329],[.28,.386],[.16,.428],[.055,.441],[0,.442]],1,1,1,22)
  glow.ring('#ffd599',0,-.11,0,.655,.019)
  for(let i=0;i<22;i++) {
    const a=i*turn/22
    glow.tube(i%2?'#ffbd70':'#ffe4a0',[Math.sin(a)*.215,-.17,Math.cos(a)*.215],[Math.sin(a)*.632,-.155,Math.cos(a)*.632],.025,.011,5)
    head.ball(i%4?'#f1d9b8':'#f8e1b6',Math.sin(a)*.51,.235-i%3*.018,Math.cos(a)*.49,.043+i%3*.024,.04,.052)
  }
  for (const [x,y,z,r] of [[-.46,.39,.25,.32],[.42,.55,.29,.30],[.38,.41,-.38,.26]]) {
    upgrade.tube('#bb8c7e',[x*.64,.035,z*.68],[x,y,z],.063,.038,6)
    upgrade.lathe('#edc186',x,y,z,[[0,-.08],[r,-.035],[r,.021],[r*.7,.14],[r*.31,.2],[0,.225]])
    upgrade.ring('#ffe4a7',x,y-.044,z,r*.94,.014)
  }
  return {base:base.build(),head:head.build(),glow:glow.build(),upgrade:upgrade.build(),lift:h}
}

export function buildBotany(): Record<PlantType,BotanicalArt> {
  return {needle:needle(),fern:fern(),mushroom:mushroom()}
}

export function createCore(solid: T.Material, glow: T.Material) {
  const group = new T.Group()
  const platform = new Form()
  platform.lathe('#212b3d',0,0,0,[[0,.015],[1.12,.015],[1.17,.09],[1.115,.17],[1.04,.24],[1.034,.32],[.91,.38],[0,.38]],1,1,1,24)
  platform.ring('#be8e5f',0,.182,0,1.087,.036)
  platform.ring('#99735b',0,.365,0,.914,.037)
  platform.lathe('#5f5d5a',0,.36,0,[[.26,0],[.24,.19],[.115,.52],[.12,.79],[.20,.95]])
  const base = new T.Mesh(platform.build(),solid)
  group.add(base)
  for(let i=0;i<8;i++) {
    const angle=i*turn/8
    const socket = new Form()
    socket.blade('#206d55',[0,.51,0],angle,.61,.115,.15,.26)
    const stand = new T.Mesh(socket.build(),solid)
    group.add(stand)
  }
  const heartForm = new Form()
  heartForm.gem('#fff198',0,0,0,.17,.23,.17)
  heartForm.ring('#ffd080',0,-.055,0,.168,.019)
  const heart = new T.Mesh(heartForm.build(),glow)
  heart.position.y=1.42
  group.add(heart)
  const crown = new T.Group()
  crown.position.y=1.26
  group.add(crown)
  const pale = new Form()
  pale.blade('#ecae9a',[0,0,0],0,.69,.19,.13,.23)
  pale.blade('#fce9a7',[0,.013,0],0,.63,.051,.14,.243)
  const petal = pale.build()
  const purple = new Form()
  purple.blade('#ab5b89',[0,0,0],0,.88,.23,.12,.23)
  purple.blade('#edb7ba',[0,.012,0],0,.81,.095,.133,.244)
  const petalOuter = purple.build()
  const petals: T.Mesh[]=[]
  for(let i=0;i<14;i++) {
    const inner=i>=7
    const mesh = new T.Mesh(inner ? petal : petalOuter,solid)
    mesh.position.y = inner ? .076 : 0
    mesh.rotation.order='YXZ'
    mesh.rotation.y=(i+(inner?.49:0))*turn/7
    crown.add(mesh)
    petals.push(mesh)
  }
  const glassMaterial = new T.MeshStandardMaterial({color:'#a9e8e7',transparent:true,opacity:.13,roughness:.19,metalness:.1,depthWrite:false})
  const glass = new T.Mesh(new T.SphereGeometry(1,22,14,0,turn,0,Math.PI/2),glassMaterial)
  glass.scale.set(.921,1.85,.921)
  glass.position.y=.36
  glass.renderOrder=7
  group.add(glass)
  const rods = new Form()
  for(let j=0;j<6;j++) {
    const az = (j+.25)*turn/6, col = j%2 ? '#8da9ae' : '#bba17e'
    let last:V3=[Math.sin(az)*.924,.36,Math.cos(az)*.924]
    for(let i=1;i<=10;i++) {
      const angle=i*Math.PI/20
      const point: V3=[Math.sin(az)*.924*Math.cos(angle),.36+1.85*Math.sin(angle),Math.cos(az)*.924*Math.cos(angle)]
      rods.tube(col,last,point,.019,.019,5)
      last=point
    }
  }
  rods.gem('#d4ae74',0,2.23,0,.073,.17,.073)
  const glassFrame=new T.Mesh(rods.build(),solid)
  group.add(glassFrame)
  let openness=.47
  let health=1
  let victory=0
  let hit=0
  const heartMat = glow.clone() as T.MeshBasicMaterial
  heart.material=heartMat
  return {
    group,
    setStatus(core: number, anim: number, dt: number, time: number, reduced: boolean) {
      if(core < health) hit=1
      health=core
      victory=anim
      hit=Math.max(0,hit-dt*3.9)
      const spread = core===0 ? .04 : Math.min(1,.09+core*.41+victory*.6)
      openness = reduced || dt===0 ? spread : T.MathUtils.damp(openness, spread, 3.7, dt)
      for(let i=0;i<petals.length;i++) {
        const wiggle = reduced ? 0 : Math.sin(time*1.7+i)*.027
        petals[i].rotation.x = -1.43 + 1.49*openness + wiggle
      }
      heart.rotation.y = reduced ? .34 : time*.93
      heart.scale.setScalar(core ? 1 + (reduced ? 0:Math.sin(time*3.1)*.1) + victory*.44 : .58)
      heartMat.color.setRGB(.23+core*.77+victory*.23+(reduced?0:hit*.38), .17+core*.83+victory*.16, .22+core*.78)
    },
    dispose() {
      const buffers = new Set<T.BufferGeometry>()
      group.traverse(object => { if(object instanceof T.Mesh) buffers.add(object.geometry) })
      for(const buffer of buffers) buffer.dispose()
      glassMaterial.dispose()
      heartMat.dispose()
    },
  }
}
