import * as T from 'three'

export const brass = '#b48a51'
export const bronze = '#65563c'
export const dark = '#172838'
export const patina = '#3f676d'
export const ivory = '#bcb6a1'
export const mint = '#95e4b5'
export const aqua = '#79cde0'

export function seeded(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0
    return (seed >>> 0) / 4294967296
  }
}

function octagonalShape(bevel: number) {
  const edges = [-.5,-.5+bevel,.5-bevel,.5]
  const [a,b,c,d] = edges
  return new T.Shape([new T.Vector2(b,a),new T.Vector2(c,a),new T.Vector2(d,b),new T.Vector2(d,c),new T.Vector2(c,d),new T.Vector2(b,d),new T.Vector2(a,c),new T.Vector2(a,b)])
}

export function chamferedBlock(chamfer: number) {
  return new T.ExtrudeGeometry(octagonalShape(chamfer),{depth:1,steps:1,bevelEnabled:false,curveSegments:1}).translate(0,0,-.5).rotateX(-Math.PI*.5)
}

export function bandMesh(outer: number, inner: number, height: number, material: T.Material, chamfer = .17) {
  const shape = octagonalShape(chamfer)
  const hole = octagonalShape(chamfer)
  const holePoints = hole.getPoints().map(vertex => vertex.multiplyScalar(inner/outer)).reverse()
  shape.holes.push(new T.Path(holePoints))
  const geometry = new T.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false,steps:1,curveSegments:1})
  geometry.scale(outer,outer,1).rotateX(-Math.PI*.5)
  return new T.Mesh(geometry,material)
}

export class Architecture {
  private readonly primitives = new Map<string, { geom: T.BufferGeometry; material: T.Material; transforms: T.Matrix4[]; colors: T.Color[] }>()
  private readonly materials: Record<'matte'|'wet'|'metal'|'light', T.Material> = {
    matte: new T.MeshStandardMaterial({roughness:.91,flatShading:true}),
    wet: new T.MeshStandardMaterial({roughness:.37,metalness:.26,flatShading:true}),
    metal: new T.MeshStandardMaterial({roughness:.36,metalness:.62,flatShading:true}),
    light: new T.MeshBasicMaterial(),
  }
  private readonly geometries: Record<'box'|'block'|'round'|'sphere'|'spike', T.BufferGeometry> = {
    box: new T.BoxGeometry(),
    block: chamferedBlock(.135),
    round: new T.CylinderGeometry(.5,.5,1,8),
    sphere: new T.IcosahedronGeometry(.5,0),
    spike: new T.ConeGeometry(.5,1,5),
  }
  private readonly matrix = new T.Matrix4()
  private readonly vector = new T.Vector3()
  private readonly scale = new T.Vector3()
  private readonly quaternion = new T.Quaternion()
  private readonly rotation = new T.Euler()

  add(shape: keyof Architecture['geometries'], finish: keyof Architecture['materials'], color: T.ColorRepresentation, x: number, y: number, z: number, width: number, height: number, depth: number, pitch = 0, yaw = 0, roll = 0) {
    const key = `${shape}/${finish}`
    let data = this.primitives.get(key)
    if (!data) {
      data = {geom:this.geometries[shape],material:this.materials[finish],transforms:[],colors:[]}
      this.primitives.set(key,data)
    }
    this.matrix.compose(this.vector.set(x,y,z),this.quaternion.setFromEuler(this.rotation.set(pitch,yaw,roll)),this.scale.set(width,height,depth))
    data.transforms.push(this.matrix.clone())
    data.colors.push(new T.Color(color))
  }

  strut(finish: keyof Architecture['materials'], color: T.ColorRepresentation, a: T.Vector3, b: T.Vector3, width: number, depth = width) {
    this.quaternion.setFromUnitVectors(this.vector.set(0,1,0),this.scale.subVectors(b,a).normalize())
    this.rotation.setFromQuaternion(this.quaternion)
    this.add('box',finish,color,(a.x+b.x)*.5,(a.y+b.y)*.5,(a.z+b.z)*.5,width,a.distanceTo(b),depth,this.rotation.x,this.rotation.y,this.rotation.z)
  }

  finish(parent: T.Group, receivesShadow: boolean) {
    for(const {geom,material,transforms,colors} of this.primitives.values()) {
      const mesh = new T.InstancedMesh(geom,material,transforms.length)
      mesh.receiveShadow = receivesShadow
      mesh.castShadow = false
      transforms.forEach((matrix,index) => {
        mesh.setMatrixAt(index,matrix)
        mesh.setColorAt(index,colors[index])
      })
      mesh.computeBoundingSphere()
      parent.add(mesh)
    }
    this.primitives.clear()
  }

  dispose() {
    for(const material of Object.values(this.materials)) material.dispose()
    for(const geometry of Object.values(this.geometries)) geometry.dispose()
  }
}

export function canvasArt(w: number,h: number, paint: (ctx:CanvasRenderingContext2D)=>void) {
  const canvas = document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  const context=canvas.getContext('2d')
  if(context) paint(context)
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=4
  return texture
}

export function plaque(texture: T.Texture, width: number, height: number, horizontal = false) {
  const material=new T.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.11,depthWrite:true,side:T.DoubleSide})
  const mesh=new T.Mesh(new T.PlaneGeometry(width,height),material)
  if(horizontal) mesh.rotation.x=-Math.PI*.5
  return mesh
}

export function drawLane(context:CanvasRenderingContext2D, lane:'A'|'B', x:number, y:number, size:number, color:string) {
  context.save()
  context.translate(x,y)
  context.scale(size,size)
  context.strokeStyle=color
  context.lineWidth=.075
  context.lineJoin='round'
  context.lineCap='round'
  context.beginPath()
  if(lane==='A') {
    context.moveTo(-.36,.38)
    context.bezierCurveTo(-.49,-.22,-.20,-.41,.37,-.43)
    context.bezierCurveTo(.43,.05,.24,.42,-.26,.35)
    context.moveTo(-.45,.49)
    context.quadraticCurveTo(-.12,.10,.17,-.13)
    context.moveTo(-.11,.12)
    context.lineTo(-.15,-.11)
  } else {
    context.moveTo(0,-.46)
    context.bezierCurveTo(.17,-.23,.39,.01,.38,.19)
    context.bezierCurveTo(.33,.58,-.33,.58,-.38,.19)
    context.bezierCurveTo(-.39,.01,-.17,-.23,0,-.46)
    context.moveTo(-.18,.15)
    context.quadraticCurveTo(-.16,.32,-.02,.34)
  }
  context.stroke()
  context.restore()
}
