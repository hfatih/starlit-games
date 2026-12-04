import * as T from 'three'
import { coast } from './coast.ts'
import { Scenery, generator, grass, instancedGrass, instancedStone, metal, stone, wood } from './scenery.ts'

export interface Obstacle {
  minX: number
  maxX: number
  minY: number
  maxY: number
  minZ: number
  maxZ: number
  gate?: 'wind' | 'bell'
}

export const checkpoints = {
  dock: [-14, 0.65, -28],
  terrace: [-6, 2.8, 1],
  cistern: [0, 2.8, 19.5],
  courtyard: [0, 2.8, 44.6],
  lighthouse: [0, 3.15, 61.5],
} as const

export const titleView = { eye: [-29.7, 14.6, -40], target: [4.4, 6, 30] } as const
export const finalView = { eye: [14.5, 12.5, 44.5], target: [0, 10.4, 62] } as const

const path = [
  [-14,-24,.65,2.02],[-14,-20,.88,2.13],[-12,-14,1.35,2.3],[-12,-9,2.05,2.05],[-8,-4,2.8,2.15],[-7,-1,2.8,2.04],
] as const
const stoneColors = ['#7e8477','#8c8d7b','#929381','#777e71','#a29b86','#898b7f']
const wallColors = ['#626e71','#718075','#73807b','#596b70','#85908a','#697476']
const timberColors = ['#735548','#684e42','#8c6b53','#937057','#856951','#78594b']
const grassColors = ['#829271','#a0a172','#657658','#6b836a','#a69560','#97a37e']
const shellWalls = ['#d3c6a5','#d5c6ac','#d6c9ac','#c5b99b','#cfc1a5','#d7cdb5']
const towerZ = 63.5
const inRect = (x: number, z: number, loX: number, hiX: number, loZ: number, hiZ: number) => x >= loX && x <= hiX && z >= loZ && z <= hiZ

function terrainHeight(x: number, z: number, bridgeReady: boolean): number | undefined {
  if (inRect(x,z,-17.15,-10.85,-33,-23.98)) return .65
  for (let i = 1; i < path.length; i++) {
    const [ax, az, ay, aw] = path[i - 1]
    const [bx, bz, by, bw] = path[i]
    if (z < az || z > bz) continue
    const t = (z - az) / (bz - az)
    if (Math.abs(x - T.MathUtils.lerp(ax, bx, t)) <= T.MathUtils.lerp(aw, bw, t)) return T.MathUtils.lerp(ay, by, t)
  }
  if (inRect(x,z,-9,8,-2,13) || inRect(x,z,-14,-8,7,11) || inRect(x,z,-2.05,2.05,13,20) || inRect(x,z,-9,9,19,34)) return 2.8
  if (bridgeReady && inRect(x,z,-1.8,1.8,34,43)) return 2.8
  if (inRect(x,z,-3.3,3.3,56.35,59.65)) return z >= 58.55 ? 3.15 : z >= 57.5 ? 3.04 : 2.92
  if (inRect(x,z,-8,8,43,58)) return 2.8
  if (inRect(x,z,-1.56,1.56,59.3,60.2) || x*x + (z-towerZ)**2 <= 4.18**2) return 3.15
  return undefined
}

export function createWorld(scene: T.Scene) {
  const landscape = new T.Group()
  landscape.name = 'Fırtına Burnu'
  scene.add(landscape)
  const builder = new Scenery(landscape)
  const sea = coast(scene,builder)
  const random = generator(821819)
  const pick = (palette: string[]) => palette[Math.floor(random() * palette.length)]
  const all: Obstacle[] = []
  const solid = (minX: number,maxX: number,minY: number,maxY: number,minZ: number,maxZ: number,gate?: Obstacle['gate']) => all.push({ minX,maxX,minY,maxY,minZ,maxZ,gate })
  const prop = (x: number, y: number, z: number, xRadius: number, zRadius: number, height: number) => solid(x - xRadius, x + xRadius, y, y + height, z - zRadius, z + zRadius)
  const point = (x:number,y:number,z:number) => new T.Vector3(x,y,z)
  const horizontal = (mat: T.Material, tint: string, y: number, left: number, right: number, south: number, north: number) =>
    builder.faces(mat,tint,[left,y,south,left,y,north,right,y,north,left,y,south,right,y,north,right,y,south])

  function lowWall(x: number,z: number,length: number,base: number,height: number,vertical: boolean, width = .42) {
    const n = Math.max(1,Math.round(length/.91))
    const thickness = vertical ? [width,length] : [length,width]
    builder.box(stone,'#546365',x,base+height*.38,z,thickness[0],height*.76,thickness[1])
    for (let i = 0; i < n; i++) {
      const offset=(i+.5)*length/n-length*.5
      const t=height*.16+(random()-.5)*.05
      builder.box(stone,pick(wallColors),x+(vertical?0:offset),base+height*.82,z+(vertical?offset:0),vertical?width*1.11:length/n-.04,t,vertical?length/n-.04:width*1.11,0,(random()-.5)*.06,(random()-.5)*.045)
      builder.box(stone,pick(wallColors),x+(vertical?0:offset),base+height*.46,z+(vertical?offset:0),vertical?width*1.04:length/n-.037,height*.30,vertical?length/n-.037:width*1.04,0,(random()-.5)*.05)
    }
    solid(x-thickness[0]/2,x+thickness[0]/2,base,base+height,z-thickness[1]/2,z+thickness[1]/2)
  }

  function rail(x: number, z: number, length: number, height: number, base: number, vertical: boolean, colliding = true) {
    const n = Math.ceil(length/1.52)
    for(let i=0;i<=n;i++) {
      const offset=i*length/n-length*.5
      const xx=x+(vertical?0:offset), zz=z+(vertical?offset:0)
      builder.box(wood,pick(timberColors),xx,base+height*.47,zz,.15,height*1.06,.16,0,(random()-.5)*.15,(random()-.5)*.08)
      builder.box(wood,'#a68c6d',xx,base+height*1.01,zz,.20,.075,.21,0,(random()-.5)*.2)
      if(i<n) builder.beam(wood,'#9a7c64',point(xx,base+height*.29,zz),point(xx+(vertical?0:length/n),base+height*.53,zz+(vertical?length/n:0)),.07)
    }
    builder.box(wood,'#a28a70',x,base+height*.77,z,vertical?.15:length,.16,vertical?length:.15)
    builder.box(wood,'#6c544c',x,base+height*.38,z,vertical?.09:length,.084,vertical?length:.09)
    if(colliding) solid(x-(vertical?.12:length*.5),x+(vertical?.12:length*.5),base,base+height,z-(vertical?length*.5:.12),z+(vertical?length*.5:.12))
  }

  function platform(x: number,z: number,w: number,d: number,y: number,tint: string,tileRatio = .6) {
    builder.box(stone,'#616d67',x,y-.415,z,w-.025,.70,d-.027)
    horizontal(stone,tint,y-.043,x-w/2,x+w/2,z-d/2,z+d/2)
    const columns = Math.ceil(w/.93), rows = Math.ceil(d/.88)
    for(let i=0;i<columns;i++) for(let j=0;j<rows;j++) {
      if(random()>tileRatio) continue
      const rw=w/columns, rd=d/rows
      const xx=x-w/2+(i+.5)*rw+(random()-.5)*.13
      const zz=z-d/2+(j+.5)*rd+(random()-.5)*.12
      builder.box(stone,pick(stoneColors),xx,y-.055,zz,rw*(.78+random()*.16),.12,rd*(.76+random()*.20),0,(random()-.5)*.19, .02*(random()-.5))
    }
  }

  function bareStones(x: number,z: number,w: number,d: number,height: number,number: number) {
    const sides = ['#435661','#52636a','#617066','#677168','#495e66','#5a6c72']
    for(let i=0;i<number;i++) {
      const theta=random()*Math.PI*2
      const y=-.2+random()*.34
      const sx=(.62+random()*.46)*w*Math.cos(theta)
      const sz=(.62+random()*.46)*d*Math.sin(theta)
      const rh=(.36+random()*.60)*height
      builder.rock(pick(sides),x+sx,y+rh*.10,z+sz,w*(.18+random()*.28),rh,d*(.22+random()*.18),theta)
    }
  }

  const grassGeometry = new T.BufferGeometry()
  grassGeometry.setAttribute('position',new T.Float32BufferAttribute([-.07,0,0,.065,0,0,.15,1.00,.03,-.06,0,.015,.15,1.00,.03,.065,0,0],3))
  grassGeometry.computeVertexNormals()
  function grassPatch(x: number,y: number,z: number,r: number,amount: number) {
    for(let i=0;i<amount;i++) {
      const xx=x+(random()-.5)*r
      const zz=z+(random()-.5)*r
      const h=.1+random()*.46
      builder.instance(instancedGrass,grassGeometry,pick(grassColors),xx,y,zz,.44+random()*.62,h,1,(random()-.2)*.17,(random()-.5)*2,.05+random()*.21)
    }
  }
  function boundary(clusters: [number,number,number,number,number][]) {
    for(const [x,y,z,w,d] of clusters) {
      builder.rock('#566858',x,y-.88,z,w,1.1,d,random())
      for(let i=0;i<5;i++) {
        builder.rock(pick(wallColors),x+(random()-.5)*w*1.5,y-.83,z+(random()-.5)*d*1.5,w*(.28+random()*.3),.6+random()*.56,d*(.19+random()*.32),random()*6)
      }
      for(let i=0;i<4;i++) grassPatch(x+(random()-.5)*w,y-.15,z+(random()-.5)*d,1.45,18)
    }
  }

  builder.rock('#4b5e5e', -15,-2.95,-12,8.4,3.55,12.4,.23,.03,.04)
  builder.rock('#555f58', -10,-2.02,-6,7.7,3.26,8,-.32,.03,.04)
  builder.rock('#516364', -.9,-2.09,6.7,14.1,4.55,13.9,.09,.03,.04)
  builder.rock('#566962', -1,-2.09,25.7,12.35,4.55,10.1,.09,.03,.04)
  builder.rock('#4c5c63', .4,-2.09,53.3,11.5,4.55,13.2,.06,.03,.04)
  builder.rock('#546564', 1,-1.58,63.9,8.4,4.25,10.2,.17,.03,.04)
  bareStones(-14,-12,6,10,1.02,22)
  bareStones(-1,7,11,12,2,35)
  bareStones(0,26,11,9,2.22,31)
  bareStones(0,54,10,12,2.22,35)

  // The dock's mismatched boards, crossed bracing and a moored fishing skiff.
  for(let i=0;i<36;i++) {
    const z=-32.88+i*.25
    builder.box(wood,pick(timberColors),-14,.54,z,6.25+(random()-.5)*.1,.18,.222,0,(random()-.5)*.014)
    for(const x of [-16.82,-11.18]) builder.cylinder(metal,'#76675d',x,.642,z,.026,.026,.011,5)
  }
  for(const x of [-16.96,-11.04]) for(const z of [-32.6,-30.3,-28,-25.6,-24.17]) {
    builder.cylinder(wood,'#695448',x,-.3,z,.14,.19,2.5,6,(random()-.5)*.05)
    builder.box(metal,'#6e695d',x,.58,z,.34,.08,.34)
    builder.beam(wood,'#624f45',point(x,-.75,z),point(x,.48,z+1.23),.12)
  }
  rail(-17.0,-27.45,4.35,.84,.65,true)
  rail(-11.0,-30.15,2.7,.82,.65,true)
  for(const x of [-16.87,-11.13]) {
    builder.box(wood,'#977d60',x,.715,-32.69,.45,.13,.36)
    builder.cylinder(metal,'#756655',x,.79,-32.69,.055,.062,.12,7)
  }
  for(const z of [-28.35,-25.8]) {
    const ring=new T.TorusGeometry(.093,.024,4,14)
    builder.part(metal,ring,'#7a5241',-16.91,.78,z,1,1,1,0,Math.PI*.5)
    ring.dispose()
  }
  for(let turn=0;turn<3;turn++) {
    const rope = new T.TorusGeometry(.23-turn*.052,.022,5,22)
    builder.part(wood,rope,'#b49165',-16.09,.68+turn*.015,-31.02,1.24,1,1,Math.PI*.5,0,-.32)
    rope.dispose()
  }
  const boatPoints=[[-.92,-1.77],[.61,-1.72],[1.20,-.18],[.68,1.51],[0,2.17],[-.72,1.39],[-1.14,-.28]]
  const boatShape = new T.Shape(boatPoints.map(([x,z])=>new T.Vector2(x,z)))
  const boatBed = new T.ShapeGeometry(boatShape)
  builder.part(wood,boatBed,'#605147',-18.85,-.045,-30.58,.72,.83,1,-Math.PI/2,0,.13)
  boatBed.dispose()
  for(let i=0;i<boatPoints.length;i++) {
    const [ax,az]=boatPoints[i], [bx,bz]=boatPoints[(i+1)%boatPoints.length]
    const a=point(-18.85+ax*.82,.31,-30.58+az*.9)
    const b=point(-18.85+bx*.82,.31,-30.58+bz*.9)
    builder.beam(wood,'#77614a',a,b,.12,.09)
    builder.beam(wood,'#475f60',a.clone().add(point(0,-.18,0)),b.clone().add(point(0,-.18,0)),.10,.20)
  }
  builder.box(wood,'#a88c69',-18.82,.17,-30.5,1.66,.11,.32,0,.03)
  builder.beam(wood,'#b9a072',point(-17.06,.88,-30.3),point(-18.22,.30,-29.20),.025)

  // Each trail ribbon uses the same interpolated elevation as the player.
  for(let i=1;i<path.length;i++) {
    const [ax,az,ay,aw]=path[i-1], [bx,bz,by,bw]=path[i]
    builder.faces(stone,'#626f5e',[ax-aw,ay-.041,az,bx-bw,by-.041,bz,bx+bw,by-.041,bz,ax-aw,ay-.041,az,bx+bw,by-.041,bz,ax+aw,ay-.041,az])
    for(const side of [-1,1]) {
      const a = ax + side * aw, b = bx + side * bw
      const c = b + side * (0.6 + i*.12), d = a + side * (0.57 + i*.12)
      const n = -0.48 + (i-1)*.14, m = -0.48 + i*.14
      const summitA=[a,ay-.045,az], summitB=[b,by-.045,bz], baseA=[d,n,az], baseB=[c,m,bz]
      const faces = side===1 ? [...summitA,...baseA,...baseB,...summitA,...baseB,...summitB] : [...summitA,...baseB,...baseA,...summitA,...summitB,...baseB]
      builder.faces(stone,pick(wallColors),faces)
    }
    const length=bz-az, n=Math.ceil(length/.61), slant=Math.atan((by-ay)/length)
    for(let j=0;j<n;j++) {
      const t=(j+.5)/n, z=T.MathUtils.lerp(az,bz,t), x=T.MathUtils.lerp(ax,bx,t), y=T.MathUtils.lerp(ay,by,t), w=T.MathUtils.lerp(aw,bw,t)
      for(let k=-1;k<=1;k++) builder.box(stone,pick(stoneColors),x+k*1.09+(random()-.5)*.13,y-.052,z,1.02+random()*.11,.12,length/n*.91,-slant,(random()-.5)*.09)
      if(j%2===0) for(const side of [-1,1]) {
        grassPatch(x+side*(w-.22),y-.03,z,.65,9)
        builder.rock(pick(wallColors),x+side*(w+.16),y-.27,z,.41,.39,.37,random()*4)
      }
    }
  }
  boundary([[-18,1,-19,1.8,2.1],[-10,1.4,-18,2.7,2.0],[-16,2.0,-12,2.5,3.2],[-8,1.7,-13,2.0,2.9],[-15,2.2,-7,1.8,2.6],[-5.6,2.6,-6,1.9,2.4],[-3.0,2.8,-4,2.5,2.0],[-10.8,2.8,-2,2.3,1.8]])
  const boulders=[[-15.84,.92,-19.5,.56,.78],[-10.4,1.60,-13.1,.55,.89],[-13.82,2.16,-8,.70,.87]]
  for(const [x,y,z,w,h] of boulders) {
    builder.rock('#72807d',x,y+h*.27,z,w,h*.65,w*.93,random()*5)
    prop(x,y-.1,z,w*.74,w*.68,h)
  }

  platform(-.5,5.5,17,15,2.8,'#777f6b',.70)
  platform(-11,9,6,4,2.8,'#747e71',.62)
  platform(0,16,4.1,7,2.8,'#7d8275',.94)
  boundary([[-9.75,2.8,3,1.3,2.5],[8.2,2.8,3,2.4,4],[8.4,2.8,10,2.4,2.7],[-14.2,2.6,10,2.3,2.1],[-7.6,2.8,13.2,3.2,1.9],[6.9,2.7,13,2.9,1.9]])
  rail(-4.7,-1.78,4.0,.95,2.8,false)
  rail(3.24,-1.78,8.8,.95,2.8,false)
  rail(-13.78,9,3.8,.9,2.8,true)
  rail(-11.45,10.82,4.4,.92,2.8,false)
  rail(7.79,5.7,8.3,.91,2.8,true)
  lowWall(-5.45,12.7,7.10,2.8,1.64,false,.58)
  lowWall(4.95,12.7,6.10,2.8,1.64,false,.58)
  lowWall(-2.02,15.77,5.7,2.8,.89,true)
  lowWall(2.02,15.77,5.7,2.8,.89,true)
  function portal(z: number, base: number, inside: number, height: number, tint: string) {
    for(const x of [-inside-.25,inside+.25]) {
      builder.box(stone,tint,x,base+height*.42,z,.53,height*.84,.75)
      builder.box(stone,'#9f9c87',x,base+.15,z,.65,.30,.87)
      builder.box(stone,'#b0a996',x,base+height*.80,z,.65,.19,.85)
      solid(x-.26,x+.26,base,base+height*.85,z-.37,z+.37)
    }
    builder.box(stone,'#929784',0,base+height*.87,z,inside*2+1.08,.46,.76)
    builder.box(stone,'#afa590',0,base+height*.96,z,inside*2+1.26,.17,.86)
    solid(-inside,inside,base+height*.80,base+height,z-.38,z+.38)
  }
  portal(12.5,2.8,1.9,3.03,'#788478')
  solid(-1.9,1.9,2.8,5.22,12.42,12.58,'wind')
  for(const x of [-5,0,5]) prop(x,2.8,4,.55,.55,1.0)
  prop(-6,2.8,9,1.37,1.27,3.7)

  // The cistern is built at its optical room origin, with a skylight and a shallow channel.
  platform(0,26.5,18,15,2.8,'#626e69',.88)
  const pool = new T.Mesh(new T.PlaneGeometry(1.52,11.05),new T.MeshStandardMaterial({ color: '#478482', roughness: .29, metalness: .32, transparent: true, opacity: .87 }))
  pool.rotation.x=-Math.PI/2
  pool.position.set(0,2.823,27.55)
  landscape.add(pool)
  for(const x of [-.84,.84]) builder.box(stone,'#ac9f83',x,2.81,27.55,.18,.11,11.05)
  for(let i=0;i<32;i++) {
    const x=(random()-.5)*1.35,z=22.1+random()*10.9
    horizontal(stone,pick(['#85aeb0','#94a29a','#5c8d89']),2.829,x-.2,x+.2,z,z+.017)
  }
  const wallSections: [number,number,number,boolean,number][]=[[-8.92,26.5,15,true,4.6],[8.92,26.5,15,true,4.6],[-5.57,19.18,6.75,false,3.65],[5.57,19.18,6.75,false,3.65],[-5.41,33.82,7.12,false,3.72],[5.41,33.82,7.12,false,3.72]]
  for(const [x,z,length,vertical,height] of wallSections) {
    const w=vertical?.43:length, d=vertical?length:.43
    builder.box(stone,'#505f60',x,2.8+height*.5,z,w,height,d)
    solid(x-w*.5,x+w*.5,2.75,2.8+height,z-d*.5,z+d*.5)
    const rows=5,n=Math.ceil(length/1.14)
    for(let row=0;row<rows;row++) for(let j=0;j<n;j++) {
      const offset=(j+.5)*length/n-length*.5
      const yy=2.8+(row+.5)*height/rows
      builder.box(stone,pick(wallColors),x+(vertical?0:offset),yy,z+(vertical?offset:0),vertical?.49:length/n-.034,height/rows*.92,vertical?length/n-.034:.49,0,0,(random()-.5)*.034)
    }
  }
  portal(19.18,2.8,2.08,3.5,'#7b8880')
  portal(33.82,2.8,1.83,3.58,'#778980')
  for(const x of [-8.14,8.14]) for(const z of [21,25.2,29.4,32.3]) {
    builder.box(stone,'#879084',x,4.7,z,.82,3.8,.71)
    builder.box(stone,'#a39e88',x,3.05,z,1.02,.5,.89)
    builder.box(stone,'#aaa18b',x,6.57,z,1.08,.31,.90)
    prop(x,2.8,z,.41,.35,3.89)
  }
  for(const side of [-1,1]) {
    builder.box(stone,'#647572',side*5.1,7.27,26.25,7.98,.45,14.9,0,0,side*.085)
    solid(side<0?-9.25:1.1,side<0?-1.1:9.25,6.90,7.66,19.0,33.83)
    for(let i=0;i<9;i++) {
      builder.rock(pick(wallColors),side*(4.4+random()*4.2),7.45,19.5+i*1.61,1.42+random()*1.1,.65+random()*1.0,1.38+random()*.51,random()*7)
    }
  }
  const shaftGeometry = new T.PlaneGeometry(2.08,5.7)
  const shaft = new T.Mesh(shaftGeometry,new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide, blending:T.AdditiveBlending,
    vertexShader:'varying vec2 tex; void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 tex; void main(){float h=smoothstep(.0,.63,tex.y); float edge=smoothstep(.02,.35,tex.x)*(1.-smoothstep(.65,.99,tex.x)); gl_FragColor=vec4(.66,.79,.68,edge*h*.13);}',
  }))
  shaft.position.set(.04,5.06,25.5)
  shaft.rotation.z=-.18
  landscape.add(shaft)
  for(const [x,z,w] of [[-8,25,.43],[-4,25,.48],[-4,30,.48],[3,30,.48],[3,27,.52]]) prop(x,2.8,z,w,w,1.2)

  platform(0,50.5,16,15,2.8,'#787f6c',.72)
  rail(-7.81,50.4,14.45,.95,2.8,true)
  rail(7.81,50.4,14.45,.95,2.8,true)
  rail(-4.94,43.16,5.85,.92,2.8,false)
  rail(4.94,43.16,5.85,.92,2.8,false)
  lowWall(-5.68,57.72,4.64,2.8,1.1,false)
  lowWall(5.68,57.72,4.64,2.8,1.1,false)
  for(const [x,z,top,depth] of [[0,56.93,2.92,1.16],[0,58.025,3.04,1.05],[0,59.10,3.15,1.10]]) {
    builder.box(stone,'#859081',x,top-.18,z,6.6,.36,depth)
    builder.box(stone,'#aaa38b',x,top-.04,z-depth*.5+.055,6.66,.085,.15)
    for(let i=0;i<8;i++) builder.box(stone,pick(stoneColors),-2.85+i*.81,top-.034,z,.77,.081,depth*.78,0,(random()-.5)*.04)
  }
  for(const x of [-5,0,5]) for(const side of [-1,1]) prop(x+side,2.8,49,.16,.21,2.9)
  boundary([[-9.5,2.8,47.5,1.25,3.1],[9.1,2.8,53.0,1.9,2.8],[-4.5,2.7,60,1.4,2.2],[4.5,2.7,59,1.4,2.2]])

  // The lighthouse walls form the lit room at the base and a visible lantern above it.
  const towerWall = new T.CylinderGeometry(4.19,4.44,3.75,14,1,true,Math.PI*1.125,Math.PI*1.75)
  builder.part(stone,towerWall,'#d0c7ad',0,5.04,towerZ)
  towerWall.dispose()
  const towerInside = new T.CylinderGeometry(4.07,4.30,3.75,14,1,true,Math.PI*1.125,Math.PI*1.75)
  towerInside.scale(-1,1,1)
  builder.part(grass,towerInside,'#987f66',0,5.04,towerZ)
  towerInside.dispose()
  builder.cylinder(stone,'#777b6d',0,2.80,towerZ,4.52,4.68,.65,16)
  builder.cylinder(stone,'#a2957e',0,3.095,towerZ,4.49,4.50,.12,16)
  for(let i=0;i<16;i++) {
    const a=i*Math.PI/8,b=(i+1)*Math.PI/8
    const x=Math.sin((a+b)*.5)*4.30,z=towerZ-Math.cos((a+b)*.5)*4.30
    if(i===0||i===15) continue
    solid(x-.73,x+.73,3.13,7.15,z-.73,z+.73)
    for(let row=0;row<4;row++) {
      const rr=4.49-row*.057
      const xa=Math.sin(a)*rr,xb=Math.sin(b)*rr,za=towerZ-Math.cos(a)*rr,zb=towerZ-Math.cos(b)*rr
      const y=3.25+row*.89
      builder.beam(stone,pick(shellWalls),point(xa,y,za),point(xb,y,zb),.105,.11)
    }
  }
  portal(59.3,3.15,1.55,3.24,'#c0aa8b')
  solid(-1.55,1.55,3.13,5.75,59.19,59.40,'bell')
  builder.cylinder(stone,'#b1a68e',0,6.55,towerZ,4.25,4.30,.24,16)
  builder.cylinder(stone,'#cbbda0',0,6.95,towerZ,4.14,4.29,.61,16)
  builder.cylinder(stone,'#d7cab0',0,9.96,towerZ,2.48,4.13,5.7,16)
  for(const [y,r] of [[7.27,4.12],[8.48,3.78],[9.70,3.44],[10.92,3.10],[12.14,2.76]]) builder.cylinder(stone,'#b6aa8d',0,y,towerZ,r+.035,r+.055,.085,16)
  solid(-3.85,3.85,6.43,7.25,towerZ-3.85,towerZ+3.85)
  builder.cylinder(stone,'#ada288',0,12.94,towerZ,3.2,2.54,.54,16)
  builder.cylinder(metal,'#668078',0,13.19,towerZ,3.24,3.24,.16,16)
  const glass = new T.MeshStandardMaterial({ vertexColors:true, roughness:.23, metalness:.13, transparent:true, opacity:.67, side:T.DoubleSide })
  const lantern = new T.CylinderGeometry(2.10,2.25,2.56,10,1,true)
  builder.part(glass,lantern,'#776e66',0,14.56,towerZ)
  lantern.dispose()
  for(let i=0;i<16;i++) {
    const a=i*Math.PI/8, b=(i+1)*Math.PI/8
    const x=Math.sin(a),z=Math.cos(a)
    builder.cylinder(metal,'#516b65',x*3.13,13.65,towerZ+z*3.13,.048,.067,.99,6)
    for(const h of [13.51,14.14]) builder.beam(metal,'#5d7569',point(x*3.13,h,towerZ+z*3.13),point(Math.sin(b)*3.13,h,towerZ+Math.cos(b)*3.13),.065)
  }
  for(let i=0;i<10;i++) {
    const a=i*Math.PI/5
    builder.beam(metal,'#4d6765',point(Math.sin(a)*2.25,13.20,towerZ+Math.cos(a)*2.25),point(Math.sin(a)*2.10,15.85,towerZ+Math.cos(a)*2.1),.12)
  }
  builder.cylinder(metal,'#7f745d',0,15.88,towerZ,2.31,2.38,.19,10)
  builder.cylinder(metal,'#778573',0,16.47,towerZ,1.80,2.53,1.0,10)
  builder.cylinder(metal,'#758979',0,17.20,towerZ,.20,1.81,.47,10)
  builder.cylinder(metal,'#657671',0,17.72,towerZ,.028,.09,1.1,7)
  builder.rock('#b0ad87',0,18.14,towerZ,.20,.17,.20)
  for(const [x,z] of [[3.15,61.41],[-3.15,61.41],[2.29,66.55],[-2.29,66.55]]) {
    builder.box(wood,'#862f24',x,8.64,z,.37,1.35,.36,0,-Math.atan2(x,z-towerZ))
    builder.box(stone,'#a49b80',x,7.96,z,.52,.16,.49,0,-Math.atan2(x,z-towerZ))
  }
  prop(-.7,3.15,65.7,.68,.68,1.5)
  prop(1.3,3.15,65,.37,.37,1.1)

  // Signal cloth and scrub stay directional across the coastline.
  const bannerCloth = new T.MeshStandardMaterial({ vertexColors:true, side:T.DoubleSide, roughness:.95 })
  const banners = new T.Group()
  landscape.add(banners)
  const flags: T.Mesh<T.PlaneGeometry,T.MeshStandardMaterial>[]=[]
  const bannerSpecs: [number,number,number,number,number][] = [[-15.5,.65,-25.2,1.9,1.04],[-10.55,1.38,-13.6,1.9,1.03],[-6.4,2.8,-1.8,2.33,1.0],[3.4,2.8,11.6,2.21,1.13],[-13.75,2.8,8.1,1.9,.89],[-6.15,2.8,45.4,2.03,1.10],[6.1,2.8,55.0,2.38,.9]]
  for(const [x,y,z,h,w] of bannerSpecs) {
    const flag=new T.PlaneGeometry(w,.51,6,3)
    flag.translate(w*.5,-.255,0)
    const a=flag.getAttribute('position')
    const colors:number[]=[]
    for(let i=0;i<a.count;i++) {
      const color=new T.Color(i%7<2?'#d09a6d':i%3===0?'#af6e54':'#b47e5a')
      colors.push(color.r,color.g,color.b)
    }
    flag.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    const mesh=new T.Mesh(flag,bannerCloth)
    mesh.position.set(x,y+h-.08,z)
    mesh.rotation.y=-.52
    banners.add(mesh)
    flags.push(mesh)
    builder.cylinder(wood,'#8a7359',x,y+h*.5,z,.042,.055,h,7,0,0,-.045)
    builder.cylinder(metal,'#6f6c58',x,y+h,z,.065,.060,.10,8)
  }
  builder.build()
  grassGeometry.dispose()

  let windOpen=false, bridgeReady=false, bellOpen=false
  const blockers: Obstacle[]=[]
  function setAccess(wind: boolean, bridge: boolean, bell: boolean) {
    if(blockers.length && windOpen===wind && bridgeReady===bridge && bellOpen===bell) return
    windOpen=wind
    bridgeReady=bridge
    bellOpen=bell
    blockers.splice(0,blockers.length,...all.filter(blocker => blocker.gate==='wind'?!windOpen:blocker.gate==='bell'?!bellOpen:true))
  }
  setAccess(false,false,false)
  return {
    checkpoints,
    solids:blockers,
    blockers,
    setAccess,
    floorAt(x: number,z: number) {return terrainHeight(x,z,bridgeReady)},
    heightAt(x: number,z: number,bridge = bridgeReady) {return terrainHeight(x,z,bridge)},
    setLit:sea.setLit,
    update(_dt: number,time: number,high: boolean,playerPosition?: T.Vector3, reduced = false) {
      sea.update(time,high,playerPosition)
      if(reduced) return
      for(const flag of flags) {
        const pos=flag.geometry.getAttribute('position')
        for(let i=0;i<pos.count;i++) {
          const x=pos.getX(i), y=pos.getY(i)
          pos.setZ(i,Math.sin(x*5.2-y*3.3+time*4.02+flag.position.x)*x*.18)
        }
        pos.needsUpdate=true
        flag.geometry.computeVertexNormals()
      }
    },
    dispose() {
      sea.dispose()
      landscape.traverse(object => {
        if(object instanceof T.Mesh) object.geometry.dispose()
        if(object instanceof T.InstancedMesh) object.dispose()
      })
      for(const material of [stone,wood,metal,grass,instancedStone,instancedGrass]) material.dispose()
      bannerCloth.dispose()
      glass.dispose()
      pool.material.dispose()
      shaft.material.dispose()
      landscape.removeFromParent()
    },
  }
}
